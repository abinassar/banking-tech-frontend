# Banking Tech Test - Landing Page de Criptomonedas

Este es un proyecto **Landing Page** desarrollado en **Angular 14**, orientado a la presentación de una aplicación de criptomonedas.  

El proyecto incluye integración con **Angular Material**, **Flex Layout** para diseño responsivo, soporte para **traducciones con ngx-translate**, y utilidades adicionales como **ngx-mask**, **ngx-spinner** y **ngx-skeleton-loader**.

---

## 🚀 Requisitos previos

- [Node.js](https://nodejs.org/) (versión recomendada: >= 16.x)  
- [Angular CLI](https://angular.io/cli) (versión 14.x)

---

## ⚙️ Instalación

Clona el repositorio y dentro de la carpeta del proyecto ejecuta:

```bash
npm install
```

Esto instalará todas las dependencias necesarias definidas en `package.json`.

---

## ▶️ Ejecución en desarrollo

Para iniciar el servidor de desarrollo:

```bash
ng serve
```

o bien:

```bash
npm start
```

El proyecto se servirá por defecto en:

```
http://localhost:4200/
```

La aplicación se recargará automáticamente al modificar cualquier archivo fuente.

---

## 🏗️ Construcción

Para generar una build optimizada para producción:

```bash
ng build
```

Los archivos compilados se almacenarán en el directorio `dist/`.

---

## 🧪 Pruebas

Para ejecutar los tests unitarios:

```bash
ng test
```

---

## 📦 Dependencias principales

- **@angular/material** → Componentes UI de Angular Material.  
- **@angular/flex-layout** → Sistema de diseño responsivo basado en Flexbox.  
- **@ngx-translate/core** y **@ngx-translate/http-loader** → Soporte multi-idioma.  
- **crypto-js** → Utilidades de encriptación.  
- **ngx-mask** → Máscaras para inputs.  
- **ngx-spinner** y **ngx-skeleton-loader** → Indicadores de carga.

---

## 📌 Consideraciones adicionales

- El proyecto está configurado con **zone.js** y **rxjs 7.5**, asegurando compatibilidad con Angular 14.  
- Los estilos de UI están basados en Angular Material y pueden extenderse según la personalización de la marca.  
- Incluye soporte para JWT mediante `@auth0/angular-jwt`, lo que permite escalar hacia autenticación segura si es necesario.  

---

## 📄 Licencia

Este proyecto es privado y se utiliza únicamente como **prueba técnica** y **landing page demostrativa**.
