import { CCNATopic } from '../../types/ccna';

export const natPatTopics: CCNATopic[] = [
  {
    id: 'nat-estatico-dinamico-pat',
    categoryId: 'nat',
    categoryName: 'NAT & PAT',
    title: 'NAT Estático, NAT Dinámico y PAT (Port Address Translation)',
    domain: '4.0 IP Services',
    description: 'Traduce direcciones IPv4 privadas RFC 1918 a direcciones IPv4 públicas globales. Cubre NAT Estático (mapeo 1:1 para servidores públicos), NAT Dinámico (pool de IPs) y PAT con sobrecarga (Overload) para compartir una única IP pública entre miles de hosts.',
    syntax: `# 1. Definir interfaces Inside y Outside (Obligatorio en todos los modos)
<NOMBRE>(config)# interface <INT_INTERNA>
<NOMBRE>(config-if)# ip nat inside
<NOMBRE>(config)# interface <INT_EXTERNA>
<NOMBRE>(config-if)# ip nat outside

# 2. NAT Estático (1 a 1 para Servidores Web/DMZ)
<NOMBRE>(config)# ip nat inside source static <IP_PRIVADA_LOCAL> <IP_PÚBLICA_GLOBAL>

# 3. PAT con Sobrecarga (Overload) usando la IP de la interfaz WAN (El más común en CCNA)
<NOMBRE>(config)# access-list <ID_ACL> permit <RED_LOCAL> <WILDCARD>
<NOMBRE>(config)# ip nat inside source list <ID_ACL> interface <INT_WAN> overload`,
    example: {
      title: 'Configurar PAT Overload para la LAN 192.168.10.0/24 y NAT Estático para Servidor Web',
      code: `Router-NAT# configure terminal
! 1. Marcar interfaz LAN interna y WAN externa
Router-NAT(config)# interface GigabitEthernet0/0/0
Router-NAT(config-if)# description === LAN INTERNA ===
Router-NAT(config-if)# ip nat inside
Router-NAT(config-if)# exit

Router-NAT(config)# interface GigabitEthernet0/0/1
Router-NAT(config-if)# description === ENLACE WAN ISP ===
Router-NAT(config-if)# ip nat outside
Router-NAT(config-if)# exit

! 2. NAT Estático para el Servidor Web (192.168.10.50 -> 203.0.113.10)
Router-NAT(config)# ip nat inside source static 192.168.10.50 203.0.113.10

! 3. PAT Overload para todos los usuarios de la LAN (192.168.10.0/24)
Router-NAT(config)# access-list 1 permit 192.168.10.0 0.0.0.255
Router-NAT(config)# ip nat inside source list 1 interface GigabitEthernet0/0/1 overload`
    },
    parameters: [
      { name: 'ip nat inside / outside', description: 'Define la frontera de traducción. `inside`: red interna privada. `outside`: red pública externa o Internet.', exampleValue: 'ip nat inside' },
      { name: 'overload (PAT)', description: 'Utiliza los números de puerto TCP/UDP de Capa 4 para mapear hasta 65,000 conexiones simultáneas usando una sola dirección IP pública.', exampleValue: 'overload' },
      { name: 'ip nat inside source static', description: 'Mapeo bidireccional permanente de una dirección IP privada interna a una IP pública global.', exampleValue: '192.168.10.50 203.0.113.10' }
    ],
    verification: [
      { command: 'show ip nat translations', explanation: 'Muestra la tabla activa de traducciones NAT/PAT indicando Inside Local, Inside Global, Outside Local y Outside Global.' },
      { command: 'show ip nat statistics', explanation: 'Muestra el número total de traducciones activas, interfaces inside/outside configuradas y hits/misses.' },
      { command: 'clear ip nat translation *', explanation: 'Limpia la tabla de traducciones dinámicas NAT (útil para pruebas en laboratorios).' }
    ],
    deletion: [
      { command: 'no ip nat inside source list 1 interface GigabitEthernet0/0/1 overload', explanation: 'Elimina la regla PAT activa.' },
      { command: 'no ip nat inside', explanation: 'Remueve la designación de interfaz interna de NAT.' }
    ],
    notes: [
      { type: 'tip', title: 'Términos Clave de NAT', content: '1. **Inside Local**: IP privada del host. 2. **Inside Global**: IP pública que ve Internet. 3. **Outside Global**: IP pública real del servidor en Internet.' },
      { type: 'error', title: 'Error Olvidar `overload`', content: 'Si omites la palabra `overload` al final de `ip nat inside source list...`, se comportará como NAT Dinámico regular y solo los primeros hosts (igual al número de IPs públicas) tendrán salida a Internet.' }
    ],
    tags: ['nat', 'pat', 'ip nat inside', 'ip nat outside', 'overload', 'inside local', 'inside global', 'show ip nat translations']
  }
];
