# GameZone - Catálogo de videojuegos 
Versión 1.0

## Descripción

GameZone es una aplicación web diseñada para gestionar un catálogo personal de videojuegos y sus plataformas.

El proyecto permite almacenar información sobre videojuegos, como su título, desarrolladora, horas jugadas, precio actual, puntuación, fecha de compra y si están completados.



También permite gestionar las diferentes plataformas de videojuegos.

## Tecnologías utilizadas

### Backend
- Node.js
- Express
- SQLite
- JavaScript

### Frontend
- HTML5
- CSS3

### Herramientas
- Visual Studio Code
- Postman
- Git y GitHub
- ESLint

## Requisitos previos

Para ejecutar el proyecto es necesario tener instalado:

- Node.js
- npm
- Visual Studio Code o WebStorm

## Instalación

1. Clonar el repositorio:

   `git clone https://github.com/RaulCorral1/catalogo-videojuegos.git`

2. Entrar en la carpeta del proyecto:

   `cd catalogo-videojuegos`

3. Instalar las dependencias:

   `npm install`

## Ejecución del backend

Para iniciar el servidor, ejecutar:

`npm start`

El servidor estará disponible en:

`http://localhost:3000`

## Endpoints de la API

### Videojuegos

| Método | Ruta | Función |
|---|---|---|
| GET | `/videojuegos` | Obtener todos los videojuegos |
| GET | `/videojuegos/:id` | Obtener un videojuego por su ID |
| POST | `/videojuegos` | Crear un videojuego |
| PUT | `/videojuegos/:id` | Actualizar un videojuego |
| DELETE | `/videojuegos/:id` | Eliminar un videojuego |

### Plataformas

| Método | Ruta | Función |
|---|---|---|
| GET | `/plataformas` | Obtener todas las plataformas |
| GET | `/plataformas/:id` | Obtener una plataforma por su ID |
| POST | `/plataformas` | Crear una plataforma |
| PUT | `/plataformas/:id` | Actualizar una plataforma |
| DELETE | `/plataformas/:id` | Eliminar una plataforma |

## Base de datos

El proyecto utiliza SQLite para almacenar la información.

La base de datos contiene dos tablas principales:

- `videojuegos`: almacena los datos de los videojuegos.
- `plataformas`: almacena los datos de las plataformas.

Ambas tablas están relacionadas mediante el identificador de la plataforma.

## Frontend

El frontend está desarrollado con HTML5 y CSS3.

Incluye un catálogo de videojuegos, una sección de plataformas y formularios para mostrar la información y gestionar los datos de la aplicación.

En esta primera fase, el frontend y el backend funcionan de manera independiente.

## Pruebas con Postman

Se ha utilizado Postman para comprobar el funcionamiento de la API REST.

Se han probado las operaciones CRUD de videojuegos y plataformas:

- GET: consulta de registros.
- POST: creación de registros.
- PUT: actualización de registros.
- DELETE: eliminación de registros.

También se han comprobado respuestas de error como:

- 400 Bad Request.
- 404 Not Found.

La colección de Postman se incluye como archivo JSON.

## Licencia

Proyecto realizado con fines educativos.