import { CCNATopic } from '../../types/ccna';

export const ipv6Topics: CCNATopic[] = [
  {
    id: 'ipv6-configuracion-basica',
    categoryId: 'ipv6',
    categoryName: 'IPv6',
    title: 'Configuración de IPv6 (Global Unicast, Link-Local y SLAAC)',
    domain: '1.0 Network Fundamentals',
    description: 'Habilita el enrutamiento unicast IPv6 en el Router, asigna direcciones Global Unicast (GUA `2000::/3`), direcciones Link-Local (`fe80::/10`), autodireccionamiento EUI-64 y SLAAC.',
    syntax: `<NOMBRE>(config)# ipv6 unicast-routing
<NOMBRE>(config)# interface <INTERFAZ>
<NOMBRE>(config-if)# ipv6 address <DIRECCIÓN_IPV6>/<PREFIJO>
<NOMBRE>(config-if)# ipv6 address fe80::<ID_LINK_LOCAL> link-local
<NOMBRE>(config-if)# ipv6 address <PREFIJO_IPV6>/64 eui-64
<NOMBRE>(config-if)# no shutdown`,
    example: {
      title: 'Habilitar IPv6 GUA y Link-Local en Router-GW',
      code: `Router-GW# configure terminal
! ¡Paso crucial sin el cual el router no reenvía IPv6!
Router-GW(config)# ipv6 unicast-routing

Router-GW(config)# interface GigabitEthernet0/0/0
Router-GW(config-if)# description === LAN IPV6 V10 ===
! Asignar Global Unicast (GUA)
Router-GW(config-if)# ipv6 address 2001:db8:acad:10::1/64
! Asignar Link-Local personalizada
Router-GW(config-if)# ipv6 address fe80::1:1 link-local
Router-GW(config-if)# no shutdown
Router-GW(config-if)# exit`
    },
    parameters: [
      { name: 'ipv6 unicast-routing', description: 'Comando global indispensable. Habilita las funciones de enrutador IPv6 y el envío de mensajes ICMPv6 Router Advertisement (RA) para SLAAC.', exampleValue: 'N/A' },
      { name: '2001:db8::/32', description: 'Rango reservado por la IETF para documentación y ejemplos de laboratorio.', exampleValue: '2001:db8:acad:10::1/64' },
      { name: 'fe80::/10 (Link-Local)', description: 'Dirección no enputable requerida en todas las interfaces IPv6 para comunicación local de enlace y protocolos de enrutamiento (OSPFv3, BGP).', exampleValue: 'fe80::1:1' },
      { name: 'eui-64', description: 'Genera automáticamente los 64 bits de Host ID insertando `FF:FE` en medio de la MAC Address e invirtiendo el bit Séptimo (U/L bit).' }
    ],
    verification: [
      { command: 'show ipv6 interface brief', explanation: 'Resumen compacto de las direcciones GUA y Link-Local configuradas por interfaz.' },
      { command: 'show ipv6 route', explanation: 'Muestra la tabla de enrutamiento IPv6 (Rutas directamente conectadas C y locales L).' },
      { command: 'ping ipv6 2001:db8:acad:10::1', explanation: 'Realiza prueba de conectividad hacia el host IPv6.' }
    ],
    deletion: [
      { command: 'no ipv6 unicast-routing', explanation: 'Desactiva las funciones de enrutamiento IPv6 global en el router.' },
      { command: 'no ipv6 address 2001:db8:acad:10::1/64', explanation: 'Elimina la dirección GUA asignada.' }
    ],
    notes: [
      { type: 'warning', title: 'Comando Olvidado #1 en CCNA', content: 'Si olvidas ejecutar `ipv6 unicast-routing`, las PC en la LAN no recibirán mensajes Router Advertisement (RA) y SLAAC fallará.' },
      { type: 'tip', title: 'Reglas de Compresión IPv6', content: '1. Omitir ceros a la izquierda (ej. `0db8` -> `db8`). 2. Reemplazar una secuencia continua de bloques de ceros por `::` (solo una vez por dirección).' }
    ],
    tags: ['ipv6', 'ipv6 unicast-routing', 'link-local', 'eui-64', 'slaac', 'gua', 'icmpv6']
  }
];
