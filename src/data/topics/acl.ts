import { CCNATopic } from '../../types/ccna';

export const aclTopics: CCNATopic[] = [
  {
    id: 'acl-estandar-y-extendida',
    categoryId: 'acl',
    categoryName: 'ACL (Listas de Control)',
    title: 'ACL IPv4 Estándar, Extendida y Nombrada',
    domain: '5.0 Security Fundamentals',
    description: 'Filtra el tráfico IP según origen, destino, protocolo (TCP, UDP, ICMP) y puerto de aplicación. Explica las diferencias entre ACL Estándar (1-99), ACL Extendida (100-199) y ACLs Nombradas en Cisco IOS.',
    syntax: `# 1. ACL Estándar Numérica (Solo evalúa IP de Origen)
<NOMBRE>(config)# access-list <1-99> {permit | deny} <IP_ORIGEN> [<WILDCARD_ORIGEN>]

# 2. ACL Extendida Nombrada (Evalúa Origen, Destino, Protocolo y Puertos)
<NOMBRE>(config)# ip access-list extended <NOMBRE_ACL>
<NOMBRE>(config-ext-nacl)# [SECUENCIA] {permit | deny} <PROTOCOLO> {<ORIGEN> <W_ORIGEN> | host <IP> | any} {<DESTINO> <W_DESTINO> | host <IP> | any} [eq <PUERTO>]

# 3. Aplicar ACL a una Interfaz
<NOMBRE>(config-if)# ip access-group {<NÚMERO> | <NOMBRE>} {in | out}

# 4. Aplicar ACL a Líneas VTY (Protección SSH)
<NOMBRE>(config-line)# access-class <NÚMERO_ACL> in`,
    example: {
      title: 'ACL Extendida Nombrada para Proteger Servidores y ACL Estándar para SSH',
      code: `Router-GW# configure terminal
! ===== ACL 1: Bloquear acceso Web de la LAN de Invitados hacia Servidor =====
Router-GW(config)# ip access-list extended FILTRO_INVITADOS
Router-GW(config-ext-nacl)# remark Denegar HTTP/HTTPS de Invitados (192.168.50.0/24) hacia Servidor BD (10.0.0.100)
Router-GW(config-ext-nacl)# deny tcp 192.168.50.0 0.0.0.255 host 10.0.0.100 eq 80
Router-GW(config-ext-nacl)# deny tcp 192.168.50.0 0.0.0.255 host 10.0.0.100 eq 443
Router-GW(config-ext-nacl)# remark Permitir resto del tráfico de invitados
Router-GW(config-ext-nacl)# permit ip any any
Router-GW(config-ext-nacl)# exit

! Aplicar en interfaz de Invitados en la entrada (in)
Router-GW(config)# interface GigabitEthernet0/0/1
Router-GW(config-if)# ip access-group FILTRO_INVITADOS in
Router-GW(config-if)# exit

! ===== ACL 2: Restringir acceso SSH por VTY solo a la IP del Administrador =====
Router-GW(config)# ip access-list standard SOLO_ADMIN_SSH
Router-GW(config-std-nacl)# permit host 192.168.10.250
Router-GW(config-std-nacl)# exit

Router-GW(config)# line vty 0 15
Router-GW(config-line)# access-class SOLO_ADMIN_SSH in`
    },
    parameters: [
      { name: 'ACL Estándar (1-99 / 1300-1999)', description: 'Solo puede filtrar basándose en la IP de Origen. Debe colocarse LO MÁS CERCA POSIBLE DEL DESTINO.', exampleValue: 'access-list 10 permit 192.168.1.0 0.0.0.255' },
      { name: 'ACL Extendida (100-199 / 2000-2699)', description: 'Puede filtrar por IP Origen, IP Destino, Protocolo (IP, TCP, UDP, ICMP) y números de puerto. Debe colocarse LO MÁS CERCA POSIBLE DEL ORIGEN.', exampleValue: 'ip access-list extended FILTRO' },
      { name: 'in vs out', description: '`in`: Filtra el tráfico ANTES de que el router procese el enrutamiento. `out`: Filtra el tráfico DESPUÉS de ser enrutado pero antes de salir por la interfaz.', exampleValue: 'ip access-group FILTRO in' },
      { name: 'Deny Any Implicit', description: 'REGLA DE ORO DE ACLs: Al final de TODA ACL existe una regla invisible `deny ip any any`. Si no agregas un `permit` explícito, todo el tráfico no coincidente se descartará.' }
    ],
    verification: [
      { command: 'show access-lists', explanation: 'Muestra todas las ACLs configuradas y el contador de coincidencias (matches) por cada línea.' },
      { command: 'show ip interface GigabitEthernet0/0/1', explanation: 'Verifica qué ACLs están aplicadas en dirección entrante (inbound) y saliente (outbound).' }
    ],
    deletion: [
      { command: 'no ip access-group FILTRO_INVITADOS in', explanation: 'Desvincula la ACL de la interfaz antes de modificarla o eliminarla.' },
      { command: 'no ip access-list extended FILTRO_INVITADOS', explanation: 'Elimina completamente la definición de la ACL.' }
    ],
    notes: [
      { type: 'warning', title: 'Orden de Ejecución Top-Down', content: 'Las ACLs se procesan secuencialmente de arriba hacia abajo. En cuanto un paquete coincide con una línea, el procesamiento SE DETIENE. Pon siempre las reglas más específicas primero.' },
      { type: 'tip', title: 'Edición con Números de Secuencia', content: 'En ACLs nombradas puedes insertar o borrar reglas específicas usando números de línea (ej. `15 deny udp any any`).' }
    ],
    tags: ['acl', 'access-list', 'ip access-group', 'standard acl', 'extended acl', 'implicit deny', 'access-class', 'show access-lists']
  }
];
