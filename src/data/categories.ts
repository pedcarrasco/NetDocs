import { CCNACategory } from '../types/ccna';

export const CCNA_CATEGORIES: CCNACategory[] = [
  {
    id: 'configuracion-inicial',
    name: 'Configuración Inicial',
    icon: 'Terminal',
    domain: '1.0 Network Fundamentals',
    description: 'Configuraciones básicas de acceso, nombres, banners y seguridad de consola/VTY.'
  },
  {
    id: 'interfaces',
    name: 'Interfaces',
    icon: 'Network',
    domain: '1.0 Network Fundamentals',
    description: 'Configuración de velocidad, dúplex, descripciones, IP y rangos de interfaces.'
  },
  {
    id: 'ipv4',
    name: 'IPv4 & Subnetting',
    icon: 'Binary',
    domain: '1.0 Network Fundamentals',
    description: 'Direccionamiento estático IPv4, máscaras, subredes y direcciones secundarias.'
  },
  {
    id: 'ipv6',
    name: 'IPv6',
    icon: 'Globe',
    domain: '1.0 Network Fundamentals',
    description: 'Configuración Unicast, SLAAC, EUI-64, Link-Local y enrutamiento IPv6.'
  },
  {
    id: 'vlan',
    name: 'VLANs & VTP',
    icon: 'Layers',
    domain: '2.0 Network Access',
    description: 'Creación de VLANs, asignación de puertos access, voz, gestión e interfaz SVI.'
  },
  {
    id: 'trunking',
    name: 'Trunking (802.1Q)',
    icon: 'GitBranch',
    domain: '2.0 Network Access',
    description: 'Configuración de enlaces troncales, VLAN nativa, VLANs permitidas y DTP.'
  },
  {
    id: 'stp',
    name: 'Spanning Tree (STP)',
    icon: 'GitMerge',
    domain: '2.0 Network Access',
    description: 'PVST+, Rapid PVST+, Root Bridge primario/secundario, PortFast y BPDU Guard.'
  },
  {
    id: 'etherchannel',
    name: 'EtherChannel',
    icon: 'Combine',
    domain: '2.0 Network Access',
    description: 'Agregación de enlaces con LACP y PAgP en Capa 2 y Capa 3.'
  },
  {
    id: 'routing-estatico',
    name: 'Routing Estático',
    icon: 'Signpost',
    domain: '3.0 IP Connectivity',
    description: 'Rutas por defecto, rutas de red, host, flotantes e IPv6 estáticas.'
  },
  {
    id: 'ospf',
    name: 'OSPF (v2 & v3)',
    icon: 'Cpu',
    domain: '3.0 IP Connectivity',
    description: 'OSPF área única, comando network, Router ID, interfaz pasiva, métricas y default-route.'
  },
  {
    id: 'acl',
    name: 'ACL (Listas de Control)',
    icon: 'ShieldCheck',
    domain: '5.0 Security Fundamentals',
    description: 'ACLs IPv4 Estándar (1-99), Extendidas (100-199), Nombradas y filtrado VTY.'
  },
  {
    id: 'nat',
    name: 'NAT & PAT',
    icon: 'ArrowRightLeft',
    domain: '4.0 IP Services',
    description: 'NAT Estático 1 a 1, NAT Dinámico con Pool y PAT (Overload con interfaz o pool).'
  },
  {
    id: 'dhcp',
    name: 'DHCP & Relay',
    icon: 'Server',
    domain: '4.0 IP Services',
    description: 'Servidor DHCP en IOS, direcciones excluidas, cliente DHCP e IP Helper-Address.'
  },
  {
    id: 'ssh',
    name: 'SSH & Securización',
    icon: 'Lock',
    domain: '5.0 Security Fundamentals',
    description: 'SSH v2, generación de llaves RSA, usuarios locales, cifrado de claves y timeout.'
  },
  {
    id: 'port-security',
    name: 'Port Security',
    icon: 'ShieldAlert',
    domain: '5.0 Security Fundamentals',
    description: 'Límite de MACs, MAC Sticky, modos de violación (shutdown, restrict, protect) y recovery.'
  },
  {
    id: 'wireless',
    name: 'Wireless (WLAN)',
    icon: 'Wifi',
    domain: '2.0 Network Access',
    description: 'Conceptos de WLC, SSIDs, seguridad WPA2/WPA3, modos de AP y CAPWAP.'
  },
  {
    id: 'show-commands',
    name: 'Comandos Show',
    icon: 'Eye',
    domain: '1.0 Network Fundamentals',
    description: 'Cheat sheet completo de verificación y estado de la red en Cisco IOS.'
  },
  {
    id: 'debug-commands',
    name: 'Comandos Debug',
    icon: 'Bug',
    domain: '1.0 Network Fundamentals',
    description: 'Diagnóstico en tiempo real, eventos OSPF/IP, undebug all y uso seguro de buffers.'
  },
  {
    id: 'optimizacion',
    name: 'Mejores Prácticas y Rendimiento',
    icon: 'Zap',
    domain: '4.0 IP Services',
    description: 'Ajuste de MTU/MSS, QoS CoS/DSCP, Storm Control, CoPP y optimización de tráfico.'
  }
];
