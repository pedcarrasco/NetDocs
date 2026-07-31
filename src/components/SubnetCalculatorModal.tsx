import React, { useState, useMemo } from 'react';
import { X, Calculator, Copy, Check, Cpu, Network, ShieldCheck, Terminal, HelpCircle } from 'lucide-react';

interface SubnetCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SubnetCalculatorModal: React.FC<SubnetCalculatorModalProps> = ({ isOpen, onClose }) => {
  const [ip, setIp] = useState('192.168.10.0');
  const [cidr, setCidr] = useState(24);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Helper function to convert IP string to 32-bit number
  const ipToLong = (ipStr: string): number => {
    return ipStr
      .split('.')
      .reduce((acc, octet) => (acc << 8) + parseInt(octet || '0', 10), 0) >>> 0;
  };

  // Helper function to convert 32-bit number to IP string
  const longToIp = (long: number): string => {
    return [
      (long >>> 24) & 255,
      (long >>> 16) & 255,
      (long >>> 8) & 255,
      long & 255
    ].join('.');
  };

  // Calculate subnet details
  const calculation = useMemo(() => {
    try {
      const cleanIp = ip.trim();
      const ipLong = ipToLong(cleanIp);
      
      const maskLong = cidr === 0 ? 0 : (~0 << (32 - cidr)) >>> 0;
      const wildcardLong = (~maskLong) >>> 0;
      
      const netLong = (ipLong & maskLong) >>> 0;
      const bcastLong = (netLong | wildcardLong) >>> 0;

      const maskStr = longToIp(maskLong);
      const wildcardStr = longToIp(wildcardLong);
      const netStr = longToIp(netLong);
      const bcastStr = longToIp(bcastLong);

      let firstHostStr = 'N/A';
      let lastHostStr = 'N/A';
      let usableHosts = 0;

      if (cidr < 31) {
        firstHostStr = longToIp(netLong + 1);
        lastHostStr = longToIp(bcastLong - 1);
        usableHosts = Math.max(0, Math.pow(2, 32 - cidr) - 2);
      } else if (cidr === 31) {
        firstHostStr = longToIp(netLong);
        lastHostStr = longToIp(bcastLong);
        usableHosts = 2; // Point-to-point RFC 3021
      } else {
        firstHostStr = longToIp(netLong);
        lastHostStr = longToIp(netLong);
        usableHosts = 1;
      }

      // Determine IP Class
      const firstOctet = (ipLong >>> 24) & 255;
      let ipClass = 'C';
      if (firstOctet < 128) ipClass = 'A';
      else if (firstOctet < 192) ipClass = 'B';
      else if (firstOctet < 224) ipClass = 'C';
      else if (firstOctet < 240) ipClass = 'D (Multicast)';
      else ipClass = 'E (Experimental)';

      // Determine Private vs Public
      let isPrivate = false;
      if (
        (firstOctet === 10) ||
        (firstOctet === 172 && ((ipLong >>> 16) & 255) >= 16 && ((ipLong >>> 16) & 255) <= 31) ||
        (firstOctet === 192 && ((ipLong >>> 16) & 255) === 168)
      ) {
        isPrivate = true;
      }

      // Cisco Commands Output
      const ospfCmd = `router ospf 1\n network ${netStr} ${wildcardStr} area 0`;
      const aclCmd = `access-list 10 permit ${netStr} ${wildcardStr}`;
      const interfaceIp = `${netLong + 1 < bcastLong ? longToIp(netLong + 1) : netStr} ${maskStr}`;

      return {
        ip: cleanIp,
        cidr,
        netStr,
        maskStr,
        wildcardStr,
        bcastStr,
        firstHostStr,
        lastHostStr,
        usableHosts,
        ipClass,
        isPrivate,
        ospfCmd,
        aclCmd,
        interfaceIp
      };
    } catch {
      return null;
    }
  }, [ip, cidr]);

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl rounded-2xl bg-[#0d131d] border border-cyan-500/30 shadow-[0_0_50px_rgba(56,189,248,0.15)] text-zinc-100 overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-zinc-900/90 border-b border-zinc-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold font-sans text-white flex items-center gap-2">
                <span>Calculadora VLSM &amp; Máscara Wildcard</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 uppercase">
                  Telecom &amp; CCNA
                </span>
              </h2>
              <p className="text-xs text-zinc-400 font-sans">
                Calcula subredes, rangos de IP, direcciones Broadcast y Wildcard Mask para OSPF y ACLs Cisco.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors border border-zinc-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Controls */}
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-8 space-y-1.5">
              <label className="text-xs font-mono text-cyan-300 font-medium block">
                Dirección IP o Subred
              </label>
              <input
                type="text"
                value={ip}
                onChange={(e) => setIp(e.target.value)}
                placeholder="ej: 192.168.10.0"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm font-mono text-cyan-300 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30"
              />
            </div>

            <div className="sm:col-span-4 space-y-1.5">
              <label className="text-xs font-mono text-cyan-300 font-medium block">
                Prefijo CIDR (/{cidr})
              </label>
              <select
                value={cidr}
                onChange={(e) => setCidr(Number(e.target.value))}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2.5 text-sm font-mono text-zinc-200 focus:outline-none focus:border-cyan-500"
              >
                {Array.from({ length: 24 }, (_, i) => i + 8).map((p) => (
                  <option key={p} value={p}>
                    /{p} (255.{p >= 16 ? (p >= 24 ? '255.255' : '255') : '0'}...)
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results Grid */}
          {calculation && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                
                {/* Network Address */}
                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-zinc-500 block uppercase tracking-wider">Dirección de Red</span>
                    <span className="text-sm font-bold text-cyan-400">{calculation.netStr} /{calculation.cidr}</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(`${calculation.netStr}/${calculation.cidr}`, 'net')}
                    className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white"
                  >
                    {copiedField === 'net' ? <Check className="w-4 h-4 text-cyan-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Subnet Mask */}
                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-zinc-500 block uppercase tracking-wider">Máscara de Subred</span>
                    <span className="text-sm font-bold text-amber-300">{calculation.maskStr}</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(calculation.maskStr, 'mask')}
                    className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white"
                  >
                    {copiedField === 'mask' ? <Check className="w-4 h-4 text-cyan-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Wildcard Mask (Highlight for Cisco) */}
                <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/40 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] text-cyan-300 font-bold uppercase tracking-wider">Máscara Wildcard (OSPF/ACL)</span>
                      <span className="text-[9px] bg-cyan-500/20 text-cyan-300 px-1.5 rounded">Cisco IOS</span>
                    </div>
                    <span className="text-sm font-bold text-cyan-300">{calculation.wildcardStr}</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(calculation.wildcardStr, 'wildcard')}
                    className="p-1.5 rounded bg-cyan-900/60 hover:bg-cyan-800 text-cyan-200"
                  >
                    {copiedField === 'wildcard' ? <Check className="w-4 h-4 text-cyan-300" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Broadcast Address */}
                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-zinc-500 block uppercase tracking-wider">Dirección Broadcast</span>
                    <span className="text-sm font-bold text-rose-300">{calculation.bcastStr}</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(calculation.bcastStr, 'bcast')}
                    className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white"
                  >
                    {copiedField === 'bcast' ? <Check className="w-4 h-4 text-cyan-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Usable Hosts Range */}
                <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 sm:col-span-2 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-zinc-500 block uppercase tracking-wider">Rango de IPs Útiles para Hosts</span>
                    <span className="text-xs font-semibold text-emerald-300">
                      {calculation.firstHostStr}  —  {calculation.lastHostStr}
                    </span>
                    <span className="text-[10px] text-zinc-400 block mt-0.5">
                      Total: <strong className="text-white">{calculation.usableHosts.toLocaleString()}</strong> hosts útiles | Clase <strong className="text-cyan-300">{calculation.ipClass}</strong> ({calculation.isPrivate ? 'Privada RFC 1918' : 'Pública'})
                    </span>
                  </div>
                </div>
              </div>

              {/* Cisco Code Ready Snippets */}
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2">
                  <span className="text-cyan-400 font-bold flex items-center gap-2">
                    <Terminal className="w-4 h-4" />
                    <span>Sintaxis Cisco IOS Lista para Copiar</span>
                  </span>
                </div>

                <div className="space-y-2 text-[11px]">
                  <div className="flex items-center justify-between p-2 rounded bg-zinc-900 border border-zinc-800">
                    <div className="truncate">
                      <span className="text-zinc-500 mr-2"># OSPF:</span>
                      <span className="text-cyan-300 font-bold">{calculation.ospfCmd.replace('\n ', ' | ')}</span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(calculation.ospfCmd, 'ospfCmd')}
                      className="text-xs text-cyan-400 hover:underline shrink-0 ml-2"
                    >
                      {copiedField === 'ospfCmd' ? '¡Copiado!' : 'Copiar'}
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-2 rounded bg-zinc-900 border border-zinc-800">
                    <div className="truncate">
                      <span className="text-zinc-500 mr-2"># ACL:</span>
                      <span className="text-amber-300 font-bold">{calculation.aclCmd}</span>
                    </div>
                    <button
                      onClick={() => copyToClipboard(calculation.aclCmd, 'aclCmd')}
                      className="text-xs text-cyan-400 hover:underline shrink-0 ml-2"
                    >
                      {copiedField === 'aclCmd' ? '¡Copiado!' : 'Copiar'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-zinc-900/60 border-t border-zinc-800/80 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-black font-mono font-bold text-xs transition-colors shadow-sm shadow-cyan-950"
          >
            Cerrar Calculadora
          </button>
        </div>
      </div>
    </div>
  );
};
