import { CCNATopic } from '../../types/ccna';

export const showCommandsTopics: CCNATopic[] = [
  {
    id: 'show-commands-cheat-sheet',
    categoryId: 'show-commands',
    categoryName: 'Comando Show',
    title: 'Cheat Sheet Maestro de Comandos Show para CCNA',
    domain: '1.0 Network Fundamentals',
    description: 'Recopilación integral de los comandos de verificación `show` más importantes en Cisco IOS, organizados por protocolo y módulo de examen CCNA 200-301.',
    syntax: `Router# show ip interface brief
Router# show ip route
Router# show running-config
Router# show startup-config
Router# show version
Router# show interfaces [INTERFAZ]
Switch# show vlan brief
Switch# show interfaces trunk
Switch# show mac address-table
Switch# show spanning-tree
Switch# show port-security
Switch# show etherchannel summary
Router# show ip ospf neighbor
Router# show ip ospf interface brief
Router# show ip nat translations
Router# show ip dhcp binding
Router# show access-lists`,
    example: {
      title: 'Filtros Útiles en Cisco IOS (Pipe `|`)',
      code: `! 1. Buscar palabras clave específicas
R1# show running-config | include hostname|secret|ip route

! 2. Filtrar a partir de una sección
R1# show running-config | begin router ospf

! 3. Ver únicamente una sección completa de la configuración
R1# show running-config | section line vty

! 4. Excluir líneas no deseadas (ej. interfaces sin IP)
R1# show ip interface brief | exclude unassigned`
    },
    parameters: [
      { name: 'include <pattern>', description: 'Muestra solo las líneas que contienen la expresión indicada.', exampleValue: '| include interface' },
      { name: 'section <block>', description: 'Muestra el bloque completo de configuración (ej. `section router ospf` o `section interface`).', exampleValue: '| section line vty' },
      { name: 'begin <pattern>', description: 'Muestra la salida a partir de la primera coincidencia del texto.', exampleValue: '| begin router ospf' },
      { name: 'exclude <pattern>', description: 'Muestra todas las líneas EXCEPTO las que coinciden con el texto.', exampleValue: '| exclude unassigned' }
    ],
    verification: [
      { command: 'show version', explanation: 'Revela la versión exacta de Cisco IOS, tiempo de encendido (uptime), registro de configuración (0x2102) y número de serie.' },
      { command: 'show ip interface brief', explanation: 'Comando fundamental para validar direccionamiento IP y estado Link/Protocol.' }
    ],
    deletion: [
      { command: 'N/A', explanation: 'Los comandos `show` son puramente de lectura y no modifican el estado de la red.' }
    ],
    notes: [
      { type: 'tip', title: 'Comando `do show`', content: 'Si estás dentro del modo de configuración global `(config)#`, puedes ejecutar cualquier comando show agregando la palabra `do` al inicio (ej: `do show ip route`).' }
    ],
    tags: ['show commands', 'show ip interface brief', 'show ip route', 'show running-config', 'do show', 'pipe', 'section', 'include']
  },
  {
    id: 'cdp-lldp-descubrimiento-vecinos',
    categoryId: 'show-commands',
    categoryName: 'Comando Show',
    title: 'Descubrimiento de Vecinos de Red (CDP y LLDP)',
    domain: '1.0 Network Fundamentals',
    description: 'Permite descubrir qué dispositivos Cisco u otros fabricantes están conectados directamente en cada puerto físico, mostrando el nombre del equipo remoto, tipo de dispositivo (Router, Switch, Teléfono IP), modelo e interfaz de conexión.',
    syntax: `<NOMBRE># show cdp neighbors
<NOMBRE># show cdp neighbors detail
<NOMBRE>(config)# cdp run
<NOMBRE>(config-if)# cdp enable
<NOMBRE># show lldp neighbors
<NOMBRE># show lldp neighbors detail
<NOMBRE>(config)# lldp run`,
    example: {
      title: 'Descubrir vecinos conectados y habilitar LLDP (Estándar abierto)',
      code: `! 1. Ver vecinos conectados por protocolo Cisco CDP
R1# show cdp neighbors

! 2. Ver IP y detalles completos del vecino
R1# show cdp neighbors detail

! 3. Habilitar protocolo abierto LLDP (para conectar con equipos HP, Aruba, Linux, etc.)
R1# configure terminal
R1(config)# lldp run
R1(config)# interface GigabitEthernet0/0/1
R1(config-if)# lldp transmit
R1(config-if)# lldp receive
R1(config-if)# exit
R1# show lldp neighbors`
    },
    parameters: [
      { name: 'show cdp neighbors', description: 'Muestra una tabla rápida con el Device ID remoto, interfaz local, tiempo de vida (Holdtime), capacidades (R, S, I) y plataforma.', exampleValue: 'show cdp neighbors' },
      { name: 'show cdp neighbors detail', description: 'Muestra la dirección IP de gestión del equipo remoto y versión exacta de software IOS.', exampleValue: 'show cdp neighbors detail' },
      { name: 'no cdp run / no cdp enable', description: 'Desactiva CDP a nivel global o en una interfaz específica por razones de seguridad.', exampleValue: 'no cdp run' },
      { name: 'lldp run', description: 'Habilita el protocolo estándar IEEE 802.1AB (LLDP) en el dispositivo.', exampleValue: 'lldp run' }
    ],
    verification: [
      { command: 'show cdp neighbors', explanation: 'Comprueba qué routers o switches están conectados físicamente a cada puerto.' },
      { command: 'show lldp neighbors', explanation: 'Muestra información de vecinos mediante el estándar multinavegante LLDP.' }
    ],
    deletion: [
      { command: 'no cdp run', explanation: 'Desactiva CDP globalmente en el equipo.' },
      { command: 'no lldp run', explanation: 'Desactiva LLDP globalmente en el equipo.' }
    ],
    notes: [
      { type: 'tip', title: 'Útil para mapas de red', content: 'CDP y LLDP son las mejores herramientas en laboratorio para armar la topología física cuando te conectas a una red desconocida.' },
      { type: 'warning', title: 'Seguridad en interfaces de cara a Internet', content: 'Es recomendable desactivar CDP/LLDP en los puertos WAN o hacia clientes externos (`no cdp enable`) para evitar fuga de información de tus equipos.' }
    ],
    tags: ['cdp', 'lldp', 'show cdp neighbors', 'show lldp neighbors', 'cdp run', 'lldp run']
  },
  {
    id: 'copia-seguridad-tftp-flash',
    categoryId: 'show-commands',
    categoryName: 'Comando Show',
    title: 'Respaldos, Restauración de Configuración y Memoria Flash',
    domain: '1.0 Network Fundamentals',
    description: 'Guarda copias de seguridad de la configuración activa en un servidor TFTP remoto, administra archivos en la memoria Flash del dispositivo y permite reiniciar o borrar la configuración guardada.',
    syntax: `<NOMBRE># copy running-config startup-config
<NOMBRE># copy running-config tftp:
<NOMBRE># copy tftp: running-config
<NOMBRE># show flash:
<NOMBRE># erase startup-config
<NOMBRE># reload`,
    example: {
      title: 'Hacer respaldo por TFTP y resetear un Switch a valores de fábrica',
      code: `! 1. Guardar la configuración actual en la memoria NVRAM local
R1# copy running-config startup-config

! 2. Enviar respaldo de configuración a un servidor TFTP (ej: 192.168.1.50)
R1# copy running-config tftp:
Address or name of remote host []? 192.168.1.50
Destination filename [r1-confg]? R1-RESPALDO-2026.cfg

! 3. Inspeccionar el contenido de la memoria Flash (Archivos .bin de IOS)
R1# show flash:

! 4. Borrar la configuración guardada y reiniciar a valores de fábrica
R1# erase startup-config
R1# reload`
    },
    parameters: [
      { name: 'copy running-config startup-config', description: 'Guarda los cambios de la RAM a la memoria NVRAM (se mantienen tras apagar el equipo).', exampleValue: 'copy run start' },
      { name: 'copy running-config tftp:', description: 'Exporta el archivo de configuración actual a un servidor TFTP en la red.', exampleValue: 'copy run tftp:' },
      { name: 'erase startup-config', description: 'Elimina el archivo startup-config de la NVRAM (al reiniciar pedirá configuración inicial).', exampleValue: 'erase start' },
      { name: 'show flash:', description: 'Lista las imágenes de Cisco IOS, archivos de licencias y VLANs (`vlan.dat`).', exampleValue: 'show flash:' }
    ],
    verification: [
      { command: 'show startup-config', explanation: 'Muestra la configuración guardada en la memoria permanente NVRAM.' },
      { command: 'show flash:', explanation: 'Comprueba el espacio disponible y los archivos guardados en la memoria flash.' }
    ],
    deletion: [
      { command: 'erase startup-config', explanation: 'Borra la configuración de arranque guardada en la NVRAM.' }
    ],
    notes: [
      { type: 'warning', title: 'Guardado necesario', content: 'Cualquier comando que ejecutes en el router o switch se perderá si el equipo se apaga o reinicia antes de ejecutar `copy run start`.' }
    ],
    tags: ['backup', 'tftp', 'flash', 'copy running-config startup-config', 'erase startup-config', 'reload']
  }
];
