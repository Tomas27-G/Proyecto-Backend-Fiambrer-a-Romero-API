# Proyecto Backend Fiambrera Ramone API 

Este proyecto consiste en un backend desarrollado con Node.js y Express para administrar productos de una quesería. La API se conecta a Firebase Firestore para almacenar la información y utiliza autenticación con JWT para proteger ciertas rutas.

## ¿Qué se implementó?

- Desarrollo de una API REST para gestionar productos.
- Implementación de operaciones CRUD: listar, consultar por ID, crear, actualizar y eliminar productos.
- Creación de un sistema de inicio de sesión con credenciales predefinidas.
- Generación de tokens JWT para autenticar solicitudes protegidas.
- Protección de rutas de productos mediante middleware de autenticación.
- Integración con Firebase Firestore como base de datos persistente.
- Configuración de CORS y manejo de errores para respuestas más claras.

## Tecnologías utilizadas

- Node.js
- Express
- Firebase Firestore
- JSON Web Token (jsonwebtoken)
- dotenv
- cors

## Requisitos previos

- Tener Node.js instalado.
- Contar con una cuenta de Firebase y Firestore habilitado.
- Configurar correctamente las variables de entorno.

## Instalación

1. Clona este repositorio.
2. Instala las dependencias:

```bash
npm install
```

3. Crea un archivo `.env` basado en `.env-example` y completa tus credenciales de Firebase y el secreto JWT.
4. Inicia el servidor:

```bash
npm start
```

## Endpoints principales

### Autenticación

- POST `/api/auth/login` - Inicia sesión y devuelve un token JWT.

### Productos

- GET `/api/productosQ` - Obtiene todos los productos.
- GET `/api/productosQ/:id` - Obtiene un producto por ID.
- POST `/api/productosQ` - Crea un nuevo producto.
- PUT `/api/productosQ/:id` - Actualiza un producto existente.
- DELETE `/api/productosQ/:id` - Elimina un producto.

## Variables de entorno

Crea un archivo `.env` con el siguiente contenido:

```env
PORT=
API_KEY=
AUTH_DOMAIN=
PROJECT_ID=
STORAGE_BUCKET=
MESSAGING_SENDER_ID=
APP_ID=
JWT_SECRET=
```

## Nota final

Este proyecto funciona como una API backend sólida y escalable para un negocio de quesería, con una base preparada para incorporar nuevas funciones en el futuro.
