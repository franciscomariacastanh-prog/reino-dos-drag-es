import React, { useState } from 'react';
import { 
  Users, 
  Globe, 
  Compass, 
  Flame, 
  Crown, 
  Send, 
  X, 
  Copy, 
  Check, 
  ArrowRight, 
  Shield, 
  Swords, 
  Zap,
  MapPin,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { RemotePlayer, MultiplayerChatMessage, Dragon } from '../types';
import { soundFx } from '../utils/audio';

interface MultiplayerHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  remotePlayers: Map<string, RemotePlayer>;
  chatMessages: MultiplayerChatMessage[];
  currentRoom: string;
  onChangeRoom: (newRoom: string) => void;
  onSendChat: (message: string) => void;
  onSendAction?: (actionType: string, payload?: any) => void;
  onTeleportToPlayer?: (pos: [number, number, number]) => void;
  myPlayerId: string;
  myUsername: string;
  myDragon: Dragon;
  isCreator: boolean;
  pingMs: number;
}

export const MULTIPLAYER_ROOMS = [
  {
    id: 'reino-central',
    name: 'Reino Central dos Dragões',
    category: 'Público Geral',
    description: 'A Grande Ilha Unificada de 60km. Ponto de encontro de todos os cavaleiros.',
    accent: '#ea580c',
    badge: 'Hub Principal'
  },
  {
    id: 'arena-vulcanica',
    name: 'Arena Vulcânica de Magma',
    category: 'Duelos & Treino',
    description: 'Crateras de lava e gêiseres de fogo. Ideal para duelos de sopro e manobras aéreas.',
    accent: '#dc2626',
    badge: 'Arena PVP'
  },
  {
    id: 'glaciar-permafrost',
    name: 'Picos Glaciais de Permafrost',
    category: 'Voo Extremo',
    description: 'Montanha congelada e ar rarefeito para testar a altitude máxima dos dragões.',
    accent: '#0284c7',
    badge: 'Alta Altitude'
  },
  {
    id: 'cidadela-robotica',
    name: 'Cidadela Apex Robótica',
    category: 'Velocidade',
    description: 'Pylons tecnológicos e anéis de aceleração para corridas a mais de Mach 3.',
    accent: '#06b6d4',
    badge: 'Velocidade Mach 3'
  },
  {
    id: 'ilha-secreta',
    name: 'Santuário da Ilha Secreta',
    category: 'Exploração Rara',
    description: 'Terras do Dragão Ancestral, Negro e Elétrico. Coleta cooperativa de ovos titãs.',
    accent: '#a855f7',
    badge: 'Ovos Titãs'
  }
];

export const MultiplayerHubModal: React.FC<MultiplayerHubModalProps> = ({
  isOpen,
  onClose,
  remotePlayers,
  chatMessages,
  currentRoom,
  onChangeRoom,
  onSendChat,
  onSendAction,
  onTeleportToPlayer,
  myPlayerId,
  myUsername,
  myDragon,
  isCreator,
  pingMs
}) => {
  const [activeTab, setActiveTab] = useState<'rooms' | 'players' | 'chat'>('rooms');
  const [customRoomCode, setCustomRoomCode] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [chatInput, setChatInput] = useState<string>('');

  if (!isOpen) return null;

  const playerList: RemotePlayer[] = Array.from(remotePlayers.values()) as RemotePlayer[];
  const currentRoomDef = MULTIPLAYER_ROOMS.find(r => r.id === currentRoom);

  const handleCopyInvite = () => {
    soundFx.playClick();
    const shareUrl = `${window.location.origin}${window.location.pathname}?room=${currentRoom}`;
    navigator.clipboard?.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleJoinCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = customRoomCode.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '');
    if (clean) {
      soundFx.playVictory();
      onChangeRoom(clean);
      setCustomRoomCode('');
    }
  };

  const handleSendChatForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    onSendChat(chatInput);
    setChatInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 select-none font-sans">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#0d0c14] border border-white/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col text-white">
        
        {/* HEADER */}
        <div className="p-5 bg-gradient-to-r from-orange-950/40 via-purple-950/40 to-cyan-950/40 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Globe className="w-6 h-6 text-black" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold font-serif text-white">
                  Reino Multijogador Online
                </h2>
                <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-mono border border-emerald-500/40">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {playerList.length + 1} Jogadores Online
                </span>
                <span className="px-2 py-0.5 rounded-md bg-white/10 text-white/70 text-[10px] font-mono">
                  Ping: {pingMs}ms
                </span>
              </div>
              <p className="text-xs text-white/50 font-mono mt-0.5">
                Compatível em tempo real com <span className="text-cyan-400 font-bold">Tablet</span>, <span className="text-red-400 font-bold">Nintendo Switch</span> e <span className="text-amber-400 font-bold">Computador</span>!
              </p>
            </div>
          </div>

          <button
            onClick={() => { soundFx.playClick(); onClose(); }}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* TABS BAR */}
        <div className="px-5 py-2.5 bg-[#12111b] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => { soundFx.playClick(); setActiveTab('rooms'); }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all ${
                activeTab === 'rooms'
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30'
                  : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Salas & Biomas</span>
            </button>

            <button
              onClick={() => { soundFx.playClick(); setActiveTab('players'); }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all ${
                activeTab === 'players'
                  ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/30'
                  : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Jogadores ({playerList.length + 1})</span>
            </button>

            <button
              onClick={() => { soundFx.playClick(); setActiveTab('chat'); }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all ${
                activeTab === 'chat'
                  ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/30'
                  : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}
            >
              <Send className="w-4 h-4" />
              <span>Chat & Ações ({chatMessages.length})</span>
            </button>
          </div>

          {/* Quick Invite Link */}
          <button
            onClick={handleCopyInvite}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-mono flex items-center gap-1.5 border border-white/10 transition-colors"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-400" />}
            <span>{copiedLink ? 'Link Copiado!' : 'Convidar Amigo'}</span>
          </button>
        </div>

        {/* CONTENT AREA */}
        <div className="flex-1 overflow-y-auto p-5">
          {activeTab === 'rooms' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold font-mono text-white">Salas Temáticas do Reino</h3>
                  <p className="text-xs text-white/50">Muda de sala para voar em outros cenários ou arenas de duelo com outros cavaleiros.</p>
                </div>
                <div className="text-xs font-mono text-amber-400 bg-amber-500/10 px-3 py-1.5 rounded-xl border border-amber-500/20">
                  Sala Atual: <span className="font-bold">{currentRoomDef?.name || currentRoom}</span>
                </div>
              </div>

              {/* Preset Rooms Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {MULTIPLAYER_ROOMS.map(room => {
                  const isCurrent = room.id === currentRoom;
                  return (
                    <div
                      key={room.id}
                      className={`p-4 rounded-2xl border transition-all ${
                        isCurrent
                          ? 'bg-amber-950/30 border-amber-500/60 shadow-lg shadow-amber-500/10'
                          : 'bg-[#14131f] border-white/10 hover:border-white/25 hover:bg-[#191826]'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-sm text-white font-serif">{room.name}</h4>
                            <span 
                              style={{ backgroundColor: `${room.accent}25`, color: room.accent, borderColor: `${room.accent}50` }}
                              className="text-[10px] font-mono px-2 py-0.5 rounded border font-bold uppercase"
                            >
                              {room.badge}
                            </span>
                          </div>
                          <span className="text-[11px] text-white/40 font-mono">{room.category}</span>
                        </div>
                      </div>

                      <p className="text-xs text-white/60 mb-3">{room.description}</p>

                      <div className="flex items-center justify-between pt-2 border-t border-white/5">
                        <span className="text-[11px] text-white/40 font-mono">
                          {isCurrent ? '✅ Estás nesta sala' : 'Sala Pública Aberta'}
                        </span>

                        <button
                          disabled={isCurrent}
                          onClick={() => {
                            soundFx.playVictory();
                            onChangeRoom(room.id);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-all ${
                            isCurrent
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 opacity-70 cursor-default'
                              : 'bg-white/10 hover:bg-white/20 text-white border border-white/20 active:scale-95'
                          }`}
                        >
                          <span>{isCurrent ? 'Conectado' : 'Entrar na Sala'}</span>
                          {!isCurrent && <ArrowRight className="w-3.5 h-3.5 text-amber-400" />}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Custom Private Room Code */}
              <div className="p-4 rounded-2xl bg-[#14131f] border border-white/10 mt-4">
                <h4 className="text-sm font-bold text-white font-mono mb-1 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-cyan-400" />
                  <span>Criar ou Entrar em Sala Privada com Código</span>
                </h4>
                <p className="text-xs text-white/50 mb-3">
                  Digita qualquer palavra-passe ou código de sala (ex: <code className="text-amber-400">dragao-secreto</code>, <code className="text-amber-400">amigos-titans</code>) para jogares apenas com quem tiver o mesmo código.
                </p>

                <form onSubmit={handleJoinCustom} className="flex items-center gap-2 max-w-md">
                  <input
                    type="text"
                    value={customRoomCode}
                    onChange={(e) => setCustomRoomCode(e.target.value)}
                    placeholder="Código da sala personalizada..."
                    maxLength={30}
                    className="flex-1 bg-black/60 border border-white/20 rounded-xl px-3.5 py-2 text-xs text-white font-mono placeholder-white/40 focus:outline-none focus:border-amber-400"
                  />
                  <button
                    type="submit"
                    disabled={!customRoomCode.trim()}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-mono font-bold text-xs disabled:opacity-40 transition-all active:scale-95"
                  >
                    Entrar
                  </button>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'players' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <span className="text-xs font-mono text-white/60">
                  Total de Cavaleiros Conectados nesta Sala: <span className="font-bold text-white">{playerList.length + 1}</span>
                </span>
                <span className="text-[11px] font-mono text-emerald-400">
                  🟢 Sincronização em Tempo Real 60fps
                </span>
              </div>

              {/* Self Card */}
              <div className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-500/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/50 flex items-center justify-center text-amber-300 font-bold">
                    {isCreator ? <Crown className="w-5 h-5 text-amber-400" /> : <Flame className="w-5 h-5 text-orange-400" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-white">{myUsername}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/30 text-amber-200 border border-amber-500/40 font-bold">
                        (Tu)
                      </span>
                      {isCreator && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold">
                          CRIADOR TITÃ
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-white/50 font-mono mt-0.5">
                      Dragão: <span className="text-orange-400 font-bold">{myDragon.name}</span> (Lvl {myDragon.level} • {myDragon.element.toUpperCase()})
                    </div>
                  </div>
                </div>

                <div className="text-right font-mono text-xs text-white/50">
                  <span className="text-emerald-400 font-bold">Online</span>
                </div>
              </div>

              {/* Remote Players Cards */}
              {playerList.map(player => (
                <div
                  key={player.id}
                  className="p-3.5 rounded-2xl bg-[#14131f] border border-white/10 flex items-center justify-between hover:border-white/20 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-950/50 border border-cyan-500/40 flex items-center justify-center text-cyan-300 font-bold">
                      {player.isCreator ? <Crown className="w-5 h-5 text-amber-400" /> : <Flame className="w-5 h-5 text-cyan-400" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-white">{player.username}</span>
                        {player.isCreator && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                            👑 CRIADOR
                          </span>
                        )}
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                          player.state.isFlying ? 'bg-cyan-500/20 text-cyan-300' : 'bg-emerald-500/20 text-emerald-300'
                        }`}>
                          {player.state.isFlying ? '✈️ A Voar' : '🐾 Em Solo'}
                        </span>
                      </div>
                      <div className="text-xs text-white/50 font-mono mt-0.5">
                        Dragão: <span className="text-amber-300 font-bold">{player.dragon?.name || 'Dragão Titã'}</span>
                        {player.dragon?.element && ` (${player.dragon.element.toUpperCase()})`}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {onTeleportToPlayer && (
                      <button
                        onClick={() => {
                          soundFx.playVictory();
                          onTeleportToPlayer(player.pos);
                          onClose();
                        }}
                        className="px-3 py-1.5 rounded-xl bg-cyan-600/30 hover:bg-cyan-600/50 text-cyan-200 border border-cyan-500/40 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors"
                      >
                        <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Voar Até</span>
                      </button>
                    )}

                    <button
                      onClick={() => {
                        soundFx.playFire();
                        onSendChat(`⚔️ ${myUsername} desafiou ${player.username} para um duelo nos céus!`);
                        if (onSendAction) onSendAction('duel_challenge', { targetId: player.id });
                      }}
                      className="px-3 py-1.5 rounded-xl bg-orange-600/30 hover:bg-orange-600/50 text-orange-200 border border-orange-500/40 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Swords className="w-3.5 h-3.5 text-orange-400" />
                      <span>Duelo</span>
                    </button>
                  </div>
                </div>
              ))}

              {playerList.length === 0 && (
                <div className="p-8 text-center bg-[#14131f] rounded-2xl border border-white/10">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-3 text-white/40">
                    <Users className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-sm text-white font-mono">Nenhum outro jogador nesta sala neste momento</h4>
                  <p className="text-xs text-white/50 max-w-md mx-auto mt-1 mb-4">
                    Podes convidar amigos partilhando o link ou abrir outra janela no teu computador, tablet ou consola para jogares multijogador em simultâneo!
                  </p>
                  <button
                    onClick={handleCopyInvite}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-mono font-bold text-xs inline-flex items-center gap-2 shadow-lg"
                  >
                    <Copy className="w-4 h-4" />
                    <span>Copiar Link de Convite Direto</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'chat' && (
            <div className="flex flex-col h-[400px]">
              {/* Messages Feed */}
              <div className="flex-1 overflow-y-auto p-3 bg-black/40 rounded-2xl border border-white/10 space-y-2.5 mb-3 font-sans">
                {chatMessages.map(msg => (
                  <div key={msg.id} className="text-xs leading-relaxed">
                    {msg.type === 'system' ? (
                      <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 font-mono text-[11px]">
                        📢 {msg.message}
                      </div>
                    ) : (
                      <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                        <div className="flex items-center gap-1.5 mb-1">
                          {msg.isCreator && <Crown className="w-3.5 h-3.5 text-amber-400" />}
                          <span className={`font-bold font-mono ${
                            msg.isCreator ? 'text-amber-300' : 'text-cyan-300'
                          }`}>
                            {msg.username}
                          </span>
                          <span className="text-[10px] text-white/40 font-mono ml-auto">
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-white/90">{msg.message}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Quick Actions Shortcuts */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-2 text-xs font-mono">
                <button
                  onClick={() => {
                    onSendChat('🔥 Rugido Supremo do Titã!');
                    onSendAction?.('roar');
                    soundFx.playRoar(myDragon.element);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-orange-600/30 hover:bg-orange-600/50 text-orange-200 border border-orange-500/30 whitespace-nowrap active:scale-95"
                >
                  🔥 Rugir no Reino
                </button>
                <button
                  onClick={() => {
                    onSendChat('⚔️ Desafio para Duelo Aéreo!');
                    onSendAction?.('attack');
                    soundFx.playFire();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-red-600/30 hover:bg-red-600/50 text-red-200 border border-red-500/30 whitespace-nowrap active:scale-95"
                >
                  ⚔️ Desafiar Duelo
                </button>
                <button
                  onClick={() => onSendChat('🐉 Venham voar em formação!')}
                  className="px-3 py-1.5 rounded-xl bg-cyan-600/30 hover:bg-cyan-600/50 text-cyan-200 border border-cyan-500/30 whitespace-nowrap active:scale-95"
                >
                  💨 Voo em Esquadrão
                </button>
                <button
                  onClick={() => onSendChat('🛡️ Protejam o Ninho dos Ovos!')}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-200 border border-emerald-500/30 whitespace-nowrap active:scale-95"
                >
                  🛡️ Proteger Ninho
                </button>
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendChatForm} className="flex items-center gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Digita uma mensagem para todos os cavaleiros online..."
                  maxLength={150}
                  className="flex-1 bg-black/60 border border-white/20 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim()}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:brightness-110 text-black font-mono font-bold text-xs disabled:opacity-40 transition-all flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Enviar</span>
                </button>
              </form>
            </div>
          )}
        </div>

        {/* FOOTER PLATFORM BADGES */}
        <div className="p-3 bg-[#0a0910] border-t border-white/10 flex flex-wrap items-center justify-between text-[11px] font-mono text-white/60">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-cyan-300">
              📱 Tablet (Touch Joystick Ativo)
            </span>
            <span className="flex items-center gap-1 text-red-400">
              🎮 Nintendo Switch (Comando Pro & Joy-Con)
            </span>
            <span className="flex items-center gap-1 text-amber-300">
              💻 Computador (Teclado & Rato)
            </span>
          </div>

          <div className="text-white/40">
            Reino Dracônico v2.8 • Todos os dispositivos conectados no mesmo mundo
          </div>
        </div>

      </div>
    </div>
  );
};
