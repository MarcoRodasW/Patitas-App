# Patitas

Aplicación de cuidado de mascotas con Expo SDK 58 y React Navigation 7.

Ejecuta `npm ci`. Configura `EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_KEY` en `.env.local` con la URL y la clave publicable del proyecto. Inicia la app con `npm start`. Para validar los cambios usa `npm run lint` y `npx tsc --noEmit`.

- `App.tsx` carga las fuentes y configura el tema y la navegación.
- `src/navigation/StackNavigator.tsx` contiene el stack principal. Registra aquí las pantallas que deban abrirse fuera de las pestañas.
- `src/navigation/StackTabsNavigation.tsx` define las pestañas y sus parámetros.
- `src/screens/Home.tsx` mantiene la rutina de ejemplo en memoria. La sección Mis pendientes lee las columnas `id` y `name` de `public.todos` en Supabase.
- `src/utils/supabase.ts` configura el cliente y la persistencia de sesión con AsyncStorage.
- `src/context/AuthContext.tsx` restaura la sesión, escucha los cambios de autenticación y procesa enlaces de recuperación.
- `src/screens/Login.tsx` y `src/screens/Register.tsx` comparten los controles de `src/components/auth`. El stack muestra las pestañas solo con una sesión activa.
- `src/components` contiene CustomButton, CustomInput, Checkbox y Card.
- `src/theme` reúne los estilos de [Patitas](./patitas_design_system.md) y las paletas clara y oscura.

## Recuperación de contraseña

En Supabase, abre **Authentication → URL Configuration → Redirect URLs**. Agrega `patitasapp://reset-password` para la app instalada y la URL web de cada entorno con el sufijo `/?recovery=1`, por ejemplo `http://localhost:8081/?recovery=1` si Expo usa ese puerto. Comprueba que la plantilla de recuperación use el enlace de confirmación de Supabase.

El flujo PKCE requiere abrir el correo en la misma instalación de la app o el mismo navegador que solicitó el enlace. Para probar el esquema `patitasapp` en Android o iOS, usa una compilación de desarrollo.
