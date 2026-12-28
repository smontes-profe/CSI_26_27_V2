import type { Task } from "../data/tasks";

type TaskItemProps = {
  task: Task;
  onToggleTask: (id: number) => void;
  onDeleteTask: (id: number) => void;
};

export function TaskItem({ task, onToggleTask, onDeleteTask }: TaskItemProps) {
  return (
    // flex y gap-2 distribuyen los botones; rounded-lg, border y p-2 definen la caja.
    // El fondo cambia si la tarea está completada; dark: adapta los colores al tema oscuro.
    <li
      className={`flex items-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-800 p-2 ${
        task.completed ? "bg-zinc-100 dark:bg-zinc-900/30" : "bg-white dark:bg-zinc-900/50"
      }`}
    >
      {/* flex-1 y min-w-0 ajustan el ancho; flex, items-center y gap-4
          distribuyen el texto y el check; rounded-md y px-2 py-2 definen la caja.
          hover y active indican interacción; focus y focus-visible destacan el foco;
          dark: adapta los colores al tema oscuro. */}
      <button
        type="button"
        className="flex min-w-0 flex-1 items-center gap-4 rounded-md px-2 py-2 text-left cursor-pointer hover:bg-cyan-50 dark:hover:bg-zinc-800 active:bg-cyan-100 dark:active:bg-zinc-700 focus:ring-2 focus:ring-cyan-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:focus-visible:outline-cyan-300"
        aria-pressed={task.completed}
        onClick={() => onToggleTask(task.id)}
      >
        {/* flex-1: ocupa el espacio disponible; min-w-0: permite reducir su ancho;
            wrap-anywhere: divide palabras largas si es necesario; text-left alinea el texto.
            line-through tacha las completadas; dark: adapta el color al tema. */}
        <span
          className={`flex-1 min-w-0 wrap-anywhere text-left ${task.completed ? "text-zinc-600 dark:text-zinc-400 line-through" : "text-zinc-900 dark:text-white"}`}
        >
          {task.text}
        </span>

        {task.completed && (
          // text-xl: texto grande; dark: adapta el verde al fondo oscuro.
          <span className="text-xl text-emerald-700 dark:text-emerald-400" aria-hidden="true">
            ✓
          </span>
        )}
        {/* sr-only: comunica el estado a lectores de pantalla sin mostrar otra pastilla. */}
        <span className="sr-only">
          {task.completed ? "Completada" : "Pendiente"}
        </span>
      </button>
      {/* h-11 y w-11 dan tamaño al botón; shrink-0 evita que se encoja;
          rounded-md redondea las esquinas; hover, active y focus-visible indican interacción;
          dark: adapta los colores al tema oscuro. */}
      <button
        type="button"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-red-700 dark:text-red-400 hover:bg-red-100 dark:hover:bg-zinc-800 active:bg-red-200 dark:active:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 dark:focus-visible:outline-red-400"
        aria-label={`Eliminar tarea: ${task.text}`}
        onClick={() => onDeleteTask(task.id)}
      >
        {/* h-5 y w-5 dan tamaño al icono; aria-hidden evita que se lea dos veces. */}
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M10 11v6m4-6v6M5 7l1 13h12l1-13M9 7V4h6v3" />
        </svg>
      </button>
    </li>
  );
}
