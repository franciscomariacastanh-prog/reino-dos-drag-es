import { Dragon, DragonSkill, Egg } from '../types';
import { ALL_ARMORS } from './armors';

export const STARTER_MAGMA_TITAN: Dragon = {
  id: 'dragon_magma_titan_initial',
  name: 'Ignis, o Titã de Magma',
  species: 'Colosso Vulcânico Ancestral',
  element: 'magma',
  rarity: 'tita',
  level: 100, // Começamos com um dragão de magma nível Titã permanente!
  maxLevel: 100,
  xp: 0,
  xpToNext: 0,
  hp: 4800,
  maxHp: 4800,
  atk: 520,
  def: 420,
  spd: 310,
  isTitanPermanent: true, // Permanente - nunca pode ser perdido
  title: 'Lorde do Núcleo da Terra',
  description: 'O dragão titânico supremo nascido nas entranhas do primeiro vulcão do mundo. Seu coração pulsa com lava a milhares de graus e suas escamas são impenetráveis.',
  discoveredAt: 'Guardião Inicial Permanente',
  visual: {
    primaryColor: '#ef4444', // Red-500
    secondaryColor: '#f97316', // Orange-500
    glowColor: '#fbbf24', // Amber-400
    hornStyle: 'titan-crown',
    wingStyle: 'draconic-fire',
    auraType: 'flames',
    skinStyle: 'obsidian-crag-scales'
  },
  skills: [
    {
      id: 'skill_magma_1',
      name: 'Mordida Incandescente',
      element: 'magma',
      power: 85,
      cooldown: 0,
      currentCooldown: 0,
      type: 'attack',
      description: 'Cravas dentes em brasa que inflamam a couraça inimiga.',
      particleEffect: 'flame-slash'
    },
    {
      id: 'skill_magma_2',
      name: 'Erupção Piroclástica',
      element: 'magma',
      power: 140,
      cooldown: 2,
      currentCooldown: 0,
      type: 'special',
      description: 'Lança um jato violento de magma borbulhante e cinzas vulcânicas cortantes.',
      particleEffect: 'volcano-burst'
    },
    {
      id: 'skill_magma_3',
      name: 'Bastião de Obsidiana',
      element: 'magma',
      power: 60,
      cooldown: 3,
      currentCooldown: 0,
      type: 'defense',
      description: 'Cria uma muralha de basalto fundido que concede escudo e reflete 30% do dano recebido.',
      particleEffect: 'shield-flame'
    },
    {
      id: 'skill_magma_4',
      name: 'Cataclismo do Titã',
      element: 'magma',
      power: 280,
      cooldown: 4,
      currentCooldown: 0,
      type: 'ultimate',
      description: 'Habilidade Suprema: Desperta toda a fúria do manto terrestre gerando terremoto de fogo e chuva de meteoros.',
      particleEffect: 'meteor-storm'
    }
  ],
  equippedArmor: {
    elmo: ALL_ARMORS.find(a => a.id === 'armor_magma_helm_1'),
    peitoral: ALL_ARMORS.find(a => a.id === 'armor_magma_chest_1'),
    asas: ALL_ARMORS.find(a => a.id === 'armor_magma_wings_1'),
    garras: ALL_ARMORS.find(a => a.id === 'armor_magma_claws_1')
  }
};

// Modelos de dragões que podem nascer dos ovos dos biomas
export const DRAGON_SPECIES_POOL = [
  // ================= ROBÓTICO (OS MELHORES NINHOS) =================
  {
    species: 'Mecha-Draco Cyber-Apex X-900',
    name: 'Cyber-Apex X-900',
    element: 'robotico' as const,
    rarity: 'tita' as const,
    title: 'Soberano Cibernético do Futuro',
    description: 'Chocado a partir do ninho de elite da Metrópole Cibernética. Equipado com micro-reator de plasma e blindagem nanotecnológica suprema.',
    baseHp: 4400,
    baseAtk: 490,
    baseDef: 450,
    baseSpd: 360,
    visual: {
      primaryColor: '#06b6d4', // Cyan-500
      secondaryColor: '#3b82f6', // Blue-500
      glowColor: '#a855f7', // Purple-500
      hornStyle: 'cyber-antennas' as const,
      wingStyle: 'mecha-jets' as const,
      auraType: 'plasma' as const
    },
    skills: [
      { id: 'rs1', name: 'Laser de Fótons', element: 'robotico' as const, power: 90, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Disparo de feixes de laser contínuos.', particleEffect: 'laser-beam' },
      { id: 'rs2', name: 'Canhão de Plasma Dual', element: 'robotico' as const, power: 155, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Descarga devastadora de esferas de plasma elétrico.', particleEffect: 'plasma-blast' },
      { id: 'rs3', name: 'Barreira Nano-Magnética', element: 'robotico' as const, power: 75, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Campo de força de partículas que anula projéteis.', particleEffect: 'cyber-shield' },
      { id: 'rs4', name: 'Protocolo Extermínio Orbital', element: 'robotico' as const, power: 295, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Chama bombardeio iônico de satélite em órbita com dano supremo.', particleEffect: 'orbital-strike' }
    ]
  },
  {
    species: 'Androide Dracônico Sentinel-V',
    name: 'Sentinel-V',
    element: 'robotico' as const,
    rarity: 'mitico' as const,
    title: 'Sentinela Autônomo de Alta Liga',
    description: 'Um dragão de aço reforçado com inteligência quântica e asas propulsionadas por jatos.',
    baseHp: 3800,
    baseAtk: 410,
    baseDef: 390,
    baseSpd: 330,
    visual: {
      primaryColor: '#64748b',
      secondaryColor: '#0ea5e9',
      glowColor: '#38bdf8',
      hornStyle: 'cyber-antennas' as const,
      wingStyle: 'mecha-jets' as const,
      auraType: 'plasma' as const
    },
    skills: [
      { id: 'rs2_1', name: 'Corte Metálico', element: 'robotico' as const, power: 75, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Golpe com garras de tungstênio.', particleEffect: 'metal-slash' },
      { id: 'rs2_2', name: 'Sobrecarga Voltaica', element: 'robotico' as const, power: 130, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Explosão elétrica de alta voltagem.', particleEffect: 'electric-burst' },
      { id: 'rs2_3', name: 'Escudo Anti-Pulso', element: 'robotico' as const, power: 50, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Reforça as placas de armadura.', particleEffect: 'shield' },
      { id: 'rs2_4', name: 'Hiper-Raio Laser', element: 'robotico' as const, power: 240, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Feixe concentrado com perfuração total de armadura.', particleEffect: 'hyper-beam' }
    ]
  },

  // ================= AQUÁTICO =================
  {
    species: 'Leviatã das Fossas Abissais',
    name: 'Thalassor',
    element: 'aquatico' as const,
    rarity: 'mitico' as const,
    title: 'Senhor dos Mares Negros',
    description: 'Habitante das profundezas oceânicas onde a luz nunca chega. Domina correntes titânicas e maremotos.',
    baseHp: 3900,
    baseAtk: 380,
    baseDef: 360,
    baseSpd: 290,
    visual: {
      primaryColor: '#0284c7',
      secondaryColor: '#06b6d4',
      glowColor: '#67e8f9',
      hornStyle: 'coral' as const,
      wingStyle: 'fin-wings' as const,
      auraType: 'tides' as const
    },
    skills: [
      { id: 'as1', name: 'Jato de Pressão Abissal', element: 'aquatico' as const, power: 80, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Água em alta pressão cortante.', particleEffect: 'water-cut' },
      { id: 'as2', name: 'Vórtice Oceânico', element: 'aquatico' as const, power: 135, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Prende o oponente em um redemoinho esmagador.', particleEffect: 'vortex' },
      { id: 'as3', name: 'Casulo de Correntes', element: 'aquatico' as const, power: 65, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Cura e reduz danos usando marés vivas.', particleEffect: 'water-shield' },
      { id: 'as4', name: 'Dilúvio do Tsunami Titânico', element: 'aquatico' as const, power: 260, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Invoca uma onda monumental que arrasta tudo.', particleEffect: 'tsunami' }
    ]
  },

  // ================= FLORESTA =================
  {
    species: 'Draco da Seiva Primordial',
    name: 'Sylvanus',
    element: 'floresta' as const,
    rarity: 'lendario' as const,
    title: 'Guardião dos Bosques Esmeralda',
    description: 'Nascido da madeira sagrada da floresta primordial. Suas escamas são cascas inquebráveis e suas asas folhas mágicas.',
    baseHp: 3600,
    baseAtk: 350,
    baseDef: 370,
    baseSpd: 270,
    visual: {
      primaryColor: '#16a34a',
      secondaryColor: '#22c55e',
      glowColor: '#86efac',
      hornStyle: 'branching' as const,
      wingStyle: 'feathered' as const,
      auraType: 'spores' as const
    },
    skills: [
      { id: 'fs1', name: 'Chicote de Vinhas', element: 'floresta' as const, power: 75, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Golpeia com espinhos vegetais.', particleEffect: 'vine-slash' },
      { id: 'fs2', name: 'Fúria dos Espinhos', element: 'floresta' as const, power: 125, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Saraivada de estacas de madeira afiada.', particleEffect: 'thorn-barrage' },
      { id: 'fs3', name: 'Regeneração Clorofiliana', element: 'floresta' as const, power: 80, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Cura expressiva absorvendo luz.', particleEffect: 'nature-heal' },
      { id: 'fs4', name: 'Ira da Floresta Ancestral', element: 'floresta' as const, power: 235, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Raízes gigantescas brotam do chão esmagando o inimigo.', particleEffect: 'earth-roots' }
    ]
  },

  // ================= NEVE =================
  {
    species: 'Glacius do Zero Absoluto',
    name: 'Glacius',
    element: 'neve' as const,
    rarity: 'lendario' as const,
    title: 'Emperador dos Picos Congelados',
    description: 'Suas asas esculpidas em gelo eterno desprendem cristais afiados. Sua presença congela rios instantaneamente.',
    baseHp: 3500,
    baseAtk: 370,
    baseDef: 350,
    baseSpd: 310,
    visual: {
      primaryColor: '#38bdf8',
      secondaryColor: '#e0f2fe',
      glowColor: '#bae6fd',
      hornStyle: 'crystal-spikes' as const,
      wingStyle: 'crystalline' as const,
      auraType: 'blizzard' as const
    },
    skills: [
      { id: 'ss1', name: 'Garras de Gelo Afiado', element: 'neve' as const, power: 78, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Corte gélido que reduz velocidade inimiga.', particleEffect: 'ice-claw' },
      { id: 'ss2', name: 'Lança Glacial Perfurante', element: 'neve' as const, power: 130, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Dispara estalactites densas.', particleEffect: 'ice-spear' },
      { id: 'ss3', name: 'Armadura de Cristal Congelado', element: 'neve' as const, power: 65, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Reveste o corpo com camada de gelo defensiva.', particleEffect: 'ice-armor' },
      { id: 'ss4', name: 'Nevasca do Zero Absoluto', element: 'neve' as const, power: 245, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Queda drástica de temperatura que congela e estilhaça.', particleEffect: 'absolute-zero' }
    ]
  },

  // ================= PÂNTANO =================
  {
    species: 'Basilisco das Brumas Fétidas',
    name: 'Noxious',
    element: 'pantano' as const,
    rarity: 'epico' as const,
    title: 'Terror dos Mangues Venenosos',
    description: 'Serpe alada envolta em névoa tóxica escura. Suas presas gotejam veneno capaz de corroer rochas.',
    baseHp: 3400,
    baseAtk: 360,
    baseDef: 320,
    baseSpd: 300,
    visual: {
      primaryColor: '#84cc16',
      secondaryColor: '#4d7c0f',
      glowColor: '#a3e635',
      hornStyle: 'curved' as const,
      wingStyle: 'leather' as const,
      auraType: 'toxic' as const
    },
    skills: [
      { id: 'sw1', name: 'Mordida Envenenada', element: 'pantano' as const, power: 72, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Inocula toxinas que queimam por turnos.', particleEffect: 'poison-bite' },
      { id: 'sw2', name: 'Nuvem de Miasma Corrosiva', element: 'pantano' as const, power: 120, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Fumaça púrpura corrosiva que enfraquece a defesa.', particleEffect: 'miasma-cloud' },
      { id: 'sw3', name: 'Camufalgem de Lodo', element: 'pantano' as const, power: 55, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Esconde-se no pântano, aumentando esquiva.', particleEffect: 'swamp-stealth' },
      { id: 'sw4', name: 'Peste Negra do Pântano', element: 'pantano' as const, power: 220, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Onda letal de vapores venenosos que consome a vitalidade.', particleEffect: 'toxic-plague' }
    ]
  },

  // ================= PLANÍCIE =================
  {
    species: 'Zephyrus dos Ventos Galopantes',
    name: 'Zephyrus',
    element: 'planicie' as const,
    rarity: 'epico' as const,
    title: 'Guardião Alado das Estepes Douradas',
    description: 'O mais ágil entre os dragões alados. Seus voos rasantes sobre as planícies criam tornados de poeira dourada.',
    baseHp: 3300,
    baseAtk: 365,
    baseDef: 310,
    baseSpd: 380,
    visual: {
      primaryColor: '#eab308',
      secondaryColor: '#fef08a',
      glowColor: '#facc15',
      hornStyle: 'curved' as const,
      wingStyle: 'feathered' as const,
      auraType: 'wind' as const
    },
    skills: [
      { id: 'pl1', name: 'Golpe de Asa Cortante', element: 'planicie' as const, power: 76, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Dispara lâminas de vento sônico.', particleEffect: 'wind-blade' },
      { id: 'pl2', name: 'Tufão Dourado', element: 'planicie' as const, power: 128, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Redemoinho veloz que desorienta o inimigo.', particleEffect: 'tornado' },
      { id: 'pl3', name: 'Vento de Cauda Acelerador', element: 'planicie' as const, power: 50, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Aumenta a velocidade e reflexos em 40%.', particleEffect: 'tailwind' },
      { id: 'pl4', name: 'Tempestade dos Quatro Ventos', element: 'planicie' as const, power: 225, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Converge correntes de tempestade desferindo múltiplos impactos sonoros.', particleEffect: 'storm-cyclone' }
    ]
  },

  // ================= VILA ANCESTRAL (EXCLUSIVO ILHA SECRETA) =================
  {
    species: 'Colosso Místico da Vila Ancestral',
    name: 'Chronos',
    element: 'ancestral' as const,
    rarity: 'tita' as const,
    title: 'Soberano Primordial da Ilha Secreta',
    description: 'Habitante lendário das ruínas sagradas da Vila Ancestral. Canaliza runas do alvorecer do mundo e seu rugido reverbera através do tempo.',
    baseHp: 4700,
    baseAtk: 495,
    baseDef: 450,
    baseSpd: 360,
    visual: {
      primaryColor: '#fef3c7',
      secondaryColor: '#f59e0b',
      glowColor: '#fbbf24',
      hornStyle: 'branching' as const,
      wingStyle: 'feathered' as const,
      auraType: 'wind' as const
    },
    skills: [
      { id: 'anc1', name: 'Golpe de Runa Primordial', element: 'ancestral' as const, power: 88, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Lança estilhaços de relíquias rúnicas sagradas.', particleEffect: 'rune-strike' },
      { id: 'anc2', name: 'Feixe Celestial da Vila Ancestral', element: 'ancestral' as const, power: 145, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Dispara um pilar dourado de energia ancestral.', particleEffect: 'solar-beam' },
      { id: 'anc3', name: 'Égide dos Mil Milênios', element: 'ancestral' as const, power: 75, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Barreira impenetrável erguida pelos espíritos antigos.', particleEffect: 'ancient-barrier' },
      { id: 'anc4', name: 'Julgamento dos Deuses Ancestrais', element: 'ancestral' as const, power: 260, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Onda cósmica devastadora que purifica o campo de batalha.', particleEffect: 'cosmic-judgment' }
    ]
  },

  // ================= BIOMA NEGRO (EXCLUSIVO ILHA SECRETA) =================
  {
    species: 'Dragão do Abismo das Trevas',
    name: 'Nyx',
    element: 'negro' as const,
    rarity: 'tita' as const,
    title: 'Lorde do Eclipse do Bioma Negro',
    description: 'Nascido da matéria escura mais densa do Bioma Negro na Ilha Secreta. Suas asas devoram raios de luz e seu sopro oblitera os adversários no vácuo.',
    baseHp: 4800,
    baseAtk: 515,
    baseDef: 435,
    baseSpd: 375,
    visual: {
      primaryColor: '#0a0910',
      secondaryColor: '#581c87',
      glowColor: '#c084fc',
      hornStyle: 'curved' as const,
      wingStyle: 'draconic-fire' as const,
      auraType: 'plasma' as const
    },
    skills: [
      { id: 'neg1', name: 'Garras do Vazio Negro', element: 'negro' as const, power: 92, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Talho de pura matéria escura que ignora parte da armadura.', particleEffect: 'dark-claw' },
      { id: 'neg2', name: 'Chamas Obscuras Devoradoras', element: 'negro' as const, power: 150, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Fogo negro e púrpura que incinera almas.', particleEffect: 'black-fire' },
      { id: 'neg3', name: 'Manto da Escuridão Absoluta', element: 'negro' as const, power: 70, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Dissolve o dragão nas sombras aumentando esquiva e defesas.', particleEffect: 'void-cloak' },
      { id: 'neg4', name: 'Singularidade de Buraco Negro', element: 'negro' as const, power: 275, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Abre um vórtice gravitacional que colapsa os inimigos no vazio.', particleEffect: 'black-hole' }
    ]
  },

  // ================= DRAGÕES CROMA (MUDAM DE COR DINAMICAMENTE) =================
  {
    species: 'Dragão Croma Prismático Galáctico',
    name: 'Prisma-Nova Cromático',
    element: 'alienigena' as const,
    rarity: 'exclusivo' as const,
    isChroma: true,
    alignment: 'neutro' as const,
    title: '🌈 Croma Mutante Exclusivo',
    description: 'Dragão Croma exclusivo nascido no coração do Bioma Alienígena. Suas escamas mudam de cor continuamente em tempo real por todo o arco-íris.',
    baseHp: 5600,
    baseAtk: 610,
    baseDef: 540,
    baseSpd: 480,
    visual: {
      primaryColor: '#7c3aed',
      secondaryColor: '#06b6d4',
      glowColor: '#f472b6',
      hornStyle: 'crystal-spikes' as const,
      wingStyle: 'crystalline' as const,
      auraType: 'plasma' as const,
      skinStyle: 'chroma-prismatic-shift' as const,
      isChroma: true
    },
    skills: [
      { id: 'chr1', name: 'Mordida Prismática Croma', element: 'alienigena' as const, power: 110, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Ataque iridescente que muda de frequência cromática.', particleEffect: 'plasma-blast' },
      { id: 'chr2', name: 'Raio Arco-Íris Estelar', element: 'alienigena' as const, power: 185, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Feixe multifrequência capaz de perfurar qualquer escudo.', particleEffect: 'hyper-beam' },
      { id: 'chr3', name: 'Espelho Cromático', element: 'alienigena' as const, power: 90, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Refrata ataques em luz colorida reduzindo o dano recebido.', particleEffect: 'cyber-shield' },
      { id: 'chr4', name: 'Supernova Croma Suprema', element: 'alienigena' as const, power: 340, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Explosão de luz cromática total que atinge todos os espectros.', particleEffect: 'orbital-strike' }
    ]
  },
  {
    species: 'Dragão Croma Feérico Encantado',
    name: 'Iris-Fey Cromático',
    element: 'floresta_encantada' as const,
    rarity: 'mitico' as const,
    isChroma: true,
    alignment: 'bem' as const,
    title: '🌈 Croma Mítico da Floresta Encantada',
    description: 'Espírito dracônico encantado cujas asas de fada mudam de cor a cada batida, espalhando pólen mágico pelo bosque.',
    baseHp: 4900,
    baseAtk: 530,
    baseDef: 510,
    baseSpd: 455,
    visual: {
      primaryColor: '#059669',
      secondaryColor: '#ec4899',
      glowColor: '#a7f3d0',
      hornStyle: 'branching' as const,
      wingStyle: 'feathered' as const,
      auraType: 'spores' as const,
      skinStyle: 'chroma-prismatic-shift' as const,
      isChroma: true
    },
    skills: [
      { id: 'chrf1', name: 'Chicote Feérico Croma', element: 'floresta_encantada' as const, power: 98, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Pólen cintilante que explode ao contato.', particleEffect: 'vine-slash' },
      { id: 'chrf2', name: 'Vórtice das Fadas Cromáticas', element: 'floresta_encantada' as const, power: 165, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Dança de luzes mágicas arco-íris.', particleEffect: 'tornado' },
      { id: 'chrf3', name: 'Bênção Encantada Croma', element: 'floresta_encantada' as const, power: 95, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Regenera HP e envolve o corpo em aura colorida.', particleEffect: 'nature-heal' },
      { id: 'chrf4', name: 'Aurora Primordial das Fadas', element: 'floresta_encantada' as const, power: 300, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Tempestade encantada multicolorida.', particleEffect: 'cosmic-judgment' }
    ]
  },
  {
    species: 'Dragão Croma Celestial',
    name: 'Spectrum Celestial',
    element: 'anjo' as const,
    rarity: 'lendario' as const,
    isChroma: true,
    alignment: 'bem' as const,
    title: '🌈 Croma Lendário Angelical',
    description: 'Anjo prismático cujas escamas brilham em todas as cores da aurora celestial.',
    baseHp: 4600,
    baseAtk: 510,
    baseDef: 495,
    baseSpd: 440,
    visual: {
      primaryColor: '#e2e8f0',
      secondaryColor: '#fbbf24',
      glowColor: '#38bdf8',
      hornStyle: 'titan-crown' as const,
      wingStyle: 'feathered' as const,
      auraType: 'wind' as const,
      skinStyle: 'chroma-prismatic-shift' as const,
      isChroma: true
    },
    skills: [
      { id: 'chra1', name: 'Lâmina da Aurora Croma', element: 'anjo' as const, power: 95, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Corte de luz refratada.', particleEffect: 'solar-beam' },
      { id: 'chra2', name: 'Canto do Arco Celeste', element: 'anjo' as const, power: 160, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Raios dourados e violetas do céu.', particleEffect: 'plasma-blast' },
      { id: 'chra3', name: 'Asas Prismáticas Guardiãs', element: 'anjo' as const, power: 85, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Escudo de luz celestial.', particleEffect: 'ancient-barrier' },
      { id: 'chra4', name: 'Julgamento do Prisma Sagrado', element: 'anjo' as const, power: 295, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Coluna de luz cromática celestial.', particleEffect: 'cosmic-judgment' }
    ]
  },

  // ================= BIOMA DEMÓNIO (ETERNOS DO MAL, DIVINOS DO MAL, HERÓICOS) =================
  {
    species: 'Divindade Suprema do Abismo Infernal',
    name: 'Belial, Divino do Mal',
    element: 'demonio' as const,
    rarity: 'divino_mal' as const,
    alignment: 'mal' as const,
    title: '🔱 Divino do Mal Supremo',
    description: 'Entidade demoníaca de grau Divino do Mal. Governa o Bioma Demónio com fogo abissal e chamas escarlates eternas.',
    baseHp: 6400,
    baseAtk: 680,
    baseDef: 590,
    baseSpd: 495,
    visual: {
      primaryColor: '#120307',
      secondaryColor: '#dc2626',
      glowColor: '#ef4444',
      hornStyle: 'titan-crown' as const,
      wingStyle: 'draconic-fire' as const,
      auraType: 'flames' as const,
      skinStyle: 'demon-abyss-hellfire' as const
    },
    skills: [
      { id: 'dem1', name: 'Garra Profana Divina', element: 'demonio' as const, power: 120, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Corte demoníaco de poder divino maligno.', particleEffect: 'black-fire' },
      { id: 'dem2', name: 'Inferno do Abismo Eterno', element: 'demonio' as const, power: 200, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Erupção de chamas vermelhas do submundo.', particleEffect: 'volcano-burst' },
      { id: 'dem3', name: 'Pacto das Sombras Divinas', element: 'demonio' as const, power: 95, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Aura maligna que absorve impacto.', particleEffect: 'void-cloak' },
      { id: 'dem4', name: 'Apocalipse do Divino do Mal', element: 'demonio' as const, power: 375, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Suprema chuva de fogo demoníaco divino.', particleEffect: 'meteor-storm' }
    ]
  },
  {
    species: 'Lorde Eterno das Chamas Negras',
    name: 'Malakor, Eterno do Mal',
    element: 'demonio' as const,
    rarity: 'eterno_mal' as const,
    alignment: 'mal' as const,
    title: '♾️ Eterno do Mal Imortal',
    description: 'Um dos Dragões Eternos do Mal que existem desde antes da criação dos mundos. Implacável em combate.',
    baseHp: 6000,
    baseAtk: 640,
    baseDef: 570,
    baseSpd: 470,
    visual: {
      primaryColor: '#1f060b',
      secondaryColor: '#991b1b',
      glowColor: '#f43f5e',
      hornStyle: 'curved' as const,
      wingStyle: 'draconic-fire' as const,
      auraType: 'flames' as const,
      skinStyle: 'demon-abyss-hellfire' as const
    },
    skills: [
      { id: 'dem_e1', name: 'Presas Eternas do Mal', element: 'demonio' as const, power: 112, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Mordida corrosiva das trevas.', particleEffect: 'dark-claw' },
      { id: 'dem_e2', name: 'Sopro Carmesim Maldito', element: 'demonio' as const, power: 188, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Labareda negra eterna.', particleEffect: 'black-fire' },
      { id: 'dem_e3', name: 'Couraça Demoníaca Eterna', element: 'demonio' as const, power: 90, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Reforça escamas com aço infernal.', particleEffect: 'shield-flame' },
      { id: 'dem_e4', name: 'Juízo Eterno das Trevas', element: 'demonio' as const, power: 350, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Abre fendas infernais sob o adversário.', particleEffect: 'black-hole' }
    ]
  },
  {
    species: 'Campeão Heróico das Cinzas Infernais',
    name: 'Asmodeus Heróico',
    element: 'demonio' as const,
    rarity: 'heroico' as const,
    alignment: 'mal' as const,
    title: '⚔️ Heróico do Abismo',
    description: 'Dragão Heróico do Bioma Demónio, temido por guerreiros lendários por sua velocidade implacável.',
    baseHp: 5200,
    baseAtk: 560,
    baseDef: 495,
    baseSpd: 445,
    visual: {
      primaryColor: '#29090d',
      secondaryColor: '#ef4444',
      glowColor: '#fb7185',
      hornStyle: 'curved' as const,
      wingStyle: 'draconic-fire' as const,
      auraType: 'flames' as const,
      skinStyle: 'demon-abyss-hellfire' as const
    },
    skills: [
      { id: 'dem_h1', name: 'Talho Infernal Heróico', element: 'demonio' as const, power: 100, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Corte veloz com garras ígneas.', particleEffect: 'flame-slash' },
      { id: 'dem_h2', name: 'Explosão de Brasas Negras', element: 'demonio' as const, power: 170, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Onda de choque infernal.', particleEffect: 'volcano-burst' },
      { id: 'dem_h3', name: 'Postura de Guerra Demoníaca', element: 'demonio' as const, power: 80, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Eleva defesa e contra-ataque.', particleEffect: 'shield-flame' },
      { id: 'dem_h4', name: 'Fúria Heróica do Submundo', element: 'demonio' as const, power: 315, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Investida incendiária devastadora.', particleEffect: 'meteor-storm' }
    ]
  },

  // ================= BIOMA ANJO (DIVINOS DO BEM, ETERNOS DO BEM, HERÓICOS) =================
  {
    species: 'Serafim Divino da Luz Eterna',
    name: 'Aurelion, Divino do Bem',
    element: 'anjo' as const,
    rarity: 'divino_bem' as const,
    alignment: 'bem' as const,
    title: '✨ Divino do Bem Supremo',
    description: 'Divindade celestial absoluta do Bioma Anjo. Irradia luz dourada purificadora que protege os mundos contra o caos.',
    baseHp: 6600,
    baseAtk: 660,
    baseDef: 650,
    baseSpd: 510,
    visual: {
      primaryColor: '#f8fafc',
      secondaryColor: '#fbbf24',
      glowColor: '#fef08a',
      hornStyle: 'titan-crown' as const,
      wingStyle: 'feathered' as const,
      auraType: 'wind' as const,
      skinStyle: 'angel-seraphic-radiance' as const
    },
    skills: [
      { id: 'anj1', name: 'Lança Celestial Divina', element: 'anjo' as const, power: 118, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Golpe de luz dourada purificadora.', particleEffect: 'solar-beam' },
      { id: 'anj2', name: 'Explosão do Paraíso Sagrado', element: 'anjo' as const, power: 198, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Chuva de espadas de luz angelical.', particleEffect: 'cosmic-judgment' },
      { id: 'anj3', name: 'Aura Divina do Bem', element: 'anjo' as const, power: 105, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Cura elevada e escudo sagrado invulnerável.', particleEffect: 'ancient-barrier' },
      { id: 'anj4', name: 'Ascensão do Divino do Bem', element: 'anjo' as const, power: 375, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Poder celestial supremo que purifica todo o campo.', particleEffect: 'cosmic-judgment' }
    ]
  },
  {
    species: 'Guardião Eterno da Aurora Celestial',
    name: 'Seraphiel, Eterno do Bem',
    element: 'anjo' as const,
    rarity: 'eterno_bem' as const,
    alignment: 'bem' as const,
    title: '♾️ Eterno do Bem Imortal',
    description: 'Dragão Eterno do Bem cuja existência mantém o equilíbrio estelar. Suas seis asas resplandecem em ouro puro.',
    baseHp: 6150,
    baseAtk: 625,
    baseDef: 610,
    baseSpd: 485,
    visual: {
      primaryColor: '#e2e8f0',
      secondaryColor: '#f59e0b',
      glowColor: '#fde68a',
      hornStyle: 'titan-crown' as const,
      wingStyle: 'feathered' as const,
      auraType: 'wind' as const,
      skinStyle: 'angel-seraphic-radiance' as const
    },
    skills: [
      { id: 'anj_e1', name: 'Pluma Cortante Eterna', element: 'anjo' as const, power: 110, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Dispara penas douradas afiadas.', particleEffect: 'wind-blade' },
      { id: 'anj_e2', name: 'Pilar da Justiça Eterna', element: 'anjo' as const, power: 185, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Feixe solar sagrado contínuo.', particleEffect: 'solar-beam' },
      { id: 'anj_e3', name: 'Santuário Eterno do Bem', element: 'anjo' as const, power: 95, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Regeneração sagrada protetora.', particleEffect: 'ancient-barrier' },
      { id: 'anj_e4', name: 'Clarão Eterno Seráfico', element: 'anjo' as const, power: 350, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Descarga luminosa eterna sem falhas.', particleEffect: 'cosmic-judgment' }
    ]
  },
  {
    species: 'Paladino Heróico dos Céus',
    name: 'Valiant Heróico',
    element: 'anjo' as const,
    rarity: 'heroico' as const,
    alignment: 'bem' as const,
    title: '⚔️ Dragão Heróico Celestial',
    description: 'Nobre dragão Heróico forjado para proteger o Portal Astral com justiça e velocidade estelar.',
    baseHp: 5300,
    baseAtk: 550,
    baseDef: 530,
    baseSpd: 450,
    visual: {
      primaryColor: '#f1f5f9',
      secondaryColor: '#38bdf8',
      glowColor: '#fef08a',
      hornStyle: 'crystal-spikes' as const,
      wingStyle: 'feathered' as const,
      auraType: 'wind' as const,
      skinStyle: 'angel-seraphic-radiance' as const
    },
    skills: [
      { id: 'anj_h1', name: 'Golpe Heróico da Alvorada', element: 'anjo' as const, power: 98, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Investida dourada luminosa.', particleEffect: 'rune-strike' },
      { id: 'anj_h2', name: 'Tempestade Celestial', element: 'anjo' as const, power: 168, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Rajada sagrada de ventos dourados.', particleEffect: 'storm-cyclone' },
      { id: 'anj_h3', name: 'Égide Heróica', element: 'anjo' as const, power: 85, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Escudo protetor luminoso.', particleEffect: 'ancient-barrier' },
      { id: 'anj_h4', name: 'Espada do Herói Celestial', element: 'anjo' as const, power: 315, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Golpe final de energia pura.', particleEffect: 'cosmic-judgment' }
    ]
  },

  // ================= BIOMA ALIENÍGENA (EXCLUSIVOS, MÍTICOS, LENDÁRIOS) =================
  {
    species: 'Soberano Extraterrestre Xenodraco Z-9',
    name: 'Xenodraco Soberano Z-9',
    element: 'alienigena' as const,
    rarity: 'exclusivo' as const,
    alignment: 'neutro' as const,
    title: '🛸 Exclusivo do Bioma Alienígena',
    description: 'Dragão alienígena raríssimo vindo de outra galáxia através da fenda espacial. Domina tecnologia antigravidade e plasma néon.',
    baseHp: 5750,
    baseAtk: 625,
    baseDef: 530,
    baseSpd: 520,
    visual: {
      primaryColor: '#140c2e',
      secondaryColor: '#10b981',
      glowColor: '#34d399',
      hornStyle: 'cyber-antennas' as const,
      wingStyle: 'crystalline' as const,
      auraType: 'plasma' as const,
      skinStyle: 'alien-xeno-nebula' as const
    },
    skills: [
      { id: 'ali1', name: 'Pulso Xenomórfico', element: 'alienigena' as const, power: 112, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Disparo de energia extraterrestre ácida.', particleEffect: 'plasma-blast' },
      { id: 'ali2', name: 'Feixe Abdução Cósmica', element: 'alienigena' as const, power: 190, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Raio gravitacional que ergue e esmaga o alvo.', particleEffect: 'laser-beam' },
      { id: 'ali3', name: 'Campo Antigravidade Xeno', element: 'alienigena' as const, power: 92, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Desvia projéteis dobrando o espaço.', particleEffect: 'cyber-shield' },
      { id: 'ali4', name: 'Buraco de Minhoca Galáctico', element: 'alienigena' as const, power: 345, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Invoca bombardeio de nave-mãe interestelar.', particleEffect: 'orbital-strike' }
    ]
  },
  {
    species: 'Leviatã Nebuloso Intergaláctico',
    name: 'Nebulon Extraterrestre',
    element: 'alienigena' as const,
    rarity: 'lendario' as const,
    alignment: 'neutro' as const,
    title: '👽 Lendário da Nebulosa Xeno',
    description: 'Criatura bioluminescente do Bioma Alienígena capaz de respirar no vácuo do espaço profundo.',
    baseHp: 4700,
    baseAtk: 505,
    baseDef: 475,
    baseSpd: 460,
    visual: {
      primaryColor: '#1e1b4b',
      secondaryColor: '#34d399',
      glowColor: '#a855f7',
      hornStyle: 'cyber-antennas' as const,
      wingStyle: 'fin-wings' as const,
      auraType: 'plasma' as const,
      skinStyle: 'alien-xeno-nebula' as const
    },
    skills: [
      { id: 'ali_l1', name: 'Rajada de Íons Verdes', element: 'alienigena' as const, power: 96, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Feixe néon alienígena.', particleEffect: 'laser-beam' },
      { id: 'ali_l2', name: 'Anel de Saturno Tóxico', element: 'alienigena' as const, power: 162, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Anéis giratórios de plasma.', particleEffect: 'vortex' },
      { id: 'ali_l3', name: 'Membrana Espacial', element: 'alienigena' as const, power: 82, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Escudo de matéria espacial.', particleEffect: 'cyber-shield' },
      { id: 'ali_l4', name: 'Colisão de Meteoro Alienígena', element: 'alienigena' as const, power: 290, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Invoca fragmentos de planeta alienígena.', particleEffect: 'meteor-storm' }
    ]
  },

  // ================= BIOMA FLORESTA ENCANTADA (EXCLUSIVO, LENDÁRIO, MÍTICO, HERÓICO) =================
  {
    species: 'Rainha Suprema das Fadas Dracônicas',
    name: 'Sylphira Rainha das Fadas',
    element: 'floresta_encantada' as const,
    rarity: 'exclusivo' as const,
    isChroma: true,
    alignment: 'bem' as const,
    title: '🧚 Exclusiva & Croma da Floresta Encantada',
    description: 'Soberana luminosa da Floresta Encantada. Combina raridade Exclusiva com mutação Croma arco-íris.',
    baseHp: 5650,
    baseAtk: 590,
    baseDef: 575,
    baseSpd: 510,
    visual: {
      primaryColor: '#064e3b',
      secondaryColor: '#f472b6',
      glowColor: '#6ee7b7',
      hornStyle: 'branching' as const,
      wingStyle: 'feathered' as const,
      auraType: 'spores' as const,
      skinStyle: 'enchanted-forest-fey' as const,
      isChroma: true
    },
    skills: [
      { id: 'fey1', name: 'Magia Feérica Brilhante', element: 'floresta_encantada' as const, power: 110, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Feixe mágico cintilante.', particleEffect: 'vine-slash' },
      { id: 'fey2', name: 'Jardim dos Esporos Encantados', element: 'floresta_encantada' as const, power: 185, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Nuvem cintilante de pó mágico.', particleEffect: 'thorn-barrage' },
      { id: 'fey3', name: 'Fonte da Vida Encantada', element: 'floresta_encantada' as const, power: 105, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Cura profunda e escudo de pétalas.', particleEffect: 'nature-heal' },
      { id: 'fey4', name: 'Encantamento Real Supremo', element: 'floresta_encantada' as const, power: 340, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Desperta todas as criaturas da floresta encantada.', particleEffect: 'earth-roots' }
    ]
  },
  {
    species: 'Guardião Heróico das Folhas Estelares',
    name: 'Aegis Guardião Encantado',
    element: 'floresta_encantada' as const,
    rarity: 'heroico' as const,
    alignment: 'bem' as const,
    title: '🌿 Heróico da Floresta Encantada',
    description: 'Protetor heróico das árvores brilhantes, abençoado com magia ancestral da floresta encantada.',
    baseHp: 5100,
    baseAtk: 535,
    baseDef: 540,
    baseSpd: 440,
    visual: {
      primaryColor: '#065f46',
      secondaryColor: '#ec4899',
      glowColor: '#a7f3d0',
      hornStyle: 'branching' as const,
      wingStyle: 'feathered' as const,
      auraType: 'spores' as const,
      skinStyle: 'enchanted-forest-fey' as const
    },
    skills: [
      { id: 'fey_h1', name: 'Corte de Folha Mágica', element: 'floresta_encantada' as const, power: 96, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Lâmina verdejante encantada.', particleEffect: 'vine-slash' },
      { id: 'fey_h2', name: 'Tempestade de Vagalumes', element: 'floresta_encantada' as const, power: 165, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Enxame luminoso explosivo.', particleEffect: 'thorn-barrage' },
      { id: 'fey_h3', name: 'Raízes Encantadas', element: 'floresta_encantada' as const, power: 88, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Regeneração natural potente.', particleEffect: 'nature-heal' },
      { id: 'fey_h4', name: 'Despertar do Bosque Mágico', element: 'floresta_encantada' as const, power: 305, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Explosão floral mágica.', particleEffect: 'earth-roots' }
    ]
  },
  {
    species: 'Demónio Cromático do Caos Prismático',
    name: 'Abaddon Croma Infernal',
    element: 'demonio' as const,
    rarity: 'mitico' as const,
    isChroma: true,
    alignment: 'mal' as const,
    title: '🌈 Croma Mítico do Mal',
    description: 'Demónio mutante cujas chamas mudam de cor em todo o espectro prismático ao rasgar os céus do abismo.',
    baseHp: 5350,
    baseAtk: 580,
    baseDef: 515,
    baseSpd: 465,
    visual: {
      primaryColor: '#4c0519',
      secondaryColor: '#f43f5e',
      glowColor: '#fb7185',
      hornStyle: 'titan-crown' as const,
      wingStyle: 'draconic-fire' as const,
      auraType: 'flames' as const,
      skinStyle: 'chroma-prismatic-shift' as const,
      isChroma: true
    },
    skills: [
      { id: 'dem_c1', name: 'Labareda Croma Profana', element: 'demonio' as const, power: 105, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Fogo multicolorido do abismo.', particleEffect: 'black-fire' },
      { id: 'dem_c2', name: 'Erupção Prismática Maldita', element: 'demonio' as const, power: 175, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Onda de choque cromática infernal.', particleEffect: 'volcano-burst' },
      { id: 'dem_c3', name: 'Escudo do Caos Croma', element: 'demonio' as const, power: 85, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Refrata ataques sombrios.', particleEffect: 'void-cloak' },
      { id: 'dem_c4', name: 'Eclipse Croma do Submundo', element: 'demonio' as const, power: 325, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Tempestade multicolorida de fogo eterno.', particleEffect: 'meteor-storm' }
    ]
  },
  {
    species: 'Xeno-Titã Heróico de Nebulosa',
    name: 'Valkyr Xeno-Heróico',
    element: 'alienigena' as const,
    rarity: 'heroico' as const,
    isChroma: true,
    alignment: 'neutro' as const,
    title: '🌈 Heróico & Croma Alienígena',
    description: 'Guerreiro interestelar com carapaça alienígena que muda de cor em sincronia com campos quânticos.',
    baseHp: 5400,
    baseAtk: 575,
    baseDef: 525,
    baseSpd: 490,
    visual: {
      primaryColor: '#1e1b4b',
      secondaryColor: '#34d399',
      glowColor: '#22d3ee',
      hornStyle: 'cyber-antennas' as const,
      wingStyle: 'crystalline' as const,
      auraType: 'plasma' as const,
      skinStyle: 'chroma-prismatic-shift' as const,
      isChroma: true
    },
    skills: [
      { id: 'ali_h1', name: 'Corte Quântico Heróico', element: 'alienigena' as const, power: 104, cooldown: 0, currentCooldown: 0, type: 'attack' as const, description: 'Golpe de plasma mutante.', particleEffect: 'laser-beam' },
      { id: 'ali_h2', name: 'Vórtice Croma Extraterrestre', element: 'alienigena' as const, power: 176, cooldown: 2, currentCooldown: 0, type: 'special' as const, description: 'Fenda espacial arco-íris.', particleEffect: 'vortex' },
      { id: 'ali_h3', name: 'Barreira Interestelar', element: 'alienigena' as const, power: 88, cooldown: 3, currentCooldown: 0, type: 'defense' as const, description: 'Escudo gravitacional prismático.', particleEffect: 'cyber-shield' },
      { id: 'ali_h4', name: 'Supernova Heróica X-99', element: 'alienigena' as const, power: 325, cooldown: 4, currentCooldown: 0, type: 'ultimate' as const, description: 'Descarga galáctica multicolorida.', particleEffect: 'orbital-strike' }
    ]
  }
];

export function createDragonFromEgg(egg: Egg): Dragon {
  const isPortalBiome =
    egg.element === 'demonio' ||
    egg.element === 'anjo' ||
    egg.element === 'alienigena' ||
    egg.element === 'floresta_encantada';

  // Find exact element + rarity match first; for Portal Biomes, also match exact rarity across the Astral Pool
  const exactRarityMatch = DRAGON_SPECIES_POOL.filter(
    p => p.element === egg.element && p.rarity === egg.rarity
  );
  const crossElementRarityMatch = isPortalBiome
    ? DRAGON_SPECIES_POOL.filter(p => p.rarity === egg.rarity)
    : [];
  const matches = exactRarityMatch.length > 0
    ? exactRarityMatch
    : crossElementRarityMatch.length > 0
    ? crossElementRarityMatch
    : DRAGON_SPECIES_POOL.filter(p => p.element === egg.element);
  const template = matches.length > 0 ? matches[Math.floor(Math.random() * matches.length)] : DRAGON_SPECIES_POOL[0];

  // Calculate level based on egg rarity
  let initialLevel = 15;
  if (egg.rarity === 'epico') initialLevel = 30;
  if (egg.rarity === 'lendario') initialLevel = 55;
  if (egg.rarity === 'mitico') initialLevel = 78;
  if (egg.rarity === 'heroico') initialLevel = 88;
  if (egg.rarity === 'exclusivo') initialLevel = 95;
  if (egg.rarity === 'eterno_bem' || egg.rarity === 'eterno_mal') initialLevel = 98;
  if (egg.rarity === 'divino_bem' || egg.rarity === 'divino_mal') initialLevel = 100;
  if (egg.rarity === 'tita') initialLevel = 90;

  const mult = 0.8 + initialLevel * 0.015;
  const hp = Math.round(template.baseHp * mult);
  const atk = Math.round(template.baseAtk * mult);
  const def = Math.round(template.baseDef * mult);
  const spd = Math.round(template.baseSpd * mult);

  // Give a set piece of matching element armor as a gift
  const matchingArmors = ALL_ARMORS.filter(a => a.element === egg.element);
  const freeArmorPiece = matchingArmors[Math.floor(Math.random() * matchingArmors.length)];
  const initialArmors = freeArmorPiece ? { [freeArmorPiece.slot]: freeArmorPiece } : {};

  const isTitan = egg.rarity === 'tita' || egg.isRoboticApex;
  const baseChroma = !!(template as { isChroma?: boolean }).isChroma || !!template.visual.isChroma;
  // In Demónio, Anjo, Alienígena & Floresta Encantada, eggs also carry a 45% Chroma rainbow mutation chance
  const rolledChromaMutation = isPortalBiome && !baseChroma && Math.random() < 0.45;
  const isChroma = baseChroma || rolledChromaMutation;
  const alignment = (template as { alignment?: 'bem' | 'mal' | 'neutro' }).alignment;
  const finalVisual = isChroma
    ? {
        ...template.visual,
        skinStyle: 'chroma-prismatic-shift' as const,
        isChroma: true
      }
    : { ...template.visual, isChroma: false };

  return {
    id: `dragon_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    name: isTitan
      ? `Titã ${template.name} #${Math.floor(100 + Math.random() * 900)}`
      : isChroma && !template.name.toLowerCase().includes('crom')
      ? `${template.name} Croma #${Math.floor(100 + Math.random() * 900)}`
      : `${template.name} #${Math.floor(100 + Math.random() * 900)}`,
    species: isTitan ? `Titã Supremo ${template.species}` : template.species,
    element: template.element,
    rarity: egg.rarity,
    level: initialLevel,
    maxLevel: 100,
    xp: 0,
    xpToNext: initialLevel * 100,
    hp,
    maxHp: hp,
    atk,
    def,
    spd,
    isTitanPermanent: isTitan,
    isChroma,
    alignment,
    title: isTitan
      ? `Titã Supremo dos Céus de ${template.element.toUpperCase()}`
      : rolledChromaMutation
      ? `🌈 Croma ${template.title}`
      : template.title,
    description: isTitan
      ? `Nascido de um legítimo Ovo Titã coletado nos ninhos do continente. Possui poder primordial avassalador e aura de Titã permanente.`
      : template.description,
    discoveredAt: `Eclodido da Incubadora (Origem: ${egg.biomeOrigin.toUpperCase()})`,
    visual: finalVisual,
    skills: template.skills.map(s => ({ ...s })),
    equippedArmor: initialArmors
  };
}

/**
 * Generates the complete showcase roster of all Portal Island & Chroma dragons:
 * Croma (color shifting), Exclusivos, Lendários, Míticos, Heróicos,
 * Eternos do Bem/Mal, Divinos do Bem/Mal, and Alienígenas.
 */
export function getPortalIslandDragons(): Dragon[] {
  const portalElements = new Set(['demonio', 'anjo', 'alienigena', 'floresta_encantada']);
  return DRAGON_SPECIES_POOL
    .filter(p => portalElements.has(p.element))
    .map((template, idx) => {
      const level = 100;
      const mult = 1.45;
      const hp = Math.round(template.baseHp * mult);
      const atk = Math.round(template.baseAtk * mult);
      const def = Math.round(template.baseDef * mult);
      const spd = Math.round(template.baseSpd * mult);
      const isChroma = !!(template as { isChroma?: boolean }).isChroma || !!template.visual.isChroma;
      const alignment = (template as { alignment?: 'bem' | 'mal' | 'neutro' }).alignment;

      return {
        id: `dragon_portal_${template.element}_${template.rarity}_${idx}`,
        name: template.name,
        species: template.species,
        element: template.element,
        rarity: template.rarity,
        level,
        maxLevel: 100,
        xp: 0,
        xpToNext: 0,
        hp,
        maxHp: hp,
        atk,
        def,
        spd,
        isTitanPermanent: true,
        isChroma,
        alignment,
        title: template.title,
        description: template.description,
        discoveredAt: 'Ilha Astral dos 4 Biomas (Portal)',
        visual: { ...template.visual, isChroma },
        skills: template.skills.map(s => ({ ...s })),
        equippedArmor: {}
      };
    });
}
