import type { Task } from "../data/tasks"
import { TaskItem } from "./TaskItem"

type TaskListProps = {
  tasks: Task[]
  onToggleTask: (id: number) => void
  onDeleteTask: (id: number) => void
}

export function TaskList({ tasks, onToggleTask, onDeleteTask }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      // rounded-lg: esquinas redondeadas; border y border-slate-200: borde gris claro;
      // bg-slate-50: fondo claro; px-4 y py-6: espacio interior; text-slate-600: texto gris.
      // dark: adapta el borde, el fondo y el texto al tema oscuro.
      <p className="rounded-lg border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900/50 px-4 py-6 text-slate-600 dark:text-zinc-400">
        No hay tareas disponibles.
      </p>
    )
  }

  return (
    <>
      {/* mb-3: separa el aviso de la lista; text-sm: texto pequeño;
          dark: adapta el color al tema oscuro. */}
      <p id="task-list-help" className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">
        Pulsa una tarea para cambiar su estado o usa la papelera para eliminarla.
      </p>
      {/* grid: activa la cuadrícula; grid-cols-1: una columna por defecto;
          lg:grid-cols-2: dos columnas desde 1024 px; gap-3: separación de 0,75 rem. */}
      <ul className="grid grid-cols-1 lg:grid-cols-2 gap-3" aria-describedby="task-list-help">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggleTask={onToggleTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </ul>
    </>
  )
}
