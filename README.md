# 🛒 Shopping Cart - Hardware Store

Este proyecto es una simulación de un carrito de compras para una tienda de componentes de PC (Tarjetas Gráficas), desarrollado con **React** y **TypeScript**. 

El objetivo principal es demostrar el manejo del estado global mediante **Custom Hooks**, la persistencia de datos con **LocalStorage** y el tipado estricto con TypeScript.

## 🚀 Características

- **Gestión de Carrito**:
  - Agregar productos al carrito.
  - Incrementar y decrementar cantidades (Máximo 5 items por producto).
  - Eliminar items individuales.
  - Vaciar carrito completo.
  - Cálculo automático del total a pagar.
- **Persistencia de Datos**: El carrito no se pierde al recargar la página (uso de `localStorage`).
- **Lógica Separada**: Toda la lógica del carrito está abstraída en un Custom Hook (`useCart`).
- **Diseño Responsivo**: Estilos CSS personalizados para una visualización limpia.

## 🛠️ Tecnologías utilizadas

- **React** (Hooks: `useState`, `useEffect`, `useMemo`)
- **TypeScript** (Interfaces y Types personalizados)
- **CSS3** (Diseño Grid y Flexbox)
- **Vite** (Entorno de desarrollo)

## 📂 Estructura del Proyecto

El proyecto sigue una estructura modular:

```bash
src/
├── Componentes/   # Componentes de UI (Header, Articulo)
├── Hook/          # Lógica de negocio (useCart.ts)
├── data/          # Base de datos simulada (BD.ts)
├── types/         # Definiciones de tipos TypeScript
├── App.tsx        # Componente principal
└── main.tsx       # Punto de entrada
```

## 🔧 Instalación y Uso

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Ivan-Zapata/React-ts-shopping-cart.git
   ```

2. **Instalar dependencias:**
   ```bash
   cd nombre-repo
   npm install
   ```

3. **Correr el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

## 📸 Capturas de pantalla

![Vista Principal](./public/img/screenshot-demo.jpg)

---
Desarrollado por Ivan Zapata