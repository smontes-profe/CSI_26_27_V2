<?php
// Indica el espacio de nombres al que pertenece este controlador.

namespace App\Http\Controllers;

// Permite recibir la petición HTTP; se importa por su nombre completo.
use Illuminate\Http\Request;
// Permite trabajar con el modelo Task y acceder a sus registros.
use App\Models\Task;

// Declara la clase TaskController y hereda de la clase base Controller.
class TaskController extends Controller
{
    // Al tener en nuestra API: Route::get('/tasks', [TaskController::class, 'index']);
    // cuando el endpoint es "/tasks" sin nada más y por GET, 
    // el enrutador ve que tiene que llamar al método index del controlador de nuestro endpoint (TaskController)
    public function index()
    {
        // Task::all() es el equivalente a hacer un "SELECT * FROM tasks"
        // la función "json" recibe varios parámetros, en ete caso solo usamos el primero que serían los datos
        // y los convierte en un json
        return response()->json(Task::all());
    }

    // Al tener en nuestra API: Route::get('/tasks/{task}', [TaskController::class, 'show']);
    // cuando pasamos "tasks/ID" el enrutador:
    // 1. Entiende que tiene que llamar al método "show" del controlador TaskController
    // 2. Como estamos trabajando con el modelo Task, busca la instancia de Task con el id que llega en la URL
    // 3. Le pasa la instancia encontrada al método show.

    public function show(Task $task)
    {
        // Convierte la tarea recibida en JSON y la devuelve al cliente.
        return response()->json($task);
    }

    // Valida los datos de la petición. Solo se puede llamar desde este controlador.
    // $actualizacion indica si estamos actualizando una tarea; el resultado es un array.
    private function validarTarea(Request $request, bool $actualizacion): array
    {
        // Si text es una cadena, quitamos sus espacios iniciales y finales.
        if (is_string($request->input('text'))) {
            // merge actualiza el valor de text dentro de la petición.
            $request->merge(['text' => trim($request->input('text'))]);
        }

        // Devuelve los datos validados; si hay errores, Laravel responde con un error 422 en la API.
        return $request->validate([
            // text es obligatorio, debe ser una cadena de hasta 255 caracteres
            // y contener al menos una letra o un número, según la expresión regular.
            'text' => ['required', 'string', 'max:255', 'regex:/[\p{L}\p{N}]/u'],
            'completed' => [
                // Es obligatorio al actualizar y opcional al crear.
                $actualizacion ? 'required' : 'sometimes',
                // Si se proporciona, solo se aceptan los booleanos true o false.
                'boolean:strict',
            ],
        ]);
    }

    //corresponde al POST (es decir, el insert). LO qu recibe es una request con los datos
    public function store(Request $request)
    {
        //primero llamamos a la función  que acabamos de crear para validar lo que nos llega (la request)
        $datos = $this->validarTarea($request, false);

        //una vez validados los datos, creamos una nueva instancia del modelo Task
        //a todos los efectos, esto es como crear un INSERT con los valores que estbleceremos ahora
        $task = new Task();
        $task->text = $datos['text'];
        $task->completed = $datos['completed'] ?? false;
        //save guarda el modelo (es decir, ejecuta la consulta)
        $task->save();
        //es lo mismo que si hubiéramos hecho "INSERT INTO tasks (text, completed) VALUES ()" (con los valores de la request).

        //luego devolvemos así, tan fácil.
        //el primer parámetro de la función json serían los datos (la tarea que acabamos de insertar)
        //el segundo parámetro, el status (en este caso, 201) 
        return response()->json($task, 201);
    }

    //  Resuelve PUT y equivale al UPDATE. Recive la request y la Task que queremos actualizar
    public function update(Request $request, Task $task)
    {
        //Volvemos a usar la función para validar por si acaso
        $datos = $this->validarTarea($request, true);

        //esta parte es casi idéntica a la del store, solo que no creamos una nueva Task, 
        // la recibimos como param
        $task->text = $datos['text'];
        $task->completed = $datos['completed'];
        $task->save();

        //esta vez, en el json solo devolvemos la tarea
        return response()->json($task);
    }

    //y ya solo nos queda el DELETE. SI habéis comprendido lo anterior, esto no necesita explicación
    public function destroy(Task $task)
    {
        $task->delete();

        // Bueno, quizá esta parte sí: noContent(), simplemente devuelve un response sin contenido
        // (con su status 204, y sus headers, para no tener que montarlo mano)
        return response()->noContent();
    }
}
