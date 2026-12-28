import { useState } from "react";
import { AppHeader } from "./components/AppHeader";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";
import { TaskStats } from "./components/TaskStats";
import { getNextTaskId, tasks as initialTasks, type Task } from "./data/tasks";

function App() {
  // App comparte la misma colección con la lista y las estadísticas.
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  function addTask(text: string) {
    setTasks((currentTasks) => [
      ...currentTasks,
      { id: getNextTaskId(currentTasks), text, completed: false },
    ]);
  }

  function toggleTask(id: number) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function deleteTask(id: number) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }

  return (
    // container: limita el ancho según la pantalla; mx-auto: centra el contenedor;
    // min-h-screen: altura mínima de una pantalla; p-pagina: usa el espaciado del tema;
    // font-tareas: aplica la familia tipográfica definida en el tema.
    <main className="container mx-auto min-h-screen p-pagina font-tareas">
      {/* w-full: ocupa el ancho disponible; max-w-md: limita el ancho en móvil;
          md:max-w-2xl y lg:max-w-4xl amplían el espacio en tablet y escritorio;
          mx-auto: centra el contenido dentro del contenedor. */}
      <div className="w-full max-w-md md:max-w-2xl lg:max-w-4xl mx-auto">
        {/* relative: establece una referencia para posibles elementos con posición absoluta. */}
        <div className="relative">
          {/* Header */}
          <AppHeader />
          {/* Stats */}
          <TaskStats tasks={tasks} />
          <TaskForm onAddTask={addTask} />
          <TaskList tasks={tasks} onToggleTask={toggleTask} onDeleteTask={deleteTask} />
        </div>
      </div>
    </main>
  );
}

export default App;
