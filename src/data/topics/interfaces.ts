import { CCNATopic } from '../../types/ccna';

export const interfaceTopics: CCNATopic[] = [
  {
    id: 'interfaces-configuracion-ip',
    categoryId: 'interfaces',
    categoryName: 'Interfaces',
    title: 'Configuración de Interfaces LAN y WAN',
    domain: '1.0 Network Fundamentals',
    description: 'Habilita o deshabilita puertos físicos, asigna direcciones IPv4 y máscaras de subred, añade descripciones descriptivas y ajusta velocidad y dúplex.',
    syntax: `<NOMBRE>(config)# interface <TIPO_INTERFAZ><NÚMERO>
<NOMBRE>(config-if)# description <TEXTO_DESCRIPTIVO>
<NOMBRE>(config-if)# ip address <DIRECCIÓN_IP> <MÁSCARA_SUBRED>
<NOMBRE>(config-if)# speed {10 | 100 | 1000 | auto}
<NOMBRE>(config-if)# duplex {full | half | auto}
<NOMBRE>(config-if)# no shutdown`,
    example: {
      title: 'Configuración de GigabitEthernet0/0/0 en Router-R1',
      code: `Router-R1# configure terminal
Router-R1(config)# interface GigabitEthernet0/0/0
Router-R1(config-if)# description === ENLACE PRINCIPAL A SWITCH-CORE ===
Router-R1(config-if)# ip address 192.168.10.1 255.255.255.0
Router-R1(config-if)# speed auto
Router-R1(config-if)# duplex auto
Router-R1(config-if)# no shutdown
Router-R1(config-if)# exit`
    },
    parameters: [
      { name: 'interface <tipo/número>', description: 'Ingresa al modo de configuración de la interfaz (ej. GigabitEthernet0/1, FastEthernet0/24).', exampleValue: 'GigabitEthernet0/0/0' },
      { name: 'description', description: 'Etiqueta el propósito de la interfaz. Muy útil para documentación y troubleshooting rápido.', exampleValue: '=== LINK TO LAN V10 ===' },
      { name: 'ip address IP MÁSCARA', description: 'Asigna una dirección IPv4 unicast y su máscara en formato decimal punteado.', exampleValue: '192.168.10.1 255.255.255.0' },
      { name: 'no shutdown', description: 'Enciende administrativamente la interfaz (por defecto las interfaces de Router vienen apagadas/shutdown).' },
      { name: 'speed / duplex', description: 'Fija la velocidad (Mbps/Gbps) y el modo de transmisión. En redes gigabit modernas se recomienda `auto`.' }
    ],
    verification: [
      { command: 'show ip interface brief', explanation: 'Resumen rápido del estado administrativo (Status) y de enlace (Protocol) de todas las interfaces.' },
      { command: 'show interface GigabitEthernet0/0/0', explanation: 'Muestra estadísticas detalladas: MAC address, errores de entrada/salida, drops y duplex.' }
    ],
    deletion: [
      { command: 'shutdown', explanation: 'Apaga administrativamente la interfaz.' },
      { command: 'no ip address', explanation: 'Remueve la dirección IP asignada a la interfaz.' },
      { command: 'no description', explanation: 'Elimina la descripción asignada.' }
    ],
    notes: [
      { type: 'warning', title: 'Estado Down/Down', content: 'Si Status es "Administratively Down", falta ejecutar `no shutdown`. Si Status es "Up" pero Protocol es "Down", es un problema de Capa 1/2 (cable desconectado, velocidad/dúplex desalineado o encapsulamiento).' },
      { type: 'tip', title: 'Interfaces de Routers vs Switches', content: 'Las interfaces de Router vienen en estado `shutdown` por defecto. En Switches, vienen `no shutdown` activas por defecto.' }
    ],
    tags: ['interface', 'ip address', 'no shutdown', 'description', 'show ip interface brief', 'duplex', 'speed']
  },
  {
    id: 'interfaces-interface-range',
    categoryId: 'interfaces',
    categoryName: 'Interfaces',
    title: 'Comando Interface Range (Configuración Masiva)',
    domain: '1.0 Network Fundamentals',
    description: 'Permite aplicar comandos de manera simultánea a múltiples interfaces o rangos de puertos en un Switch o Router.',
    syntax: `<NOMBRE>(config)# interface range <TIPO><INICIO> - <FIN> [, <TIPO><INICIO> - <FIN>]
<NOMBRE>(config-if-range)# <COMANDO_DESEADO>`,
    example: {
      title: 'Configurar del puerto FastEthernet0/1 al 12 y el puerto 20',
      code: `Switch-ACCESS# configure terminal
Switch-ACCESS(config)# interface range FastEthernet 0/1 - 12 , FastEthernet 0/20
Switch-ACCESS(config-if-range)# description Puertos de Usuarios Piso 1
Switch-ACCESS(config-if-range)# switchport mode access
Switch-ACCESS(config-if-range)# no shutdown`
    },
    parameters: [
      { name: 'interface range', description: 'Abre el prompt `(config-if-range)#` para aplicar cambios en lote.', exampleValue: 'FastEthernet 0/1 - 12' },
      { name: 'espacios en la sintaxis', description: 'En Cisco IOS es crítico incluir un espacio antes y después del guion `-` y coma `,`.' }
    ],
    verification: [
      { command: 'show running-config | section interface', explanation: 'Muestra los bloques de configuración creados para cada una de las interfaces del rango.' }
    ],
    deletion: [
      { command: 'default interface range FastEthernet 0/1 - 12', explanation: 'Restablece las interfaces seleccionadas a su estado de fábrica predeterminado.' }
    ],
    notes: [
      { type: 'tip', title: 'Espaciado crítico', content: 'Escribir `f0/1-10` causará un error de sintaxis en Cisco IOS. Escribe siempre `f0/1 - 10` con espacios.' }
    ],
    tags: ['interface range', 'puertos masivos', 'switchport mode access', 'fastethernet']
  }
];
