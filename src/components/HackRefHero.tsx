import React, { useState, useMemo } from 'react';
import {
  Search,
  Terminal,
  ArrowRight,
  Copy,
  Check,
  Sparkles,
  BookOpen,
  ShieldCheck,
  Tag,
  Calculator,
  Network,
  Layers,
  GitBranch,
  Cpu,
  Zap,
  ChevronRight,
  Lock,
  Flame,
  Globe,
  Combine,
  Shield
} from 'lucide-react';
import { ALL_CCNA_TOPICS, getTopicById, getTopicsByCategory } from '../data/topics';
import { CCNA_CATEGORIES } from '../data/categories';
import { CCNATopic } from '../types/ccna';
import { SpotlightCard } from './SpotlightCard';
import { NetDocsLogo } from './NetDocsLogo';

interface HackRefHeroProps {
  onSelectTopic: (topicId: string) => void;
  onOpenSubnetCalc?: () => void;
  onOpenSearch?: () => void;
}

export const HackRefHero: React.FC<HackRefHeroProps> = ({
  onSelectTopic,
  onOpenSubnetCalc,
  onOpenSearch
}) => {
  const [query, setQuery] = useState('');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Quick category tag buttons with validated topic IDs
  const quickTags = [
    { label: 'vlan', topicId: 'vlan-creacion-y-asignacion' },
    { label: 'ospf', topicId: 'ospf-v2-area-unica' },
    { label: 'rutas-estaticas', topicId: 'routing-estatico-rutas' },
    { label: 'acl', topicId: 'acl-estandar-y-extendida' },
    { label: 'nat', topicId: 'nat-estatico-dinamico-pat' },
    { label: 'dhcp', topicId: 'dhcp-servidor-y-relay' },
    { label: 'stp', topicId: 'stp-spanning-tree' },
    { label: 'etherchannel', topicId: 'etherchannel-lacp-pagp' },
    { label: 'ssh', topicId: 'ssh-securizacion-vty' },
  ];

  // Top 6 configurations for Telecom & Computer Science schools
  const featuredConfigs = [
    {
      id: 'vlan-creacion-y-asignacion',
      title: 'VLANs & Asignación de Puertos Access',
      category: 'Switching L2',
      badgeColor: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
      description: 'Segmentación de dominios de broadcast en switches Cisco Catalyst para laboratorios.',
      cmdSnippet: 'vlan 10\n name TELECOM\ninterface g0/1\n switchport mode access\n switchport access vlan 10',
    },
    {
      id: 'ospf-v2-area-unica',
      title: 'Enrutamiento OSPFv2 Área 0',
      category: 'Enrutamiento L3',
      badgeColor: 'bg-blue-500/10 text-blue-300 border-blue-500/30',
      description: 'Protocolo de estado de enlace dinámico OSPF para interconexión de routers.',
      cmdSnippet: 'router ospf 1\n router-id 1.1.1.1\n network 192.168.10.0 0.0.0.255 area 0',
    },
    {
      id: 'nat-estatico-dinamico-pat',
      title: 'NAT Overload / PAT con ACL',
      category: 'Servicios IP',
      badgeColor: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
      description: 'Traducción de direcciones IP privadas a públicas usando sobrecarga de puertos.',
      cmdSnippet: 'access-list 1 permit 192.168.10.0 0.0.0.255\nip nat inside source list 1 interface g0/0/0 overload',
    },
    {
      id: 'acl-estandar-y-extendida',
      title: 'Listas de Control de Acceso (ACL)',
      category: 'Seguridad',
      badgeColor: 'bg-rose-500/10 text-rose-300 border-rose-500/30',
      description: 'Filtrado de tráfico por IP origen para control de acceso en la red.',
      cmdSnippet: 'access-list 10 permit 192.168.10.0 0.0.0.255\ninterface g0/0/0\n ip access-group 10 in',
    },
    {
      id: 'router-on-a-stick-roas',
      title: 'Router-on-a-Stick (Inter-VLAN)',
      category: 'Inter-VLAN L3',
      badgeColor: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
      description: 'Subinterfaces 802.1Q en el router para enrutar tráfico entre distintas VLANs.',
      cmdSnippet: 'interface g0/0/0.10\n encapsulation dot1Q 10\n ip address 192.168.10.1 255.255.255.0',
    },
    {
      id: 'ssh-securizacion-vty',
      title: 'Acceso Seguro SSH & Port-Security',
      category: 'Seguridad CLI',
      badgeColor: 'bg-purple-500/10 text-purple-300 border-purple-500/30',
      description: 'Cifrado RSA para consola/VTY y protección física contra MAC spoofing.',
      cmdSnippet: 'ip domain-name telecom.edu\ncrypto key generate rsa modulus 1024\nline vty 0 4\n transport input ssh',
    },
  ];

  // Filter topics based on search query
  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    return ALL_CCNA_TOPICS.filter((t) => {
      return (
        t.title.toLowerCase().includes(q) ||
        t.syntax.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        t.description.toLowerCase().includes(q) ||
        t.categoryName.toLowerCase().includes(q)
      );
    });
  }, [query]);

  const handleCopySnippet = (e: React.MouseEvent, snippet: string, id: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(snippet);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="w-full relative min-h-[calc(100vh-4rem)] flex flex-col items-center justify-start py-8 px-4 sm:px-6 bg-hackref-grid overflow-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Background Decorative Radar Rings */}
      <div className="absolute top-36 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-cyan-500/10 rounded-full pointer-events-none animate-radar-ring" />
      <div className="absolute top-36 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] border border-cyan-500/15 rounded-full pointer-events-none" />
      <div className="absolute top-36 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] border border-cyan-500/20 rounded-full pointer-events-none" />

      {/* Main Hero Container */}
      <div className="w-full max-w-5xl mx-auto flex flex-col items-center relative z-10 space-y-10">
        
        {/* Top Decorative Banner Row */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Left Terminal Card - Interactive */}
          <div className="hidden lg:block lg:col-span-3">
            <SpotlightCard
              onClick={() => onSelectTopic('configuracion-inicial-basica')}
              className="cursor-pointer group hover:border-cyan-400/60 font-mono text-[11px] text-zinc-400"
            >
              <div className="text-zinc-500 mb-2 font-mono text-[10px] flex items-center justify-between">
                <span>. . . CISCO IOS CLI</span>
                <span className="text-cyan-400 group-hover:underline text-[9px]">Abrir →</span>
              </div>
              <div className="text-cyan-400 flex items-center gap-1">
                <span>&gt; netdocs --scan</span>
              </div>
              <div className="text-zinc-300 mt-1 font-semibold">Configuración Inicial Básica</div>
              <div className="w-full bg-zinc-800/80 h-1.5 rounded-full mt-3 overflow-hidden">
                <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full w-[100%] rounded-full animate-pulse" />
              </div>
              <div className="text-right text-[9px] text-cyan-400 mt-1 font-mono">100% verificado</div>
            </SpotlightCard>
          </div>

          {/* Center Glowing Title with Official Logo */}
          <div className="lg:col-span-6 flex flex-col items-center text-center">
            <div className="mb-2 transition-transform hover:scale-105">
              <NetDocsLogo size="xl" showText={false} />
            </div>
            <h1 className="text-4xl sm:text-5xl font-black tracking-[0.3em] text-shiny font-mono my-1 select-none drop-shadow-[0_0_35px_rgba(56,189,248,0.3)]">
              NETDOCS
            </h1>
            <div className="text-[11px] font-mono tracking-[0.2em] text-zinc-500 uppercase flex items-center justify-center gap-2">
              <span className="text-cyan-500/40">----</span>
              <span className="text-cyan-400/90 font-medium">DOCUMENTACIÓN DE REDES &amp; TELECOMUNICACIONES</span>
              <span className="text-cyan-500/40">----</span>
            </div>
          </div>

          {/* Right Code Window Card - Interactive */}
          <div className="hidden lg:block lg:col-span-3">
            <SpotlightCard
              onClick={() => onSelectTopic('ospf-v2-area-unica')}
              className="cursor-pointer group hover:border-cyan-400/60 font-mono text-[11px] leading-relaxed"
            >
              <div className="flex items-center justify-between text-zinc-500 mb-1">
                <span className="text-[10px] font-mono">LAB OSPF AREA 0</span>
                <span className="text-cyan-400 group-hover:underline text-[9px]">Abrir →</span>
              </div>
              <div className="flex text-zinc-500">
                <span className="w-5 select-none opacity-40">01</span>
                <span className="text-cyan-400">router ospf 1</span>
              </div>
              <div className="flex text-zinc-500">
                <span className="w-5 select-none opacity-40">02</span>
                <span className="text-blue-300"> router-id 1.1.1.1</span>
              </div>
              <div className="flex text-zinc-500">
                <span className="w-5 select-none opacity-40">03</span>
                <span className="text-emerald-400"> network 10.0.0.0...</span>
              </div>
            </SpotlightCard>
          </div>
        </div>

        {/* Input Search Block & Interactive Quick Tags */}
        <div className="w-full max-w-2xl space-y-3">
          
          {/* Main Search Prompt Bar */}
          <div className="relative group">
            <div className="absolute inset-0 rounded-lg bg-cyan-500/10 blur-sm group-hover:bg-cyan-500/20 transition-all pointer-events-none" />
            <div className="relative flex items-center bg-[#0d131d] border border-cyan-500/40 rounded-lg px-4 py-3 shadow-2xl">
              <span className="text-cyan-400 font-mono font-bold text-sm mr-2 select-none">$</span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchResults.length > 0) {
                    onSelectTopic(searchResults[0].id);
                  }
                }}
                placeholder="Busca comandos Cisco IOS (ej: vlan, ospf, ip route, nat, acl)..."
                className="w-full bg-transparent text-zinc-100 placeholder-zinc-500 text-sm font-mono focus:outline-none"
              />
              {query ? (
                <button
                  onClick={() => setQuery('')}
                  className="text-xs font-mono text-zinc-500 hover:text-zinc-300 px-1.5 py-0.5 rounded bg-zinc-800"
                >
                  Limpiar
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onOpenSearch}
                  className="hidden sm:flex items-center gap-1 text-[11px] font-mono text-cyan-400 bg-cyan-950/80 px-2 py-1.5 rounded border border-cyan-500/30 hover:bg-cyan-900 transition-colors cursor-pointer"
                  title="Abrir buscador global (Ctrl+K)"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Ctrl+K</span>
                </button>
              )}
            </div>
          </div>

          {/* Direct Navigation Quick Tag Buttons */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-mono text-center text-zinc-500 uppercase tracking-widest">
              Filtros Rápidos (Haz clic para ver comandos de este tema):
            </div>
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {quickTags.map((tag) => (
                <button
                  key={tag.label}
                  onClick={() => {
                    setQuery(tag.label);
                    onSelectTopic(tag.topicId);
                  }}
                  className="px-3 py-1.5 text-xs font-mono rounded-lg border transition-all bg-[#0f141f] text-cyan-300 border-zinc-800 hover:border-cyan-500/60 hover:bg-cyan-950/50 hover:shadow-md hover:shadow-cyan-950/50 active:scale-95 flex items-center gap-1 cursor-pointer"
                >
                  <span>#{tag.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Search Results List (When Typing) */}
        {query && (
          <div className="w-full max-w-2xl bg-[#0d131d] border border-cyan-500/40 rounded-xl overflow-hidden shadow-2xl p-2 animate-fade-in space-y-1">
            <div className="px-3 py-1.5 text-[10px] font-mono text-cyan-400 uppercase tracking-wider flex items-center justify-between border-b border-zinc-800">
              <span>Resultados para &quot;{query}&quot; ({searchResults.length})</span>
              <span>Haz clic en un resultado para abrir</span>
            </div>

            {searchResults.length === 0 ? (
              <div className="p-6 text-center text-xs font-mono text-zinc-500">
                No se encontraron comandos para &quot;{query}&quot;. Intenta con términos como vlan, ospf, ip route, nat o acl.
              </div>
            ) : (
              searchResults.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => onSelectTopic(topic.id)}
                  className="w-full text-left p-3 rounded-lg bg-zinc-900/40 hover:bg-cyan-950/60 border border-transparent hover:border-cyan-500/40 transition-all flex items-center justify-between group"
                >
                  <div>
                    <div className="text-sm font-semibold text-zinc-100 group-hover:text-cyan-300 flex items-center gap-2">
                      <span>{topic.title}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-cyan-400">
                        {topic.categoryName}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 line-clamp-1 mt-1 font-sans">
                      {topic.description}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-cyan-400 shrink-0 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              ))
            )}
          </div>
        )}

        {/* School Tools Quick Access Banner */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          
          {/* VLSM Calculator Card */}
          <SpotlightCard
            onClick={onOpenSubnetCalc}
            className="cursor-pointer group border-cyan-500/30 hover:border-cyan-400/70 p-4"
          >
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 group-hover:bg-cyan-500/20 group-hover:scale-110 transition-all">
                <Calculator className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold font-sans text-white group-hover:text-cyan-300 transition-colors flex items-center gap-1.5">
                  <span>Calculadora VLSM &amp; Wildcard</span>
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                  Calcula subredes, rangos de hosts útiles y sintaxis para OSPF y ACLs Cisco en 1 clic.
                </p>
              </div>
            </div>
          </SpotlightCard>

          {/* Interactive Search Tool */}
          <SpotlightCard
            onClick={onOpenSearch}
            className="cursor-pointer group border-cyan-500/30 hover:border-cyan-400/70 p-4"
          >
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400 group-hover:bg-blue-500/20 group-hover:scale-110 transition-all">
                <Search className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold font-sans text-white group-hover:text-blue-300 transition-colors flex items-center gap-1.5">
                  <span>Buscador Inteligente CLI</span>
                  <ArrowRight className="w-3.5 h-3.5 text-blue-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                  Encuentra comandos específicos filtrando por palabras clave, parámetros o temas CCNA.
                </p>
              </div>
            </div>
          </SpotlightCard>

          {/* First Topic Quick Launch */}
          <SpotlightCard
            onClick={() => onSelectTopic('configuracion-inicial-basica')}
            className="cursor-pointer group border-cyan-500/30 hover:border-cyan-400/70 p-4 sm:col-span-2 lg:col-span-1"
          >
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 group-hover:bg-emerald-500/20 group-hover:scale-110 transition-all">
                <Terminal className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold font-sans text-white group-hover:text-emerald-300 transition-colors flex items-center gap-1.5">
                  <span>Guías de Laboratorio CCNA</span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-400 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                  Accede paso a paso a 24 temas completos listos para pegar en Cisco Packet Tracer.
                </p>
              </div>
            </div>
          </SpotlightCard>

        </div>

        {/* Featured Configurations Grid Section */}
        <div className="w-full space-y-4 pt-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
            <div>
              <h2 className="text-lg font-bold font-sans text-white flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-400" />
                <span>Configuraciones Más Buscadas en Laboratorios</span>
              </h2>
              <p className="text-xs text-zinc-400 font-sans">
                Las guías indispensables para estudiantes de Informática, Telecomunicaciones y examen CCNA.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredConfigs.map((cfg) => (
              <SpotlightCard
                key={cfg.id}
                onClick={() => onSelectTopic(cfg.id)}
                className="cursor-pointer group border-zinc-800 hover:border-cyan-500/50 p-4 flex flex-col justify-between space-y-3 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${cfg.badgeColor}`}>
                      {cfg.category}
                    </span>
                    <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <h3 className="text-sm font-bold font-sans text-white group-hover:text-cyan-300 transition-colors leading-tight">
                    {cfg.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-sans line-clamp-2 leading-relaxed">
                    {cfg.description}
                  </p>
                </div>

                <div className="bg-[#070b12] p-2.5 rounded-lg border border-zinc-800 font-mono text-[11px] text-cyan-300 space-y-1 overflow-x-auto relative group/cmd">
                  <pre className="whitespace-pre text-[10px] leading-tight text-zinc-300">
                    {cfg.cmdSnippet}
                  </pre>
                  <button
                    onClick={(e) => handleCopySnippet(e, cfg.cmdSnippet, cfg.id)}
                    className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-zinc-800 text-[9px] font-mono text-zinc-400 hover:text-white"
                  >
                    {copiedCode === cfg.id ? '¡Copiado!' : 'Copiar'}
                  </button>
                </div>

                <div className="pt-1 flex items-center justify-between text-xs font-mono text-cyan-400 font-semibold group-hover:text-cyan-300">
                  <span>Abrir Configuración</span>
                  <span className="text-zinc-600 group-hover:text-cyan-400 font-normal">→</span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Category Explorer Grid Section */}
        <div className="w-full space-y-4 pt-4">
          <div className="border-b border-zinc-800 pb-2">
            <h2 className="text-lg font-bold font-sans text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-cyan-400" />
              <span>Explorar por Módulo de Redes</span>
            </h2>
            <p className="text-xs text-zinc-400 font-sans">
              Estructura organizada según la currícula oficial de Cisco CCNA 200-301.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CCNA_CATEGORIES.map((cat) => {
              const catTopics = getTopicsByCategory(cat.id);
              const firstTopic = catTopics[0];

              return (
                <div
                  key={cat.id}
                  onClick={() => firstTopic && onSelectTopic(firstTopic.id)}
                  className="p-4 rounded-xl bg-[#0d131d] border border-zinc-800 hover:border-cyan-500/40 hover:bg-[#0f1724] transition-all cursor-pointer group space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 group-hover:scale-110 transition-transform">
                        <Terminal className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-mono text-zinc-400">
                        {catTopics.length} temas
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-transform" />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold font-sans text-white group-hover:text-cyan-300 transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-zinc-400 font-sans line-clamp-2 mt-1 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                    <span className="truncate max-w-[180px] text-zinc-500">
                      {firstTopic ? firstTopic.title : ''}
                    </span>
                    <span className="text-cyan-400 font-semibold group-hover:underline">
                      Explorar Módulo →
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
