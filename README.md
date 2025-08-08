## Instalación de las herramientas
Instalar nodeJS y npm desde terminal de linux:
```
sudo apt install nodejs
```
```
sudo apt install npm
```
Para Windows descargar desde la página oficial.  
Se utilizo versión de node 18.19.1 y versión de npm 9.2.0 

## Dependencias
Para instalar las dependencias de este projecto, dentro de la carpeta saucedemo_challenge haga:
```
npm install
```
Si algo no funciona, se puede volver a instalar cypress y cucumber de la siguiente manera:  
Para Cypess:
```
npm install cypress --save-dev
```
Cucumber para cypress:
```
npm i cypress-cucumber-preprocessor
```

## Ejecución de las pruebas
Para ejecutar en Chrome:
- Con browser
```
npm run cypress:open:chrome:tst
```
- Headless
```
npm run cypress:ci:chrome:tst
```
Para ejecutar en Firefox:
- Con browser
```
npm run cypress:open:firefox:tst
```
- Headless
```
npm run cypress:ci:firefox:tst
```
## Capturas de pantalla
Podes encontrar las capturas de pantalla en: cypress/screenshots

## Reporte XML
Solo se creara cuando ejecutes los test en headless mode.  
Podes encontrar el reporte xml en: cypress/results/results.xml y xunit.xml

## Documentación
Podrá encontrar el test plan junto con casos de pruebas y bug reports en la carpeta doc.

## Nota adicionales
El test para validar una api de mercadolibre abriendo el browser me funciona pero al ejercutarlo headless da un 403: Forbidden.
