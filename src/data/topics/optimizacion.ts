import { CCNATopic } from '../../types/ccna';

export const optimizacionTopics: CCNATopic[] = [
  {
    id: 'optimizacion-mtu-tcp-mss',
    categoryId: 'optimizacion',
    categoryName: 'Mejores Prácticas y Rendimiento',
    title: 'Optimización de MTU y TCP MSS (Prevención de Fragmentación)',
    domain: '4.0 IP Services',
    description: 'Ajusta el tamaño máximo de unidad de transmisión (MTU) y el tamaño máximo de segmento TCP (MSS) en interfaces WAN y túneles (IPsec/GRE) para eliminar la fragmentación de paquetes, reducir la latencia y maximizar el rendimiento de descarga.',
    syntax: `<NOMBRE>(config)# interface <INTERFAZ>
<NOMBRE>(config-if)# ip mtu <128-1500>
<NOMBRE>(config-if)# ip tcp adjust-mss <500-1460>`,
    example: {
      title: 'Ajuste de MTU y TCP MSS en Interfaz WAN o Túnel IPsec',
      code: `Router-WAN# configure terminal
Router-WAN(config)# interface GigabitEthernet0/0/1
Router-WAN(config-if)# description === ENLACE WAN OPTIMIZADO ===
! Fijar MTU estándar Ethernet
Router-WAN(config-if)# ip mtu 1500
! Ajustar MSS para evitar fragmentación en túneles con encabezados IPsec/GRE (1460 = 1500 - 40 bytes de TCP/IP)
Router-WAN(config-if)# ip tcp adjust-mss 1452
Router-WAN(config-if)# exit`
    },
    parameters: [
      { name: 'ip mtu 1500', description: 'Define el tamaño máximo del paquete IP en bytes incluyendo encabezados. El estándar de Ethernet es 1500 bytes.', exampleValue: '1500' },
      { name: 'ip tcp adjust-mss 1452', description: 'Modifica el valor MSS en el paquete TCP SYN entrante. Previene que los clientes soliciten segmentos más grandes de lo que el túnel puede transportar sin fragmentar.', exampleValue: '1452' }
    ],
    verification: [
      { command: 'show interface GigabitEthernet0/0/1 | include MTU', explanation: 'Verifica la MTU física y la MTU IP configurada en la interfaz.' },
      { command: 'ping 8.8.8.8 size 1472 df-bit', explanation: 'Prueba la MTU máxima sin fragmentación (1472 payload + 28 ICMP/IP = 1500 MTU).' }
    ],
    deletion: [
      { command: 'no ip mtu', explanation: 'Restablece el valor predeterminado de MTU.' },
      { command: 'no ip tcp adjust-mss', explanation: 'Elimina el ajuste de segmento TCP MSS.' }
    ],
    notes: [
      { type: 'tip', title: 'Cálculo de MSS para Túneles', content: 'Si usas túneles GRE con IPsec, resta 60 bytes a la MTU de 1500: `ip tcp adjust-mss 1400` resolverá de inmediato problemas de navegación lenta en sitios HTTPS a través de VPN.' },
      { type: 'warning', title: 'Caídas en OSPF por MTU Mismatch', content: 'OSPF exige que la MTU coincida en ambos extremos. Si hay discrepancia, la adyacencia se atascará en estado `EXSTART`.' }
    ],
    tags: ['mtu', 'tcp mss', 'ip tcp adjust-mss', 'fragmentacion', 'rendimiento', 'vpn', 'gre', 'qos']
  },
  {
    id: 'optimizacion-storm-control',
    categoryId: 'optimizacion',
    categoryName: 'Mejores Prácticas y Rendimiento',
    title: 'Storm Control y Control Plane Protection',
    domain: '5.0 Security Fundamentals',
    description: 'Previene bucles de tormenta de broadcast, multicast y unicast desconocido en Switches para proteger el ancho de banda útil y la memoria del procesador del switch.',
    syntax: `<NOMBRE>(config)# interface <INTERFAZ>
<NOMBRE>(config-if)# storm-control broadcast level <NIVEL_ALTO> [<NIVEL_BAJO>]
<NOMBRE>(config-if)# storm-control multicast level pps <PPS_ALTO>
<NOMBRE>(config-if)# storm-control action {shutdown | trap}`,
    example: {
      title: 'Configuración de Storm Control en Puertos de Acceso de Usuarios',
      code: `Switch-ACCESS# configure terminal
Switch-ACCESS(config)# interface range FastEthernet 0/1 - 48
! Suprimir broadcast si supera el 5% del ancho de banda del puerto
Switch-ACCESS(config-if-range)# storm-control broadcast level 5.0 2.0
! Apagar el puerto si ocurre una tormenta masiva
Switch-ACCESS(config-if-range)# storm-control action shutdown
Switch-ACCESS(config-if-range)# exit`
    },
    parameters: [
      { name: 'level <porcentaje>', description: 'Porcentaje máximo de ancho de banda permitido para broadcast. Si el tráfico supera el umbral alto, el tráfico extra es descartado.', exampleValue: 'level 5.0' },
      { name: 'action shutdown', description: 'Si la tormenta continúa, pone el puerto en estado `err-disabled` para aislar el problema.', exampleValue: 'shutdown' }
    ],
    verification: [
      { command: 'show storm-control', explanation: 'Muestra el estado de filtrado de tormentas y umbrales por interfaz.' }
    ],
    deletion: [
      { command: 'no storm-control broadcast level', explanation: 'Desactiva la protección contra tormentas en el puerto.' }
    ],
    notes: [
      { type: 'tip', title: 'Valores Recomendados', content: 'En redes corporativas, un nivel de broadcast entre 1% y 5% es suficiente para el tráfico legítimo (ARP, DHCP) sin poner en riesgo la red.' }
    ],
    tags: ['storm-control', 'broadcast storm', 'rendimiento', 'err-disabled', 'qos', 'seguridad']
  },
  {
    id: 'optimizacion-ospf-timers',
    categoryId: 'optimizacion',
    categoryName: 'Mejores Prácticas y Rendimiento',
    title: 'Ajuste de Temporizadores OSPF (Hello/Dead Timers) para Convergencia Rápida',
    domain: '3.0 IP Connectivity',
    description: 'Reduce los tiempos de detección de fallos en enlaces OSPF mediante el ajuste de los intervalos Hello y Dead para lograr una convergencia de enrutamiento subsegunda en enlaces críticos.',
    syntax: `<NOMBRE>(config)# interface <INTERFAZ>
<NOMBRE>(config-if)# ip ospf hello-interval <SEGUNDOS>
<NOMBRE>(config-if)# ip ospf dead-interval <SEGUNDOS>`,
    example: {
      title: 'Ajustar OSPF Hello a 1s y Dead a 4s en enlace Core',
      code: `R1-CORE# configure terminal
R1-CORE(config)# interface GigabitEthernet0/0/0
! Por defecto Hello es 10s (Broadcast) / 30s (Non-Broadcast). Reducirlo a 1s:
R1-CORE(config-if)# ip ospf hello-interval 1
! El Dead timer debe ser 4 veces el Hello timer:
R1-CORE(config-if)# ip ospf dead-interval 4
R1-CORE(config-if)# exit`
    },
    parameters: [
      { name: 'ip ospf hello-interval', description: 'Frecuencia con la que el router envía paquetes Hello en la interfaz.', exampleValue: '1' },
      { name: 'ip ospf dead-interval', description: 'Tiempo de espera antes de declarar al vecino como muerto si no responde a los Hellos. Regla general: Dead = 4 * Hello.', exampleValue: '4' }
    ],
    verification: [
      { command: 'show ip ospf interface GigabitEthernet0/0/0', explanation: 'Muestra los temporizadores Hello, Dead, Wait y Retransmit activos en la interfaz.' }
    ],
    deletion: [
      { command: 'no ip ospf hello-interval', explanation: 'Restablece el valor predeterminado del temporizador Hello (10 segundos).' },
      { command: 'no ip ospf dead-interval', explanation: 'Restablece el valor predeterminado del temporizador Dead (40 segundos).' }
    ],
    notes: [
      { type: 'error', title: 'Temporizadores Mismatched', content: 'Hello-interval y Dead-interval DEBEN coincidir exactamente en ambos extremos del enlace OSPF, de lo contrario no se establecerá la adyacencia.' }
    ],
    tags: ['ospf timers', 'hello-interval', 'dead-interval', 'convergencia', 'optimizacion']
  }
];
