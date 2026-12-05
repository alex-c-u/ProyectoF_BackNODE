##  API REST de Gestión de Productos y Autenticación (Proyecto Final)

 Bienvenido al repositorio del proyecto Final de Backend en Node.js. Esta es una API RESTful modular y escalable construida con Express, estructurada bajo una arquitectura en capas (Rutas, Controladores, Servicios y Modelos) [1-3] y conectada a una base de datos no relacional en la nube mediante Firebase Firestore [4, 5].
 --- 
 ###  Tecnologías Utilizadas 
 Entorno de ejecución: [Node.js](https://nodejs.org/) (ESModules `"type": "module"`)  
 Framework Web: [Express.js]([suspicious link removed]) 
 Base de Datos en la Nube: [Firebase Firestore](https://firebase.google.com/docs/firestore) [4, 5]  
 Autenticación: [JSON Web Tokens (JWT)](https://jwt.io/)  Middlewares &amp; Utilidades:  
    *`cors`: Habilitación de peticiones de origen cruzado [6]. 
    *`body-parser`: Interpretación de cuerpos de solicitudes en formato JSON [7]. 
    *`dotenv`: Gestión segura de variables de entorno [8].
    *`nodemon`: Recarga automática en entorno de desarrollo. 
  
### Estructura del Proyecto
proyectof_backnode/ 
├── src/ 
│ ├── controllers/ 
│ │ └── products.controller.js
│ ├── data/ 
│ │ └── data.js
│ ├── middlewares/ 
│ │ └── auth.middleware.js
│ ├── models/ 
│ │ └── products.models.js
│ ├── routes/ 
│ │ ├── auth.routes.js
│ │ └── products.routes.js
│ └── services/ 
│ └── products.service.js
├── .env
├── .gitignore
├── index.js
└── package.json
