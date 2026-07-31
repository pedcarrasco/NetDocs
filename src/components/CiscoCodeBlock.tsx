import React, { useState } from 'react';
import { Copy, Check, Terminal, Zap } from 'lucide-react';
import { LabVariables } from './LabVariableCustomizer';

interface CiscoCodeBlockProps {
  code: string;
  title?: string;
  showLineNumbers?: boolean;
  labVariables?: LabVariables;
}

export const CiscoCodeBlock: React.FC<CiscoCodeBlockProps> = ({
  code,
  title,
  showLineNumbers = false,
  labVariables
}) => {
  const [copiedStandard, setCopiedStandard] = useState(false);
  const [copiedPacketTracer, setCopiedPacketTracer] = useState(false);

  // Apply lab variables dynamically if provided
  let processedCode = code;
  if (labVariables) {
    if (labVariables.hostname && labVariables.hostname.trim()) {
      processedCode = processedCode.replace(/R1-CAMPUS|R1/g, labVariables.hostname.trim());
    }
    if (labVariables.vlanId && labVariables.vlanId.trim()) {
      processedCode = processedCode.replace(/\b10\b/g, labVariables.vlanId.trim());
    }
    if (labVariables.vlanName && labVariables.vlanName.trim()) {
      processedCode = processedCode.replace(/TELECOM|VENTAS|DATOS/g, labVariables.vlanName.trim());
    }
    if (labVariables.ipAddress && labVariables.ipAddress.trim()) {
      processedCode = processedCode.replace(/192\.168\.10\.1/g, labVariables.ipAddress.trim());
    }
    if (labVariables.interfaceName && labVariables.interfaceName.trim()) {
      processedCode = processedCode.replace(/GigabitEthernet0\/0\/0/g, labVariables.interfaceName.trim());
    }
  }

  // Copy standard raw text
  const handleCopyStandard = () => {
    navigator.clipboard.writeText(processedCode);
    setCopiedStandard(true);
    setTimeout(() => setCopiedStandard(false), 2000);
  };

  // Copy Packet Tracer Ready text (strips CLI prompts like R1(config)#)
  const handleCopyPacketTracer = () => {
    const lines = processedCode.trim().split('\n');
    const cleanLines = lines.map((line) => {
      const trimmed = line.trim();
      // Keep comment lines intact
      if (trimmed.startsWith('!') || trimmed.startsWith('#')) return line;

      // Regex to remove Cisco prompts (e.g. R1(config)#, Switch#, Router>, etc)
      const promptRegex = /^([A-Za-z0-9_-]+(?:>|#|\(config[^\)]*\)#|\(config-if[^\)]*\)#|\(config-line[^\)]*\)#|\(config-router[^\)]*\)#|\(config-vlan[^\)]*\)#|\(config-dhcp[^\)]*\)#|\(config-ext-nacl[^\)]*\)#|\(config-std-nacl[^\)]*\)#|\(config-if-range[^\)]*\)#|\([^\)]+\)\s*>)?)\s*(.*)$/;
      const match = line.match(promptRegex);
      if (match && match[2] !== undefined) {
        return match[2];
      }
      return line;
    });

    navigator.clipboard.writeText(cleanLines.join('\n'));
    setCopiedPacketTracer(true);
    setTimeout(() => setCopiedPacketTracer(false), 2000);
  };

  // Helper function to colorize Cisco IOS syntax
  const highlightCiscoLine = (line: string): React.ReactNode => {
    // Comment line
    if (line.trim().startsWith('!') || line.trim().startsWith('#')) {
      return <span className="text-zinc-500 italic">{line}</span>;
    }

    // Split line into prompt vs command body if prompt exists
    const promptRegex = /^([A-Za-z0-9_-]+(?:>|#|\(config[^\)]*\)#|\(config-if[^\)]*\)#|\(config-line[^\)]*\)#|\(config-router[^\)]*\)#|\(config-vlan[^\)]*\)#|\(config-dhcp[^\)]*\)#|\(config-ext-nacl[^\)]*\)#|\(config-std-nacl[^\)]*\)#|\(config-if-range[^\)]*\)#|\([^\)]+\)\s*>)?)\s*(.*)$/;
    const match = line.match(promptRegex);

    let promptPart = '';
    let bodyPart = line;

    if (match && match[1] && match[2] !== undefined) {
      promptPart = match[1];
      bodyPart = match[2];
    }

    // Process body tokens (IP addresses, keywords, variables, subcommands)
    const tokenizedBody = bodyPart.split(/(\s+)/).map((token, i) => {
      // Variables <LIKE_THIS>
      if (/^<[^>]+>$/.test(token)) {
        return (
          <span key={i} className="text-pink-400 font-medium font-mono">
            {token}
          </span>
        );
      }
      // IP address or Subnet Mask
      if (/\b(?:\d{1,3}\.){3}\d{1,3}\b/.test(token) || /\b(?:[0-9a-fA-F]{1,4}:){2,7}[0-9a-fA-F]{1,4}\b/.test(token)) {
        return (
          <span key={i} className="text-amber-300 font-mono font-semibold">
            {token}
          </span>
        );
      }
      // Wildcard or CIDR /prefix
      if (/\b(?:0\.\d{1,3}\.\d{1,3}\.\d{1,3}|\/\d{1,2})\b/.test(token)) {
        return (
          <span key={i} className="text-amber-400 font-mono font-semibold">
            {token}
          </span>
        );
      }
      // Cisco Major Keywords
      const majorKeywords = [
        'configure', 'terminal', 'interface', 'ip', 'ipv6', 'router', 'ospf', 'vlan',
        'switchport', 'mode', 'access', 'trunk', 'enable', 'secret', 'password',
        'no', 'shutdown', 'description', 'show', 'copy', 'running-config',
        'startup-config', 'line', 'console', 'vty', 'banner', 'motd', 'service',
        'password-encryption', 'hostname', 'spanning-tree', 'channel-group',
        'access-list', 'access-group', 'nat', 'inside', 'outside', 'overload',
        'dhcp', 'pool', 'excluded-address', 'default-router', 'dns-server',
        'crypto', 'key', 'generate', 'rsa', 'transport', 'input', 'port-security',
        'errdisable', 'lldp', 'cdp', 'ping', 'traceroute', 'debug', 'undebug'
      ];

      if (majorKeywords.includes(token.toLowerCase())) {
        return (
          <span key={i} className="text-cyan-400 font-semibold">
            {token}
          </span>
        );
      }

      // Secondary keywords / options
      const subKeywords = [
        'area', 'active', 'passive', 'desirable', 'auto', 'on', 'sticky', 'violation',
        'shutdown', 'restrict', 'protect', 'primary', 'secondary', 'portfast',
        'bpduguard', 'helper-address', 'unicast-routing', 'link-local', 'eui-64',
        'dot1q', 'encapsulation', 'allowed', 'native', 'version', 'modulus', 'local',
        'recovery', 'cause', 'interval', 'speed', 'duplex', 'logging', 'synchronous',
        'exec-timeout', 'permit', 'deny', 'host', 'any', 'eq', 'remark', 'tcp', 'udp',
        'icmp', 'overload', 'lease', 'domain-name'
      ];

      if (subKeywords.includes(token.toLowerCase())) {
        return (
          <span key={i} className="text-emerald-300">
            {token}
          </span>
        );
      }

      return <span key={i}>{token}</span>;
    });

    return (
      <>
        {promptPart && (
          <span className="text-blue-400 font-semibold select-none pr-1 font-mono">
            {promptPart}
          </span>
        )}
        <span className="text-zinc-200">{tokenizedBody}</span>
      </>
    );
  };

  const lines = processedCode.trim().split('\n');

  return (
    <div className="my-4 rounded-xl border border-zinc-800 bg-[#0d131d] overflow-hidden shadow-xl">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-zinc-900/90 border-b border-zinc-800 text-xs text-zinc-400">
        <div className="flex items-center gap-2 font-mono text-zinc-300">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span className="font-semibold text-white">{title || 'Cisco IOS Command Line'}</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Packet Tracer Ready Copy Button */}
          <button
            onClick={handleCopyPacketTracer}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-950/80 hover:bg-cyan-900/90 text-cyan-300 border border-cyan-500/40 text-[11px] font-mono transition-all shadow-sm"
            title="Copia los comandos sin los prompts para pegado directo en Packet Tracer"
          >
            <Zap className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
            <span>{copiedPacketTracer ? '¡Script Copiado!' : 'Copia Packet Tracer ⚡'}</span>
          </button>

          {/* Standard Copy Button */}
          <button
            onClick={handleCopyStandard}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors border border-zinc-700/60 text-[11px] font-mono"
            title="Copiar texto completo"
          >
            {copiedStandard ? (
              <>
                <Check className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-cyan-400 font-medium">¡Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copiar</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Area */}
      <div className="p-4 overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed bg-[#0b0f17] custom-scrollbar">
        {lines.map((line, idx) => (
          <div key={idx} className="flex">
            {showLineNumbers && (
              <span className="inline-block w-8 shrink-0 text-right pr-4 text-zinc-600 select-none text-xs font-mono">
                {idx + 1}
              </span>
            )}
            <div className="whitespace-pre">{highlightCiscoLine(line)}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
