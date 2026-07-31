import { CCNATopic } from '../../types/ccna';

export const stpTopics: CCNATopic[] = [
  {
    id: 'stp-spanning-tree',
    categoryId: 'stp',
    categoryName: 'Spanning Tree (STP)',
    title: 'Spanning Tree Protocol (PVST+, Rapid-PVST, PortFast y BPDU Guard)',
    domain: '2.0 Network Access',
    description: 'Evita bucles de Capa 2 en topologías redundantes. Ajusta la prioridad del Bridge para elegir el Root Bridge Primario/Secundario, habilita Rapid-PVST+ (802.1w), PortFast en puertos de borde y protección BPDU Guard.',
    syntax: `<NOMBRE>(config)# spanning-tree mode {pvst | rapid-pvst | mst}
<NOMBRE>(config)# spanning-tree vlan <ID_VLAN> root {primary | secondary}
<NOMBRE>(config)# spanning-tree vlan <ID_VLAN> priority <VALOR_PRIORIDAD>
<NOMBRE>(config-if)# spanning-tree portfast
<NOMBRE>(config-if)# spanning-tree bpduguard enable`,
    example: {
      title: 'Configurar Rapid-PVST+, Root Bridge Primario y PortFast en Switch-Core',
      code: `Switch-Core# configure terminal
! 1. Migrar a Rapid Spanning Tree (802.1w) para convergencia en subsegundos
Switch-Core(config)# spanning-tree mode rapid-pvst

! 2. Forzar a este switch a ser Root Bridge para VLAN 10 y 20
Switch-Core(config)# spanning-tree vlan 10,20 root primary
! O definir manualmente prioridad (debe ser múltiplo de 4096)
Switch-Core(config)# spanning-tree vlan 30 priority 4096

! 3. Configurar puertos hacia PCs/servidores con PortFast y BPDU Guard
Switch-Core(config)# interface range FastEthernet 0/1 - 20
Switch-Core(config-if-range)# switchport mode access
Switch-Core(config-if-range)# spanning-tree portfast
Switch-Core(config-if-range)# spanning-tree bpduguard enable`
    },
    parameters: [
      { name: 'spanning-tree mode rapid-pvst', description: 'Cambia el modo de STP tradicional (802.1D - convergencia 30-50s) a Rapid Spanning Tree (802.1w - convergencia <2s).', exampleValue: 'rapid-pvst' },
      { name: 'root primary', description: 'Baja automáticamente la prioridad del switch a 24576 (o 4096 menos que el root actual) para garantizar que gane la elección de Root Bridge.', exampleValue: 'root primary' },
      { name: 'priority <0-61440>', description: 'Prioridad manual del Bridge. Debe ser múltiplo exacto de 4096 (0, 4096, 8192, 12288, 16384, 20480, 24576, 28672, 32768).', exampleValue: '4096' },
      { name: 'spanning-tree portfast', description: 'Hace que el puerto pase inmediatamente de Blocking a Forwarding omitiendo Listening y Learning. USAR SOLO EN PUERTOS HACIA HOSTS.', exampleValue: 'portfast' },
      { name: 'spanning-tree bpduguard enable', description: 'Pone el puerto en estado `err-disabled` si recibe una trama BPDU (evita que alguien conecte un switch no autorizado).', exampleValue: 'bpduguard enable' }
    ],
    verification: [
      { command: 'show spanning-tree', explanation: 'Muestra el estado completo de STP por VLAN, ID del Root Bridge, coste de ruta y rol de cada puerto (Root, Desg, Altn, Blk).' },
      { command: 'show spanning-tree vlan 10', explanation: 'Muestra la información de STP específicamente para la VLAN 10.' },
      { command: 'show spanning-tree summary', explanation: 'Muestra resumen de modo STP, funciones activas (PortFast, BPDU Guard, LoopGuard).' }
    ],
    deletion: [
      { command: 'no spanning-tree portfast', explanation: 'Desactiva PortFast en la interfaz.' },
      { command: 'no spanning-tree bpduguard', explanation: 'Desactiva la protección de BPDU Guard.' }
    ],
    notes: [
      { type: 'warning', title: 'Peligro con PortFast en enlaces entre Switches', content: 'Si activas `portfast` en un puerto conectado a otro Switch, podrías provocar un bucle de tormenta de broadcast que tumbe la red instantáneamente.' },
      { type: 'tip', title: 'Cálculo del BID', content: 'Bridge ID (BID) = Prioridad (múltiplo de 4096) + System ID Extension (VLAN ID) + MAC Address del Switch.' }
    ],
    tags: ['stp', 'spanning-tree', 'rapid-pvst', 'root primary', 'portfast', 'bpduguard', 'err-disabled', 'root bridge']
  }
];
