# Proyecto Backend 3

## Descripción

Este proyecto consiste en una API REST desarrollada con Node.js y Express para gestionar adopciones de mascotas.

El proyecto implementa una arquitectura MVC utilizando una capa Repository para el acceso a los datos almacenados en un archivo JSON.

---

## Tecnologías utilizadas

- Node.js
- Express
- Jest
- Supertest
- Docker
- Docker Hub

---

## Estructura del proyecto

```
proyecto-backend-3-4
│
├── src
│   ├── controllers
│   ├── repositories
│   ├── routes
│   ├── services
│   ├── data
│   ├── app.js
│   └── server.js
│
├── test
│   └── adoption.test.js
│
├── Dockerfile
├── .dockerignore
├── package.json
└── README.md
```

---

## Instalación

Clonar el repositorio.

```bash
git clone https://github.com/PedroLuisGonzalezCamperos/proyecto-backend-3-4.git
```

Entrar al proyecto.

```bash
cd proyecto-backend-3-4
```

Instalar dependencias.

```bash
npm install
```

---

## Ejecutar el proyecto

```bash
npm run dev
```

Servidor:

```
http://localhost:3000
```

---

## Ejecutar los tests

```bash
npm test
```

---

## Ejecutar con Docker

Construir la imagen:

```bash
docker build -t proyecto-backend-3-4 .
```

Ejecutar el contenedor:

```bash
docker run -p 3000:3000 proyecto-backend-3-4
```

---

## Endpoints

### Obtener todas las adopciones

GET

```
/api/adoptions
```

---

### Obtener una adopción por ID

GET

```
/api/adoptions/:id
```

---

### Crear una adopción

POST

```
/api/adoptions
```

---

### Actualizar una adopción

PUT

```
/api/adoptions/:id
```

---

### Eliminar una adopción

DELETE

```
/api/adoptions/:id
```

---

## Docker Hub

Imagen publicada en:

```
https://hub.docker.com/r/pedrogonzalezdocker/proyecto-backend-3-4
```

---

## Autor

Pedro González