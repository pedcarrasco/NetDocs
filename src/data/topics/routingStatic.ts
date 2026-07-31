import { CCNATopic } from '../../types/ccna';

export const routingStaticTopics: CCNATopic[] = [
  {
    id: 'routing-estatico-rutas',
    categoryId: 'routing-estatico',
    categoryName: 'Routing Estático',
    title: 'Rutas Estáticas IPv4 e IPv6 (Default, Red, Host y Flotante)',
    domain: '3.0 IP Connectivity',
    description: 'Configura rutas estáticas especificando la IP de siguiente salto (Next-Hop) o la interfaz de salida. Incluye la Ruta Estática por Defecto (`0.0.0.0/0`), Rutas de Host (`/32`), Rutas de Red y Rutas Flotantes con Distancia Administrativa personalizada para respaldo.',
    syntax: `# Ruta Estática IPv4
<NOMBRE>(config)# ip route <RED_DESTINO> <MÁSCARA> {<IP_SIGUIENTE_SALTO> | <INTERFAZ_SALIDA>} [<DISTANCIA_ADMINISTRATIVA>]

# Ruta por Defecto IPv4 (Default Gateway de Red)
<NOMBRE>(config)# ip route 0.0.0.0 0.0.0.0 {<IP_SIGUIENTE_SALTO> | <INTERFAZ_SALIDA>}

# Ruta Estática IPv6
<NOMBRE>(config)# ipv6 route <PREFIJO_DESTINO>/<PREFIJO> {<IPV6_SIGUIENTE_SALTO> | <INTERFAZ_SALIDA>} [<AD>]`,
    example: {
      title: 'Configuración de Rutas Estáticas en Router R1-Branch',
      code: `R1-Branch# configure terminal
! 1. Ruta Estática por Defecto hacia el Proveedor de Internet (ISP Principal)
R1-Branch(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1

! 2. Ruta Flotante de Respaldo por ISP Secundario (AD = 130 superior a 1)
R1-Branch(config)# ip route 0.0.0.0 0.0.0.0 198.51.100.1 130

! 3. Ruta Estática Específica hacia la Red Central 10.50.0.0/16
R1-Branch(config)# ip route 10.50.0.0 255.255.0.0 192.168.100.2

! 4. Ruta por Defecto IPv6
R1-Branch(config)# ipv6 route ::/0 2001:db8:isp::1`
    },
    parameters: [
      { name: '0.0.0.0 0.0.0.0 (o ::/0)', description: 'Ruta de Último Recurso (Default Route). Coincide con cualquier destino que no esté explícitamente en la tabla de enrutamiento.', exampleValue: '0.0.0.0 0.0.0.0' },
      { name: 'Distancia Administrativa (AD)', description: 'Define la confiabilidad de la ruta. Por defecto para Ruta Estática es 1. Una AD más alta (ej. 130) se mantiene oculta en reserva hasta que falle la principal.', exampleValue: '130' },
      { name: 'IP Siguiente Salto vs Interfaz', description: 'En enlaces Ethernet multipunto se RECOMIENDA especificar siempre la IP del siguiente salto. Especificar solo la interfaz de salida causa excesivas solicitudes ARP.' }
    ],
    verification: [
      { command: 'show ip route', explanation: 'Muestra la tabla de enrutamiento. Las rutas estáticas aparecen marcadas con el código `S`, y la ruta por defecto con `S*`.' },
      { command: 'show ip route 10.50.1.100', explanation: 'Consulta la ruta específica que usará el router para enviar un paquete a esa dirección IP exacta.' },
      { command: 'show ipv6 route static', explanation: 'Muestra solo las rutas estáticas configuradas para IPv6.' }
    ],
    deletion: [
      { command: 'no ip route 0.0.0.0 0.0.0.0 203.0.113.1', explanation: 'Elimina la ruta estática especificada (se deben incluir los mismos parámetros).' },
      { command: 'no ipv6 route ::/0 2001:db8:isp::1', explanation: 'Elimina la ruta por defecto IPv6.' }
    ],
    notes: [
      { type: 'tip', title: 'Gateway of Last Resort', content: 'Si configuraste bien la ruta por defecto, `show ip route` mostrará en la parte superior: `Gateway of last resort is 203.0.113.1 to network 0.0.0.0`.' },
      { type: 'warning', title: 'Next-Hop Inalcanzable', content: 'Si la IP del siguiente salto especificada no es alcanzable a través de una interfaz conectada, la ruta estática NO se instalará en la tabla de enrutamiento.' }
    ],
    tags: ['ip route', 'ruta estatica', 'default route', '0.0.0.0', 'distancia administrativa', 'ruta flotante', 'next-hop', 'ipv6 route']
  }
];
