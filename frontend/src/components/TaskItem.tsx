import type { Task } from "../data/tasks"

type TaskItemProps = {
  task: Task
}

export function TaskItem({ task }: TaskItemProps) {
  return (
    <li className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white px-4 py-3">
      <span className={task.completed ? "text-slate-500 line-through" : "text-slate-900"}>
        {task.text}
      </span>

      <span
        className={
          task.completed
            ? "rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700"
            : "rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-700"
        }
      >
        {task.completed ? "Completada" : "Pendiente"}
      </span>
    </li>
  )
}
