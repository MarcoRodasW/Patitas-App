# Patitas

Aplicación de cuidado de mascotas con Expo SDK 58 y React Navigation 7.

Ejecuta `npm ci`. Configura `EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_KEY` en `.env.local` con la URL y la clave publicable del proyecto. Inicia la app con `npm start`. Para validar los cambios usa `npm run lint` y `npx tsc --noEmit`.

- `App.tsx` carga las fuentes y configura el tema y la navegación.
- `src/navigation/StackNavigator.tsx` contiene el stack principal. Registra aquí las pantallas que deban abrirse fuera de las pestañas.
- `src/navigation/StackTabsNavigation.tsx` define las pestañas y sus parámetros.
- `src/screens/Home.tsx` muestra las mascotas de la cuenta, permite buscar por nombre o raza y guarda las favoritas por cuenta en el dispositivo.
- `src/screens/Care.tsx` y la ficha de mascota comparten la lista de cuidados de `src/components/CareList.tsx`.
- `src/screens/Agenda.tsx` muestra el historial de cuidados realizados por fecha y mascota.
- `src/screens/AddPet.tsx` y `src/screens/EditPet.tsx` comparten `src/components/PetForm.tsx`. La foto, especie, raza y peso en kg son opcionales.
- `src/screens/PetDetail.tsx` muestra la ficha al tocar una tarjeta. Comparte las favoritas con Inicio mediante `src/navigation/HomeStack.tsx`.
- `src/utils/supabase.ts` configura el cliente y la persistencia de sesión con AsyncStorage.
- `src/context/AuthContext.tsx` restaura la sesión, escucha los cambios de autenticación y procesa enlaces de recuperación.
- `src/screens/Login.tsx` y `src/screens/Register.tsx` comparten los controles de `src/components/auth`. El stack muestra las pestañas solo con una sesión activa.
- `src/components` contiene CustomButton, CustomInput, Checkbox y Card.
- `src/theme` reúne los estilos de [Patitas](./patitas_design_system.md) y las paletas clara y oscura.

## Mascotas

Al iniciar sesión sin mascotas, `Onboarding` ofrece registrar la primera o pasar a Inicio. Omitir se aplica a esa sesión. Para probar el permiso de cámara, genera una nueva compilación de desarrollo tras actualizar `app.json`.

La Edge Function autenticada `classify-pet` recibe solo el JPEG en base64 y usa el AI SDK con Gemini para sugerir especie y raza. Requiere el secreto de Supabase `GOOGLE_GENERATIVE_AI_API_KEY`. El usuario puede corregir la sugerencia. La imagen se sube al bucket privado al guardar el perfil.

Las migraciones de `supabase/migrations` ya están aplicadas en el proyecto de Patitas. Las cuentas autenticadas pueden leer, registrar, editar y eliminar sus propias mascotas en `public.pets`. Cada cuenta solo puede acceder a su carpeta del bucket privado `pet-images`.

Desde el detalle se puede editar el perfil o confirmar su eliminación. Al reemplazar o quitar una foto, la app guarda el cambio antes de borrar el archivo anterior. Al eliminar un perfil también quita su favorita local. Si otro perfil usa la foto, se conserva el archivo.

Para mascotas menores de un año se guarda `age = 0`. Si se conoce la edad en meses, `age_months` admite valores de 0 a 11. Los perfiles previos conservan los datos originales.

La app convierte las fotos a JPEG de hasta 1024 px por lado. Guarda la ruta en `image_path` y genera enlaces de lectura de una hora al cargar la lista. El bucket admite JPEG de hasta 5 MiB. Una edad de 0 indica menos de un año.

## Cuidados

Cada cuidado de `pet_cares` empieza el día local de su registro. Los diarios se renuevan a medianoche, los semanales cada siete días y los mensuales en el día original o el último día del mes si es más corto. Un cuidado del 31 de enero se renueva el último día de febrero y luego el 31 de marzo.

La clave de `care_completions` permite una marca por cuidado y período. Desmarcar quita solo la marca actual. Archivar oculta la tarea y conserva el historial. Eliminar la mascota borra sus cuidados y registros. Las políticas RLS siguen la propiedad de la mascota.

Ejecuta `node --test tests/carePeriod.test.mjs` con Node 22.18 o posterior para comprobar el calendario.

## Veterinarias

La pestaña `src/screens/Vets.tsx` muestra las veterinarias cercanas sin claves de API. El mapa usa MapLibre con teselas de OpenFreeMap dentro de un WebView (`VetMap.tsx`) o un iframe (`VetMap.web.tsx`). Las veterinarias de Honduras están en `src/data/vets.json`, así que la lista funciona sin red. OpenFreeMap solo recibe las teselas de la zona visible. Provienen de Overture Maps (datos de Meta, licencia CDLA Permissive 2.0).

Para actualizarlas o corregir el filtro, sigue las instrucciones de `scripts/update-vets.mjs`. Ejecuta `node --test tests/vets.test.mjs` para comprobar los datos. El texto del permiso de ubicación requiere una nueva compilación de desarrollo.

## Recuperación de contraseña

En Supabase, abre **Authentication → URL Configuration → Redirect URLs**. Agrega `patitasapp://reset-password` para la app instalada y la URL web de cada entorno con el sufijo `/?recovery=1`, por ejemplo `http://localhost:8081/?recovery=1` si Expo usa ese puerto. Comprueba que la plantilla de recuperación use el enlace de confirmación de Supabase.

El flujo PKCE requiere abrir el correo en la misma instalación de la app o el mismo navegador que solicitó el enlace. Para probar el esquema `patitasapp` en Android o iOS, usa una compilación de desarrollo.
