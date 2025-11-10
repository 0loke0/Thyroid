# Thyroid Amor 💗

Una aplicación web progresiva (PWA) para el manejo integral de enfermedades tiroideas.

## 📋 Descripción

**Thyroid Amor** es una aplicación móvil diseñada para ayudar a personas con enfermedades tiroideas (hipotiroidismo, hipertiroidismo, tiroiditis) a llevar un control efectivo de su salud, brindando herramientas de monitoreo, educación y apoyo psicológico.

### Características principales

- ✅ **Registro de síntomas diarios** - Monitorea tu estado de ánimo, nivel de energía y síntomas
- 💊 **Control de medicamentos** - Recordatorios inteligentes para tus tratamientos
- 📊 **Reportes gráficos** - Visualiza tu evolución a lo largo del tiempo
- 🧠 **Apoyo psicológico** - Chatbot inteligente con respuestas empáticas
- 📚 **Módulo educativo** - Información validada sobre tiroides y salud
- 👥 **Comunidad de apoyo** - Conecta con otras personas con condiciones similares
- 🗓️ **Gestión de citas médicas** - Organiza tus consultas médicas
- 🏃 **Ejercicios y nutrición** - Rutinas y planes alimenticios recomendados
- 🔒 **Privacidad y seguridad** - Tus datos están protegidos localmente
- 🌐 **API REST** - Interoperabilidad con sistemas médicos externos

## 🚀 Instalación

### Opción 1: Usar directamente en el navegador

1. Abre `index.html` en cualquier navegador moderno
2. La aplicación funciona completamente offline después de la primera carga

### Opción 2: Instalar como PWA

1. Abre la aplicación en Chrome, Edge o Safari
2. Busca el ícono de "Instalar" en la barra de direcciones
3. Sigue las instrucciones para agregar a tu pantalla de inicio

### Opción 3: Convertir a APK (Android)

#### Usando PWABuilder (Recomendado)

1. Ve a [PWABuilder.com](https://www.pwabuilder.com/)
2. Ingresa la URL de tu aplicación desplegada
3. Haz clic en "Build My PWA"
4. Selecciona "Android" y descarga el APK
5. Firma el APK y distribúyelo

#### Usando Bubblewrap CLI

```bash
# Instalar Bubblewrap
npm install -g @bubblewrap/cli

# Inicializar proyecto
bubblewrap init --manifest=https://tu-dominio.com/manifest.json

# Construir APK
bubblewrap build

# El APK estará en app-release-signed.apk
```

#### Usando Android Studio (TWA - Trusted Web Activity)

1. Instala [Android Studio](https://developer.android.com/studio)
2. Crea un nuevo proyecto de "Trusted Web Activity"
3. Configura el `build.gradle` con la URL de tu aplicación
4. Agrega el archivo `assetlinks.json` a tu servidor
5. Compila y genera el APK

## 📱 Tecnologías utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Diseño responsivo con variables CSS
- **JavaScript ES6+** - Lógica de la aplicación
- **Service Workers** - Funcionalidad offline
- **Web Manifest** - Instalación como PWA
- **LocalStorage API** - Persistencia de datos local
- **Notifications API** - Recordatorios y alertas
- **Web Share API** - Compartir reportes

## 🎨 Paleta de colores

- Primary: `#FFB6C1` (Rosa claro)
- Secondary: `#FF69B4` (Rosa intenso)
- Accent: `#9370DB` (Púrpura medio)
- Text: `#2C1E3E` (Púrpura oscuro)
- Background: `#FFF5F7` (Rosa muy claro)

## 📂 Estructura del proyecto

```
thyroid-amor/
│
├── index.html              # Página principal
├── styles.css              # Estilos de la aplicación
├── app.js                  # Lógica de la aplicación
├── manifest.json           # Configuración PWA
├── service-worker.js       # Service Worker para offline
├── README.md               # Este archivo
│
├── icons/                  # Íconos de diferentes tamaños
│   ├── icon-72x72.png
│   ├── icon-96x96.png
│   ├── icon-128x128.png
│   ├── icon-144x144.png
│   ├── icon-152x152.png
│   ├── icon-192x192.png
│   ├── icon-384x384.png
│   └── icon-512x512.png
│
└── screenshots/            # Capturas para tiendas de apps
    ├── screenshot1.png
    └── screenshot2.png
```

## 🔐 Seguridad y privacidad

- **Almacenamiento local**: Todos los datos se guardan en el dispositivo del usuario
- **Sin servidor**: No se envían datos a servidores externos (privacidad total)
- **Cifrado**: Los datos sensibles pueden cifrarse con Web Crypto API
- **Sin tracking**: No se recopilan datos de uso ni analíticas

### Consideraciones de seguridad

- La aplicación cumple con los principios de **Confidencialidad, Integridad y Disponibilidad (CIA)**
- Solo usuarios mayores de 15 años o bajo supervisión médica
- No sustituye el diagnóstico médico profesional
- Los datos médicos solo son accesibles por el propio usuario

## 🌐 API REST

La aplicación expone una API REST simulada para interoperabilidad:

```javascript
// Ejemplo de uso
const api = window.ThyroidAmorAPI;

// Obtener datos del paciente
const data = await api.getPatientData(patientId);

// Actualizar datos
await api.updatePatientData(patientId, newData);

// Obtener información sobre tiroides
const info = await api.getThyroidInfo();
```

## 📖 Guía de uso

### Para pacientes

1. **Registro**: Crea tu perfil con información básica
2. **Configuración**: Añade tus medicamentos y horarios
3. **Registro diario**: Anota tus síntomas y cómo te sientes
4. **Educación**: Lee información sobre tu condición
5. **Reportes**: Genera informes para compartir con tu médico
6. **Comunidad**: Conecta con otras personas (opcional)

### Para profesionales de la salud

- Pueden solicitar acceso a los reportes del paciente
- Los pacientes pueden exportar PDF con su evolución
- La API permite integración con sistemas hospitalarios

## 🔄 Actualizaciones futuras

- [ ] Integración con wearables (Fitbit, Apple Watch)
- [ ] Reconocimiento de voz para registro de síntomas
- [ ] Gráficas avanzadas con Chart.js
- [ ] Exportación de datos a CSV/JSON
- [ ] Modo oscuro
- [ ] Múltiples idiomas
- [ ] Conexión con laboratorios para resultados automáticos
- [ ] Videoconsultas integradas
- [ ] IA para predicción de crisis

## 🤝 Contribuciones

Este proyecto fue desarrollado como parte de una actividad evaluativa en la Fundación Universitaria del Área Andina.

### Autores

- Leidy Adriana Beltran
- Miguel Eduardo Nuñez Barbosa
- Jeison Daniel Fernandez Acevedo

## 📄 Licencia

Uso educativo y de investigación. Para uso comercial, contactar a los autores.

## 📞 Soporte

Para reportar problemas o sugerencias:
- Crear un issue en el repositorio
- Contactar al equipo de desarrollo

## ⚠️ Descargo de responsabilidad

Esta aplicación es una herramienta de apoyo y NO reemplaza la consulta médica profesional. Siempre consulta con tu endocrinólogo o médico tratante para decisiones relacionadas con tu salud.

## 🙏 Agradecimientos

- Ministerio de Salud y Protección Social de Colombia
- American Thyroid Association
- Organización Mundial de la Salud (OMS)
- Comunidad de pacientes con enfermedades tiroideas

---

**Thyroid Amor** - Cuidando tu tiroides con amor 💗

*Versión 1.0 - Octubre 2025*
