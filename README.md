# Patitas

Aplicación de cuidado de mascotas con Expo SDK 58 y React Navigation 7.

Ejecuta `npm ci`. Configura `EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_KEY` en `.env.local` con la URL y la clave publicable del proyecto. Inicia la app con `npm start`. Para validar los cambios usa `npm run lint` y `npx tsc --noEmit`.

- `App.tsx` carga las fuentes y configura el tema y la navegación.
- `src/navigation/StackNavigator.tsx` contiene el stack principal. Registra aquí las pantallas que deban abrirse fuera de las pestañas.
- `src/navigation/StackTabsNavigation.tsx` define las pestañas y sus parámetros.
- `src/screens/Home.tsx` mantiene la rutina de ejemplo en memoria. La sección Mis pendientes lee las columnas `id` y `name` de `public.todos` en Supabase.
- `src/utils/supabase.ts` configura el cliente y la persistencia de sesión con AsyncStorage.
- `src/components` contiene CustomButton, CustomInput, Checkbox y Card.
- `src/theme` reúne los estilos de [Patitas](./patitas_design_system.md) y las paletas clara y oscura.
