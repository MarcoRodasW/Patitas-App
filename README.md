# Patitas

Aplicación de cuidado de mascotas con Expo SDK 58 y React Navigation 7.

Ejecuta `npm ci` y luego `npm start`. Para validar los cambios usa `npm run lint` y `npx tsc --noEmit`.

- `App.tsx` carga las fuentes y configura el tema y la navegación.
- `src/navigation/StackNavigator.tsx` contiene el stack principal. Registra aquí las pantallas que deban abrirse fuera de las pestañas.
- `src/navigation/StackTabsNavigation.tsx` define las pestañas y sus parámetros.
- `src/screens/Home.tsx` muestra una rutina de ejemplo. Los cambios se conservan durante la sesión.
- `src/components` contiene CustomButton, CustomInput, Checkbox y Card.
- `src/theme` reúne los estilos de [Patitas](./patitas_design_system.md) y las paletas clara y oscura.
