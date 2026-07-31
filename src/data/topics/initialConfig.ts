import { CCNATopic } from '../../types/ccna';

export const initialConfigTopics: CCNATopic[] = [
  {
    id: 'configuracion-inicial-basica',
    categoryId: 'configuracion-inicial',
    categoryName: 'Configuración Inicial',
    title: 'Configuración Básica de Router / Switch',
    domain: '1.0 Network Fundamentals',
    description: 'Establece la identidad del dispositivo, asegura la contraseña de privilegios (Enable Secret), encripta contraseñas almacenadas en texto plano y configura el Banner de advertencia de acceso legal (MOTD).',
    syntax: `Router> enable
Router# configure terminal
Router(config)# hostname <NOMBRE_DISPOSITIVO>
<NOMBRE>(config)# enable secret <CONTRASEÑA_SECRETA>
<NOMBRE>(config)# service password-encryption
<NOMBRE>(config)# banner motd # <MENSAJE_LEGAL> #
<NOMBRE>(config)# ip domain-name <NOMBRE_DOMINIO>`,
    example: {
      title: 'Configuración inicial en Switch R1-CORE',
      code: `Switch> enable
Switch# configure terminal
Switch(config)# hostname R1-CORE
R1-CORE(config)# enable secret Cisco123Pass!
R1-CORE(config)# service password-encryption
R1-CORE(config)# banner motd # ACCESO RESTRINGIDO. Solo personal autorizado. #
R1-CORE(config)# ip domain-name empresa.com
R1-CORE(config)# exit
R1-CORE# copy running-config startup-config`
    },
    parameters: [
      { name: 'hostname', description: 'Asigna un nombre único al dispositivo en la red.', exampleValue: 'R1-CORE' },
      { name: 'enable secret', description: 'Protege el acceso al modo EXEC Privilegiado mediante un hash MD5/SHA-256 seguro.', exampleValue: 'Cisco123Pass!' },
      { name: 'service password-encryption', description: 'Aplica cifrado débil tipo 7 a todas las contraseñas que estén en texto plano en el running-config.', exampleValue: 'N/A' },
      { name: 'banner motd #', description: 'Muestra un aviso legal antes de iniciar sesión. El símbolo # actúa como delimitador de inicio y fin.', exampleValue: '# ACCESO RESTRINGIDO #' },
      { name: 'ip domain-name', description: 'Define el dominio FQDN local, necesario para la generación de claves RSA en SSH.', exampleValue: 'empresa.com' }
    ],
    verification: [
      { command: 'show running-config | include hostname|secret', explanation: 'Verifica el nombre configurado y que el hash de la contraseña enable secret comience por $1$ o $8$.' },
      { command: 'show startup-config', explanation: 'Muestra la configuración guardada en la NVRAM para comprobar si se guardaron los cambios.' }
    ],
    deletion: [
      { command: 'no enable secret', explanation: 'Elimina la contraseña de acceso al modo privilegiado (Precaución).' },
      { command: 'no service password-encryption', explanation: 'Desactiva el cifrado automático para futuras contraseñas ingresadas.' },
      { command: 'no banner motd', explanation: 'Elimina el banner del mensaje del día.' }
    ],
    notes: [
      { type: 'warning', title: 'Evita `enable password`', content: 'Nunca utilices `enable password`, ya que guarda la clave en texto plano. Usa siempre `enable secret`.' },
      { type: 'tip', title: 'Guardado obligatorio', content: 'Cualquier configuración que hagas se perderá al reiniciar si no ejecutas `copy running-config startup-config` o `write memory`.' },
      { type: 'error', title: 'Símbolo del Banner', content: 'Asegúrate de que el delimitador utilizado para el banner (ejemplo: `#`) no esté dentro del mensaje.' }
    ],
    tags: ['hostname', 'enable secret', 'banner motd', 'service password-encryption', 'startup-config', 'copy run start']
  },
  {
    id: 'configuracion-linea-consola-vty',
    categoryId: 'configuracion-inicial',
    categoryName: 'Configuración Inicial',
    title: 'Acceso por Consola y Líneas VTY',
    domain: '1.0 Network Fundamentals',
    description: 'Asegura el puerto de consola físico y las líneas VTY (Virtual Terminal) para gestión remota (SSH/Telnet), configurando tiempos de desconexión por inactividad y sincronización de mensajes de registro.',
    syntax: `<NOMBRE>(config)# line console 0
<NOMBRE>(config-line)# password <CONTRASEÑA_CONSOLA>
<NOMBRE>(config-line)# login
<NOMBRE>(config-line)# exec-timeout <MINUTOS> <SEGUNDOS>
<NOMBRE>(config-line)# logging synchronous
<NOMBRE>(config-line)# exit
<NOMBRE>(config)# line vty 0 15
<NOMBRE>(config-line)# password <CONTRASEÑA_VTY>
<NOMBRE>(config-line)# login
<NOMBRE>(config-line)# exec-timeout 10 0
<NOMBRE>(config-line)# logging synchronous`,
    example: {
      title: 'Protección de consola y VTY en Router-HQ',
      code: `Router-HQ# configure terminal
Router-HQ(config)# line console 0
Router-HQ(config-line)# password ConsolePass2026!
Router-HQ(config-line)# login
Router-HQ(config-line)# exec-timeout 5 0
Router-HQ(config-line)# logging synchronous
Router-HQ(config-line)# exit
Router-HQ(config)# line vty 0 4
Router-HQ(config-line)# password VtyPass2026!
Router-HQ(config-line)# login local
Router-HQ(config-line)# exec-timeout 10 0
Router-HQ(config-line)# logging synchronous
Router-HQ(config-line)# exit`
    },
    parameters: [
      { name: 'line console 0', description: 'Entra al submodo de configuración del puerto físico de consola (Puerto Serie/RJ45).', exampleValue: 'line console 0' },
      { name: 'line vty 0 4 / 0 15', description: 'Entra a las líneas virtuales para acceso remoto. Switches suelen soportar 0-15 (16 líneas), routers 0-4 (5 líneas).', exampleValue: 'line vty 0 15' },
      { name: 'exec-timeout M S', description: 'Cierra automáticamente la sesión por inactividad tras M minutos y S segundos. `exec-timeout 0 0` deshabilita el timeout (No recomendado en producción).', exampleValue: 'exec-timeout 5 0' },
      { name: 'logging synchronous', description: 'Evita que los mensajes del sistema (syslog) interrumpan lo que estás escribiendo en la terminal.', exampleValue: 'logging synchronous' },
      { name: 'login local', description: 'Exige autenticación mediante la base de datos de usuarios locales (`username X secret Y`).', exampleValue: 'login local' }
    ],
    verification: [
      { command: 'show running-config | section line', explanation: 'Muestra los parámetros configurados en las secciones de linea consola y vty.' },
      { command: 'show users', explanation: 'Muestra las sesiones de usuario activas en las líneas VTY o consola.' }
    ],
    deletion: [
      { command: 'no password', explanation: 'Elimina la contraseña configurada en la línea.' },
      { command: 'no exec-timeout', explanation: 'Restablece el tiempo de expiración por inactividad al valor predeterminado (10 min).' }
    ],
    notes: [
      { type: 'tip', title: 'Productividad', content: '`logging synchronous` es una de las opciones más útiles durante la configuración, evita que logs tapen lo que escribes.' },
      { type: 'warning', title: 'Riesgo de Bloqueo', content: 'Si colocas `login` sin definir una contraseña previa con `password`, podrías quedar bloqueado al cerrar la sesión.' }
    ],
    tags: ['line console 0', 'line vty', 'exec-timeout', 'logging synchronous', 'login local', 'consola']
  }
];
