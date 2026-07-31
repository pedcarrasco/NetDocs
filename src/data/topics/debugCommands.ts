import { CCNATopic } from '../../types/ccna';

export const debugCommandsTopics: CCNATopic[] = [
  {
    id: 'debug-commands-uso-seguro',
    categoryId: 'debug-commands',
    categoryName: 'Comando Debug',
    title: 'Comandos Debug y Registro Seguro (Logging Buffer)',
    domain: '1.0 Network Fundamentals',
    description: 'Diagnóstico en tiempo real para eventos de protocolos OSPF, ICMP, DHCP, PPP y llamadas SSH. Explica las precauciones de seguridad en producción para evitar sobrecargar la CPU y el uso del comando salvavidas `undebug all`.',
    syntax: `# Desactivar de inmediato todos los debugs (¡MANDATORIO!)
Router# undebug all   (o su versión corta: no debug all)

# Comandos debug comunes
Router# debug ip icmp
Router# debug ip ospf events
Router# debug ip ospf adj
Router# debug ip packet [ACL_NUM]
Router# debug ip dhcp server packet

# Enviar salidas de debug al buffer de RAM en lugar de la consola (Seguridad)
Router(config)# no logging console
Router(config)# logging buffered 64000 debugging
Router# show logging`,
    example: {
      title: 'Diagnóstico Seguro de Eventos OSPF usando ACL de Filtrado',
      code: `Router-GW# configure terminal
! 1. Crear una ACL para capturar únicamente el tráfico hacia la IP del vecino sospechoso
Router-GW(config)# access-list 100 permit ip host 10.0.0.2 any
Router-GW(config)# access-list 100 permit ip any host 10.0.0.2
Router-GW(config)# exit

! 2. Configurar almacenamiento en buffer para no congelar la sesión por consola
Router-GW(config)# logging buffered 32000 debugging
Router-GW(config)# no logging console

! 3. Iniciar el debug filtrado con la ACL
Router-GW# debug ip packet 100 detail
Router-GW# debug ip ospf adj

! 4. Revisar la salida de los eventos almacenados
Router-GW# show logging

! 5. ¡DETENER TODOS LOS DEBUGS AL TERMINAR!
Router-GW# undebug all`
    },
    parameters: [
      { name: 'undebug all (u all)', description: 'El comando más importante al usar debug. Desactiva inmediatamente todos los depuradores activos en el router.', exampleValue: 'undebug all' },
      { name: 'logging buffered', description: 'Redirige las salidas de debug a la memoria RAM. Evita la saturación del puerto serie de consola.', exampleValue: 'logging buffered 64000' },
      { name: 'debug ip packet <ACL>', description: 'Muestra los encabezados de cada paquete IP procesado. SIEMPRE pasa un número de ACL para limitar el alcance a las IPs necesarias.' }
    ],
    verification: [
      { command: 'show debug', explanation: 'Muestra todos los módulos de debug que se encuentran actualmente activos en el sistema.' },
      { command: 'show logging', explanation: 'Muestra los mensajes registrados en el buffer interno de la RAM del router.' }
    ],
    deletion: [
      { command: 'undebug all', explanation: 'Desactiva todos los procesos de depuración activos.' },
      { command: 'no debug ip ospf events', explanation: 'Desactiva específicamente el debug de eventos OSPF.' }
    ],
    notes: [
      { type: 'error', title: 'PELIGRO DE COLAPSO DE CPU', content: 'Nunca ejecutes `debug ip packet` sin una ACL en un router con alto tráfico de producción. Generará un volcado masivo que consumirá el 100% de la CPU y congelará el equipo.' },
      { type: 'tip', title: 'Comando Rápido `u all`', content: 'Memoriza el atajo `u all` en la CLI para cancelar inmediatamente cualquier depurador en ejecución.' }
    ],
    tags: ['debug', 'undebug all', 'u all', 'debug ip packet', 'debug ip ospf', 'logging buffered', 'show logging']
  }
];
