import * as THREE from 'three';
import {
  PORTAL_HALL_CENTER,
  PORTAL_ZONES,
  DIAMOND_REALM_CENTER,
  COIN_REALM_CENTER,
  FOUR_BIOMES_ISLAND_CENTER,
  DIAMOND_REALM_SPAWNS,
  COIN_REALM_SPAWNS,
  FOUR_BIOME_LANDMARKS
} from '../data/portalRealmsData';
import { createSecretPortalSpriteLabel } from './secretIslandBuilder';

export interface CollectibleItem3D {
  id: string;
  kind: 'diamond' | 'coin';
  mesh: THREE.Group;
  position: THREE.Vector3;
  value: number;
  collectedAt: number; // 0 = active
}

export interface AnimatedPortalObject {
  mesh: THREE.Object3D;
  rotSpeedX?: number;
  rotSpeedY?: number;
  rotSpeedZ?: number;
  bobAmplitude?: number;
  bobSpeed?: number;
  baseY?: number;
}

export interface PortalHall3DResult {
  group: THREE.Group;
  animList: AnimatedPortalObject[];
}

export interface CollectionRealm3DResult {
  group: THREE.Group;
  collectibles: CollectibleItem3D[];
  animList: AnimatedPortalObject[];
}

export interface FourBiomesIsland3DResult {
  group: THREE.Group;
  animList: AnimatedPortalObject[];
}

function buildPortalArchway(
  title: string,
  subtitle: string,
  position: [number, number, number],
  primaryColor: string,
  accentColor: string,
  rotY: number,
  animList: AnimatedPortalObject[],
  withCrest?: 'diamond' | 'coin' | 'four_biomes'
): THREE.Group {
  const group = new THREE.Group();
  group.position.set(position[0], position[1], position[2]);
  group.rotation.y = rotY;

  const stoneMat = new THREE.MeshStandardMaterial({
    color: '#181826',
    roughness: 0.45,
    metalness: 0.65
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: primaryColor,
    emissive: primaryColor,
    emissiveIntensity: 1.0,
    roughness: 0.2,
    metalness: 0.8
  });

  // Stepped dais platform
  const base1 = new THREE.Mesh(new THREE.CylinderGeometry(6.2, 6.8, 0.7, 12), stoneMat);
  base1.position.y = 0.35;
  group.add(base1);

  const base2 = new THREE.Mesh(new THREE.CylinderGeometry(5.1, 5.4, 0.4, 12), glowMat);
  base2.position.y = 0.8;
  group.add(base2);

  // Twin pillars
  [-4.4, 4.4].forEach(px => {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.05, 11.5, 8), stoneMat);
    pillar.position.set(px, 6.2, 0);
    pillar.castShadow = true;
    group.add(pillar);

    const runeRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.14, 8, 16), glowMat);
    runeRing.rotation.x = Math.PI / 2;
    runeRing.position.set(px, 6.2, 0);
    group.add(runeRing);
  });

  // Top lintel arch
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(10.8, 1.4, 1.8), stoneMat);
  lintel.position.set(0, 12.2, 0);
  group.add(lintel);

  // Spinning outer & inner rings
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(4.1, 0.28, 12, 32), glowMat);
  outerRing.position.set(0, 6.4, 0);
  group.add(outerRing);
  animList.push({ mesh: outerRing, rotSpeedZ: 0.85 });

  const innerRingMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 1.1
  });
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(3.3, 0.14, 10, 28), innerRingMat);
  innerRing.position.set(0, 6.4, 0);
  group.add(innerRing);
  animList.push({ mesh: innerRing, rotSpeedZ: -1.3 });

  // Portal energy vortex surface
  const vortex = new THREE.Mesh(
    new THREE.CircleGeometry(3.55, 32),
    new THREE.MeshBasicMaterial({
      color: primaryColor,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide
    })
  );
  vortex.position.set(0, 6.4, 0);
  group.add(vortex);

  const core = new THREE.Mesh(
    new THREE.CircleGeometry(2.1, 24),
    new THREE.MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.88,
      side: THREE.DoubleSide
    })
  );
  core.position.set(0, 6.4, 0.08);
  group.add(core);

  // Vertical sky beacon beam
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 1.1, 48, 12, 1, true),
    new THREE.MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide
    })
  );
  beam.position.set(0, 34, 0);
  group.add(beam);

  // Thematic crest above the arch
  if (withCrest === 'diamond') {
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.4, 0),
      new THREE.MeshPhysicalMaterial({
        color: '#22d3ee',
        emissive: '#06b6d4',
        emissiveIntensity: 0.8,
        roughness: 0.08,
        metalness: 0.2
      })
    );
    gem.position.set(0, 14.3, 0);
    gem.scale.set(0.85, 1.35, 0.85);
    group.add(gem);
    animList.push({ mesh: gem, rotSpeedY: 1.6, bobAmplitude: 0.35, bobSpeed: 2.2, baseY: 14.3 });
  } else if (withCrest === 'coin') {
    const coinCrest = new THREE.Mesh(
      new THREE.CylinderGeometry(1.4, 1.4, 0.32, 24),
      new THREE.MeshStandardMaterial({
        color: '#facc15',
        emissive: '#ca8a04',
        emissiveIntensity: 0.7,
        metalness: 0.95,
        roughness: 0.15
      })
    );
    coinCrest.rotation.x = Math.PI / 2;
    coinCrest.position.set(0, 14.3, 0);
    group.add(coinCrest);
    animList.push({ mesh: coinCrest, rotSpeedY: 1.8, bobAmplitude: 0.3, bobSpeed: 2.2, baseY: 14.3 });
  } else if (withCrest === 'four_biomes') {
    const orbColors = ['#ef4444', '#fbbf24', '#34d399', '#f472b6'];
    const orbGroup = new THREE.Group();
    orbGroup.position.set(0, 14.4, 0);
    orbColors.forEach((col, idx) => {
      const a = (idx / 4) * Math.PI * 2;
      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.65, 1),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.0 })
      );
      orb.position.set(Math.cos(a) * 2.1, 0, Math.sin(a) * 2.1);
      orbGroup.add(orb);
    });
    group.add(orbGroup);
    animList.push({ mesh: orbGroup, rotSpeedY: 1.2 });
  }

  // Sprite billboard label
  const sprite = createSecretPortalSpriteLabel(title, subtitle, accentColor);
  sprite.position.set(0, 17.5, 0);
  sprite.scale.set(13, 3.5, 1);
  group.add(sprite);

  return group;
}

/**
 * 1. Builds the "Sala de Portais" inside the Central Sanctuary
 */
export function buildPortalHall3D(): PortalHall3DResult {
  const group = new THREE.Group();
  const animList: AnimatedPortalObject[] = [];
  const [hx, hy, hz] = PORTAL_HALL_CENTER;

  // Grand octagonal marble floor
  const hallPlatform = new THREE.Mesh(
    new THREE.CylinderGeometry(24, 26, 0.8, 8),
    new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.35, metalness: 0.55 })
  );
  hallPlatform.position.set(hx, hy + 0.25, hz);
  hallPlatform.receiveShadow = true;
  group.add(hallPlatform);

  const innerFloor = new THREE.Mesh(
    new THREE.CylinderGeometry(21, 21, 0.85, 8),
    new THREE.MeshStandardMaterial({ color: '#1e1b4b', roughness: 0.25, metalness: 0.4 })
  );
  innerFloor.position.set(hx, hy + 0.3, hz);
  group.add(innerFloor);

  // Glowing floor guide paths from center to each portal
  const pathColors = [
    { pos: [-51, 21] as [number, number], rotY: -0.42, color: '#06b6d4' },
    { pos: [-44, 17] as [number, number], rotY: 0, color: '#c084fc' },
    { pos: [-37, 21] as [number, number], rotY: 0.42, color: '#eab308' }
  ];
  pathColors.forEach(p => {
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.14, 12),
      new THREE.MeshStandardMaterial({ color: p.color, emissive: p.color, emissiveIntensity: 0.9 })
    );
    strip.position.set(p.pos[0], hy + 0.74, p.pos[1]);
    strip.rotation.y = p.rotY;
    group.add(strip);
  });

  // 8 Sanctuary Rune Pillars around perimeter + overhead astral ring
  const pillarMat = new THREE.MeshStandardMaterial({ color: '#312e81', metalness: 0.7, roughness: 0.3 });
  const trimMat = new THREE.MeshStandardMaterial({ color: '#818cf8', emissive: '#6366f1', emissiveIntensity: 0.9 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const px = hx + Math.cos(a) * 21.5;
    const pz = hz + Math.sin(a) * 21.5;
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.0, 14, 6), pillarMat);
    pillar.position.set(px, hy + 7, pz);
    group.add(pillar);

    const cap = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), trimMat);
    cap.position.set(px, hy + 15, pz);
    group.add(cap);
    animList.push({ mesh: cap, rotSpeedY: 1.4 });
  }

  const ceilingHalo = new THREE.Mesh(new THREE.TorusGeometry(21.5, 0.45, 12, 48), trimMat);
  ceilingHalo.rotation.x = Math.PI / 2;
  ceilingHalo.position.set(hx, hy + 14.2, hz);
  group.add(ceilingHalo);

  // Hall main title sign
  const hallTitle = createSecretPortalSpriteLabel(
    '🌀 SALA DE PORTAIS',
    'Diamantes • Moedas • Ilha dos 4 Biomas',
    '#a78bfa'
  );
  hallTitle.position.set(hx, hy + 19.5, hz + 6);
  hallTitle.scale.set(16, 4.2, 1);
  group.add(hallTitle);

  // 3 Distinct Portals inside the Sala de Portais
  const diamondSpec = PORTAL_ZONES.find(p => p.id === 'diamonds_portal')!;
  group.add(
    buildPortalArchway(
      '💎 PORTAL DOS DIAMANTES',
      'Coleta Exclusiva de Diamantes',
      diamondSpec.position,
      diamondSpec.color,
      diamondSpec.accentColor,
      0.45,
      animList,
      'diamond'
    )
  );

  const biomesSpec = PORTAL_ZONES.find(p => p.id === 'biomes_island_portal')!;
  group.add(
    buildPortalArchway(
      '🌌 ILHA DOS 4 BIOMAS',
      'Demónio • Anjo • Alienígena • Floresta Encantada',
      biomesSpec.position,
      biomesSpec.color,
      biomesSpec.accentColor,
      0,
      animList,
      'four_biomes'
    )
  );

  const coinsSpec = PORTAL_ZONES.find(p => p.id === 'coins_portal')!;
  group.add(
    buildPortalArchway(
      '🪙 PORTAL DAS MOEDAS',
      'Coleta Exclusiva de Moedas de Ouro',
      coinsSpec.position,
      coinsSpec.color,
      coinsSpec.accentColor,
      -0.45,
      animList,
      'coin'
    )
  );

  return { group, animList };
}

/**
 * 2. Builds the Diamond Collection Realm ("Vale Cristalino dos Diamantes")
 */
export function buildDiamondCollectionRealm(): CollectionRealm3DResult {
  const group = new THREE.Group();
  const collectibles: CollectibleItem3D[] = [];
  const animList: AnimatedPortalObject[] = [];
  const [cx, cy, cz] = DIAMOND_REALM_CENTER;

  // Floating crystal island ground
  const plateau = new THREE.Mesh(
    new THREE.CylinderGeometry(125, 92, 18, 24),
    new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.55, metalness: 0.3 })
  );
  plateau.position.set(cx, cy - 9, cz);
  plateau.receiveShadow = true;
  group.add(plateau);

  const crystalSurface = new THREE.Mesh(
    new THREE.CylinderGeometry(118, 120, 0.8, 24),
    new THREE.MeshStandardMaterial({ color: '#083344', roughness: 0.28, metalness: 0.5 })
  );
  crystalSurface.position.set(cx, cy - 0.1, cz);
  crystalSurface.receiveShadow = true;
  group.add(crystalSurface);

  // Decorative giant sapphire crystal spires around edge
  const spireMat = new THREE.MeshPhysicalMaterial({
    color: '#22d3ee',
    emissive: '#0891b2',
    emissiveIntensity: 0.65,
    roughness: 0.12,
    metalness: 0.25,
    transparent: true,
    opacity: 0.88
  });
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = 104;
    const h = 16 + (i % 4) * 6;
    const spire = new THREE.Mesh(new THREE.ConeGeometry(4.2, h, 5), spireMat);
    spire.position.set(cx + Math.cos(a) * r, cy + h * 0.45, cz + Math.sin(a) * r);
    spire.rotation.z = (Math.random() - 0.5) * 0.25;
    group.add(spire);
  }

  // Central giant Diamond monument
  const centerPedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(6, 8, 2, 8),
    new THREE.MeshStandardMaterial({ color: '#164e63', metalness: 0.7, roughness: 0.2 })
  );
  centerPedestal.position.set(cx, cy + 1, cz);
  group.add(centerPedestal);

  const monumentGem = new THREE.Mesh(new THREE.OctahedronGeometry(5.5, 0), spireMat);
  monumentGem.position.set(cx, cy + 9.5, cz);
  monumentGem.scale.set(0.8, 1.4, 0.8);
  group.add(monumentGem);
  animList.push({ mesh: monumentGem, rotSpeedY: 0.9, bobAmplitude: 0.8, bobSpeed: 1.5, baseY: cy + 9.5 });

  const realmBanner = createSecretPortalSpriteLabel(
    '💎 VALE DOS DIAMANTES',
    'Passe pelos Diamantes para Coletar (+10 💎)',
    '#22d3ee'
  );
  realmBanner.position.set(cx, cy + 19, cz);
  realmBanner.scale.set(18, 4.6, 1);
  group.add(realmBanner);

  // Return Portal back to Sala de Portais
  const retSpec = PORTAL_ZONES.find(p => p.id === 'return_from_diamonds')!;
  group.add(
    buildPortalArchway(
      '🌀 VOLTAR À SALA DE PORTAIS',
      'Retornar ao Santuário',
      retSpec.position,
      retSpec.color,
      retSpec.accentColor,
      0,
      animList,
      'diamond'
    )
  );

  // 24 Collectible Spinning 3D Diamonds
  const diamondMat = new THREE.MeshPhysicalMaterial({
    color: '#67e8f9',
    emissive: '#06b6d4',
    emissiveIntensity: 0.85,
    roughness: 0.08,
    metalness: 0.3
  });
  const ringHaloMat = new THREE.MeshBasicMaterial({
    color: '#cffafe',
    transparent: true,
    opacity: 0.55,
    side: THREE.DoubleSide
  });

  DIAMOND_REALM_SPAWNS.forEach((spawn, idx) => {
    const itemGroup = new THREE.Group();
    itemGroup.position.set(spawn.position[0], spawn.position[1], spawn.position[2]);

    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(1.45, 0), diamondMat);
    gem.scale.set(0.82, 1.35, 0.82);
    itemGroup.add(gem);

    const halo = new THREE.Mesh(new THREE.RingGeometry(1.6, 2.0, 16), ringHaloMat);
    halo.rotation.x = Math.PI / 2;
    halo.position.y = -1.4;
    itemGroup.add(halo);

    group.add(itemGroup);
    animList.push({
      mesh: itemGroup,
      rotSpeedY: 2.1,
      bobAmplitude: 0.45,
      bobSpeed: 2.5 + (idx % 3) * 0.3,
      baseY: spawn.position[1]
    });

    collectibles.push({
      id: spawn.id,
      kind: 'diamond',
      mesh: itemGroup,
      position: new THREE.Vector3(...spawn.position),
      value: spawn.value,
      collectedAt: 0
    });
  });

  return { group, collectibles, animList };
}

/**
 * 3. Builds the Coin Collection Realm ("Cidadela Dourada das Moedas")
 */
export function buildCoinCollectionRealm(): CollectionRealm3DResult {
  const group = new THREE.Group();
  const collectibles: CollectibleItem3D[] = [];
  const animList: AnimatedPortalObject[] = [];
  const [cx, cy, cz] = COIN_REALM_CENTER;

  // Golden obsidian treasury island
  const plateau = new THREE.Mesh(
    new THREE.CylinderGeometry(125, 92, 18, 24),
    new THREE.MeshStandardMaterial({ color: '#1c1408', roughness: 0.5, metalness: 0.4 })
  );
  plateau.position.set(cx, cy - 9, cz);
  plateau.receiveShadow = true;
  group.add(plateau);

  const goldFloor = new THREE.Mesh(
    new THREE.CylinderGeometry(118, 120, 0.8, 24),
    new THREE.MeshStandardMaterial({ color: '#451a03', roughness: 0.3, metalness: 0.65 })
  );
  goldFloor.position.set(cx, cy - 0.1, cz);
  goldFloor.receiveShadow = true;
  group.add(goldFloor);

  // Decorative golden vault obelisks
  const goldMat = new THREE.MeshStandardMaterial({
    color: '#facc15',
    emissive: '#ca8a04',
    emissiveIntensity: 0.5,
    metalness: 0.92,
    roughness: 0.18
  });
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const r = 104;
    const obelisk = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 3.4, 22, 4), goldMat);
    obelisk.position.set(cx + Math.cos(a) * r, cy + 11, cz + Math.sin(a) * r);
    group.add(obelisk);
  }

  // Central Giant Dragon Coin Monument
  const monumentCoin = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, 1.1, 32), goldMat);
  monumentCoin.rotation.x = Math.PI / 2;
  monumentCoin.position.set(cx, cy + 9.5, cz);
  group.add(monumentCoin);
  animList.push({ mesh: monumentCoin, rotSpeedY: 1.2, bobAmplitude: 0.7, bobSpeed: 1.6, baseY: cy + 9.5 });

  const realmBanner = createSecretPortalSpriteLabel(
    '🪙 CIDADELA DAS MOEDAS',
    'Passe pelas Moedas de Ouro para Coletar (+100 🪙)',
    '#facc15'
  );
  realmBanner.position.set(cx, cy + 19, cz);
  realmBanner.scale.set(18, 4.6, 1);
  group.add(realmBanner);

  // Return Portal
  const retSpec = PORTAL_ZONES.find(p => p.id === 'return_from_coins')!;
  group.add(
    buildPortalArchway(
      '🌀 VOLTAR À SALA DE PORTAIS',
      'Retornar ao Santuário',
      retSpec.position,
      retSpec.color,
      retSpec.accentColor,
      0,
      animList,
      'coin'
    )
  );

  // 24 Collectible Spinning Gold Coins
  const coinMat = new THREE.MeshStandardMaterial({
    color: '#fde047',
    emissive: '#eab308',
    emissiveIntensity: 0.75,
    metalness: 0.95,
    roughness: 0.15
  });
  const coinRimMat = new THREE.MeshBasicMaterial({
    color: '#fef08a',
    transparent: true,
    opacity: 0.5,
    side: THREE.DoubleSide
  });

  COIN_REALM_SPAWNS.forEach((spawn, idx) => {
    const itemGroup = new THREE.Group();
    itemGroup.position.set(spawn.position[0], spawn.position[1], spawn.position[2]);

    const coin = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.34, 24), coinMat);
    coin.rotation.x = Math.PI / 2;
    itemGroup.add(coin);

    const innerRim = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.1, 8, 20), coinMat);
    itemGroup.add(innerRim);

    const groundGlow = new THREE.Mesh(new THREE.RingGeometry(1.6, 2.0, 16), coinRimMat);
    groundGlow.rotation.x = Math.PI / 2;
    groundGlow.position.y = -1.4;
    itemGroup.add(groundGlow);

    group.add(itemGroup);
    animList.push({
      mesh: itemGroup,
      rotSpeedY: 2.4,
      bobAmplitude: 0.45,
      bobSpeed: 2.5 + (idx % 3) * 0.3,
      baseY: spawn.position[1]
    });

    collectibles.push({
      id: spawn.id,
      kind: 'coin',
      mesh: itemGroup,
      position: new THREE.Vector3(...spawn.position),
      value: spawn.value,
      collectedAt: 0
    });
  });

  return { group, collectibles, animList };
}

/**
 * 4. Builds the Grand "Ilha Astral dos 4 Biomas" (Demónio, Anjo, Alienígena, Floresta Encantada)
 */
export function buildFourBiomesIslandRealm(): FourBiomesIsland3DResult {
  const group = new THREE.Group();
  const animList: AnimatedPortalObject[] = [];
  const [ix, iy, iz] = FOUR_BIOMES_ISLAND_CENTER;

  // Main floating base island (radius 265m)
  const baseRock = new THREE.Mesh(
    new THREE.CylinderGeometry(265, 195, 24, 32),
    new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.72, metalness: 0.25 })
  );
  baseRock.position.set(ix, iy - 12, iz);
  baseRock.receiveShadow = true;
  group.add(baseRock);

  const mainFloor = new THREE.Mesh(
    new THREE.CylinderGeometry(255, 260, 0.9, 32),
    new THREE.MeshStandardMaterial({ color: '#1e1b2e', roughness: 0.55 })
  );
  mainFloor.position.set(ix, iy - 0.1, iz);
  mainFloor.receiveShadow = true;
  group.add(mainFloor);

  // Return Portal at Island Center
  const retSpec = PORTAL_ZONES.find(p => p.id === 'return_from_biomes')!;
  group.add(
    buildPortalArchway(
      '🌀 VOLTAR À SALA DE PORTAIS',
      'Retornar ao Santuário Principal',
      retSpec.position,
      retSpec.color,
      retSpec.accentColor,
      0,
      animList,
      'four_biomes'
    )
  );

  // Quadrant Biome Zones
  FOUR_BIOME_LANDMARKS.forEach(bm => {
    const [bx, by, bz] = bm.position;

    // Biome themed floor pad
    const padColor =
      bm.id === 'demonio'
        ? '#450a0a'
        : bm.id === 'anjo'
        ? '#f8fafc'
        : bm.id === 'alienigena'
        ? '#1e1b4b'
        : '#064e3b';

    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(82, 86, 0.9, 24),
      new THREE.MeshStandardMaterial({ color: padColor, roughness: 0.45, metalness: bm.id === 'anjo' ? 0.4 : 0.2 })
    );
    pad.position.set(bx, by + 0.15, bz);
    pad.receiveShadow = true;
    group.add(pad);

    // Biome Signpost
    const sign = createSecretPortalSpriteLabel(bm.name.toUpperCase(), bm.subtitle, bm.color);
    sign.position.set(bx, by + 22, bz);
    sign.scale.set(17, 4.4, 1);
    group.add(sign);

    if (bm.id === 'demonio') {
      // Infernal Obsidian Spires & Magma Pool
      const lavaPool = new THREE.Mesh(
        new THREE.CircleGeometry(24, 24),
        new THREE.MeshBasicMaterial({ color: '#dc2626' })
      );
      lavaPool.rotation.x = -Math.PI / 2;
      lavaPool.position.set(bx, by + 0.7, bz);
      group.add(lavaPool);

      const spireMat = new THREE.MeshStandardMaterial({
        color: '#180509',
        emissive: '#ef4444',
        emissiveIntensity: 0.55,
        roughness: 0.4
      });
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const h = 18 + (i % 3) * 8;
        const spire = new THREE.Mesh(new THREE.ConeGeometry(4.5, h, 5), spireMat);
        spire.position.set(bx + Math.cos(a) * 44, by + h * 0.5, bz + Math.sin(a) * 44);
        group.add(spire);
      }
    } else if (bm.id === 'anjo') {
      // Celestial White/Gold Colonnade + Rotating Floating Halos
      const marbleMat = new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.25, metalness: 0.3 });
      const haloMat = new THREE.MeshStandardMaterial({
        color: '#fbbf24',
        emissive: '#f59e0b',
        emissiveIntensity: 0.9,
        metalness: 0.85
      });
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const col = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.0, 20, 12), marbleMat);
        col.position.set(bx + Math.cos(a) * 42, by + 10, bz + Math.sin(a) * 42);
        group.add(col);
      }
      const skyHalo = new THREE.Mesh(new THREE.TorusGeometry(26, 0.9, 12, 48), haloMat);
      skyHalo.rotation.x = Math.PI / 2;
      skyHalo.position.set(bx, by + 28, bz);
      group.add(skyHalo);
      animList.push({ mesh: skyHalo, rotSpeedZ: 0.5 });
    } else if (bm.id === 'alienigena') {
      // Hovering UFO Saucer Ring + Neon Green Plasma Monoliths
      const ufoMat = new THREE.MeshStandardMaterial({
        color: '#312e81',
        emissive: '#34d399',
        emissiveIntensity: 0.8,
        metalness: 0.85,
        roughness: 0.2
      });
      const saucer = new THREE.Mesh(new THREE.TorusGeometry(18, 2.8, 12, 32), ufoMat);
      saucer.rotation.x = Math.PI / 2;
      saucer.position.set(bx, by + 30, bz);
      group.add(saucer);
      animList.push({ mesh: saucer, rotSpeedZ: 1.1, bobAmplitude: 1.5, bobSpeed: 1.5, baseY: by + 30 });

      const podMat = new THREE.MeshStandardMaterial({
        color: '#10b981',
        emissive: '#34d399',
        emissiveIntensity: 1.0
      });
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const mono = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.5, 16, 6), podMat);
        mono.position.set(bx + Math.cos(a) * 42, by + 8, bz + Math.sin(a) * 42);
        group.add(mono);
      }
    } else if (bm.id === 'floresta_encantada') {
      // Enchanted Glowing Fairy Trees & Giant Bioluminescent Mushrooms
      const trunkMat = new THREE.MeshStandardMaterial({ color: '#3b0764', roughness: 0.7 });
      const canopyMat = new THREE.MeshStandardMaterial({
        color: '#ec4899',
        emissive: '#f472b6',
        emissiveIntensity: 0.75,
        roughness: 0.35
      });
      const tealCanopyMat = new THREE.MeshStandardMaterial({
        color: '#34d399',
        emissive: '#10b981',
        emissiveIntensity: 0.7,
        roughness: 0.35
      });
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const r = 34 + (i % 2) * 18;
        const tx = bx + Math.cos(a) * r;
        const tz = bz + Math.sin(a) * r;
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 2.0, 14, 7), trunkMat);
        trunk.position.set(tx, by + 7, tz);
        group.add(trunk);

        const canopy = new THREE.Mesh(
          new THREE.DodecahedronGeometry(6.2, 1),
          i % 2 === 0 ? canopyMat : tealCanopyMat
        );
        canopy.position.set(tx, by + 16, tz);
        group.add(canopy);
      }
    }
  });

  return { group, animList };
}
