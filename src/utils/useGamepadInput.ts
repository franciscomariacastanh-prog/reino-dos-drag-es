import { useState, useEffect, useRef, useCallback } from 'react';

export interface GamepadState {
  connected: boolean;
  id: string;
  isNintendo: boolean;
  axes: {
    moveX: number;     // Left Stick X (-1 to 1)
    moveY: number;     // Left Stick Y (-1 to 1, negative is forward)
    lookX: number;     // Right Stick X (-1 to 1)
    lookY: number;     // Right Stick Y (-1 to 1)
  };
  buttons: {
    // Nintendo Switch Layout labels
    b: boolean;         // Button 0 (Switch B / Xbox A) -> Jump / Ascend / Fly
    a: boolean;         // Button 1 (Switch A / Xbox B) -> Interact / Collect
    y: boolean;         // Button 2 (Switch Y / Xbox X) -> Roar
    x: boolean;         // Button 3 (Switch X / Xbox Y) -> Mount / Dismount
    l: boolean;         // Button 4 (L Bumper) -> Camera view
    r: boolean;         // Button 5 (R Bumper) -> Descend / Land
    zl: boolean;        // Button 6 (ZL Trigger) -> Turbo / Sprint
    zr: boolean;        // Button 7 (ZR Trigger) -> Fire Breath Attack
    minus: boolean;     // Button 8 (-) -> Toggle HUD / Help
    plus: boolean;      // Button 9 (+) -> Menu / Pause
    l3: boolean;        // Button 10 (Left Stick Press)
    r3: boolean;        // Button 11 (Right Stick Press)
    dpadUp: boolean;    // Button 12 -> Skins
    dpadDown: boolean;  // Button 13 -> Call Dragon
    dpadLeft: boolean;  // Button 14
    dpadRight: boolean; // Button 15 -> Teleport Map
  };
}

const DEFAULT_GAMEPAD_STATE: GamepadState = {
  connected: false,
  id: '',
  isNintendo: false,
  axes: { moveX: 0, moveY: 0, lookX: 0, lookY: 0 },
  buttons: {
    b: false,
    a: false,
    y: false,
    x: false,
    l: false,
    r: false,
    zl: false,
    zr: false,
    minus: false,
    plus: false,
    l3: false,
    r3: false,
    dpadUp: false,
    dpadDown: false,
    dpadLeft: false,
    dpadRight: false
  }
};

const DEADZONE = 0.15;

function applyDeadzone(value: number, threshold = DEADZONE): number {
  if (Math.abs(value) < threshold) return 0;
  const sign = Math.sign(value);
  return sign * ((Math.abs(value) - threshold) / (1 - threshold));
}

export function useGamepadInput() {
  const [gamepadState, setGamepadState] = useState<GamepadState>(DEFAULT_GAMEPAD_STATE);
  const stateRef = useRef<GamepadState>(DEFAULT_GAMEPAD_STATE);
  const activeGamepadIndexRef = useRef<number | null>(null);

  // Vibrate / Haptic feedback (supported on modern browsers and Nintendo Switch controllers)
  const vibrate = useCallback((durationMs = 120, weakMag = 0.4, strongMag = 0.6) => {
    try {
      if (activeGamepadIndexRef.current === null) return;
      const gamepads = navigator.getGamepads ? navigator.getGamepads() : [];
      const gp = gamepads[activeGamepadIndexRef.current];
      if (gp && (gp as any).vibrationActuator && typeof (gp as any).vibrationActuator.playEffect === 'function') {
        (gp as any).vibrationActuator.playEffect('dual-rumble', {
          startDelay: 0,
          duration: durationMs,
          weakMagnitude: weakMag,
          strongMagnitude: strongMag
        }).catch(() => {});
      } else if (navigator.vibrate) {
        navigator.vibrate(durationMs);
      }
    } catch {}
  }, []);

  useEffect(() => {
    const handleConnected = (e: GamepadEvent) => {
      const gp = e.gamepad;
      activeGamepadIndexRef.current = gp.index;
      const idLower = gp.id.toLowerCase();
      const isNintendo = idLower.includes('nintendo') || 
                         idLower.includes('switch') || 
                         idLower.includes('joy-con') || 
                         idLower.includes('pro controller') ||
                         idLower.includes('057e');

      const newState: GamepadState = {
        ...DEFAULT_GAMEPAD_STATE,
        connected: true,
        id: gp.id,
        isNintendo
      };
      stateRef.current = newState;
      setGamepadState(newState);
      vibrate(100, 0.3, 0.5);
    };

    const handleDisconnected = (e: GamepadEvent) => {
      if (activeGamepadIndexRef.current === e.gamepad.index) {
        activeGamepadIndexRef.current = null;
        stateRef.current = DEFAULT_GAMEPAD_STATE;
        setGamepadState(DEFAULT_GAMEPAD_STATE);
      }
    };

    window.addEventListener('gamepadconnected', handleConnected);
    window.addEventListener('gamepaddisconnected', handleDisconnected);

    // Initial check for already connected gamepads
    if (typeof navigator.getGamepads === 'function') {
      const initialGps = navigator.getGamepads();
      for (let i = 0; i < initialGps.length; i++) {
        const gp = initialGps[i];
        if (gp) {
          activeGamepadIndexRef.current = gp.index;
          const idLower = gp.id.toLowerCase();
          const isNintendo = idLower.includes('nintendo') || 
                             idLower.includes('switch') || 
                             idLower.includes('joy-con') || 
                             idLower.includes('pro controller') ||
                             idLower.includes('057e');

          const newState: GamepadState = {
            ...DEFAULT_GAMEPAD_STATE,
            connected: true,
            id: gp.id,
            isNintendo
          };
          stateRef.current = newState;
          setGamepadState(newState);
          break;
        }
      }
    }

    return () => {
      window.removeEventListener('gamepadconnected', handleConnected);
      window.removeEventListener('gamepaddisconnected', handleDisconnected);
    };
  }, [vibrate]);

  // Read gamepad state continuously (optimized function callable directly from requestAnimationFrame)
  const pollGamepad = useCallback((): GamepadState => {
    if (typeof navigator.getGamepads !== 'function') return DEFAULT_GAMEPAD_STATE;
    const gamepads = navigator.getGamepads();
    let gp: Gamepad | null = null;

    if (activeGamepadIndexRef.current !== null && gamepads[activeGamepadIndexRef.current]) {
      gp = gamepads[activeGamepadIndexRef.current];
    } else {
      for (let i = 0; i < gamepads.length; i++) {
        if (gamepads[i]) {
          gp = gamepads[i];
          activeGamepadIndexRef.current = gp.index;
          break;
        }
      }
    }

    if (!gp) {
      if (stateRef.current.connected) {
        stateRef.current = DEFAULT_GAMEPAD_STATE;
        setGamepadState(DEFAULT_GAMEPAD_STATE);
      }
      return DEFAULT_GAMEPAD_STATE;
    }

    const idLower = gp.id.toLowerCase();
    const isNintendo = idLower.includes('nintendo') || 
                       idLower.includes('switch') || 
                       idLower.includes('joy-con') || 
                       idLower.includes('pro controller') ||
                       idLower.includes('057e');

    const btn = (idx: number) => {
      const b = gp!.buttons[idx];
      return b ? (b.pressed || b.value > 0.4) : false;
    };

    const newState: GamepadState = {
      connected: true,
      id: gp.id,
      isNintendo,
      axes: {
        moveX: applyDeadzone(gp.axes[0] || 0),
        moveY: applyDeadzone(gp.axes[1] || 0),
        lookX: applyDeadzone(gp.axes[2] || 0),
        lookY: applyDeadzone(gp.axes[3] || 0)
      },
      buttons: {
        b: btn(0),
        a: btn(1),
        y: btn(2),
        x: btn(3),
        l: btn(4),
        r: btn(5),
        zl: btn(6),
        zr: btn(7),
        minus: btn(8),
        plus: btn(9),
        l3: btn(10),
        r3: btn(11),
        dpadUp: btn(12),
        dpadDown: btn(13),
        dpadLeft: btn(14),
        dpadRight: btn(15)
      }
    };

    stateRef.current = newState;
    return newState;
  }, []);

  return {
    gamepadState,
    stateRef,
    pollGamepad,
    vibrate
  };
}
