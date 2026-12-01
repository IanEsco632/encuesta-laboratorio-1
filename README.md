# Encuesta de la clase

Laboratorio 2 de Programación Integrativa de Componentes Web, desarrollado sobre el Laboratorio 1. Registro, Preguntas y Administración comparten una página. Al responder, el encabezado indica el avance. «Borrar mis respuestas» reinicia la encuesta.

## Ejecutar en local

Con Node.js 22 LTS (22.12 o posterior) y npm, ejecuta desde la raíz del repositorio:

```sh
npm ci
npm run dev
```

Abre la dirección que muestra Vite. Para generar la compilación de producción, ejecuta `npm run build`. Para revisar el código con Oxlint, ejecuta `npm run lint`.

## Estructura

- `src/App.jsx` importa los datos y compone las tres pantallas.
- `src/components/` contiene los ocho componentes de la especificación: `Header`, `Footer`, `Panel`, `RegisterForm`, `QuestionCard`, `ChoiceOption`, `TextAnswer` y `AdminQuestionForm`.
- `src/data/questions.js` conserva las tres preguntas de prueba del kit.
- `src/index.css` reúne los estilos de la aplicación.

## Declaración de uso de IA

Se utilizó Codex como apoyo para la implementación de componentes, los estilos y la verificación de los requisitos del Laboratorio 1. En el Laboratorio 2 se utilizó para implementar los manejadores de eventos, gestionar el estado de las respuestas, mostrar el progreso y vincular los títulos de los paneles mediante `useId`. También ayudó a comprobar el DOM, preparar las capturas de React DevTools y verificar el proyecto en un clon limpio.

## Demo del Laboratorio 2

1. Abre la pestaña **Console** del navegador. Marca «De 2 a 5» y cambia a «Más de 5». El encabezado sigue en «Respondiste 1 de 3 preguntas» porque las dos opciones pertenecen a la pregunta 1.
2. Marca «Shadow DOM» y escribe una respuesta en la tercera pregunta. El contador llega a 3. Borra el texto y vuelve a 2. Pulsa **Borrar mis respuestas** para reiniciar los tres controles y deshabilitar el botón.
3. En **Elements**, inspecciona el párrafo con `aria-live="polite"` y cambia una respuesta. React conserva el párrafo y los controles existentes. Actualiza el texto del progreso cuando cambia el número de preguntas respondidas. Los radios reflejan el nuevo valor en su propiedad `checked`.
4. En **Elements → Accessibility**, las tres secciones tienen los nombres Registro, Preguntas y Administración. Cada instancia de `Panel` enlaza su sección con su propio título mediante el identificador de `useId()`.

5. Con las tres preguntas respondidas, abre **Components**, selecciona `App` y despliega **hooks → State**. El objeto contiene las tres respuestas. `Header` recibe el progreso calculado a partir de ese objeto.
6. Selecciona la opción marcada en **Components**. En sus props aparecen `checked`, `questionId` y `onAnswer`. `QuestionCard` contiene esa opción a través de `children`. En **rendered by** aparece `App`, porque su JSX creó la instancia. Al elegir una opción, el hijo avisa con `onAnswer(questionId, value)` y `App` reemplaza el objeto de respuestas.

### Evidencias

- [Encuesta respondida y consola](evidencias/Lab2_Escobar_Ian_encuesta.png)
- [Estado de App en React DevTools](evidencias/Lab2_Escobar_Ian_devtools.png)

