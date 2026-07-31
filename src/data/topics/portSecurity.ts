import { CCNATopic } from '../../types/ccna';

export const portSecurityTopics: CCNATopic[] = [
  {
    id: 'port-security-configuracion',
    categoryId: 'port-security',
    categoryName: 'Port Security',
    title: 'Port Security, MAC Sticky y Modos de Violación',
    domain: '5.0 Security Fundamentals',
    description: 'Restringe el acceso a los puertos de un Switch Capa 2 limitando las direcciones MAC de origen autorizadas. Admite asignación estática, dinámica y MAC Sticky (aprendizaje automático guardable). Compara los modos de violación: Shutdown, Restrict y Protect.',
    syntax: `<NOMBRE>(config)# interface <INTERFAZ>
<NOMBRE>(config-if)# switchport mode access
<NOMBRE>(config-if)# switchport port-security
<NOMBRE>(config-if)# switchport port-security maximum <1-132>
<NOMBRE>(config-if)# switchport port-security mac-address {<DIRECCIÓN_MAC> | sticky}
<NOMBRE>(config-if)# switchport port-security violation {shutdown | restrict | protect}

# Recuperación automática de puerto err-disabled
<NOMBRE>(config)# errdisable recovery cause psecure-violation
<NOMBRE>(config)# errdisable recovery interval <SEGUNDOS>`,
    example: {
      title: 'Configurar Port Security en Fa0/1 con MAC Sticky y Violación Restrict',
      code: `Switch-ACCESS# configure terminal
Switch-ACCESS(config)# interface FastEthernet0/1
Switch-ACCESS(config-if)# description === PUERTO DE ACCESO USUARIO ===
Switch-ACCESS(config-if)# switchport mode access
! 1. Habilitar la función Port Security (Requisito indispensable)
Switch-ACCESS(config-if)# switchport port-security

! 2. Permitir como máximo 2 direcciones MAC simultáneas
Switch-ACCESS(config-if)# switchport port-security maximum 2

! 3. Aprender dinámicamente la MAC del dispositivo conectado y grabarla en la running-config
Switch-ACCESS(config-if)# switchport port-security mac-address sticky

! 4. Si se conecta un dispositivo no autorizado, bloquear tráfico y enviar syslog (restrict)
Switch-ACCESS(config-if)# switchport port-security violation restrict
Switch-ACCESS(config-if)# exit

! 5. Recuperar automáticamente puertos en error-disabled tras 300 segundos
Switch-ACCESS(config)# errdisable recovery cause psecure-violation
Switch-ACCESS(config)# errdisable recovery interval 300`
    },
    parameters: [
      { name: 'switchport port-security', description: 'Activa la característica de seguridad en el puerto. El puerto DEBE estar explícitamente en modo `access` o `trunk` estático.', exampleValue: 'N/A' },
      { name: 'mac-address sticky', description: 'Aprende dinámicamente las direcciones MAC de las tramas entrantes y las añade automáticamente a la configuración activa (`running-config`). Se guardan permanentemente ejecutando `copy run start`.', exampleValue: 'mac-address sticky' },
      { name: 'violation shutdown (Default)', description: 'Ante una violación, apaga inmediatamente la interfaz (estado `err-disabled`), incrementa el contador y envía un mensaje syslog y SNMP trap.', exampleValue: 'shutdown' },
      { name: 'violation restrict', description: 'Descarta las tramas de la MAC no autorizada, incrementa el contador de violaciones y genera mensajes syslog/SNMP trap, pero MANTIENE LA INTERFAZ ENCENDIDA.', exampleValue: 'restrict' },
      { name: 'violation protect', description: 'Descarta en silencio el tráfico de la MAC no autorizada. NO incrementa contadores ni envía alertas.', exampleValue: 'protect' }
    ],
    verification: [
      { command: 'show port-security interface FastEthernet0/1', explanation: 'Verifica el estado de Port Security, modo de violación, MACs aprendidas y contador de violaciones.' },
      { command: 'show port-security address', explanation: 'Muestra todas las direcciones MAC aseguradas aprendidas mediante sticky o estáticas en el switch.' },
      { command: 'show interface status err-disabled', explanation: 'Lista las interfaces que fueron apagadas por violaciones de seguridad de puerto.' }
    ],
    deletion: [
      { command: 'no switchport port-security', explanation: 'Desactiva completamente Port Security en la interfaz.' },
      { command: 'no switchport port-security mac-address sticky', explanation: 'Elimina las MACs aprendidas por sticky.' },
      { command: 'shutdown -> no shutdown', explanation: 'Procedimiento manual para reactivar una interfaz atascada en estado `err-disabled`.' }
    ],
    notes: [
      { type: 'warning', title: 'Error "Command rejected"', content: 'Si intentas ejecutar `switchport port-security` en un puerto que está en modo de negociación DTP por defecto (`dynamic auto`), el comando será rechazado. Ejecuta primero `switchport mode access`.' },
      { type: 'tip', title: 'Diferencia en Examen CCNA entre Restrict y Protect', content: 'Memoriza esto para la certificación: **Restrict** sí notifica y sí cuenta violaciones; **Protect** descarta en silencio sin contar ni notificar.' }
    ],
    tags: ['port-security', 'mac sticky', 'violation shutdown', 'restrict', 'protect', 'err-disabled', 'show port-security']
  }
];
