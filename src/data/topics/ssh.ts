import { CCNATopic } from '../../types/ccna';

export const sshTopics: CCNATopic[] = [
  {
    id: 'ssh-securizacion-vty',
    categoryId: 'ssh',
    categoryName: 'SSH & Securización',
    title: 'Habilitar SSH v2 y Deshabilitar Telnet',
    domain: '5.0 Security Fundamentals',
    description: 'Securiza la gestión remota reemplazando el protocolo inseguro Telnet (texto plano) por SSH v2 con cifrado asimétrico RSA. Configura usuarios locales con contraseñas hash SHA-256 (`secret`) y restringe el transporte en las líneas VTY.',
    syntax: `<NOMBRE>(config)# hostname <NOMBRE_UNICO>
<NOMBRE>(config)# ip domain-name <DOMINIO>
<NOMBRE>(config)# username <USUARIO> secret <CONTRASEÑA>
<NOMBRE>(config)# crypto key generate rsa [usage-keys] modulus <1024-4096>
<NOMBRE>(config)# ip ssh version 2
<NOMBRE>(config)# ip ssh time-out <SEGUNDOS>
<NOMBRE>(config)# ip ssh authentication-retries <INTENTOS>
<NOMBRE>(config)# line vty 0 15
<NOMBRE>(config-line)# login local
<NOMBRE>(config-line)# transport input ssh`,
    example: {
      title: 'Configuración Completa de SSH v2 en Switch R1-SEC',
      code: `R1-SEC# configure terminal
! Requisitos previos esenciales
R1-SEC(config)# hostname R1-SEC
R1-SEC(config)# ip domain-name redsegura.local

! Crear usuario de administración con privilieges 15 y contraseña encriptada SHA-256
R1-SEC(config)# username admin secret Admin2026SecurePass!

! Generar clave criptográfica RSA de 2048 bits (mínimo recomendado para producción)
R1-SEC(config)# crypto key generate rsa modulus 2048

! Forzar el uso exclusivo de SSH Versión 2
R1-SEC(config)# ip ssh version 2
R1-SEC(config)# ip ssh time-out 60
R1-SEC(config)# ip ssh authentication-retries 3

! Restringir líneas VTY para aceptar SOLO SSH (Bloquea Telnet)
R1-SEC(config)# line vty 0 15
R1-SEC(config-line)# login local
R1-SEC(config-line)# transport input ssh
R1-SEC(config-line)# exit`
    },
    parameters: [
      { name: 'hostname & ip domain-name', description: 'Requisitos previos obligatorios. Cisco IOS usa el FQDN resultante (`hostname.domain`) como semilla para el certificado RSA.', exampleValue: 'R1-SEC.redsegura.local' },
      { name: 'crypto key generate rsa modulus 2048', description: 'Genera el par de claves pública/privada. Se recomienda 2048 bits para equilibrio entre seguridad y rendimiento.', exampleValue: 'modulus 2048' },
      { name: 'ip ssh version 2', description: 'Desactiva SSH v1 (vulnerable a ataques man-in-the-middle) y fuerza SSH v2.', exampleValue: 'version 2' },
      { name: 'transport input ssh', description: 'CRÍTICO: Bloquea intentos de conexión Telnet en el puerto 23 y fuerza el uso exclusivo de SSH en el puerto 22.', exampleValue: 'transport input ssh' }
    ],
    verification: [
      { command: 'show ip ssh', explanation: 'Verifica la versión de SSH habilitada (v2), timeout y número máximo de reintentos.' },
      { command: 'show ssh', explanation: 'Muestra las conexiones de clientes SSH actualmente activas hacia el dispositivo.' },
      { command: 'show crypto key mypubkey rsa', explanation: 'Muestra la clave pública RSA generada en la memoria NVRAM.' }
    ],
    deletion: [
      { command: 'crypto key zeroize rsa', explanation: 'Elimina las claves RSA de la memoria, deshabilitando automáticamente el servidor SSH.' },
      { command: 'transport input all', explanation: 'Vuelve a permitir tanto Telnet como SSH en las líneas VTY (No recomendado).' }
    ],
    notes: [
      { type: 'warning', title: 'Error "Please define a domain-name"', content: 'No podrás ejecutar `crypto key generate rsa` si previamente no has configurado un `hostname` distinto de fábrica y un `ip domain-name`.' },
      { type: 'tip', title: 'Comando `username secret` vs `password`', content: 'Usa siempre `username X secret Y` (algoritmo PBKDF2/SHA-256) en lugar de `username X password Y` (texto plano cifrado débilmente con Type 7).' }
    ],
    tags: ['ssh', 'crypto key generate rsa', 'ip ssh version 2', 'transport input ssh', 'login local', 'username secret', 'telnet']
  }
];
