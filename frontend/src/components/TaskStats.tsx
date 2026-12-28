import type { Task } from "../data/tasks"

type TaskStatsProps = {
  tasks: Task[]
}

export function TaskStats({ tasks }: TaskStatsProps) {
  const total = tasks.length
  const completed = tasks.filter((task) => task.completed).length
  const progress = total === 0
    ? 0
    : Math.round((completed / total) * 100)

  return (
    <section
      className="grid grid-cols-3 gap-3 rounded-lg bg-slate-100 p-4"
      aria-label="Estadísticas de tareas"
    >
      <div className="text-center">
        <strong className="block text-2xl text-slate-900">{total}</strong>
        <span className="text-sm text-slate-600">Total</span>
      </div>

      <div className="text-center">
        <strong className="block text-2xl text-slate-900">{completed}</strong>
        <span className="text-sm text-slate-600">Completadas</span>
      </div>

      <div className="text-center">
        <strong className="block text-2xl text-slate-900">{progress}%</strong>
        <span className="text-sm text-slate-600">Progreso</span>
      </div>
    </section>
  )
}
