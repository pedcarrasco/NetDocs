import { CCNATopic } from '../../types/ccna';

export const wirelessTopics: CCNATopic[] = [
  {
    id: 'wireless-wlc-ap-conceptos',
    categoryId: 'wireless',
    categoryName: 'Wireless (WLAN)',
    title: 'Arquitectura Wireless, WLC, CAPWAP y Seguridad WPA2/WPA3',
    domain: '2.0 Network Access',
    description: 'Resumen técnico de la arquitectura WLAN de Cisco: Puntos de Acceso Autónomos vs Basados en Controlador (Lightweight AP / LAP), Túneles CAPWAP (UDP 5246/5247), Seguridad WPA2/WPA3 Personal (PSK) y Enterprise (802.1X / RADIUS).',
    syntax: `# Conceptos y Puertos de Túnel CAPWAP
CAPWAP Control: UDP 5246 (Cifrado DTLS)
CAPWAP Data:    UDP 5247 (Tráfico de usuarios)

# Modos de AP (Access Point):
- Local: Modo predeterminado. Genera túnel CAPWAP hacia el WLC.
- FlexConnect: Permite conmutar tráfico localmente en la sucursal si se cae la conexión WAN hacia el WLC.
- Sniffer: Captura paquetes Wi-Fi sobre el aire para análisis en Wireshark.
- Monitor: No transmite tramas; actúa como sensor IDS/IPS para detectar Rogue APs.

# Algoritmos de Autenticación y Cifrado
WPA2-Personal:  PSK + AES/CCMP
WPA2-Enterprise: 802.1X (EAP) + RADIUS Server + AES/CCMP
WPA3-Personal:  SAE (Simultaneous Authentication of Equals - inmune a diccionario) + GCMP-256`,
    example: {
      title: 'Configuración de WLAN en WLC (Cisco Wireless LAN Controller via CLI / GUI)',
      code: `! ===== Configuración Básica de WLAN en WLC Cisco (CLI) =====
(Cisco Controller) > config wlan create 1 Corporate_WLAN "Empresa-WiFi"
(Cisco Controller) > config wlan interface 1 vlan20_management
(Cisco Controller) > config wlan security wpa enable 1
(Cisco Controller) > config wlan security wpa wpa2 enable 1
(Cisco Controller) > config wlan security wpa wpa2 ciphers aes enable 1

! Configurar WPA2-Personal con clave compartida (PSK)
(Cisco Controller) > config wlan security wpa akm psk enable 1
(Cisco Controller) > config wlan security wpa akm psk set-key ascii MiClaveSegura2026! 1
(Cisco Controller) > config wlan enable 1`
    },
    parameters: [
      { name: 'CAPWAP', description: 'Control and Provisioning of Wireless Access Points. Protocolo estándar de túnel que une los APs Lightweight con el WLC.', exampleValue: 'UDP 5246/5247' },
      { name: 'FlexConnect', description: 'Modo de AP especial para sucursales remotas. Si el túnel CAPWAP hacia la oficina central se cae, las WLANs marcadas como Local Switching continúan funcionando sin interrupción.', exampleValue: 'FlexConnect' },
      { name: 'WPA3 SAE', description: 'Reemplaza la clave PSK estática por el intercambio SAE (Diffie-Hellman), impidiendo que ataques de fuerza bruta analicen el 4-Way Handshake fuera de línea.', exampleValue: 'SAE' }
    ],
    verification: [
      { command: 'show wlan summary', explanation: 'En WLC CLI: Lista los SSIDs creados, WLAN ID, interfaz mapping y estado (Enabled/Disabled).' },
      { command: 'show ap summary', explanation: 'Muestra los APs asociados al WLC, dirección IP, modelo, estado del túnel CAPWAP y clientes conectados.' }
    ],
    deletion: [
      { command: 'config wlan disable 1', explanation: 'Desactiva la WLAN ID 1 en el WLC.' },
      { command: 'config wlan delete 1', explanation: 'Elimina completamente la configuración de la WLAN 1.' }
    ],
    notes: [
      { type: 'tip', title: 'Topologías para el Examen CCNA', content: 'Debes distinguir claramente entre: 1. **Autonomous AP** (Standalone), 2. **Cloud-Based AP** (Cisco Meraki), 3. **Split-MAC Architecture** (LAP + WLC con CAPWAP).' },
      { type: 'warning', title: 'Funciones Split-MAC', content: 'En Split-MAC, el AP maneja funciones en tiempo real (Beacon, Ack, Cifrado MAC); el WLC maneja funciones que no son en tiempo real (Autenticación 802.1X, Roaming, Gestión de Canales RRM).' }
    ],
    tags: ['wireless', 'wlc', 'capwap', 'wpa2', 'wpa3', 'flexconnect', '802.1x', 'radius', 'ssid']
  }
];
