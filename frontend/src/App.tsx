import { AppHeader } from "./components/AppHeader";
import { TaskList } from "./components/TaskList";
import { TaskStats } from "./components/TaskStats";
import { tasks } from "./data/tasks";

function App() {
  return (
    // min-h-screen: altura mínima de una pantalla; flex: activa Flexbox;
    // justify-center: centra los elementos horizontalmente; p-6: espacio interior de 1,5 rem.
    <div className="min-h-screen flex justify-center p-6">
      {/* w-full: ocupa el ancho disponible; max-w-md: limita el ancho a 28 rem. */}
      <div className="w-full max-w-md">
        {/* relative: establece una referencia para posibles elementos con posición absoluta. */}
        <div className="relative">
          {/* Header */}
          <AppHeader />
          {/* Stats */}
          <TaskStats tasks={tasks} />
          <TaskList tasks={tasks} />
        </div>
      </div>
    </div>
  );
}

export default App;
