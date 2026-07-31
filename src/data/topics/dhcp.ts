import { CCNATopic } from '../../types/ccna';

export const dhcpTopics: CCNATopic[] = [
  {
    id: 'dhcp-servidor-y-relay',
    categoryId: 'dhcp',
    categoryName: 'DHCP & Relay',
    title: 'Servidor DHCP en IOS, Exclusiones y DHCP Relay (IP Helper-Address)',
    domain: '4.0 IP Services',
    description: 'Configura un Router Cisco como Servidor DHCP dinámico para asignar automáticamente IP, Máscara, Gateway y DNS a clientes. Explica la configuración de DHCP Relay (`ip helper-address`) para reenviar solicitudes broadcast DHCP a través de subredes.',
    syntax: `# 1. Excluir direcciones estáticas (Ej. Gateways, Impresoras, Servidores)
<NOMBRE>(config)# ip dhcp excluded-address <IP_INICIAL> [<IP_FINAL>]

# 2. Crear el Pool DHCP
<NOMBRE>(config)# ip dhcp pool <NOMBRE_POOL>
<NOMBRE>(config-dhcp)# network <RED_IPV4> <MÁSCARA>
<NOMBRE>(config-dhcp)# default-router <IP_GATEWAY>
<NOMBRE>(config-dhcp)# dns-server <IP_DNS_1> [<IP_DNS_2>]
<NOMBRE>(config-dhcp)# domain-name <DOMINIO>
<NOMBRE>(config-dhcp)# lease <DÍAS> [<HORAS>] [<MINUTOS>]

# 3. DHCP Relay Agent (En la interfaz SVI o Router de la LAN sin servidor)
<NOMBRE>(config-if)# ip helper-address <IP_SERVIDOR_DHCP_CENTRAL>`,
    example: {
      title: 'Configurar Pool DHCP para LAN Ventas y Agente Relay en Router R2',
      code: `! ===== SERVIDOR DHCP CENTRAL EN R1 =====
R1-HQ# configure terminal
! Excluir las primeras 10 IPs para dispositivos estáticos
R1-HQ(config)# ip dhcp excluded-address 192.168.10.1 192.168.10.10
R1-HQ(config)# ip dhcp excluded-address 192.168.10.254

R1-HQ(config)# ip dhcp pool POOL_VENTAS_V10
R1-HQ(config-dhcp)# network 192.168.10.0 255.255.255.0
R1-HQ(config-dhcp)# default-router 192.168.10.1
R1-HQ(config-dhcp)# dns-server 8.8.8.8 1.1.1.1
R1-HQ(config-dhcp)# domain-name empresa.com
R1-HQ(config-dhcp)# lease 7
R1-HQ(config-dhcp)# exit

! ===== AGENTE RELAY EN R2 (Sucursal Remota) =====
R2-Branch(config)# interface GigabitEthernet0/0/0
R2-Branch(config-if)# description === LAN SUCURSAL SIN SERVIDOR LOCAL ===
! Reenvía solicitudes DHCP broadcast UDP 67/68 como unicast hacia R1
R2-Branch(config-if)# ip helper-address 10.0.0.1`
    },
    parameters: [
      { name: 'ip dhcp excluded-address', description: 'CRÍTICO: Debe configurarse ANTES de crear el pool para evitar conflictos de IP con dispositivos que tienen IP estática.', exampleValue: '192.168.10.1 192.168.10.10' },
      { name: 'default-router', description: 'Define la puerta de enlace predeterminada enviada a las estaciones de trabajo cliente.', exampleValue: '192.168.10.1' },
      { name: 'ip helper-address', description: 'Convierte transmisiones de difusión (Broadcast) UDP de los clientes (DHCP, TFTP, TACACS, DNS, Time, NetBIOS) en paquetes unicast dirigidos al servidor central.', exampleValue: '10.0.0.1' }
    ],
    verification: [
      { command: 'show ip dhcp binding', explanation: 'Muestra todas las asignaciones activas de IP a dirección MAC en el servidor DHCP.' },
      { command: 'show ip dhcp pool', explanation: 'Muestra estadísticas del pool: total de direcciones, arrendadas (leased) y disponibles.' },
      { command: 'show ip dhcp conflict', explanation: 'Lista las direcciones IP en las que se detectó un conflicto ARP o de respuesta a ping antes de arrendarlas.' }
    ],
    deletion: [
      { command: 'no ip dhcp pool POOL_VENTAS_V10', explanation: 'Elimina el pool de direcciones DHCP.' },
      { command: 'no ip helper-address 10.0.0.1', explanation: 'Desactiva la función de reenvío DHCP Relay en la interfaz.' }
    ],
    notes: [
      { type: 'warning', title: 'Secuencia de Configuración', content: 'Configura siempre `ip dhcp excluded-address` en modo global ANTES de crear el pool. Si el pool ya está activo y un cliente solicita IP, el servidor podría entregar una IP reservada.' },
      { type: 'tip', title: 'Proceso DORA', content: 'Recordatorio CCNA: El proceso de arrendamiento DHCP sigue 4 pasos: **D**iscover (Client -> Broadcast), **O**ffer (Server -> Unicast/Broadcast), **R**equest (Client -> Broadcast), **A**CK (Server -> Unicast/Broadcast).' }
    ],
    tags: ['dhcp', 'ip dhcp pool', 'excluded-address', 'default-router', 'dns-server', 'ip helper-address', 'dora', 'show ip dhcp binding']
  }
];
