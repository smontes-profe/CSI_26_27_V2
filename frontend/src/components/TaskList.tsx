import type { Task } from "../data/tasks"
import { TaskItem } from "./TaskItem"

type TaskListProps = {
  tasks: Task[]
}

export function TaskList({ tasks }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      // rounded-lg: esquinas redondeadas; border y border-slate-200: borde gris claro;
      // bg-slate-50: fondo claro; px-4 y py-6: espacio interior horizontal y vertical;
      // text-slate-600: texto gris.
      <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-6  text-slate-600">
        No hay tareas disponibles.
      </p>
    )
  }

  return (
    // flex: activa Flexbox; flex-col: coloca las tareas en columna;
    // gap-3: deja 0,75 rem entre ellas.
    <ul className="flex flex-col gap-3">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  )
}
