<?php

namespace Database\Seeders;

use App\Models\Task;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TaskSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $texts = ['Crear seeder', 'Añadir tareas al seeder', 'Lanzar el seeder','Comprobación de seeders', 'Celbrarlo con cervecita'];
        $completed = [true, false, false, false, false];


        foreach ($texts as $text) {
            $cont=0;
            if (Task::where('text', $text)->exists()) {
                continue;
            }
            $task = new Task();
            $task->text = $text;
            $task->completed = $completed[$cont];
            $task->save();
        }
    }
}
