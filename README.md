<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# Abstract Factory en NestJS (Fábrica Abstracta)

<p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>

<p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
</p>

## Descripción General

Este directorio contiene la implementación del patrón **Abstract Factory** (Fábrica Abstracta) utilizando TypeScript y el entorno de NestJS.

## Instrucciones de Ejecución

Para levantar este proyecto en tu máquina local, sigue estos pasos:

```bash
# 1. Instala las dependencias utilizando pnpm
$ pnpm install

# 2. Ejecuta el servidor en modo desarrollo (watch mode)
$ pnpm run start:dev
```

## Explorando el Patrón: Abstract Factory

### ¿En qué consiste?
Abstract Factory es un patrón creacional que permite producir familias de objetos relacionados sin especificar sus clases concretas. Actúa como una "fábrica de fábricas", agrupando métodos de creación para distintos componentes que deben funcionar juntos y ser compatibles estilística o funcionalmente.

### ¿Cuándo usarlo (Casos Reales en Backend)?
- Cuando tu sistema debe ser independiente de cómo se crean o representan sus productos.
- Cuando tu código necesita funcionar con diferentes familias de productos, pero no quieres que dependa de las clases concretas de esos productos (ej. integraciones con proveedores de nube donde AWS tiene una familia de servicios S3/EC2 y GCP tiene CloudStorage/ComputeEngine).

### ¿Cómo se implementó en este proyecto?
Hemos modelado un Sistema de Creación de GUI Multiplataforma:

- **Interfaces Abstractas (Button, Checkbox):** Definen qué pueden hacer los componentes (ej. método paint()).
- **Interfaces de Fábrica (GUIFactory):** Declara los métodos para crear cada producto abstracto (`createButton()`, `createCheckbox()`).
- **Implementaciones de Productos y Fábricas:** Creamos la familia Windows (`WinButton`, `WinCheckbox`, `WinFactory`) y la familia Mac (`MacButton`, `MacCheckbox`, `MacFactory`).
- **El Cliente (Application):** Recibe una fábrica a través de Inyección de Dependencias en su constructor y crea la interfaz de usuario sin saber si es Mac o Windows.

### Pros y Contras

**Pros:**
- **Compatibilidad Garantizada:** Aseguras que los productos que extraes de una fábrica son compatibles entre sí (no mezclas un botón de Mac con un checkbox de Windows).
- **Principio de Inversión de Dependencias (DIP):** El cliente (Application) no interactúa con clases concretas.
- **Principio de Responsabilidad Única (SRP):** Extraes el código de creación de productos a las fábricas.
- **Principio de Abierto/Cerrado (OCP):** Puedes introducir nuevas familias de productos (ej. Linux) sin tocar el código cliente.

**Contras:**
- El código puede volverse más complicado debido a las múltiples nuevas interfaces y clases necesarias.