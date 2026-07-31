import React, { useState } from 'react';
import { CCNATopic } from '../types/ccna';
import { CiscoCodeBlock } from './CiscoCodeBlock';
import { LabVariableCustomizer, DEFAULT_LAB_VARIABLES, LabVariables } from './LabVariableCustomizer';
import {
  BookOpen,
  Code2,
  CheckCircle2,
  Trash2,
  AlertTriangle,
  Lightbulb,
  Info,
  Bookmark,
  Share2,
  Check,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Terminal,
  Layers,
  HelpCircle,
  Sliders,
  Cpu
} from 'lucide-react';

interface TopicViewProps {
  topic: CCNATopic;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onNavigateTopic: (topicId: string) => void;
  prevTopic?: CCNATopic;
  nextTopic?: CCNATopic;
}

export const TopicView: React.FC<TopicViewProps> = ({
  topic,
  isFavorite,
  onToggleFavorite,
  onNavigateTopic,
  prevTopic,
  nextTopic
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [labVariables, setLabVariables] = useState<LabVariables>(DEFAULT_LAB_VARIABLES);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleVariableChange = (key: keyof LabVariables, value: string) => {
    setLabVariables((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetVariables = () => {
    setLabVariables(DEFAULT_LAB_VARIABLES);
  };

  const renderNoteIcon = (type: string) => {
    switch (type) {
      case 'tip': return <Lightbulb className="w-5 h-5 text-amber-400 shrink-0" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />;
      case 'error': return <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />;
      default: return <Info className="w-5 h-5 text-sky-400 shrink-0" />;
    }
  };

  const getNoteBorder = (type: string) => {
    switch (type) {
      case 'tip': return 'border-amber-500/30 bg-amber-500/5 text-amber-200';
      case 'warning': return 'border-amber-500/40 bg-amber-500/10 text-amber-100';
      case 'error': return 'border-rose-500/40 bg-rose-500/10 text-rose-100';
      default: return 'border-sky-500/30 bg-sky-500/5 text-sky-200';
    }
  };

  return (
    <article className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-16">
      {/* 1. Header Block */}
      <header className="space-y-4 pb-6 border-b border-zinc-800">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded text-[10px] font-mono font-bold tracking-wider uppercase bg-cyan-600/10 text-cyan-400 border border-cyan-500/30">
              {topic.domain}
            </span>
            <span className="px-2.5 py-1 rounded text-[10px] font-mono font-medium tracking-wider uppercase bg-zinc-900 text-zinc-300 border border-zinc-800">
              {topic.categoryName}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 text-xs font-mono transition-colors"
              title="Copiar enlace directo"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-cyan-400">Enlace copiado</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Compartir</span>
                </>
              )}
            </button>

            <button
              onClick={onToggleFavorite}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-colors ${
                isFavorite
                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-300 font-medium'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-amber-400'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isFavorite ? 'fill-current text-amber-400' : ''}`} />
              <span>{isFavorite ? 'Guardado' : 'Guardar'}</span>
            </button>
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold font-sans text-white tracking-tight leading-tight">
          {topic.title}
        </h1>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {topic.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900/90 text-cyan-300/80 border border-zinc-800/80"
            >
              #{tag}
            </span>
          ))}
        </div>
      </header>

      {/* Lab Variable Customizer Toolbar */}
      <LabVariableCustomizer
        variables={labVariables}
        onChangeVariable={handleVariableChange}
        onReset={handleResetVariables}
        isOpen={isCustomizerOpen}
        onToggleOpen={() => setIsCustomizerOpen(!isCustomizerOpen)}
      />

      {/* 2. Descripción */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-white flex items-center gap-2 font-sans">
          <span className="w-2 h-2 bg-cyan-400 rounded-full inline-block"></span>
          <span>Descripción Técnica &amp; Fundamento</span>
        </h2>
        <div className="p-4 rounded-xl bg-[#0d131d] border border-zinc-800/90 text-zinc-300 text-sm leading-relaxed font-sans shadow-sm">
          {topic.description}
        </div>
      </section>

      {/* 3. Sintaxis */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-white flex items-center gap-2 font-sans">
          <span className="w-2 h-2 bg-cyan-400 rounded-full inline-block"></span>
          <span>Sintaxis Cisco IOS</span>
        </h2>
        <p className="text-xs text-zinc-400">
          Estructura del comando con parámetros variables entre corchetes angulares <code className="text-pink-400 font-mono">&lt;VARIABLE&gt;</code>.
        </p>
        <CiscoCodeBlock code={topic.syntax} title="Sintaxis del Comando" labVariables={labVariables} />
      </section>

      {/* 4. Ejemplo Completo */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-white flex items-center gap-2 font-sans">
          <span className="w-2 h-2 bg-cyan-400 rounded-full inline-block"></span>
          <span>Ejemplo Completo de Configuración</span>
        </h2>
        {topic.example.title && (
          <p className="text-xs font-mono text-cyan-300 font-medium bg-cyan-950/60 px-3 py-1.5 rounded-lg border border-cyan-500/30 inline-block">
            Escenario: {topic.example.title}
          </p>
        )}
        <CiscoCodeBlock
          code={topic.example.code}
          title="Cisco IOS CLI Output (Packet Tracer Ready)"
          showLineNumbers
          labVariables={labVariables}
        />
      </section>

      {/* 5. Explicación de Parámetros */}
      {topic.parameters.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-white flex items-center gap-2 font-sans">
            <span className="w-2 h-2 bg-cyan-400 rounded-full inline-block"></span>
            <span>Explicación de Parámetros y Palabras Clave</span>
          </h2>
          <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-[#0d131d]">
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-zinc-900/90 text-zinc-400 font-mono text-[10px] uppercase tracking-widest border-b border-zinc-800">
                <tr>
                  <th className="p-3.5 w-1/3">Parámetro / Palabra Clave</th>
                  <th className="p-3.5">Descripción</th>
                  <th className="p-3.5 w-1/4 hidden sm:table-cell">Ejemplo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80">
                {topic.parameters.map((param, idx) => (
                  <tr key={idx} className="hover:bg-zinc-800/40 transition-colors">
                    <td className="p-3.5 font-mono text-cyan-300 font-semibold align-top">
                      {param.name}
                    </td>
                    <td className="p-3.5 text-zinc-300 leading-relaxed align-top">
                      {param.description}
                    </td>
                    <td className="p-3.5 font-mono text-amber-300 text-[11px] align-top hidden sm:table-cell">
                      {param.exampleValue || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 6. Verificación */}
      {topic.verification.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-white flex items-center gap-2 font-sans">
            <span className="w-2 h-2 bg-cyan-400 rounded-full inline-block"></span>
            <span>Comandos de Verificación &amp; Diagnóstico</span>
          </h2>
          <div className="space-y-3">
            {topic.verification.map((v, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#0d131d] border border-zinc-800 space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs text-cyan-300 font-semibold bg-zinc-950 px-3 py-2 rounded-lg border border-zinc-800">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span>{v.command}</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed font-sans pl-1">
                  {v.explanation}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. Eliminar Configuración */}
      {topic.deletion.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-white flex items-center gap-2 font-sans">
            <span className="w-2 h-2 bg-rose-500 rounded-full inline-block"></span>
            <span>Eliminar Configuración (Comando "no")</span>
          </h2>
          <div className="space-y-3">
            {topic.deletion.map((d, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-rose-950/10 border border-rose-900/30 space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs text-rose-300 font-semibold bg-zinc-950 px-3 py-2 rounded-lg border border-rose-900/40">
                  <span className="text-rose-400 font-bold">no</span>
                  <span>{d.command.replace(/^no\s+/, '')}</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed font-sans pl-1">
                  {d.explanation}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. Notas y Errores Comunes */}
      {topic.notes.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-white flex items-center gap-2 font-sans">
            <span className="w-2 h-2 bg-amber-500 rounded-full inline-block"></span>
            <span>Notas &amp; Errores Frecuentes en Exámenes</span>
          </h2>
          <div className="space-y-3">
            {topic.notes.map((note, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl border flex items-start gap-3 ${getNoteBorder(note.type)}`}
              >
                {renderNoteIcon(note.type)}
                <div className="space-y-1">
                  <h3 className="font-bold text-xs uppercase tracking-wider">
                    {note.title}
                  </h3>
                  <p className="text-xs leading-relaxed font-sans">
                    {note.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Topic Pagination Footer */}
      <footer className="pt-8 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4">
        {prevTopic ? (
          <button
            onClick={() => onNavigateTopic(prevTopic.id)}
            className="flex items-center gap-2 p-3 rounded-xl bg-[#0d131d] hover:bg-zinc-800 border border-zinc-800 text-left transition-colors max-w-[45%]"
          >
            <ChevronLeft className="w-5 h-5 text-cyan-400 shrink-0" />
            <div className="overflow-hidden">
              <span className="text-[10px] font-mono text-zinc-500 block uppercase tracking-wider">Anterior</span>
              <span className="text-xs font-semibold text-zinc-200 truncate block">{prevTopic.title}</span>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextTopic ? (
          <button
            onClick={() => onNavigateTopic(nextTopic.id)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-black font-semibold text-xs shadow-md shadow-cyan-950 text-right transition-colors ml-auto max-w-[50%]"
          >
            <div className="overflow-hidden">
              <span className="text-[10px] font-mono text-cyan-950 font-bold block uppercase tracking-wider">Siguiente</span>
              <span className="text-xs font-bold truncate block">{nextTopic.title}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-black shrink-0" />
          </button>
        ) : (
          <div />
        )}
      </footer>
    </article>
  );
};
