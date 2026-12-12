export interface PortalZoneSpec {
  id: 'diamonds_portal' | 'coins_portal' | 'biomes_island_portal' | 'return_from_diamonds' | 'return_from_coins' | 'return_from_biomes';
  name: string;
  subtitle: string;
  position: [number, number, number];
  destination: [number, number, number];
  destinationLabel: string;
  color: string;
  accentColor: string;
  triggerRadius: number;
}

export interface CollectibleSpawn {
  id: string;
  kind: 'diamond' | 'coin';
  position: [number, number, number];
  value: number;
}

export const PORTAL_HALL_CENTER: [number, number, number] = [-44, 2.5, 24];
export const PORTAL_HALL_RETURN_LANDING: [number, number, number] = [-44, 3.8, 38];

export const DIAMOND_REALM_CENTER: [number, number, number] = [-3200, 135, -3200];
export const COIN_REALM_CENTER: [number, number, number] = [3600, 135, -2800];
export const FOUR_BIOMES_ISLAND_CENTER: [number, number, number] = [-3200, 145, 3200];

export const PORTAL_ZONES: PortalZoneSpec[] = [
  {
    id: 'diamonds_portal',
    name: 'Portal dos Diamantes',
    subtitle: 'Coleta Exclusiva de Diamantes (💎)',
    position: [-58, 2.5, 18],
    destination: [-3200, 136.8, -3242],
    destinationLabel: 'Vale Cristalino dos Diamantes',
    color: '#06b6d4',
    accentColor: '#67e8f9',
    triggerRadius: 5.2
  },
  {
    id: 'biomes_island_portal',
    name: 'Portal Ilha dos 4 Biomas',
    subtitle: 'Demónio • Anjo • Alienígena • Floresta Encantada',
    position: [-44, 2.5, 10],
    destination: [-3200, 146.8, 3228],
    destinationLabel: 'Ilha Astral dos 4 Biomas',
    color: '#c084fc',
    accentColor: '#f472b6',
    triggerRadius: 5.8
  },
  {
    id: 'coins_portal',
    name: 'Portal das Moedas',
    subtitle: 'Coleta Exclusiva de Moedas de Ouro (🪙)',
    position: [-30, 2.5, 18],
    destination: [3600, 136.8, -2842],
    destinationLabel: 'Cidadela Dourada das Moedas',
    color: '#eab308',
    accentColor: '#fef08a',
    triggerRadius: 5.2
  },
  {
    id: 'return_from_diamonds',
    name: 'Retornar à Sala de Portais',
    subtitle: 'Voltar ao Santuário Principal',
    position: [-3200, 135, -3258],
    destination: PORTAL_HALL_RETURN_LANDING,
    destinationLabel: 'Sala de Portais',
    color: '#38bdf8',
    accentColor: '#e0f2fe',
    triggerRadius: 5.5
  },
  {
    id: 'return_from_coins',
    name: 'Retornar à Sala de Portais',
    subtitle: 'Voltar ao Santuário Principal',
    position: [3600, 135, -2858],
    destination: PORTAL_HALL_RETURN_LANDING,
    destinationLabel: 'Sala de Portais',
    color: '#facc15',
    accentColor: '#fef9c3',
    triggerRadius: 5.5
  },
  {
    id: 'return_from_biomes',
    name: 'Retornar à Sala de Portais',
    subtitle: 'Voltar ao Santuário Principal',
    position: [-3200, 145, 3200],
    destination: PORTAL_HALL_RETURN_LANDING,
    destinationLabel: 'Sala de Portais',
    color: '#c084fc',
    accentColor: '#f9a8d4',
    triggerRadius: 6.0
  }
];

function createRingCollectibles(
  prefix: string,
  kind: 'diamond' | 'coin',
  cx: number,
  y: number,
  cz: number,
  value: number
): CollectibleSpawn[] {
  const items: CollectibleSpawn[] = [];
  // Inner ring (8 items), outer ring (16 items) -> 24 items total
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const radius = 26;
    items.push({
      id: `${prefix}_inner_${i}`,
      kind,
      position: [
        Math.round((cx + Math.cos(angle) * radius) * 10) / 10,
        y + 2.1,
        Math.round((cz + Math.sin(angle) * radius) * 10) / 10
      ],
      value
    });
  }
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2 + 0.18;
    const radius = 64 + (i % 2) * 18;
    items.push({
      id: `${prefix}_outer_${i}`,
      kind,
      position: [
        Math.round((cx + Math.cos(angle) * radius) * 10) / 10,
        y + 2.3,
        Math.round((cz + Math.sin(angle) * radius) * 10) / 10
      ],
      value
    });
  }
  return items;
}

export const DIAMOND_REALM_SPAWNS: CollectibleSpawn[] = createRingCollectibles(
  'diamond',
  'diamond',
  DIAMOND_REALM_CENTER[0],
  DIAMOND_REALM_CENTER[1],
  DIAMOND_REALM_CENTER[2],
  10
);

export const COIN_REALM_SPAWNS: CollectibleSpawn[] = createRingCollectibles(
  'coin',
  'coin',
  COIN_REALM_CENTER[0],
  COIN_REALM_CENTER[1],
  COIN_REALM_CENTER[2],
  100
);

export const FOUR_BIOME_LANDMARKS = [
  {
    id: 'demonio' as const,
    name: 'Bioma Demónio',
    subtitle: 'Eternos & Divinos do Mal',
    position: [-3310, 145, 3120] as [number, number, number],
    color: '#ef4444'
  },
  {
    id: 'anjo' as const,
    name: 'Bioma Anjo',
    subtitle: 'Eternos & Divinos do Bem',
    position: [-3090, 145, 3120] as [number, number, number],
    color: '#fbbf24'
  },
  {
    id: 'alienigena' as const,
    name: 'Bioma Alienígena',
    subtitle: 'Dragões Croma & Exclusivos',
    position: [-3310, 145, 3280] as [number, number, number],
    color: '#34d399'
  },
  {
    id: 'floresta_encantada' as const,
    name: 'Floresta Encantada',
    subtitle: 'Fadas, Heróicos & Croma',
    position: [-3090, 145, 3280] as [number, number, number],
    color: '#f472b6'
  }
];
