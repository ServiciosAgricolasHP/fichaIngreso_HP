# Ficha de ingreso HP

La página donde un trabajador llena su ficha de ingreso desde el teléfono, sin
cuenta, con el link que le reenvía su supervisor. Pide sus datos personales, la
AFP y la salud, cómo quiere recibir el sueldo y, si quiere, las fotos del
carnet.

- **No se instala**: es una página, se abre desde el link.
- **La ficha llega a la oficina, no al supervisor.** La recibe la función
  `onboardingForm` de [TeRRaAdmin](https://github.com/ServiciosAgricolasHP/TeRRaAdmin),
  y la oficina la revisa en TeRRa antes de pasarla a la ficha del trabajador.
- **Un link sirve para un grupo**, con cupos. Desde el mismo teléfono se puede
  enviar la ficha de varias personas y corregirlas mientras la oficina no las
  revise.

## Desarrollo

```bash
npm install
npm run dev
```

El servidor de desarrollo habla con la función en los emuladores de TeRRaAdmin
(`http://127.0.0.1:5001/demo-terra-test/us-central1/onboardingForm`), con datos
inventados; `VITE_ONBOARDING_URL` elige otra. El build publicado habla con la de
producción.

| Comando | Para qué |
|---|---|
| `npm run dev` | servidor de desarrollo |
| `npm run build` | build de producción → `dist/` |
| `npm run lint` | ESLint; falla con cualquier error o aviso |
| `npm test` | tests de la lógica pura |
| `npm run deploy` | deploy a GitHub Pages |

## Antes de tocar nada

Lee [AGENTS.md](AGENTS.md). Lo que más importa: **los datos reales no entran al
repo**, que es público, y **las fotos del carnet nunca se guardan en el
teléfono**.
