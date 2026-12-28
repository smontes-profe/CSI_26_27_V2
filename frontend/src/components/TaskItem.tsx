import type { Task } from "../data/tasks";

type TaskItemProps = {
  task: Task;
};

export function TaskItem({ task }: TaskItemProps) {
  return (
    // flex: activa Flexbox; items-center: centra verticalmente; justify-between:
    // separa los elementos; gap-4: separación mínima de 1 rem.
    // rounded-lg: esquinas redondeadas; border: borde; border-zinc-800: borde gris oscuro;
    // bg-zinc-900/50: fondo gris oscuro al 50 %; px-4 y py-3: espacio interior horizontal y vertical.
    <li className="flex items-center justify-between gap-4 rounded-lg border bg-zinc-900/50 border-zinc-800 px-4 py-3">
      {/* flex-1: ocupa el espacio disponible; min-w-0: permite reducir su ancho;
          wrap-anywhere: divide palabras largas si es necesario;
          text-left: alinea el texto a la izquierda.
          Si está completada, text-zinc-500 la pone gris y line-through la tacha;
          si no, text-white la pone blanca. */}
      <span
        className={`flex-1 min-w-0 wrap-anywhere text-left ${task.completed ? "text-zinc-500 line-through" : "text-white"}`}
      >
        {task.text}
      </span>

      {task.completed && (
        // text-xl: texto de tamaño extra grande; text-emerald-400: color verde.
        <span className="text-xl text-emerald-400" aria-hidden="true">
          ✓
        </span>
      )}
    </li>
  );
}
