# AGENTS.md

Las reglas de este repo, para personas y agentes.

**Qué es.** Una página para que un trabajador llene su ficha de ingreso desde el
teléfono, sin cuenta, con el link que le reenvía su supervisor
(`https://serviciosagricolashp.github.io/fichaIngreso_HP/?link=TOKEN`). Pide
sus datos personales, la AFP y la salud, cómo quiere recibir el sueldo y las
fotos del carnet, que son opcionales, y los manda a la función `onboardingForm`
de TeRRaAdmin.
**No es una PWA**: no tiene service worker ni manifest, no se instala y se abre
siempre desde la URL.

**La página no decide nada.** La función revisa todo de nuevo, cuenta los
cupos del link y guarda la ficha en `onboardingForms`, pendiente. La oficina la
revisa en TeRRa y, solo con un botón explícito, la pasa a la ficha del
trabajador. Esta página nunca lee ni escribe Firestore: no usa Firebase.

## Lo primero

- **Los datos reales no entran al repo, que es público.** Ni planillas, ni
  contratos, ni el nombre, RUT, cuenta o correo de una persona real en el
  código, los tests, la documentación o las capturas. Lo que se prueba se
  inventa. Los archivos reales que se usen en local van en `.git/info/exclude`.
- **Las fotos del carnet nunca se guardan en el teléfono.** El teléfono guarda
  el borrador de lo escrito (por si el navegador se cierra al abrir la cámara)
  y las fichas enviadas, con su clave para corregirlas; todo se borra cuando el
  link deja de servir (`services/savedForms.js`).
- **Lo que pide la ficha sale de las columnas del Excel del generador de
  contratos** y de la ficha de TeRRa. El contrato con la función está en
  `functions/onboarding.js` de TeRRaAdmin: un campo nuevo se agrega allá primero.

## El sistema del que cuelga

- La función: `https://us-central1-arandanos-hp.cloudfunctions.net/onboardingForm`
  (`functions/onboarding.js` de TeRRaAdmin). `GET ?link=` devuelve la
  contratación; `POST` recibe la ficha con las fotos como data URL. Acepta
  pedidos solo desde `serviciosagricolashp.github.io` y localhost.
- Lo que se comparte con TeRRa (el RUT, los bancos, las listas de AFP, salud,
  nacionalidad y estado civil) se **copia**, y la copia dice de dónde vino.
  Nada se importa de TeRRaAdmin por ruta relativa.
- El modelo de datos está en `docs/data-model.md` de TeRRaAdmin
  (`hirings`, `onboardingLinks`, `onboardingForms`).

## Idioma y comentarios

- Los textos de la interfaz, los comentarios y las descripciones de los tests
  van en **español neutro, sin voseo**, tuteando a la persona. Los
  identificadores, nombres de archivo y campos van en **inglés**.
- **Los comentarios describen lo que hace el código, como si siempre hubiera
  sido así.** No cuentan la historia, ni planes ni fases.
- **Los avisos y los errores nunca van en inglés.** Lo que contesta la función
  pasa por `utils/apiMessages.js`; un error del navegador, por `errorText`.

## Commits

- **Un commit por criterio**, con un mensaje corto en camelCase
  (`photoResize`), sin prefijos (`feat:`) ni líneas `Co-Authored-By`.
- Antes de commitear: `npm run lint` en cero y `npm test` pasando.
- `.claude/settings.local.json` no se commitea.
- No se commitea, pushea ni deploya sin que se pida.

## Código

React 19 · Vite 7 · Tailwind CSS 4 · ESLint flat config. **Solo JavaScript**,
sin TypeScript. React Compiler 1.0 vía `babel-plugin-react-compiler`. Sin
router: la página es una sola y el link trae el token en `?link=`.

```
src/
  main.jsx       ← punto de entrada
  App.jsx        ← lee el link y muestra el formulario o por qué no abre
  app/           ← la carga del link
  components/    ← lo que usan dos o más pantallas (campos, opciones, estilos)
  screens/       ← un componente por vista y, al lado, la carpeta con sus piezas
  services/      ← la función, lo guardado en el teléfono y el achicado de fotos
  utils/         ← cálculo puro, sin React, con su *.test.js al lado
```

- **Un componente por archivo `.jsx`**, en PascalCase; lo que no es componente
  va en `.js`. **Un componente dibuja; la lógica va aparte**: el estado del
  formulario en `useOnboardingForm.js`, la validación y el envío en
  `utils/onboardingForm.js`, con tests.
- **Lo que React Compiler no sabe leer no va en un componente ni en un hook**:
  un `try` (se usa `attempt`, `utils/attempt.js`), `localStorage` directo (se
  usa `utils/browserStorage.js`), un `import()` dinámico, un `new Set()` o una
  función como valor por defecto. Un `eslint-disable` de `react-hooks` hace que
  el compilador se salte el archivo.
- **La fecha de hoy sale de `localIsoDate()`**, nunca de
  `toISOString().slice(0, 10)`.

## Interfaz

- **Es un teléfono, en la mano de alguien que quizás llena un formulario por
  primera vez.** El ancho de referencia es **412 px**; en escritorio se ve la
  misma columna, centrada. Lo que se toca mide al menos 48 px, el texto de los
  campos 16 px (con menos, el iPhone agranda la página) y la página no se
  desplaza a lo ancho.
- **Poca señal y teléfonos baratos.** Las fotos se achican en el teléfono antes
  de enviarlas (`services/photoResize.js`); el borrador se guarda con cada
  cambio; un envío que falla no pierde lo escrito. Una librería nueva tiene que
  valer su peso: hoy la página pesa ~90 KB comprimida.
- **Opciones como botones grandes** (`ChoiceGroup`) cuando son pocas; listas
  desplegables cuando son muchas. La fecha de nacimiento va en tres listas.
- **Los colores salen de las variables del tema** (`var(--color-*)`,
  `index.css`), nunca fijos ni de la paleta de Tailwind.

## Pruebas

- `npm test`: la lógica pura (RUT, banco, validación, el envío, lo guardado).
- En el navegador, contra los emuladores de TeRRaAdmin con la función
  levantada (`firebase emulators:start --only functions,firestore,storage`) y
  datos inventados: `npm run dev`, que por defecto habla con el emulador
  (`VITE_ONBOARDING_URL` elige otra función), y `?link=` con el id de un
  `onboardingLinks` sembrado. En el teléfono (412 px) y en escritorio. Solo el
  build publicado habla con la función de producción.

## Despliegue

- GitHub Pages: `https://serviciosagricolashp.github.io/fichaIngreso_HP/`, con
  `npm run deploy` (rama `gh-pages`).
- El path base está en `vite.config.js` (`base`) y tiene que calzar letra por
  letra con la URL.
- `public/.nojekyll` y `gh-pages -t` son obligatorios: sin ellos, los archivos
  con nombre que empieza en `_` dan 404 en producción.
