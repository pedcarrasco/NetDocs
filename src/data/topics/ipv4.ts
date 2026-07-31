import { CCNATopic } from '../../types/ccna';

export const ipv4Topics: CCNATopic[] = [
  {
    id: 'ipv4-direccionamiento-subnetting',
    categoryId: 'ipv4',
    categoryName: 'IPv4 & Subnetting',
    title: 'Direccionamiento IPv4 y Subnetting VLSM',
    domain: '1.0 Network Fundamentals',
    description: 'Estructura de direcciones IPv4 (32 bits), clases de direcciones (A, B, C, Privadas RFC 1918), máscaras de subred en notación decimal y notación CIDR (/prefix). Tabla de referencia rápida de subredes.',
    syntax: `# Formato de dirección IPv4
<OCTETO_1>.<OCTETO_2>.<OCTETO_3>.<OCTETO_4> / <PREFIJO_CIDR>

# Rangos RFC 1918 (Privadas)
Clase A: 10.0.0.0 /8        (10.0.0.0 a 10.255.255.255)
Clase B: 172.16.0.0 /12     (172.16.0.0 a 172.31.255.255)
Clase C: 192.168.0.0 /16    (192.168.0.0 a 192.168.255.255)`,
    example: {
      title: 'Configuración de Subredes VLSM en Interfaces de Router',
      code: `Router-R1# configure terminal
! Subred /24 (254 hosts)
Router-R1(config)# interface GigabitEthernet0/0/0
Router-R1(config-if)# ip address 10.10.10.1 255.255.255.0
Router-R1(config-if)# no shutdown

! Subred /27 (30 hosts)
Router-R1(config)# interface GigabitEthernet0/0/1
Router-R1(config-if)# ip address 10.10.10.129 255.255.255.224
Router-R1(config-if)# no shutdown

! Enlace Punto a Punto /30 (2 hosts)
Router-R1(config)# interface GigabitEthernet0/0/2
Router-R1(config-if)# ip address 10.10.99.1 255.255.255.252
Router-R1(config-if)# no shutdown`
    },
    parameters: [
      { name: '/24 (255.255.255.0)', description: '256 direcciones totales, 254 útiles para hosts. Salto en octeto 4 = 1.', exampleValue: '192.168.1.0/24' },
      { name: '/27 (255.255.255.224)', description: '32 direcciones totales, 30 útiles. Saltos de 32 en octeto 4.', exampleValue: '10.10.10.128/27' },
      { name: '/30 (255.255.255.252)', description: '4 direcciones totales, 2 útiles (ej. .1 y .2). Estándar tradicional para enlaces WAN/Punto a Punto.', exampleValue: '10.10.99.0/30' },
      { name: '/31 (255.255.255.254)', description: 'RFC 3021. 2 direcciones útiles para enlaces punto a punto puros (soportado en IOS moderno).', exampleValue: '10.10.99.0/31' }
    ],
    verification: [
      { command: 'show ip route connected', explanation: 'Verifica las subredes IPv4 directamente conectadas con su prefijo en la tabla de enrutamiento.' },
      { command: 'show ip interface brief | exclude unassigned', explanation: 'Muestra solo las interfaces que tienen una IP asignada y activa.' }
    ],
    deletion: [
      { command: 'no ip address', explanation: 'Elimina la dirección IPv4 asignada a la interfaz.' }
    ],
    notes: [
      { type: 'tip', title: 'Fórmula de Hosts Útiles', content: 'Hosts Útiles = 2^(32 - Prefijo) - 2. Se restan 2 por la dirección de Red (todos los bits de host en 0) y el Broadcast (todos los bits de host en 1).' },
      { type: 'warning', title: 'Direcciones Reservadas', content: 'Recuerda que 127.0.0.0/8 es Loopback interna y 169.254.0.0/16 es APIPA (Auto-IP privada cuando falla DHCP).' }
    ],
    tags: ['ipv4', 'subnetting', 'cidr', 'vlsm', 'rfc 1918', 'mascara', 'broadcast']
  }
];
