# 📱 Guía completa para convertir Thyroid Amor a APK

Esta guía te mostrará **3 métodos diferentes** para convertir la aplicación web Thyroid Amor en una aplicación Android (APK) que puedes instalar en cualquier dispositivo Android.

---

## Método 1: PWABuilder (⭐ MÁS FÁCIL - Recomendado para principiantes)

### Paso 1: Subir la aplicación a internet

Primero necesitas subir tu aplicación a un servidor web. Opciones gratuitas:

#### Opción A: GitHub Pages (Gratis, Fácil)

1. Crea una cuenta en [GitHub.com](https://github.com)
2. Crea un nuevo repositorio llamado `thyroid-amor`
3. Sube todos los archivos del proyecto
4. Ve a Settings → Pages
5. Selecciona la rama `main` y guarda
6. Tu app estará en: `https://tu-usuario.github.io/thyroid-amor`

#### Opción B: Netlify (Gratis, Más profesional)

1. Ve a [Netlify.com](https://www.netlify.com/)
2. Arrastra la carpeta del proyecto
3. Tu app estará en: `https://nombre-aleatorio.netlify.app`

#### Opción C: Vercel (Gratis)

1. Ve a [Vercel.com](https://vercel.com/)
2. Conecta tu GitHub o sube directamente
3. Tu app estará en: `https://nombre.vercel.app`

### Paso 2: Generar el APK con PWABuilder

1. Ve a [PWABuilder.com](https://www.pwabuilder.com/)

2. Ingresa la URL de tu aplicación (la que obtuviste en el Paso 1)
   ```
   Ejemplo: https://tu-usuario.github.io/thyroid-amor
   ```

3. Haz clic en **"Start"**

4. PWABuilder analizará tu aplicación y mostrará una puntuación

5. Haz clic en **"Build My PWA"** (Construir mi PWA)

6. Selecciona la plataforma **Android**

7. Configura las opciones:
   - **Package ID**: `com.thyroidamor.app`
   - **App name**: `Thyroid Amor`
   - **Launcher name**: `Thyroid Amor`
   - **Theme color**: `#FFB6C1`
   - **Background color**: `#FFB6C1`

8. Haz clic en **"Generate"** y descarga el paquete

9. Descomprime el archivo ZIP descargado

10. Dentro encontrarás el archivo `.apk` o `.aab`

### Paso 3: Instalar el APK

**En tu dispositivo Android:**

1. Transfiere el archivo `.apk` a tu teléfono
2. Abre el archivo
3. Permite "Instalar desde fuentes desconocidas" si se solicita
4. ¡Listo! La app está instalada

---

## Método 2: Bubblewrap CLI (Para desarrolladores)

### Requisitos previos

- Node.js instalado (versión 14 o superior)
- JDK (Java Development Kit) versión 8 u 11
- Android SDK

### Paso 1: Instalar Bubblewrap

```bash
npm install -g @bubblewrap/cli
```

### Paso 2: Verificar requisitos

```bash
bubblewrap doctor
```

Si falta algo, el comando te dirá qué instalar.

### Paso 3: Inicializar el proyecto

```bash
cd ruta/a/thyroid-amor
bubblewrap init --manifest=https://tu-dominio.com/manifest.json
```

Responde las preguntas:
- **Domain**: tu-dominio.com
- **Package name**: com.thyroidamor.app
- **App name**: Thyroid Amor
- etc.

### Paso 4: Construir el APK

```bash
bubblewrap build
```

Esto generará:
- `app-release-signed.apk` (APK firmado listo para instalar)
- `app-release-bundle.aab` (Para subir a Google Play Store)

### Paso 5: Instalar

```bash
# Instalar directamente en dispositivo conectado
bubblewrap install

# O transferir el APK manualmente
```

---

## Método 3: Android Studio (TWA - Trusted Web Activity)

### Paso 1: Instalar Android Studio

1. Descarga [Android Studio](https://developer.android.com/studio)
2. Instala siguiendo las instrucciones
3. Abre Android Studio

### Paso 2: Crear proyecto TWA

1. **File** → **New** → **New Project**
2. Selecciona **"Native"** → **"Trusted Web Activity"**
3. Configura:
   - **Name**: Thyroid Amor
   - **Package name**: com.thyroidamor.app
   - **Language**: Java o Kotlin
   - **Minimum SDK**: API 21 (Android 5.0)

### Paso 3: Configurar el proyecto

#### Archivo `build.gradle` (Module: app)

```gradle
android {
    defaultConfig {
        applicationId "com.thyroidamor.app"
        minSdkVersion 21
        targetSdkVersion 33
        versionCode 1
        versionName "1.0"
    }
}

dependencies {
    implementation 'com.google.androidbrowserhelper:androidbrowserhelper:2.5.0'
}
```

#### Archivo `strings.xml`

```xml
<resources>
    <string name="app_name">Thyroid Amor</string>
    <string name="host">tu-dominio.com</string>
    <string name="default_url">https://tu-dominio.com/thyroid-amor</string>
</resources>
```

#### Archivo `AndroidManifest.xml`

```xml
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.thyroidamor.app">

    <application
        android:label="@string/app_name"
        android:icon="@mipmap/ic_launcher"
        android:theme="@style/Theme.Thyroid">

        <activity
            android:name="com.google.androidbrowserhelper.trusted.LauncherActivity"
            android:exported="true"
            android:theme="@style/Theme.Thyroid.Splash">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
```

### Paso 4: Configurar Digital Asset Links

Crea el archivo `assetlinks.json` en tu servidor web en la ruta:

```
https://tu-dominio.com/.well-known/assetlinks.json
```

Contenido:

```json
[{
  "relation": ["delegate_permission/common.handle_all_urls"],
  "target": {
    "namespace": "android_app",
    "package_name": "com.thyroidamor.app",
    "sha256_cert_fingerprints": [
      "TU_FIRMA_SHA256_AQUI"
    ]
  }
}]
```

Para obtener la firma SHA256:

```bash
keytool -list -v -keystore tu-keystore.jks
```

### Paso 5: Construir el APK

1. **Build** → **Generate Signed Bundle / APK**
2. Selecciona **APK**
3. Crea o selecciona un keystore
4. Completa los datos de firma
5. Selecciona **release**
6. Haz clic en **Finish**

El APK estará en: `app/release/app-release.apk`

---

## 🔑 Firmar el APK (Para publicación)

### Crear keystore

```bash
keytool -genkey -v -keystore thyroid-amor-key.jks -keyalg RSA -keysize 2048 -validity 10000 -alias thyroid-amor
```

### Firmar APK existente

```bash
# Alinear
zipalign -v -p 4 app-unsigned.apk app-unsigned-aligned.apk

# Firmar
apksigner sign --ks thyroid-amor-key.jks --out app-release.apk app-unsigned-aligned.apk

# Verificar
apksigner verify app-release.apk
```

---

## 📦 Subir a Google Play Store

### Requisitos

- Cuenta de Google Play Developer (costo único de $25 USD)
- APK o AAB firmado
- Íconos y capturas de pantalla
- Descripción de la app

### Pasos

1. Ve a [Google Play Console](https://play.google.com/console)

2. **Crear aplicación**:
   - Nombre: Thyroid Amor
   - Idioma predeterminado: Español
   - Tipo: Aplicación
   - Categoría: Medicina

3. **Preparar contenido**:
   - Ícono: 512x512 px
   - Gráfico de funciones: 1024x500 px
   - Capturas de pantalla: mínimo 2

4. **Cargar APK/AAB**:
   - Ve a "Versiones" → "Producción"
   - Sube tu archivo `.aab` (preferido) o `.apk`

5. **Completar ficha**:
   - Descripción corta (80 caracteres)
   - Descripción completa (4000 caracteres)
   - Categoría: Salud y bienestar

6. **Clasificación de contenido**:
   - Responde el cuestionario
   - App médica: Sí
   - No reemplaza diagnóstico: Sí

7. **Precios y distribución**:
   - Gratuita: Sí
   - Países: Seleccionar

8. **Enviar para revisión**

La revisión puede tomar de 1 a 7 días.

---

## 🧪 Probar el APK antes de publicar

### En emulador de Android Studio

1. Abre Android Studio
2. **Tools** → **Device Manager**
3. Crea un dispositivo virtual
4. Arrastra el APK al emulador

### En dispositivo real

1. Habilita **Opciones de desarrollador** en tu Android:
   - Ve a Ajustes → Acerca del teléfono
   - Toca 7 veces en "Número de compilación"

2. Habilita **Depuración USB**:
   - Ajustes → Opciones de desarrollador
   - Activa "Depuración USB"

3. Conecta el dispositivo por USB

4. Instala el APK:
   ```bash
   adb install app-release.apk
   ```

---

## 🎨 Generar íconos de diferentes tamaños

Puedes usar herramientas online o crear con código:

### Herramientas online (Fácil)

- [RealFaviconGenerator](https://realfavicongenerator.net/)
- [App Icon Generator](https://appicon.co/)
- [Icon Kitchen](https://icon.kitchen/)

Sube una imagen de 1024x1024 px y descarga todos los tamaños.

### Con ImageMagick (Línea de comandos)

```bash
# Instalar ImageMagick
# Windows: choco install imagemagick
# Mac: brew install imagemagick
# Linux: sudo apt install imagemagick

# Generar todos los tamaños
convert icon-original.png -resize 72x72 icon-72x72.png
convert icon-original.png -resize 96x96 icon-96x96.png
convert icon-original.png -resize 128x128 icon-128x128.png
convert icon-original.png -resize 144x144 icon-144x144.png
convert icon-original.png -resize 152x152 icon-152x152.png
convert icon-original.png -resize 192x192 icon-192x192.png
convert icon-original.png -resize 384x384 icon-384x384.png
convert icon-original.png -resize 512x512 icon-512x512.png
```

---

## ❓ Solución de problemas comunes

### Error: "App not installed"

**Causa**: Firma incompatible o conflicto con versión anterior

**Solución**:
```bash
# Desinstalar versión anterior
adb uninstall com.thyroidamor.app

# Reinstalar
adb install app-release.apk
```

### Error: "Manifest validation failed"

**Causa**: `manifest.json` inválido

**Solución**: Valida tu manifest en [Web Manifest Validator](https://manifest-validator.appspot.com/)

### Error: "Service Worker not registering"

**Causa**: HTTPS requerido o ruta incorrecta

**Solución**:
- Usa HTTPS en producción
- Verifica que `service-worker.js` esté en la raíz

### APK muy grande

**Solución**:
- Usa formato `.aab` en lugar de `.apk`
- Optimiza imágenes con [TinyPNG](https://tinypng.com/)
- Minifica JavaScript y CSS

---

## 📊 Checklist antes de publicar

- [ ] La app funciona sin conexión
- [ ] Todos los enlaces funcionan
- [ ] No hay errores de consola
- [ ] Las notificaciones funcionan
- [ ] El manifest.json es válido
- [ ] Los íconos se ven correctos
- [ ] La firma del APK es correcta
- [ ] Probado en diferentes dispositivos Android
- [ ] Descripción y capturas actualizadas
- [ ] Política de privacidad publicada
- [ ] Términos de uso redactados

---

## 🔗 Recursos útiles

- [PWA Documentation](https://web.dev/progressive-web-apps/)
- [Android Developers TWA](https://developer.android.com/develop/ui/views/layout/webapps/twa)
- [Bubblewrap Documentation](https://github.com/GoogleChromeLabs/bubblewrap)
- [Google Play Console Help](https://support.google.com/googleplay/android-developer)

---

## 💡 Consejos finales

1. **Prueba exhaustivamente**: Instala el APK en varios dispositivos antes de publicar

2. **Actualiza regularmente**: Mantén la app actualizada con nuevas funciones

3. **Escucha feedback**: Lee las reseñas y mejora basándote en ellas

4. **Promociona la app**: Comparte en redes sociales, foros de salud, etc.

5. **Cumple regulaciones**: Asegúrate de cumplir con las leyes de salud digital de tu país

---

¡Éxito con tu aplicación Thyroid Amor! 💗

Si tienes dudas, consulta la documentación oficial o busca ayuda en comunidades de desarrolladores.
