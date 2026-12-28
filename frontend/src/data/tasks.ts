export type Task = {
  id: number
  text: string
  completed: boolean
}

export const tasks: Task[] = [
  { id: 1, text: "Repasar los conceptos de React", completed: true },
  { id: 2, text: "Crear los componentes de la actividad", completed: false },
  { id: 3, text: "Añadir estilos con Tailwind CSS", completed: false },
  { id: 4, text: "Probar la vista en móvil", completed: false },
  { id: 5, text: "Probar la vista en escritorio", completed: true },
  { id: 6, text: "Documentar las decisiones tomadas", completed: false },
  { id: 7, text: "Revisar la semántica HTML", completed: true },
  { id: 8, text: "Preparar la entrega de la actividad", completed: false },
]

export function getNextTaskId(currentTasks: Task[]): number {
  // Se busca el mayor identificador actual sin modificar la colección.
  const highestId = currentTasks.reduce((maxId, task) => Math.max(maxId, task.id), 0)
  return highestId + 1
}
