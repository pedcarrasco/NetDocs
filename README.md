# 🌐 NetDocs — Documentación de Redes & Telecomunicaciones CCNA 200-301

**NetDocs** es una plataforma interactiva de documentación, referencia de comandos y guía de laboratorios de redes Cisco IOS diseñada para estudiantes de Ingeniería en Telecomunicaciones, Informática y preparación para la certificación **Cisco CCNA 200-301**.

---

## ✨ Características Principales

- **📚 24+ Guías de Configuración Cisco IOS**: Paso a paso con comandos listos para copiar y usar en Cisco Packet Tracer o equipos reales.
- **🧮 Calculadora VLSM & Wildcard Mask**: Herramienta integrada para cálculo rápido de subredes, rangos IP útiles, máscaras de subred y wildcards para OSPF/ACLs.
- **🔍 Buscador de Comandos (Ctrl+K)**: Búsqueda rápida por nombre de comando, protocolo o categoría.
- **📑 Cheat Sheet de Comandos Rápidos**: Tabla resumida de comandos `show`, `debug`, verificación y troubleshooting de red.
- **⭐ Favoritos & Marcadores**: Guarda configuraciones frecuentes localmente en el navegador.
- **🎨 Interfaz Cyberpunk / Dark Mode**: Diseñada para alta legibilidad en sesiones prolongadas de laboratorio.

---

## 🚀 Guía para Subir a GitHub

Si deseas guardar o publicar este proyecto en tu repositorio de GitHub, sigue estos sencillos pasos desde tu terminal local:

### 1. Inicializar Git y realizar el primer commit
```bash
# Inicializar el repositorio Git local
git init

# Agregar todos los archivos (node_modules y build están ignorados automáticamente)
git add .

# Crear el primer commit
git commit -m "feat: versión inicial de NetDocs CCNA Reference App"
```

### 2. Conectar con GitHub y Subir
1. Ve a [GitHub](https://github.com/new) y crea un nuevo repositorio llamado **`NetDocs`** (o el nombre que prefieras).
2. No selecciones "Initialize this repository with a README" (ya tenemos uno).
3. Copia las instrucciones de GitHub y ejecútalas en la consola de tu computadora:

```bash
# Cambiar la rama principal a main
git branch -M main

# Conectar tu repositorio local con el remoto en GitHub (reemplaza TU_USUARIO y TU_REPOSICION)
git remote add origin https://github.com/TU_USUARIO/NetDocs.git

# Subir los cambios a GitHub
git push -u origin main
```

---

## 🛠️ Instalación y Ejecución Local

Para ejecutar NetDocs en tu computadora local:

### Prerrequisitos
- Node.js version 18+ o superior
- npm / yarn / pnpm

### Pasos de Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/TU_USUARIO/NetDocs.git
cd NetDocs

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

Abre tu navegador en `http://localhost:3000` o la URL indicada en la consola.

---

## 🏗️ Comandos Disponibles

- `npm run dev` — Inicia el servidor de desarrollo Vite local.
- `npm run build` — Compila la aplicación para producción en la carpeta `dist/`.
- `npm run preview` — Previsualiza la build de producción localmente.
- `npm run lint` — Valida el código con TypeScript.

---

## 📂 Estructura del Proyecto

```text
├── src/
│   ├── assets/          # Imágenes y assets visuales (Logo oficial NetDocs)
│   ├── components/      # Componentes UI (Calculadora VLSM, Buscador, Sidebar, Header, etc.)
│   ├── data/            # 24+ Guías de temas CCNA y categorías de red
│   ├── types/           # Interfaces TypeScript para temas y subredes
│   ├── App.tsx          # Componente principal
│   └── main.tsx         # Punto de entrada de React
├── .gitignore           # Archivos ignorados por Git
├── index.html           # Documento HTML principal
├── metadata.json        # Metadatos de la aplicación
├── package.json         # Dependencias y scripts npm
└── README.md            # Documentación del proyecto
```

---

## 🛡️ Licencia

Proyecto de uso académico y educativo libre para estudiantes de redes y telecomunicaciones.
