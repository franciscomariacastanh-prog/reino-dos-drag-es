import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Flame, 
  ArrowUp, 
  ArrowDown, 
  Zap, 
  Volume2, 
  User, 
  Footprints, 
  Navigation, 
  Palette,
  Crosshair
} from 'lucide-react';

interface VirtualTouchControlsProps {
  isFlying: boolean;
  isMounted: boolean;
  isHyperSpeed: boolean;
  distanceToDragon: number;
  onMove: (movement: { x: number; y: number }) => void;
  onAscend: (active: boolean) => void;
  onDescend: (active: boolean) => void;
  onBoost: (active: boolean) => void;
  onBreathAttack: (active: boolean) => void;
  onRoar: () => void;
  onMountToggle: () => void;
  onOpenMap: () => void;
  onOpenSkins: () => void;
  onCallDragon?: () => void;
  visible?: boolean;
}

export const VirtualTouchControls: React.FC<VirtualTouchControlsProps> = ({
  isFlying,
  isMounted,
  isHyperSpeed,
  distanceToDragon,
  onMove,
  onAscend,
  onDescend,
  onBoost,
  onBreathAttack,
  onRoar,
  onMountToggle,
  onOpenMap,
  onOpenSkins,
  onCallDragon,
  visible = true
}) => {
  const [joystickActive, setJoystickActive] = useState<boolean>(false);
  const [knobPos, setKnobPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isFiringBreath, setIsFiringBreath] = useState<boolean>(false);
  const [isAscending, setIsAscending] = useState<boolean>(false);
  const [isDescending, setIsDescending] = useState<boolean>(false);
  const [isBoosting, setIsBoosting] = useState<boolean>(false);

  const joystickBaseRef = useRef<HTMLDivElement>(null);
  const touchIdRef = useRef<number | null>(null);
  const baseCenterRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const JOYSTICK_RADIUS = 54;

  const triggerVibrate = (ms = 25) => {
    try {
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(ms);
      }
    } catch {}
  };

  // Joystick Touch Events
  const handleJoystickTouchStart = (e: React.TouchEvent) => {
    if (touchIdRef.current !== null) return;
    const touch = e.changedTouches[0];
    touchIdRef.current = touch.identifier;

    if (joystickBaseRef.current) {
      const rect = joystickBaseRef.current.getBoundingClientRect();
      baseCenterRef.current = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2
      };
    }

    setJoystickActive(true);
    updateJoystick(touch.clientX, touch.clientY);
    triggerVibrate(15);
  };

  const handleJoystickTouchMove = useCallback((e: TouchEvent) => {
    if (touchIdRef.current === null) return;
    for (let i = 0; i < e.changedTouches.length; i++) {
      const touch = e.changedTouches[i];
      if (touch.identifier === touchIdRef.current) {
        updateJoystick(touch.clientX, touch.clientY);
        break;
      }
    }
  }, []);

  const handleJoystickTouchEnd = useCallback((e: TouchEvent) => {
    if (touchIdRef.current === null) return;
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === touchIdRef.current) {
        touchIdRef.current = null;
        setJoystickActive(false);
        setKnobPos({ x: 0, y: 0 });
        onMove({ x: 0, y: 0 });
        break;
      }
    }
  }, [onMove]);

  const updateJoystick = (clientX: number, clientY: number) => {
    const dx = clientX - baseCenterRef.current.x;
    const dy = clientY - baseCenterRef.current.y;
    const distance = Math.hypot(dx, dy);

    const clampedDist = Math.min(JOYSTICK_RADIUS, distance);
    const angle = Math.atan2(dy, dx);

    const knobX = Math.cos(angle) * clampedDist;
    const knobY = Math.sin(angle) * clampedDist;

    setKnobPos({ x: knobX, y: knobY });

    // Normalized outputs: x = turn (-1 left, 1 right), y = forward (1 forward, -1 backward)
    const normX = knobX / JOYSTICK_RADIUS;
    const normY = -knobY / JOYSTICK_RADIUS; // inverted so pushing up is positive forward
    onMove({ x: normX, y: normY });
  };

  useEffect(() => {
    window.addEventListener('touchmove', handleJoystickTouchMove, { passive: true });
    window.addEventListener('touchend', handleJoystickTouchEnd);
    window.addEventListener('touchcancel', handleJoystickTouchEnd);
    return () => {
      window.removeEventListener('touchmove', handleJoystickTouchMove);
      window.removeEventListener('touchend', handleJoystickTouchEnd);
      window.removeEventListener('touchcancel', handleJoystickTouchEnd);
    };
  }, [handleJoystickTouchMove, handleJoystickTouchEnd]);

  if (!visible) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-30 select-none overflow-hidden touch-none font-sans">
      {/* 1. LEFT VIRTUAL ANALOG JOYSTICK */}
      <div className="absolute bottom-6 left-6 pointer-events-auto flex flex-col items-center">
        <div
          ref={joystickBaseRef}
          onTouchStart={handleJoystickTouchStart}
          className={`relative w-36 h-36 rounded-full bg-[#111118]/80 border-2 ${
            joystickActive ? 'border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.4)]' : 'border-white/20'
          } backdrop-blur-md flex items-center justify-center transition-colors shadow-2xl active:scale-[0.98]`}
        >
          {/* Directional Rune Markers */}
          <div className="absolute top-2 text-[10px] text-white/30 font-mono font-bold">▲</div>
          <div className="absolute bottom-2 text-[10px] text-white/30 font-mono font-bold">▼</div>
          <div className="absolute left-2 text-[10px] text-white/30 font-mono font-bold">◄</div>
          <div className="absolute right-2 text-[10px] text-white/30 font-mono font-bold">►</div>
          
          {/* Center concentric guide */}
          <div className="w-16 h-16 rounded-full border border-white/10 pointer-events-none" />

          {/* Draggable Knob */}
          <div
            style={{
              transform: `translate3d(${knobPos.x}px, ${knobPos.y}px, 0)`
            }}
            className={`w-14 h-14 rounded-full bg-gradient-to-br ${
              joystickActive 
                ? 'from-amber-400 to-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.6)]' 
                : 'from-zinc-700 to-zinc-900 shadow-md border border-white/20'
            } flex items-center justify-center pointer-events-none transition-transform duration-75`}
          >
            <Crosshair className={`w-6 h-6 ${joystickActive ? 'text-black' : 'text-white/60'}`} />
          </div>
        </div>
        <span className="text-[10px] font-mono font-bold text-white/50 mt-1 uppercase tracking-wider">
          Direção / Voo
        </span>
      </div>

      {/* 2. RIGHT ACTION CLUSTER */}
      <div className="absolute bottom-6 right-6 pointer-events-auto flex flex-col items-end gap-2.5">
        {/* Top utility row: Skins, Map, Mount, Roar */}
        <div className="flex items-center gap-2">
          {/* Skins Modal Button */}
          <button
            onTouchStart={() => { triggerVibrate(); onOpenSkins(); }}
            onClick={onOpenSkins}
            className="w-11 h-11 rounded-2xl bg-amber-950/80 border border-amber-500/50 text-amber-300 flex items-center justify-center shadow-lg backdrop-blur-md active:scale-90 transition-transform"
            title="Skins Realistas [K]"
          >
            <Palette className="w-5 h-5 text-amber-400" />
          </button>

          {/* Teleport / Dobra Map Button */}
          <button
            onTouchStart={() => { triggerVibrate(); onOpenMap(); }}
            onClick={onOpenMap}
            className="w-11 h-11 rounded-2xl bg-cyan-950/80 border border-cyan-500/50 text-cyan-300 flex items-center justify-center shadow-lg backdrop-blur-md active:scale-90 transition-transform"
            title="Dobra / Mapa [M]"
          >
            <Navigation className="w-5 h-5 text-cyan-400" />
          </button>

          {/* Roar Button */}
          <button
            onTouchStart={() => { triggerVibrate(40); onRoar(); }}
            onClick={onRoar}
            className="w-11 h-11 rounded-2xl bg-orange-950/80 border border-orange-500/50 text-orange-300 flex items-center justify-center shadow-lg backdrop-blur-md active:scale-90 transition-transform"
            title="Rugido Dracônico [R]"
          >
            <Volume2 className="w-5 h-5 text-orange-400" />
          </button>

          {/* Mount / Dismount Button */}
          <button
            onTouchStart={() => { triggerVibrate(30); onMountToggle(); }}
            onClick={onMountToggle}
            className={`w-11 h-11 rounded-2xl border flex items-center justify-center shadow-lg backdrop-blur-md active:scale-90 transition-transform ${
              isMounted
                ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300'
                : 'bg-amber-600/30 border-amber-400 text-amber-200 animate-pulse'
            }`}
            title="Montar / Desmontar [X]"
          >
            {isMounted ? (
              <User className="w-5 h-5 text-emerald-400" />
            ) : (
              <Footprints className="w-5 h-5 text-amber-400" />
            )}
          </button>

          {/* Call Dragon (if distant) */}
          {!isMounted && distanceToDragon > 7 && onCallDragon && (
            <button
              onTouchStart={() => { triggerVibrate(); onCallDragon(); }}
              onClick={onCallDragon}
              className="px-2.5 h-11 rounded-2xl bg-cyan-900/80 border border-cyan-400 text-cyan-200 text-xs font-mono font-bold flex items-center gap-1 shadow-lg backdrop-blur-md active:scale-90"
            >
              Chamar
            </button>
          )}
        </div>

        {/* Main Flight & Attack Cluster */}
        <div className="flex items-center gap-3">
          {/* Vertical Flight Column (Ascend / Descend) */}
          <div className="flex flex-col gap-2">
            {/* Ascend / Takeoff Button */}
            <button
              onTouchStart={() => {
                triggerVibrate(20);
                setIsAscending(true);
                onAscend(true);
              }}
              onTouchEnd={() => {
                setIsAscending(false);
                onAscend(false);
              }}
              onMouseDown={() => { setIsAscending(true); onAscend(true); }}
              onMouseUp={() => { setIsAscending(false); onAscend(false); }}
              className={`w-14 h-14 rounded-2xl border-2 flex flex-col items-center justify-center shadow-xl backdrop-blur-md transition-all active:scale-95 ${
                isAscending
                  ? 'bg-cyan-500 border-cyan-200 text-black shadow-[0_0_15px_#22d3ee]'
                  : 'bg-cyan-950/85 border-cyan-500/50 text-cyan-300'
              }`}
            >
              <ArrowUp className="w-5 h-5" />
              <span className="text-[9px] font-mono font-bold uppercase mt-0.5">Subir</span>
            </button>

            {/* Descend / Dive / Land Button */}
            <button
              onTouchStart={() => {
                triggerVibrate(20);
                setIsDescending(true);
                onDescend(true);
              }}
              onTouchEnd={() => {
                setIsDescending(false);
                onDescend(false);
              }}
              onMouseDown={() => { setIsDescending(true); onDescend(true); }}
              onMouseUp={() => { setIsDescending(false); onDescend(false); }}
              className={`w-14 h-14 rounded-2xl border-2 flex flex-col items-center justify-center shadow-xl backdrop-blur-md transition-all active:scale-95 ${
                isDescending
                  ? 'bg-blue-500 border-blue-200 text-black shadow-[0_0_15px_#3b82f6]'
                  : 'bg-blue-950/85 border-blue-500/50 text-blue-300'
              }`}
            >
              <ArrowDown className="w-5 h-5" />
              <span className="text-[9px] font-mono font-bold uppercase mt-0.5">Descer</span>
            </button>
          </div>

          {/* Turbo Sprint Button */}
          <button
            onTouchStart={() => {
              triggerVibrate(25);
              setIsBoosting(true);
              onBoost(true);
            }}
            onTouchEnd={() => {
              setIsBoosting(false);
              onBoost(false);
            }}
            onMouseDown={() => { setIsBoosting(true); onBoost(true); }}
            onMouseUp={() => { setIsBoosting(false); onBoost(false); }}
            className={`w-14 h-14 rounded-2xl border-2 flex flex-col items-center justify-center shadow-xl backdrop-blur-md transition-all active:scale-95 ${
              isBoosting || isHyperSpeed
                ? 'bg-amber-500 border-amber-200 text-black shadow-[0_0_20px_#f59e0b]'
                : 'bg-amber-950/85 border-amber-500/50 text-amber-300'
            }`}
          >
            <Zap className={`w-5 h-5 ${isBoosting || isHyperSpeed ? 'fill-black' : ''}`} />
            <span className="text-[9px] font-mono font-bold uppercase mt-0.5">Turbo</span>
          </button>

          {/* PRIMARY: Giant Fire Breath Attack Button */}
          <button
            onTouchStart={() => {
              triggerVibrate(50);
              setIsFiringBreath(true);
              onBreathAttack(true);
            }}
            onTouchEnd={() => {
              setIsFiringBreath(false);
              onBreathAttack(false);
            }}
            onMouseDown={() => { setIsFiringBreath(true); onBreathAttack(true); }}
            onMouseUp={() => { setIsFiringBreath(false); onBreathAttack(false); }}
            className={`w-20 h-20 rounded-3xl border-3 flex flex-col items-center justify-center shadow-2xl backdrop-blur-md transition-all active:scale-90 ${
              isFiringBreath
                ? 'bg-gradient-to-br from-red-500 via-orange-500 to-amber-400 border-white text-black shadow-[0_0_35px_rgba(239,68,68,0.9)] animate-pulse'
                : 'bg-gradient-to-br from-red-950/90 via-orange-950/90 to-black/90 border-orange-500/80 text-orange-300 shadow-[0_0_15px_rgba(249,115,22,0.3)]'
            }`}
          >
            <Flame className={`w-9 h-9 ${isFiringBreath ? 'fill-black scale-110' : 'text-orange-400'} transition-transform`} />
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider mt-0.5">
              Sopro
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
