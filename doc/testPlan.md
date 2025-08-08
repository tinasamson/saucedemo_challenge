# Sección 1: Pruebas y reporte de errores

## 1. Test Plan

### 1.1. Información general

Nombre del proyecto: Sauce Labs  
Pagína web: https://www.saucedemo.com/  
Fecha del plan: 07/08/25  
Responsable: Tina Brigitte Samson

### 1.2. Objetivo del test

Este test plan tiene como objetivo validar las funcionalidades críticas:

- Inicio de sesión
- Carrito de compras.

### 1.3. Alcance del testing

Incluye:

- Autenticación
- Agregar y eliminar productos del Carrito de compras
- Ir al checkout y completarlo (sin métodos de pago)
- Api
- Mensajes de error y validaciones

Excluye:

- Testing de performance
- Historial de compras
- Pruebas de seguridad
- Validación de stock
- Checkout

### 1.4. Tipos de pruebas a realizar

- Test Funcionales
- Test positivo y negativo
- Validación de formularios
- Testing de UI

### 1.5. Herramientas

- Casos de prueba: Documento de texto en la carpeta Doc  
- Reporte de defecto: Documento de texto en la carpeta Doc
- Automatización: Cypress y Javascript

### 1.6. Casos de prueba
|ID | Título | Descripción | Automatizado|
|---|--------|-------------|-------------|
| 1 | Login exitoso | Con un usuario registrado hacer login con credenciales correctas | si |
| 2 | Login con contraseña incorrecta | Con un usuario registrado hacer login con usuario correcto y contraseña incorrecta |si |
| 3 | Login con usuario incorrecto | Con un usuario registrado hacer login con usuario incorrecto y contraseña correcta |no |
| 4 | Login con usuario inexistente | Completar el login con credenciales inexistentes |no |
| 5 | Login con usuario bloqueado | Con un usuario bloqueado hacer login |no |
| 6 | Login con usuario vacío | Loguearse solo con la contraseña | no |
| 7 | Login con contraseña vacía | Loguearse solo con el usuario | no |
| 8 | Login sin credenciales | Loguearse sin completar los campos de usuario y contraseña | no |
| 9 | Agregar 1 producto al carrito | Agregar un producto al carrito y validar su nombre, descripción y precio| si |
| 10 | Agregar varios productos al carrito | Agregar varios productos al carrito y validar su nombre, descripción y precio | no |
| 11 | Eliminar todos los producto del carrito | Eliminar todos los productos agregado en el carrito de compras | no |
| 12 | Eliminar 1 producto de varios productos en el carrito de compra |  Eliminar un solo producto en el listado de productos agregados del carrito de compras.| no |
| 13 | Eliminar productos del carrito desde la página de los productos | Tocar el botón de eliminar producto del carrito desde la página de los productos | no |
| 14 | Continuar compra con carrito vacío | Desde el carrito de compra hacer clic en el botón de continuar comprado para volver a la página de los productos | si |
| 15 | Continuar compra con productos en el carrito | Con el carrito con productos hacer clic en continuar comprado para volver a la página de los productos| no |
| 16 | Carrito vacío |El carrito se encuentra vacío al loguearse y sin haber agregado ningún producto |no|

### 1.7. Cronograma

| Actividad        | Fecha inicio | Fecha fin | Responsable |
| ---------------- | ------------ | --------- | ----------- |
| Casos de prueba  |   07/08      |  07/08    |   QA        |
| Ejecución manual |   07/08      |  07/08    |   QA        |
| Reporte de bugs  |   07/08      |  09/08    |   QA        |
| Automatización   |   08/08      |  09/08    |   QA        |

### 1.8. Criterios de salida

- Todos los casos de pruebas ejecutados y sin defectos críticos o de alta severidad
- Los defectos encontrados resueltos y retesteados
- Recibir la aprobación del PO

### 1.9. Riesgos y mitigación

Riesgo:  
El tiempo registrado en el cronograma es demasiado corto para terminarlo a tiempo. 

Mitigación:  
Enfocarse en automatizar casos de pruebas críticos para inicio de sesión y casos de pruebas críticos para el carrito de compras.

### 1.10. Aprobación

| Rol           | Nombre | Firma| 
|---------------|------- |------|
| QA lead       |        |      |  
| Product Owner |        |      |  
 
## 2. Casos de prueba

### 2.1. Inicio de sesión
**ID**: 1  

**Título**: Login exitoso  

**Precondiciones**: El usuario navega a la web de Sauce lab.

**Pasos**:
1. El usuario ingresa un usuario existente
2. El usuario ingresa una contraseña válida para este usuario.
3. El usuario hace clic en el botón "login"

**Resultados esperados**: El usuario puede loguearse correctamente y ve el listado de los productos disponibles.  

---
**ID**: 2 

**Título**: Login con contraseña incorrecta

**Precondiciones**: El usuario navega a la web de Sauce lab. 

**Pasos**:
1. El usuario ingresa un usuario existente
2. El usuario ingresa una contraseña inválida para este usuario.
3. El usuario hace clic en el botón "login"

**Resultados esperados**: El usuario no puede loguearse y aparece un mensaje de error "Epic sadface: Username and password do not match any user in this service".

---
**ID**: 5  

**Título**: Login con usuario bloqueado  

**Precondiciones**: El usuario navega a la web de Sauce lab. 

**Pasos**:
1. El usuario ingresa un usuario existente pero bloqueado
2. El usuario ingresa una contraseña válida para este usuario.
3. El usuario hace clic en el botón "login"

**Resultados esperados**: El usuario no puede loguearse y aparece un mensaje de error "Epic sadface: Sorry, this user has been locked out.".

---

### 2.2. Carrito de compra

**ID**: 9  

**Título**: Agregar 1 producto al carrito   

**Precondiciones**: El usuario navega a la web de Sauce lab y el usuario esta logueado con credenciales existentes 

**Pasos**:
1. El usuario hace clic sobre el botón "Add to cart" de algún producto.
2. El usuario hace clic en el botón del carrito.

**Resultados esperados**: El producto agregado se encuentra en el carrito de compras y sus datos coinciden.

---

**ID**: 13  

**Título**: Eliminar productos del carrito desde la página de los productos  

**Precondiciones**: El usuario navega a la web de Sauce lab, el usuario está logueado con credenciales existentes y agrega varios productos al carrito. 

**Pasos**:
1. El usuario hace clic sobre el botón "Remove" de algún producto ya agregado.
2. El usuario hace clic en el botón del carrito.

**Resultados esperados**: El producto eliminado del carrito ya no se encuentra en el carrito de compras.

---

**ID**: 14  

**Título**: Continuar compra con carrito vacío   

**Precondiciones**: El usuario navega a la web de Sauce lab y el usuario está logueado con credenciales existentes. 

**Pasos**:
1. El usuario hace clic en el botón para ir al carrito de compras sin agregar ningún producto.
2. El usuario hace clic en el botón "Continue shopping".

**Resultados esperados**: El usuario vuelve a la página del listado de los productos.

---

## 3. Smoke vs Regression
La suite de regresión serían todos los casos de pruebas mencionados en el test plan. Ya que estos se realizan normalmente en entornos de prueba y antes de un release.    

La suite de smoke se hace en un entorno de producción después del deploy del release. Solo se podrían testear los casos negativos del login. En este caso serían los casos con ID's: 2, 3, 4, 6, 7 y 8. En el hipotético caso que se dispusiera de credenciales especialmente creadas para realizar tests en producción se podrían testear todos los casos de pruebas actualmente en el test plan pero hay que ser cuidadosos y borrar cualquier producto en el carrito de compra.

## 4. Reporte de defectos

**Título**:  El botón eliminar de la página de los producto no funciona correctamente  

**Entorno**: Chrome 138.0.7204.100, Linux Ubuntu 24.04.2 LTS   

**Pasos para reproducir**:  
1. Logearse con el usuario: problem_user y una contraseña válida.
2. Hacer clic sobre el botón "Add to cart" del producto "Sauce Labs Backpack" para agregarlo al carrito 
3. Hacer clic sobre el botón "Remove" de este mismo producto

**Resultados esperados**:  El botón "Add to cart" es visible y el producto es eliminado del carrito de compras.  

**Resultados obtenidos**: El botón "Add to cart" no es visible pero sí es visible el botón "Remove" y el producto no es eliminado del carrito de compras.  

**Logs de consola**: No hay error visible en la consola.  

**Capturas de pantallas**: ![bug](./bugDeleteProductsScreenshot.png)  

**Notas adicionales**: Este mismo defecto se puede reproducir también en los siguientes productos: "Sauce Labs Bike Light" y "Sauce Labs Onesie"

## 5. Definición hasta la ejecución de API's
Si tuviera que hacer pruebas de API's:
1. Leería la documentación disponible (esta debería ser proporcionada por Devs). 
   - Me fijaría que tipo de método es
   - Cuál campos y/o parámetros son requeridos y cuáles opcionales
   - ¿Este endpoint necesita autenticación?
   - Cuales son sus códigos de respuestas
   - Qué datos devuelve en formato JSON.  

2. Para pruebas funcionales armaría casos de prueba

3. Habría que determinar si se va a automatizar, qué tipo de automatización (regression, smoke y/o performance) y que casos incluir y cuáles excluir. También que herramientas se van a utilizar (Cypress, Jmeter, Selenium, etc...)

4. Debería de evaluar si hay casos que requieran mockear datos o crear datos de prueba.

5. Para ejecutar manualmente podría utilizar herramientas como Postman, swagger, etc... Para ejecutar los test automatizados la mejor opción es ejecutarlos en el pipeline ya sea 1 vez al día o cada vez que se haga un deploy al entorno de testing (para el caso de regression). En el caso que los test no estén incluidos en el pipeline, el equipo de QA deberá correrlos localmente.

6. Si durante la ejecución se detecta algún defecto, estos deberán ser reportados y hay que armar un reporte de defectos.

## 6. Test API
**ID**: API-1

**Título**: Post login usuario válido

**Descripción**: 
Verificar que el usuario pueda iniciar sesión con datos válidos.  

**Método HTTP**: POST  

**Endpoint**: api/login

**Headers**: 
 - Content-Type: applicaction/json

**Body**:
```
    {
     "user": "standard_user",
     "password": "secret_sauce"
     }
```
**Precondiciones**: El usuario debe estar registrado en el sistema.  

**Pasos**:
1. Enviar un POST request al endpoint api/login con el header y el body indicado.  

**Resultados esperados**:
Un código HTTP 200.
