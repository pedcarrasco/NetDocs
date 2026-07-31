import React from 'react';
import { Sliders, RefreshCw, Sparkles, Check, Cpu } from 'lucide-react';

export interface LabVariables {
  hostname: string;
  vlanId: string;
  vlanName: string;
  ipAddress: string;
  subnetMask: string;
  interfaceName: string;
  ospfArea: string;
}

export const DEFAULT_LAB_VARIABLES: LabVariables = {
  hostname: 'R1-CAMPUS',
  vlanId: '10',
  vlanName: 'TELECOM',
  ipAddress: '192.168.10.1',
  subnetMask: '255.255.255.0',
  interfaceName: 'GigabitEthernet0/0/0',
  ospfArea: '0'
};

interface LabVariableCustomizerProps {
  variables: LabVariables;
  onChangeVariable: (key: keyof LabVariables, value: string) => void;
  onReset: () => void;
  isOpen: boolean;
  onToggleOpen: () => void;
}

export const LabVariableCustomizer: React.FC<LabVariableCustomizerProps> = ({
  variables,
  onChangeVariable,
  onReset,
  isOpen,
  onToggleOpen
}) => {
  return (
    <div className="rounded-xl bg-[#0d131d] border border-cyan-500/30 overflow-hidden shadow-lg mb-6">
      {/* Bar Header */}
      <div
        onClick={onToggleOpen}
        className="px-4 py-3 bg-zinc-900/90 border-b border-zinc-800 flex items-center justify-between cursor-pointer hover:bg-zinc-800/60 transition-colors select-none"
      >
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold font-mono text-white flex items-center gap-2">
              <span>Personalizador de Variables de Laboratorio</span>
              <span className="text-[10px] font-normal px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/20">
                Aplica a comandos
              </span>
            </h3>
            <p className="text-[11px] text-zinc-400 font-sans">
              Escribe tus valores de laboratorio para actualizar en tiempo real los ejemplos Cisco IOS.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onReset();
            }}
            className="flex items-center gap-1 text-[11px] font-mono text-zinc-400 hover:text-cyan-300 px-2 py-1 rounded bg-zinc-800/80 border border-zinc-700/60"
            title="Restablecer valores por defecto"
          >
            <RefreshCw className="w-3 h-3" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <span className="text-xs font-mono text-cyan-400 font-bold">
            {isOpen ? '▲ Ocultar' : '▼ Editar Variables'}
          </span>
        </div>
      </div>

      {/* Input Controls */}
      {isOpen && (
        <div className="p-4 bg-zinc-950/80 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 animate-fade-in font-mono text-xs">
          
          <div className="space-y-1">
            <label className="text-[10px] text-cyan-300 uppercase block font-semibold">Hostname / Router</label>
            <input
              type="text"
              value={variables.hostname}
              onChange={(e) => onChangeVariable('hostname', e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-cyan-500 text-xs"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-cyan-300 uppercase block font-semibold">VLAN ID / Nombre</label>
            <div className="flex gap-1">
              <input
                type="text"
                value={variables.vlanId}
                onChange={(e) => onChangeVariable('vlanId', e.target.value)}
                placeholder="10"
                className="w-16 bg-zinc-900 border border-zinc-800 rounded px-2 py-1.5 text-zinc-200 focus:outline-none focus:border-cyan-500 text-xs text-center"
              />
              <input
                type="text"
                value={variables.vlanName}
                onChange={(e) => onChangeVariable('vlanName', e.target.value)}
                placeholder="VENTAS"
                className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-cyan-500 text-xs"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-cyan-300 uppercase block font-semibold">IP Gateway / Máscara</label>
            <input
              type="text"
              value={variables.ipAddress}
              onChange={(e) => onChangeVariable('ipAddress', e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1.5 text-amber-300 focus:outline-none focus:border-cyan-500 text-xs"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-cyan-300 uppercase block font-semibold">Interfaz Física</label>
            <input
              type="text"
              value={variables.interfaceName}
              onChange={(e) => onChangeVariable('interfaceName', e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1.5 text-zinc-200 focus:outline-none focus:border-cyan-500 text-xs"
            />
          </div>

        </div>
      )}
    </div>
  );
};
