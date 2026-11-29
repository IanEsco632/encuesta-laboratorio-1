# Encuesta de la clase

Laboratorio 1 de Programación Integrativa de Componentes Web. Las pantallas de registro, preguntas y administración se muestran juntas. En esta etapa los formularios son estáticos y los controles se pueden probar en el navegador.

## Ejecutar en local

Con Node.js 22 LTS (22.12 o posterior) y npm, ejecuta desde la raíz del repositorio:

```sh
npm install
npm run dev
```

Abre la dirección que muestra Vite. Si ya tienes el archivo de bloqueo, también puedes usar `npm ci`. Para generar la compilación de producción, ejecuta `npm run build`. Para revisar el código con Oxlint, ejecuta `npm run lint`.

## Estructura

- `src/App.jsx` importa los datos y compone las tres pantallas.
- `src/components/` contiene los ocho componentes de la especificación: `Header`, `Footer`, `Panel`, `RegisterForm`, `QuestionCard`, `ChoiceOption`, `TextAnswer` y `AdminQuestionForm`.
- `src/data/questions.js` conserva las tres preguntas de prueba del kit.
- `src/index.css` reúne los estilos de la aplicación.

## Declaración de uso de IA

Se utilizó Codex como apoyo para la implementación de componentes, los estilos y la verificación de los requisitos. Se reorganizó la interfaz del ejercicio de nivelación en componentes individuales, se incorporaron las opciones y los formularios del laboratorio y se ajustó la presentación.
