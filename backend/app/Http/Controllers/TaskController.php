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
    // Devuelve la lista completa de tareas al recibir una petición (Porque así la hemos mapeado en la api)
    public function index()
    {
        // Consulta todas las tareas y las convierte en una respuesta JSON.
        return response()->json(Task::all());
        //Task::all() es el equivalente a hacer un "SELECT * FROM tasks"
    }

    // Recibe una tarea encontrada por Laravel y la prepara para responder.
    public function show(Task $task)
    {
        // Convierte la tarea recibida en JSON y la devuelve al cliente.
        return response()->json($task);
    }
}
