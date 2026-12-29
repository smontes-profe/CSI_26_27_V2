<!-- Actividad nueva: API REST para el gestor de tareas. -->
# Actividad 6: primera API REST en Laravel

## 1. Presentación y objetivos

En esta actividad individual convertiréis las operaciones de persistencia de vuestro gestor de tareas en una API REST. Crearéis rutas y un controlador en Laravel para consultar, crear, actualizar y eliminar tareas en MySQL. Probaréis las peticiones y documentaréis tanto las respuestas correctas como los errores.

El cliente será una herramienta de pruebas HTTP. Conservad el frontend de la Actividad 4 con sus datos en memoria: la conexión entre React y vuestra API se realizará en la Actividad 8.

Al finalizar, podréis explicar el recorrido de una petición, utilizar JSON y códigos HTTP, validar datos en el servidor y verificar que los cambios persisten.

## 2. Punto de partida y seguridad

Revisad la [presentación sobre Laravel como API REST](../presentaciones/08-presentacion-laravel-api-rest.md) y continuad desde vuestra [Actividad 5](./05%20-%20actividad5-persistencia-laravel-mysql.md). Necesitáis la migración y el modelo `Task`, con `id`, `text`, `completed`, `created_at` y `updated_at`, y el cast booleano de `completed`.


Las rutas de esta actividad no tendrán autenticación ni autorización: ejecutad el servidor ligado a `127.0.0.1`, no publiquéis la API ni uséis datos reales. 

## 3. Contrato de la API

La URL base de ejemplo es `http://127.0.0.1:8000`. Si Artisan indica otro puerto local, adaptadla. `{task}` representa el identificador real de una tarea.

| Método y ruta | Operación | Respuesta correcta |
|---|---|---|
| `GET /api/tasks` | Listar tareas | `200` y array JSON; `[]` si no hay tareas |
| `GET /api/tasks/{task}` | Consultar una tarea | `200` y objeto JSON |
| `POST /api/tasks` | Crear una tarea | `201` y objeto creado |
| `PUT /api/tasks/{task}` | Actualizar texto y estado | `200` y objeto actualizado |
| `DELETE /api/tasks/{task}` | Eliminar una tarea | `204` sin cuerpo |

Una tarea existente debe mostrar al menos `id`, `text` y `completed` como booleano JSON. También pueden aparecer `created_at` y `updated_at`. El servidor genera el identificador.

- En `POST`, enviad `text` obligatoriamente. `completed` es opcional; si se omite, la tarea se crea pendiente (`false`).
- En `PUT`, enviad **ambos campos**, `text` y `completed`, incluso cuando solo queráis cambiar el estado.
- Para un identificador inexistente, responded con `404`. Ante datos inválidos, responded con `422` y errores JSON sin crear ni modificar registros.
- Un `204` no incluye cuerpo. Un error inesperado `500` no es una validación correcta.

Ejemplo de creación:

```json
{"text": "Preparar la presentación", "completed": false}
```

## 4. Tareas obligatorias

### Tarea 1. Explicar el servicio

En vuestra documentación, explicad brevemente qué es un servicio web, qué ventajas aporta ofrecer la lógica a distintos clientes y qué funciones cumplen HTTP, JSON, Laravel, Eloquent y MySQL. Describid el recorrido desde una petición hasta la respuesta y diferenciad ruta, controlador y modelo. Indicad por qué esta API separada no necesita generar la interfaz visual.

### Tarea 2. Preparar rutas y controlador

1. Revisad la configuración existente del backend. Si `routes/api.php` no está configurado, creadlo y añadid únicamente el argumento `api: __DIR__.'/../routes/api.php',` a la llamada `withRouting(...)` existente en `backend/bootstrap/app.php`. Conservad los demás argumentos y rutas; no dupliquéis una configuración que ya exista.
2. Registrad las cinco rutas del contrato y cread un controlador para sus acciones. Laravel añade el prefijo `/api`: dentro del archivo de rutas utilizad `/tasks`, no `/api/tasks`.
3. Desde `backend/`, comprobad el registro y arrancad el servidor local:

```powershell
php artisan route:list --path=api
php artisan serve --host=127.0.0.1
```

Mantened el servidor activo mientras realizáis las pruebas. No necesitáis instalar Sanctum ni ejecutar `php artisan install:api` para esta actividad. Si falla una ruta, revisad su registro, sintaxis e imports; no recreéis la base de datos como solución.

### Tarea 3. Consultar y modificar tareas

Utilizad el modelo Eloquent y la base de la Actividad 5. Implementad las cinco operaciones y los códigos del contrato:

1. Recuperad todas las tareas como colección y una tarea por su identificador.
2. Cread tareas y devolved el objeto guardado con su identificador.
3. Actualizad texto y estado; verificad que los cambios se conservan al recuperar la tarea.
4. Eliminad únicamente tareas de prueba y comprobad que ya no se recuperan.
5. Gestionad la ausencia de una tarea con `404`, por ejemplo mediante el enlace de modelos de Laravel.

No aceptéis un identificador proporcionado por el cliente para decidir el de una tarea nueva. No modifiquéis el frontend ni implementéis todavía su conexión.

### Tarea 4. Validar antes de guardar

Aplicad las reglas en el servidor tanto al crear como al actualizar:

- `text` debe ser una cadena obligatoria de hasta 255 caracteres. Recortad los espacios habituales de los extremos y exigid al menos una letra o un número Unicode. Podéis usar la expresión `[\p{L}\p{N}]` con el modificador Unicode; admitid signos y espacios junto a letras o números, pero rechazad vacío, solo espacios y `!!!`.
- `completed` solo admite los booleanos JSON `true` y `false`. Es opcional en `POST` y obligatorio en `PUT`. En Laravel 13 podéis utilizar `boolean:strict`.
- Validar antes de guardar debe impedir cambios ante cualquier entrada inválida. Devolved los errores en JSON cuando la petición incluya `Accept: application/json`.

El `trim()` de PHP de la presentación elimina espacios habituales; no presupongáis que elimina exactamente todos los caracteres que elimina el `trim()` de JavaScript. No es necesario resolver aquí la normalización Unicode completa.

### Tarea 5. Probar y documentar

Utilizad Thunder Client, Postman, Insomnia u otra herramienta HTTP. Incluid las cabeceras indicadas y usad el identificador **devuelto realmente** por la API, sin suponer que es `1`.

Cread `docs/actividad6-api-rest.md` en vuestro repositorio. Documentad el contrato completo: método, ruta, cabeceras, cuerpo cuando corresponda, ejemplos de respuesta y errores. Explicad también la configuración de rutas, las decisiones de validación y las limitaciones de seguridad, sin incluir secretos.

Realizad las siguientes pruebas y registrad para cada una método, URL, cuerpo si lo hay, resultado esperado y observado, código HTTP y respuesta relevante. Adjuntad capturas o salidas legibles e indicad las incidencias y su resolución, o que no hubo incidencias.

| Prueba | Resultado esperado |
|---|---|
| Listar tareas de la base de desarrollo | `200` y array JSON con los registros existentes |
| Crear con `{"text":"  Estudiar  "}` | `201`; texto `Estudiar`, identificador generado y `completed: false` |
| Consultar el identificador creado | `200` y objeto con los datos guardados |
| Actualizarlo enviando texto y `completed: true`; consultarlo de nuevo | `200` en ambas peticiones y estado `true` persistido |
| Crear con texto vacío, solo espacios y `!!!` | `422` en cada caso; no se crea ninguna tarea |
| Crear con texto válido y `completed: "false"` | `422`; no se crea ninguna tarea |
| Crear con 255 letras y después con 256 letras | `201` para 255; `422` para 256 |
| Actualizar una tarea existente enviando solo `completed` | `422`; la tarea permanece sin cambios |
| Actualizar una tarea existente con texto válido y `completed: "false"` | `422`; la tarea permanece sin cambios |
| Eliminar la tarea creada para el recorrido y volver a consultarla | `204` sin cuerpo y después `404` |
| Consultar y eliminar el identificador de esa tarea ya eliminada | `404` en ambos casos |
| Listar una base de prueba preparada sin tareas | `200` y `[]` |


## 5. Entrega

Partid del estado final de la Actividad 5; si no está integrado en `develop`, cread `features/Actividad6` .

## 6. Criterios de evaluación

La actividad aporta evidencias de los criterios de [RAS.md](../RAS.md):

- **DWS RA5 a, b y e**: separación entre presentación y lógica, uso de Laravel y configuración de rutas; **h**: pruebas y documentación del código.
- **DWS RA6 b, c y e**: conexión, recuperación y uso de colecciones; **f y g**: actualización y eliminación mediante la API, pruebas y documentación.
- **DWS RA7 a, b, c y d**: características, ventajas y tecnologías de servicios web; **e, f, g y h**: implementación, verificación, consumo mediante el cliente de pruebas y documentación del servicio.

Son evidencias de esta actividad, no una garantía de cobertura completa de cada criterio. Consumir la API con una herramienta HTTP no demuestra todavía la integración con React.

## 7. Rúbrica

Valorad cada fila de **0 a 4** y calculad `nivel / 4 × peso`; la suma máxima es **100 puntos**. Los pesos son una propuesta y su aplicación a los módulos corresponde a la programación docente.

| CCEE y peso | 4 — Completo | 3 — Adecuado | 2 — Parcial | 1 — Inicial | 0 — Sin evidencia |
|---|---|---|---|---|---|
| DWS5 a, b; DWS7 a, b, c, d · 10 | Explica servicio, ventajas, tecnologías y responsabilidades de las capas | Explicación correcta con una omisión menor | Explica solo parte del recorrido o las tecnologías | Menciones con errores importantes | No explica el servicio |
| DWS5 e; DWS6 b · 10 | Configura rutas y conexión local, las comprueba y protege las credenciales | Configuración correcta con una comprobación menor incompleta | Configura parcialmente o no demuestra una comprobación | Intento con fallos persistentes | No demuestra configuración |
| DWS7 e; DWS6 c, e · 15 | Ambas consultas devuelven JSON y códigos correctos, incluida colección vacía y ausencia de tarea | Consultas correctas con una evidencia menor incompleta | Funciona solo una consulta o faltan casos relevantes | Intento sin resultados verificables | No demuestra consultas |
| DWS7 e; DWS6 f · 20 | Creación, actualización y eliminación persisten y cumplen el contrato | Operaciones correctas con una comprobación menor incompleta | Solo funcionan algunas operaciones | Intentos sin resultado verificable | No demuestra operaciones |
| DWS7 e; DWS6, integridad · 15 | Aplica todas las reglas de texto y booleano, con `422` y sin guardar datos inválidos | Validación correcta con una omisión menor | Valida solo parte de los campos o casos | Validación insuficiente con fallos importantes | No demuestra validación |
| DWS7 f, g; DWS6 g; DWS5 h · 20 | Prueba el recorrido, errores y límites; compara datos y registra resultados observables | Pruebas suficientes con una evidencia menor incompleta | Faltan varias pruebas o comparaciones | Evidencias mínimas | No demuestra pruebas |
| DWS7 h; DWS5 h · 10 | Documenta contrato, configuración, decisiones, incidencias y límites sin secretos | Documentación útil con una omisión menor | Faltan varios elementos del contrato o decisiones | Documentación mínima | No documenta |
