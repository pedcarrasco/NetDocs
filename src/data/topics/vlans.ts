import { CCNATopic } from '../../types/ccna';

export const vlanTopics: CCNATopic[] = [
  {
    id: 'vlan-creacion-y-asignacion',
    categoryId: 'vlan',
    categoryName: 'VLANs & VTP',
    title: 'Creación de VLANs, Puertos de Acceso y Voz',
    domain: '2.0 Network Access',
    description: 'Crea VLANs en el conmutador (Switch), asigna nombres significativos, configura puertos en modo acceso para hosts y configura la VLAN de Voz para teléfonos IP Cisco.',
    syntax: `<NOMBRE>(config)# vlan <ID_VLAN>
<NOMBRE>(config-vlan)# name <NOMBRE_VLAN>
<NOMBRE>(config-vlan)# exit
<NOMBRE>(config)# interface <INTERFAZ>
<NOMBRE>(config-if)# switchport mode access
<NOMBRE>(config-if)# switchport access vlan <ID_VLAN>
<NOMBRE>(config-if)# switchport voice vlan <ID_VLAN_VOZ>`,
    example: {
      title: 'Configurar VLAN 10 (DATOS) y VLAN 20 (VOZ) en Switch-SW1',
      code: `Switch-SW1# configure terminal
! 1. Crear VLANs
Switch-SW1(config)# vlan 10
Switch-SW1(config-vlan)# name DATOS_VENTAS
Switch-SW1(config)# vlan 20
Switch-SW1(config-vlan)# name VOZ_IP
Switch-SW1(config-vlan)# exit

! 2. Configurar puerto de usuario con teléfono IP Cisco
Switch-SW1(config)# interface FastEthernet0/5
Switch-SW1(config-if)# description === PC VENTA + TEL IP ===
Switch-SW1(config-if)# switchport mode access
Switch-SW1(config-if)# switchport access vlan 10
Switch-SW1(config-if)# switchport voice vlan 20
Switch-SW1(config-if)# exit`
    },
    parameters: [
      { name: 'vlan <1-4094>', description: 'Rango normal: 1-1005 (guardados en vlan.dat). Rango extendido: 1006-4094 (guardados en running-config).', exampleValue: 'vlan 10' },
      { name: 'switchport mode access', description: 'Obliga a la interfaz a operar exclusivamente como puerto de acceso (no negociará troncal DTP).', exampleValue: 'N/A' },
      { name: 'switchport access vlan X', description: 'Asigna el tráfico untagged (sin etiqueta 802.1Q) entrante a la VLAN especificada.', exampleValue: 'vlan 10' },
      { name: 'switchport voice vlan Y', description: 'Permite enviar tráfico con etiqueta 802.1Q CoS 5 hacia el teléfono IP sin convertir el puerto en un troncal completo.', exampleValue: 'vlan 20' }
    ],
    verification: [
      { command: 'show vlan brief', explanation: 'Lista todas las VLANs activas, sus nombres y qué puertos están asignados a cada una.' },
      { command: 'show interface FastEthernet0/5 switchport', explanation: 'Verifica el modo administrativo y operacional (Access, Voice VLAN, Trunk status).' }
    ],
    deletion: [
      { command: 'no vlan 10', explanation: 'Elimina la VLAN 10 de la base de datos de VLANs. ¡Atención! Los puertos asignados quedarán inactivos en estado "inactivo".' },
      { command: 'no switchport access vlan', explanation: 'Restablece el puerto de acceso a la VLAN 1 por defecto.' }
    ],
    notes: [
      { type: 'warning', title: 'Puertos Inactivos al Borrar VLAN', content: 'Si eliminas una VLAN (`no vlan 10`) sin reasignar los puertos primero, esos puertos dejarán de transmitir datos hasta que se les asigne una VLAN existente.' },
      { type: 'tip', title: 'VLAN 1 predeterminada', content: 'La VLAN 1 no se puede renombrar ni eliminar. Por buenas prácticas de seguridad, nunca uses la VLAN 1 para tráfico de datos ni gestión.' }
    ],
    tags: ['vlan', 'switchport mode access', 'switchport access vlan', 'voice vlan', 'show vlan brief', 'vlan.dat']
  },
  {
    id: 'vlan-svi-interfaz-gestion',
    categoryId: 'vlan',
    categoryName: 'VLANs & VTP',
    title: 'Interfaz SVI (Switch Virtual Interface) y Gateway',
    domain: '2.0 Network Access',
    description: 'Configura una SVI (interface vlan X) en un Switch Capa 2 para gestión remota (SSH/Telnet) o en un Switch Capa 3 (Multilayer) para enrutamiento inter-VLAN.',
    syntax: `<NOMBRE>(config)# interface vlan <ID_VLAN>
<NOMBRE>(config-if)# ip address <IP_GESTION> <MÁSCARA>
<NOMBRE>(config-if)# no shutdown
<NOMBRE>(config)# ip default-gateway <IP_GATEWAY_ROUTER>`,
    example: {
      title: 'Configurar IP de gestión en VLAN 99 para Switch-Core',
      code: `Switch-Core# configure terminal
Switch-Core(config)# vlan 99
Switch-Core(config-vlan)# name GESTION_MGMT
Switch-Core(config-vlan)# exit

Switch-Core(config)# interface vlan 99
Switch-Core(config-if)# description === INTERFAZ DE GESTION SVI ===
Switch-Core(config-if)# ip address 10.99.99.10 255.255.255.0
Switch-Core(config-if)# no shutdown
Switch-Core(config-if)# exit

! En Switch L2, configurar la ruta por defecto
Switch-Core(config)# ip default-gateway 10.99.99.1`
    },
    parameters: [
      { name: 'interface vlan <id>', description: 'Crea la interfaz lógica de Capa 3 asociada a la VLAN.', exampleValue: 'interface vlan 99' },
      { name: 'ip default-gateway', description: 'Requerido en Switches de Capa 2 para responder a pings o conexiones SSH desde subredes remotas.', exampleValue: '10.99.99.1' }
    ],
    verification: [
      { command: 'show ip interface brief | include Vlan', explanation: 'Verifica que el estado de la SVI esté `up/up`. (La SVI requiere que la VLAN exista y tenga al menos un puerto activo).' }
    ],
    deletion: [
      { command: 'no interface vlan 99', explanation: 'Elimina la SVI configurada.' },
      { command: 'no ip default-gateway', explanation: 'Remueve el gateway predeterminado del Switch.' }
    ],
    notes: [
      { type: 'warning', title: 'SVI en estado Down/Down', content: 'Una SVI estará `down/down` a menos que la VLAN exista en la base de datos Y exista al menos un puerto en esa VLAN en estado `up` (o un puerto troncal que permita esa VLAN).' }
    ],
    tags: ['svi', 'interface vlan', 'ip default-gateway', 'gestion', 'switch capa 2']
  }
];
