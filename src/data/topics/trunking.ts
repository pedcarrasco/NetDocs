import { CCNATopic } from '../../types/ccna';

export const trunkingTopics: CCNATopic[] = [
  {
    id: 'trunking-8021q',
    categoryId: 'trunking',
    categoryName: 'Trunking (802.1Q)',
    title: 'Configuración de Enlaces Troncales (Trunk) 802.1Q',
    domain: '2.0 Network Access',
    description: 'Configura enlaces troncales entre Switches para transportar múltiples VLANs mediante etiquetado IEEE 802.1Q, ajusta la VLAN nativa sin etiquetar y restringe las VLANs permitidas por seguridad.',
    syntax: `<NOMBRE>(config)# interface <INTERFAZ>
<NOMBRE>(config-if)# switchport trunk encapsulation dot1q
<NOMBRE>(config-if)# switchport mode trunk
<NOMBRE>(config-if)# switchport trunk native vlan <ID_VLAN_NATIVA>
<NOMBRE>(config-if)# switchport trunk allowed vlan <LISTA_VLANS>`,
    example: {
      title: 'Configurar Troncal en enlace GigabitEthernet0/1 entre SW1 y SW2',
      code: `SW1# configure terminal
SW1(config)# interface GigabitEthernet0/1
SW1(config-if)# description === TRUNK HACIA SW2 ===
! En switches antiguos (ej. Catalyst 3560) es necesario especificar dot1q primero
SW1(config-if)# switchport trunk encapsulation dot1q
SW1(config-if)# switchport mode trunk
! Cambiar VLAN nativa (por defecto es 1)
SW1(config-if)# switchport trunk native vlan 999
! Permitir únicamente VLANs de producción
SW1(config-if)# switchport trunk allowed vlan 10,20,30,999
SW1(config-if)# no shutdown`
    },
    parameters: [
      { name: 'switchport mode trunk', description: 'Fuerza el puerto a actuar como enlace troncal 802.1Q y envía tramas etiquetadas.', exampleValue: 'N/A' },
      { name: 'switchport trunk native vlan', description: 'Define la VLAN para tramas NO etiquetadas (untagged). Debe coincidir EXACTAMENTE en ambos extremos del enlace.', exampleValue: 'vlan 999' },
      { name: 'switchport trunk allowed vlan', description: 'Filtra las VLANs permitidas a través del troncal (e.g. `10,20` o `10-50` o `add 40` o `remove 10`). Evita broadcast innecesarios.', exampleValue: '10,20,30,999' },
      { name: 'switchport nonegotiate', description: 'Desactiva el envío de tramas DTP (Dynamic Trunking Protocol) para evitar ataques de manipulación troncal.' }
    ],
    verification: [
      { command: 'show interfaces trunk', explanation: 'Comando estrella para verificar interfaces troncales, VLAN nativa, estado DTP y VLANs permitidas/activas.' },
      { command: 'show interface GigabitEthernet0/1 switchport', explanation: 'Muestra detalles de encapsulación, modo administrativo (trunk/dynamic) y modo operativo.' }
    ],
    deletion: [
      { command: 'no switchport trunk native vlan', explanation: 'Restablece la VLAN nativa a la VLAN 1 por defecto.' },
      { command: 'switchport trunk allowed vlan all', explanation: 'Permite nuevamente todas las VLANs (1-4094) en el troncal.' },
      { command: 'switchport mode access', explanation: 'Convierte el puerto nuevamente en un puerto de acceso.' }
    ],
    notes: [
      { type: 'error', title: 'Native VLAN Mismatch Alert', content: 'Si la VLAN nativa no coincide en ambos extremos, CDP generará mensajes de error `%CDP-4-NATIVE_VLAN_MISMATCH` y podría causar bucles de STP.' },
      { type: 'warning', title: 'Peligro con `switchport trunk allowed vlan`', content: 'Usa `allowed vlan add 40` para añadir una VLAN a la lista. Si escribes `switchport trunk allowed vlan 40` reemplazará toda la lista anterior y desconectará las demás VLANs.' }
    ],
    tags: ['trunk', '802.1q', 'dot1q', 'vlan nativa', 'allowed vlan', 'show interfaces trunk', 'dtp']
  },
  {
    id: 'router-on-a-stick-roas',
    categoryId: 'trunking',
    categoryName: 'Trunking (802.1Q)',
    title: 'Enrutamiento Inter-VLAN (Router-on-a-Stick / Subinterfaces)',
    domain: '3.0 IP Connectivity',
    description: 'Permite que diferentes VLANs creadas en los switches puedan comunicarse entre sí utilizando un solo cable conectado a un Router. Se divide la interfaz física del router en subinterfaces virtuales, donde cada una actúa como la puerta de enlace (Gateway) de su respectiva VLAN.',
    syntax: `<ROUTER>(config)# interface <INTERFAZ_FISICA>
<ROUTER>(config-if)# no shutdown
<ROUTER>(config-if)# exit
<ROUTER>(config)# interface <INTERFAZ_FISICA>.<NUMERO_SUBINTERFAZ>
<ROUTER>(config-subif)# encapsulation dot1Q <ID_VLAN>
<ROUTER>(config-subif)# ip address <IP_GATEWAY> <MASCARA>`,
    example: {
      title: 'Configurar Router R1 para comunicar VLAN 10 (DATOS) y VLAN 20 (VENTAS)',
      code: `R1# configure terminal
! 1. Encender la interfaz física principal (Sin ponerle IP a la física)
R1(config)# interface GigabitEthernet0/0/0
R1(config-if)# description === ENLACE TRONCAL HACIA SWITCH SW1 ===
R1(config-if)# no shutdown
R1(config-if)# exit

! 2. Crear subinterfaz para VLAN 10 (Gateway: 192.168.10.1)
R1(config)# interface GigabitEthernet0/0/0.10
R1(config-subif)# description === GATEWAY VLAN 10 DATOS ===
R1(config-subif)# encapsulation dot1Q 10
R1(config-subif)# ip address 192.168.10.1 255.255.255.0
R1(config-subif)# exit

! 3. Crear subinterfaz para VLAN 20 (Gateway: 192.168.20.1)
R1(config)# interface GigabitEthernet0/0/0.20
R1(config-subif)# description === GATEWAY VLAN 20 VENTAS ===
R1(config-subif)# encapsulation dot1Q 20
R1(config-subif)# ip address 192.168.20.1 255.255.255.0
R1(config-subif)# exit`
    },
    parameters: [
      { name: 'no shutdown en interfaz física', description: 'La interfaz física del router DEBE estar encendida para que todas sus subinterfaces funcionen.', exampleValue: 'N/A' },
      { name: 'interface Gig0/0/0.10', description: 'Crea una subinterfaz lógica asociada al puerto físico Gig0/0/0.', exampleValue: 'Gig0/0/0.10' },
      { name: 'encapsulation dot1Q <vlan_id>', description: 'Indica a la subinterfaz qué etiqueta 802.1Q debe leer y escribir en los paquetes.', exampleValue: 'encapsulation dot1Q 10' },
      { name: 'ip address', description: 'La dirección IP asignada a la subinterfaz será la puerta de enlace (Gateway) que deben tener configurada las PCs de esa VLAN.', exampleValue: '192.168.10.1 255.255.255.0' }
    ],
    verification: [
      { command: 'show ip interface brief', explanation: 'Comprueba que las subinterfaces (Gig0/0/0.10, Gig0/0/0.20) aparezcan en estado `up/up` y tengan sus IPs correctas.' },
      { command: 'show ip route', explanation: 'Verifica que aparezcan las rutas conectadas (C y L) para cada subred de las VLANs.' },
      { command: 'ping 192.168.20.1', explanation: 'Realiza una prueba de conectividad desde una PC en la VLAN 10 hacia el Gateway de la VLAN 20 para confirmar la comunicación.' }
    ],
    deletion: [
      { command: 'no interface GigabitEthernet0/0/0.10', explanation: 'Elimina la subinterfaz lógica de la VLAN 10.' }
    ],
    notes: [
      { type: 'tip', title: 'El puerto del Switch debe ser Trunk', content: 'Recuerda que el puerto del Switch conectado al Router DEBE estar configurado en modo troncal (`switchport mode trunk`).' },
      { type: 'warning', title: 'Orden de configuración', content: 'Debes ejecutar el comando `encapsulation dot1Q <vlan>` ANTES de intentar asignar la IP con `ip address`, de lo contrario Cisco IOS te dará un error.' }
    ],
    tags: ['roas', 'router on a stick', 'inter vlan', 'subinterfaz', 'dot1q', 'encapsulation']
  }
];
