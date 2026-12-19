# TheraSound: frontend

Aplicación web de TheraSound: el usuario conversa con un asistente, recibe una lista de reproducción acorde con su estado emocional y la escucha con su cuenta de Spotify.

| | |
|---|---|
| Trabajo de grado | Sistema de Recomendación musical para el tratamiento del Trastorno de Ansiedad con Musicoterapia Receptiva |
| Autor | Johan Alejandro Moreno Gil |
| Director | Carlos Andrés Delgado Saavedra |
| Universidad y programa | Universidad del Valle, sede Tuluá. Ingeniería de Sistemas |
| Año | 2026 |
| Repositorios del trabajo | [C41-therasound-frontend](https://github.com/cardel-trabajos-de-grado/C41-therasound-frontend) (aplicación web) y [C41-therasound-backend](https://github.com/cardel-trabajos-de-grado/C41-therasound-backend) (API y recomendador) |
| Repositorio original | [amg1114/therasound-frontend](https://github.com/amg1114/therasound-frontend) |
| Versión en línea | https://cardel-trabajos-de-grado.github.io/C41-therasound-web/ |

## De qué trata

El trabajo desarrolló una plataforma que recomienda música a partir del estado emocional del usuario, sus preferencias y las propiedades terapéuticas de la música, con la musicoterapia receptiva como base. Este repositorio contiene la interfaz. El algoritmo de recomendación y los resultados de la evaluación se describen en [C41-therasound-backend](https://github.com/cardel-trabajos-de-grado/C41-therasound-backend).

## Cómo funciona

1. La persona se registra, conecta su cuenta de Spotify y elige los géneros que le gustan.
2. Conversa con TheraBot durante tres turnos.
3. La aplicación envía la conversación al backend, que devuelve la lista de reproducción.
4. La lista suena en el reproductor web de Spotify integrado en la página. Se puede reaccionar a las canciones, y esas reacciones alimentan las preferencias.
5. Cuando la lista termina y se escuchó al menos la mitad de las canciones, aparece un cuestionario de seis preguntas con escala de cuatro opciones, versión reducida del STAI.

| Pantalla | Contenido |
|---|---|
| `/login`, `/register` | Acceso y registro |
| `/on-boarding/genres` | Selección inicial de géneros |
| `/dashboard` | Resumen de uso, listas y preferencias |
| `/dashboard/chat` | Conversación con TheraBot |
| `/dashboard/my-playlists` | Historial de listas |
| `/dashboard/profile` | Datos personales, contraseña y preferencias |
| `/playlists/[id]` | Canciones de la lista y gráfico de su recorrido |
| `/song/[id]` | Detalle de la canción y sus probabilidades por emoción |

El navegador no llama al backend directamente. Las rutas de `app/api/` reciben cada petición y la reenvían con el token de la sesión, que se guarda en una cookie. `middleware.ts` protege las páginas, renueva la sesión de Spotify y comprueba que la cuenta sea Premium antes de abrir el chat.

## Tecnologías

Next.js 16, React 19 y TypeScript, con Tailwind CSS 4 para los estilos. Los formularios usan React Hook Form y Zod; los gráficos, Recharts. La reproducción depende del Web Playback SDK de Spotify.

## Estructura del repositorio

- `app/(home)/`: página de inicio, acceso y registro.
- `app/(main)/`: panel, chat, perfil, listas y canciones.
- `app/api/`: rutas que reenvían las peticiones al backend y a Spotify.
- `ui/`: componentes propios, entre ellos el reproductor (`ui/player/`).
- `lib/`: cliente HTTP, variables de entorno y manejo de sesiones.
- `models/` y `utils/`: tipos, validaciones y formatos.

## Cómo ejecutarlo

Los pasos salen del código y no se volvieron a probar. Se necesita el backend en ejecución, una aplicación registrada en Spotify y una cuenta Spotify Premium.

```bash
pnpm install
pnpm dev
```

`lib/env.ts` exige cinco variables: `NEXT_PUBLIC_API_URL` (dirección del backend), `NEXT_PUBLIC_APP_URL`, `JWT_SECRET`, `SPOTIFY_CLIENT_ID` y `SPOTIFY_CLIENT_SECRET`. El repositorio no incluye un archivo de ejemplo.

Para producción están `pnpm build` y `pnpm start`.

## Limitaciones

- Sin cuenta Spotify Premium no se puede entrar al chat. El documento señala que este requisito redujo la población disponible para las pruebas.
- El puntaje del cuestionario final sube con las respuestas de calma, mientras el nivel inicial que calcula el backend sube con la ansiedad. Hay que invertir una de las dos escalas antes de compararlas.
- No hay pruebas automatizadas.

## Licencia

El repositorio no declara licencia.
