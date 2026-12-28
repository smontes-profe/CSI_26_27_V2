export type Task = {
  id: number
  text: string
  completed: boolean
}

export const tasks: Task[] = [
  { id: 1, text: "Tener una tarea de ejemplo", completed: true },
  { id: 2, text: "Probar con tareas creadas de 0", completed: false },
]

export function getNextTaskId(currentTasks: Task[]): number {
  // Se busca el mayor identificador actual sin modificar la colección.
  const highestId = currentTasks.reduce((maxId, task) => Math.max(maxId, task.id), 0)
  return highestId + 1
}
