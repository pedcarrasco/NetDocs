import { CCNATopic } from '../../types/ccna';

export const etherChannelTopics: CCNATopic[] = [
  {
    id: 'etherchannel-lacp-pagp',
    categoryId: 'etherchannel',
    categoryName: 'EtherChannel',
    title: 'EtherChannel Layer 2 y Layer 3 (LACP, PAgP y Estático)',
    domain: '2.0 Network Access',
    description: 'Agrupa hasta 8 enlaces físicos paralelos en una sola interfaz lógica (Port-Channel) para multiplicar el ancho de banda y brindar redundancia transparente. Compara LACP (IEEE 802.3ad) y PAgP (Cisco).',
    syntax: `<NOMBRE>(config)# interface range <INTERFACES>
<NOMBRE>(config-if-range)# channel-group <NÚMERO_CANAL> mode {active | passive | desirable | auto | on}
<NOMBRE>(config)# interface port-channel <NÚMERO_CANAL>
<NOMBRE>(config-if)# switchport mode trunk
! Para EtherChannel Capa 3 (Routing)
<NOMBRE>(config-if)# no switchport
<NOMBRE>(config-if)# ip address <IP> <MÁSCARA>`,
    example: {
      title: 'Configurar EtherChannel LACP L2 entre Switch-A y Switch-B',
      code: `Switch-A# configure terminal
! 1. Seleccionar los puertos miembros
Switch-A(config)# interface range GigabitEthernet 0/1 - 2
Switch-A(config-if-range)# description === ENLACE LACP A SWITCH-B ===
! 2. Asignar grupo y modo LACP (active/active o active/passive)
Switch-A(config-if-range)# channel-group 1 mode active
Switch-A(config-if-range)# exit

! 3. Configurar el puerto lógico resultante Port-Channel 1
Switch-A(config)# interface port-channel 1
Switch-A(config-if)# switchport trunk encapsulation dot1q
Switch-A(config-if)# switchport mode trunk
Switch-A(config-if)# switchport trunk allowed vlan 10,20,30,99
Switch-A(config-if)# no shutdown`
    },
    parameters: [
      { name: 'channel-group N mode active', description: 'LACP (Estándar abierto IEEE). Inicia activamente la negociación de EtherChannel.', exampleValue: 'mode active' },
      { name: 'channel-group N mode passive', description: 'LACP. Negocia solo si recibe paquetes LACP del otro extremo (Passive + Passive NO forman canal).', exampleValue: 'mode passive' },
      { name: 'channel-group N mode desirable', description: 'PAgP (Propietario Cisco). Inicia la negociación PAgP.', exampleValue: 'mode desirable' },
      { name: 'channel-group N mode auto', description: 'PAgP. Responde si recibe solicitudes PAgP (Auto + Auto NO forman canal).', exampleValue: 'mode auto' },
      { name: 'channel-group N mode on', description: 'EtherChannel Estático sin protocolo de control. Requiere `on` en ambos extremos obligatoriamente.' }
    ],
    verification: [
      { command: 'show etherchannel summary', explanation: 'El comando de diagnóstico principal. Muestra banderas clave: `SU` (Switched Up / Operativo), `RU` (Routed Up), `P` (In Port-channel), `D` (Down).' },
      { command: 'show etherchannel port-channel', explanation: 'Muestra los detalles de velocidad acumulada, protocolo LACP/PAgP e interfaces miembros.' }
    ],
    deletion: [
      { command: 'no channel-group', explanation: 'Remueve la interfaz miembro del grupo de canal.' },
      { command: 'no interface port-channel 1', explanation: 'Elimina la interfaz lógica Port-Channel.' }
    ],
    notes: [
      { type: 'error', title: 'Requisito de Coincidencia de Parámetros', content: 'Todas las interfaces físicas del EtherChannel DEBEN tener exactamente la misma velocidad, dúplex, modo (access/trunk), VLAN nativa y VLANs permitidas. De lo contrario el canal entrará en estado suspendido.' },
      { type: 'tip', title: 'Banderas en `show etherchannel summary`', content: 'Busca las letras `SU` o `RU` para confirmar que el canal está funcionando. La letra `P` junto a cada interfaz indica que está activa dentro del canal.' }
    ],
    tags: ['etherchannel', 'port-channel', 'lacp', 'pagp', 'channel-group', 'active', 'passive', 'desirable', 'show etherchannel summary']
  }
];
