# 🌮 Instrucciones de Instalación y Prueba

## 📋 Requisitos Previos

### En tu PC Windows:
- Node.js (v16 o superior) - [Descargar aquí](https://nodejs.org/)
- MongoDB (local o cuenta de MongoDB Atlas) - [Descargar](https://www.mongodb.com/try/download/community)
- Git Bash o PowerShell

### En tu iPhone:
- App **Expo Go** instalada desde App Store
- Misma red Wi-Fi que tu PC

---

## 🚀 Instalación Paso a Paso

### 1️⃣ Backend (en tu PC)

Abre PowerShell o terminal y ejecuta:

```powershell
# Navegar al proyecto backend
cd C:\Users\chris\.gemini\antigravity\scratch\food-ordering-app\backend

# Instalar dependencias
npm install

# Poblar la base de datos (asegúrate que MongoDB esté corriendo)
npm run seed

# Iniciar el servidor
npm start
```

✅ Verás: `🚀 Server running on port 5000`

Si MongoDB no está instalado, puedes usar MongoDB Atlas (gratis):
1. Ve a https://www.mongodb.com/cloud/atlas
2. Crea una cuenta y un cluster gratis
3. Obtén tu connection string
4. Actualiza el archivo `.env` con tu connection string

---

### 2️⃣ Frontend Móvil (en tu PC)

Abre **OTRA** terminal nueva y ejecuta:

```powershell
# Navegar al proyecto mobile
cd C:\Users\chris\.gemini\antigravity\scratch\food-ordering-app\mobile

# Instalar dependencias
npm install
```

**IMPORTANTE para iPhone**: Necesitas actualizar las URLs del backend:

1. Obtén la IP de tu PC:
```powershell
ipconfig
# Busca "IPv4 Address" en la sección "Wireless LAN adapter Wi-Fi"
# Ejemplo: 192.168.1.100
```

2. Actualiza estos 2 archivos reemplazando `localhost` con tu IP:

**Archivo 1**: `mobile/services/api.js` (línea 4):
```javascript
const API_BASE_URL = 'http://TU_IP_AQUI:5000/api';
// Ejemplo: const API_BASE_URL = 'http://192.168.1.100:5000/api';
```

**Archivo 2**: `mobile/screens/PaymentScreen.js` (línea 11):
```javascript
const BACKEND_URL = 'http://TU_IP_AQUI:5000';
// Ejemplo: const BACKEND_URL = 'http://192.168.1.100:5000';
```

3. Inicia Expo:
```powershell
npx expo start
```

✅ Verás un código QR en la terminal

---

## 📱 Probar en tu iPhone

1. **Abre Expo Go** en tu iPhone
2. **Escanea el QR** que apareció en la terminal de tu PC
3. **Espera** a que la app se compile y cargue (1-2 minutos la primera vez)
4. ¡**Listo**! La app debería abrir

---

## 🧪 Cómo Probar la App

### Flujo Completo:

1. **Menú Principal**
   - Verás el **taco cool** en la esquina superior derecha 🌮
   - Explora las categorías (Hamburguesas, Tacos, Tortas, etc.)
   - Haz scroll horizontal en las categorías
   - Nota los colores neón suaves y botones redondeados

2. **Agregar al Carrito**
   - Toca "Agregar" en cualquier producto
   - Observa el **contador en el taco** que aumenta
   - Agrega varios productos

3. **Ver Carrito**
   - Toca el **ícono del taco** arriba
   - Ajusta cantidades con los botones + y -
   - Verifica que los totales calculen correctamente (subtotal + 10% impuesto)

4. **Seleccionar Sucursal**
   - Toca "Continuar"
   - **Acepta** cuando pida permisos de ubicación
   - Verás las sucursales **ordenadas por distancia**
   - Selecciona una (se resaltará con borde cyan)

5. **Pago con PayPal**
   - Toca "Continuar al Pago"
   - Se abrirá la página de PayPal dentro de la app
   - Para testing usa **PayPal Sandbox** (cuentas de prueba)
   - O usa tu cuenta real de PayPal

6. **Código de Recogida**
   - Después del pago verás tu **código de 6 dígitos** grande
   - Guarda este código
   - Verás detalles de la sucursal y total pagado

---

## ✨ Qué Revisar

### Diseño:
- ✅ Colores neón suaves (cyan, pink, purple, yellow)
- ✅ **Taco cool con actitud** como ícono de carrito
- ✅ Todos los botones completamente redondeados (pill-shaped)
- ✅ Tarjetas con esquinas redondeadas
- ✅ Animaciones suaves al tocar

### Funcionalidad:
- ✅ Filtrado por categorías
- ✅ Contador del carrito actualiza en tiempo real
- ✅ Cálculo correcto de totales
- ✅ Geolocalización detecta ubicación
- ✅ Sucursales ordenadas por distancia
- ✅ PayPal se abre en la app
- ✅ Código de 6 dígitos único generado

---

## ❓ Solución de Problemas

### El backend no inicia:
```powershell
# Verifica que MongoDB esté corriendo
# Si usas MongoDB local, inicia el servicio:
net start MongoDB
```

### La app móvil no conecta al backend:
1. Verifica que ambas (PC e iPhone) estén en la **misma red Wi-Fi**
2. Revisa que actualizaste las IPs en los archivos mencionados
3. Verifica que el backend esté corriendo (deberías ver mensajes en su terminal)

### El QR no funciona:
- Desde Expo Go, toca "Enter URL manually"
- Ingresa: `exp://TU_IP:8081` (ejemplo: `exp://192.168.1.100:8081`)

### La ubicación no funciona:
- Asegúrate de dar permisos cuando lo pida
- En iPhone: Settings > Privacy > Location Services > Expo Go > "While Using"

---

## 📞 Listo para Probar

Una vez que tengas:
- ✅ Backend corriendo en tu PC (terminal 1)
- ✅ Expo corriendo en tu PC (terminal 2)
- ✅ IPs actualizadas en los archivos
- ✅ App abierta en Expo Go en tu iPhone

¡Estás listo para probar! 🎉

---

## 🎯 Características Especiales

- **Taco Icon**: El ícono del carrito es un taco original con sombrero, lentes y pose dabbing
- **PayPal Real**: Usa el mismo sistema de pago que tu tienda de ropa
- **Sin Base de Datos Externa**: MongoDB guarda todo localmente o en Atlas
- **Código Único**: Cada pedido genera un código de 6 dígitos irrepetible

¡Disfruta probando tu app! 🌮✨
