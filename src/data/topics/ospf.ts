import { CCNATopic } from '../../types/ccna';

export const ospfTopics: CCNATopic[] = [
  {
    id: 'ospf-v2-area-unica',
    categoryId: 'ospf',
    categoryName: 'OSPF (v2 & v3)',
    title: 'OSPFv2 Single-Area (Área 0), Router-ID, Interfaz Pasiva y Default Route',
    domain: '3.0 IP Connectivity',
    description: 'Configura el protocolo de enrutamiento de estado de enlace OSPFv2 (IPv4) en Área 0 (Backbone). Asigna Router-ID fijo, habilita interfaces mediante `network` con Máscara Comodín (Wildcard Mask) o a nivel de interfaz, desactiva avisos en LANs con `passive-interface` y redistribuye la ruta por defecto.',
    syntax: `# Método 1: Comando network tradicional con Wildcard Mask
<NOMBRE>(config)# router ospf <ID_PROCESO>
<NOMBRE>(config-router)# router-id <IP_ROUTER_ID>
<NOMBRE>(config-router)# network <RED_IPV4> <WILDCARD_MASK> area <ID_ÁREA>
<NOMBRE>(config-router)# passive-interface <INTERFAZ>
<NOMBRE>(config-router)# default-information originate

# Método 2: Habilitación directa en la interfaz (Recomendado)
<NOMBRE>(config-if)# ip ospf <ID_PROCESO> area <ID_ÁREA>`,
    example: {
      title: 'Configuración OSPFv2 en R1-HQ (Área 0)',
      code: `R1-HQ# configure terminal
! 1. Iniciar el proceso OSPF 10
R1-HQ(config)# router ospf 10
! 2. Fijar un Router ID manual para estabilidad
R1-HQ(config-router)# router-id 1.1.1.1

! 3. Anunciar subred LAN 192.168.10.0/24 (Wildcard 0.0.0.255)
R1-HQ(config-router)# network 192.168.10.0 0.0.0.255 area 0
! Anunciar enlace WAN 10.0.0.0/30 (Wildcard 0.0.0.3)
R1-HQ(config-router)# network 10.0.0.0 0.0.0.3 area 0

! 4. Evitar envío de paquetes Hello hacia la LAN de usuarios por seguridad
R1-HQ(config-router)# passive-interface GigabitEthernet0/0/0

! 5. Propagar la ruta por defecto hacia los demás routers OSPF
R1-HQ(config-router)# default-information originate
R1-HQ(config-router)# exit`
    },
    parameters: [
      { name: 'router ospf <process-id>', description: 'Identificador local del proceso OSPF (1-65535). No necesita coincidir entre routers vecinos.', exampleValue: 'router ospf 10' },
      { name: 'router-id <A.B.C.D>', description: 'Identificador único de 32 bits del router. Criterio de elección: 1. `router-id` manual, 2. IP más alta en interfaz Loopback, 3. IP más alta en interfaz física activa.', exampleValue: '1.1.1.1' },
      { name: 'wildcard mask', description: 'Inversa de la máscara de subred. Se calcula restando 255.255.255.255 - Máscara Subred. Para /24 (255.255.255.0) es `0.0.0.255`. Para /30 es `0.0.0.3`.', exampleValue: '0.0.0.255' },
      { name: 'passive-interface', description: 'Incluye la subred en los anuncios OSPF pero deshabilita el envío y recepción de Hellos en esa interfaz para ahorrar CPU y prevenir ataques.', exampleValue: 'GigabitEthernet0/0/0' },
      { name: 'default-information originate', description: 'Inyecta un LSA Tipo 5 con la ruta por defecto (`0.0.0.0/0`) en toda la topología OSPF (requiere que el router tenga previamente una ruta por defecto válida).' }
    ],
    verification: [
      { command: 'show ip ospf neighbor', explanation: 'Verifica adyacencias OSPF. El estado ideal entre routers debe ser `FULL/DR`, `FULL/BDR` o `FULL/DROTHER`.' },
      { command: 'show ip ospf interface brief', explanation: 'Muestra las interfaces participando en OSPF, proceso, área, coste de interfaz y rol (DR, BDR, P2P).' },
      { command: 'show ip route ospf', explanation: 'Lista únicamente las rutas aprendidas mediante OSPF (código `O` para intra-área, `O E2` para rutas externas por defecto).' }
    ],
    deletion: [
      { command: 'no router ospf 10', explanation: 'Elimina todo el proceso OSPF y remueve todas las rutas dinámicas OSPF.' },
      { command: 'no passive-interface GigabitEthernet0/0/0', explanation: 'Vuelve a habilitar el envío de paquetes Hello OSPF en la interfaz.' }
    ],
    notes: [
      { type: 'error', title: 'Adyacencia atascada en INIT o 2WAY', content: 'Si la adyacencia no llega a `FULL`, verifica: 1. Mismo número de Área, 2. Mismo temporizador Hello/Dead, 3. Mismas subred y máscara, 4. Mismo tipo de autenticación, 5. MTU idéntico.' },
      { type: 'tip', title: 'Ajuste de Coste de Ancho de Banda', content: 'Usa `auto-cost reference-bandwidth 10000` en todos los routers para soportar correctamente enlaces de 10Gbps+ (por defecto la referencia es 100Mbps).' }
    ],
    tags: ['ospf', 'router ospf', 'router-id', 'network', 'wildcard mask', 'area 0', 'passive-interface', 'default-information originate', 'show ip ospf neighbor']
  }
];
