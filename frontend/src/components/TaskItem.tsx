import type { Task } from "../data/tasks";

type TaskItemProps = {
  task: Task;
};

export function TaskItem({ task }: TaskItemProps) {
  return (
    <li>
      {/* w-full y h-full hacen que el botón ocupe la tarjeta completa.
          flex, items-center y gap-4 distribuyen el texto y el check.
          rounded-lg, border, px-4 y py-3 definen la caja.
          dark: adapta los colores al tema oscuro; enabled:hover y enabled:active
          muestran la interacción solo en tareas pendientes.
          focus añade un anillo; focus-visible muestra un contorno al usar teclado.
          disabled cambia el fondo y el cursor de las tareas completadas. */}
      <button
        type="button"
        disabled={task.completed}
        className="w-full h-full flex items-center gap-4 rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 px-4 py-3 enabled:cursor-pointer enabled:hover:bg-cyan-50 dark:enabled:hover:bg-zinc-800 enabled:active:bg-cyan-100 dark:enabled:active:bg-zinc-700 focus:ring-2 focus:ring-cyan-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:focus-visible:outline-cyan-300 disabled:cursor-not-allowed disabled:bg-zinc-100 dark:disabled:bg-zinc-900/30"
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
    </li>
  );
}
