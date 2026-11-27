# Paradise Nursery

Aplicación web de compras de plantas de interior, creada como proyecto final con **React**, **Redux Toolkit** y **Vite**.

## Funcionalidades

- **Página de aterrizaje** con imagen de fondo, nombre de la empresa, descripción y botón "Comenzar".
- **Listado de productos**: 18 plantas en 3 categorías (Purificadoras del aire, Aromáticas, Suculentas y cactus), cada una con miniatura, nombre y precio.
- **Botón "Añadir al carrito"**: agrega la planta, se deshabilita y aumenta el contador del carrito.
- **Barra de navegación** (Inicio, Plantas, Carrito) con icono de carrito dinámico.
- **Carrito**: total de plantas, costo total, subtotal por planta, botones para aumentar, disminuir y eliminar, "Continuar comprando" y "Pagar" (muestra "Próximamente").

## Estructura

```
src/
  main.jsx        Punto de entrada y Provider de Redux
  store.js        Store de Redux
  CartSlice.jsx   Slice del carrito (addItem, removeItem, updateQuantity)
  App.jsx         Página de aterrizaje y navegación entre páginas
  AboutUs.jsx     Descripción de la empresa
  ProductList.jsx Listado de plantas por categoría
  CartItem.jsx    Página del carrito
  Navbar.jsx      Barra de navegación compartida
  plants.js       Datos de las plantas
  App.css         Estilos
```

## Ejecutar en local

```bash
npm install
npm run dev
```

## Desplegar en GitHub Pages

Opción A (workflow incluido): en GitHub ve a **Settings > Pages** y elige **Source: GitHub Actions**. Cada push a `main` despliega la app.

Opción B (gh-pages):

```bash
npm run deploy
```

y en **Settings > Pages** selecciona la rama `gh-pages`.
