# 🍔 Food Ordering App - Estilo McDonald's Moderno

Aplicación moderna de pedidos de comida con React Native (Expo), integración con PayPal, y selección de sucursales por geolocalización.

## ✨ Características

- 🎨 Diseño moderno con colores neón suaves
- 🍽️ Múltiples categorías: hamburguesas, tacos, tortas, comida mexicana, internacional, combos, bebidas, postres
- 🛒 Carrito de compras completo con **ícono de taco cool personalizado** (dabbing, sombrero, lentes)
- 📍 Detección automática de ubicación y sucursales cercanas
- 💳 Pago seguro con PayPal (mismo sistema que tienda-ropa)
- 🎫 Generación de código de recogida único (6 dígitos)
- 🔄 Diseño totalmente redondeado (pill-shaped buttons y rounded cards)

## 🚀 Instalación

### Backend

1. Instalar dependencias:
```bash
cd backend
npm install
```

2. Configurar MongoDB:
   - Opción A: Instalar MongoDB localmente
   - Opción B: Usar MongoDB Atlas (cloud)
   - Actualizar `.env` con tu connection string

3. Poblar la base de datos:
```bash
npm run seed
```

4. Iniciar el servidor:
```bash
npm start
```

El backend estará corriendo en `http://localhost:5000`

### Frontend Móvil

1. Instalar dependencias:
```bash
cd mobile
npm install
```

2. Actualizar la URL del backend:
   - Si pruebas en emulador, deja `http://localhost:5000`
   - Si pruebas en dispositivo físico, actualiza en:
     - `mobile/services/api.js`: Cambia a la IP de tu computadora (ej: `http://192.168.1.5:5000`)
     - `mobile/screens/PaymentScreen.js`: Cambia BACKEND_URL a la misma IP

3. Iniciar Expo:
```bash
npx expo start
```

4. Escanear el QR code con Expo Go app (iOS/Android)

## 📱 Flujo de la App

1. **Menú**: Ver productos por categorías, agregar al carrito
2. **Carrito**: Ajustar cantidades, ver total
3. **Selección de Sucursal**: Elegir sucursal cercana para pickup
4. **Pago**: Pagar con PayPal (mismo sistema "Powered by PayPal" del proyecto tienda-ropa)
5. **Confirmación**: Ver código de recogida y detalles del pedido

## 🎨 Diseño

### Colores Neón Suaves
- Cyan: `#6FEDD6`
- Pink: `#FF6B9D`
- Purple: `#A78BFA`
- Yellow: `#FCD34D`
- Green: `#86EFAC`
- Orange: `#FFA372`

### Características de Diseño
- ✅ Todos los botones son pill-shaped (esquinas completamente redondeadas)
- ✅ Todas las tarjetas tienen esquinas redondeadas (24px)
- ✅ Imágenes de productos recortadas con esquinas redondeadas
- ✅ Carrito usa **taco cool personalizado** (dabbing con sombrero y lentes) en lugar de ícono genérico
- ✅ Animaciones suaves en todos los toques

## 🔧 Configuración

### MongoDB

Actualiza el archivo `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/food-ordering-app
# O usa MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/food-ordering-app
```

### PayPal

La app usa el mismo client-id de PayPal que el proyecto `tienda-ropa-moderna`. Si necesitas usar tu propio client-id:

1. Actualiza en `backend/public/paypal-checkout.html` (línea 96)
2. Reemplaza el client-id en el SDK de PayPal

### Geolocalización

La app solicita permisos de ubicación automáticamente. Para testing:
- iOS: Los permisos se solicitan la primera vez
- Android: Configurados en `app.json` (ACCESS_FINE_LOCATION)

## 📦 Estructura del Proyecto

```
food-ordering-app/
├── backend/               # Node.js + Express
│   ├── models/           # MongoDB schemas
│   ├── public/           # PayPal checkout page
│   ├── server.js         # API endpoints
│   └── seed-data.js      # Sample data
└── mobile/               # React Native + Expo
    ├── components/       # Reusable components
    ├── screens/          # App screens
    ├── services/         # API calls
    ├── styles/           # Theme and design system
    ├── utils/            # Geolocation helpers
    └── App.js            # Navigation setup
```

## 🧪 Testing

### Backend

Prueba los endpoints:
```bash
# Health check
curl http://localhost:5000/api/health

# Get menu
curl http://localhost:5000/api/menu

# Get branches
curl http://localhost:5000/api/branches
```

### Mobile

1. Abre la app en Expo Go
2. Navega por las categorías del menú
3. Agrega productos al carrito (revisa el icono 🍔 con contador)
4. Acepta permisos de ubicación
5. Selecciona una sucursal cercana
6. Completa el pago con PayPal Sandbox
7. Verifica el código de recogida de 6 dígitos

## 💡 Notas Importantes

- **PayPal Sandbox**: Para testing, usa cuentas de PayPal Sandbox
- **Geolocalización**: Funciona mejor en dispositivos físicos que en emuladores
- **Backend URL**: Asegúrate de actualizar la URL cuando pruebes en dispositivo físico
- **MongoDB**: Debe estar corriendo antes de iniciar el backend

## 🎯 Próximas Mejoras

- [ ] Perfil de usuario con login
- [ ] Historial de pedidos
- [ ] Notificaciones push cuando el pedido está listo
- [ ] Panel admin para personal del restaurant
- [ ] Chat de soporte en vivo

## 📄 Licencia

Este proyecto es de código abierto para fines educativos.

---

**Powered by PayPal** 💙 | Made with ❤️ and React Native
