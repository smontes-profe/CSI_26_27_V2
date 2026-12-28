import type { Task } from "../data/tasks";

type TaskStatsProps = {
  tasks: Task[];
};

export function TaskStats({ tasks }: TaskStatsProps) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    // grid: activa la cuadrícula; grid-cols-1: una columna en móvil;
    // sm:grid-cols-3: tres columnas desde 640 px;
    // gap-4: separación de 1 rem; mb-6: margen inferior de 1,5 rem.
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      {/* p-4: espacio interior de 1 rem; rounded-xl: esquinas redondeadas;
          bg-zinc-900/50: fondo gris oscuro al 50 %; border: borde;
          border-zinc-800: color del borde; text-center: centra el texto. */}
      <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-center">
        {/* text-2xl: texto grande; font-bold: negrita; text-tarea-total: color del tema. */}
        <p className="text-2xl font-bold text-tarea-total">{total}</p>
        {/* text-xs: texto muy pequeño; text-zinc-500: color gris zinc. */}
        <p className="text-xs text-zinc-500">Total</p>
      </div>
      {/* p-4: espacio interior; rounded-xl: esquinas redondeadas;
          bg-zinc-900/50: fondo gris oscuro al 50 %; border y border-zinc-800: borde gris;
          text-center: centra el texto. */}
      <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-center">
        {/* text-2xl: texto grande; font-bold: negrita; text-tarea-completada: color del tema. */}
        <p className="text-2xl font-bold text-tarea-completada">{completed}</p>
        {/* text-xs: texto muy pequeño; text-zinc-500: color gris zinc. */}
        <p className="text-xs text-zinc-500">Completadas</p>
      </div>
      {/* p-4: espacio interior; rounded-xl: esquinas redondeadas;
          bg-zinc-900/50: fondo gris oscuro al 50 %; border y border-zinc-800: borde gris;
          text-center: centra el texto. */}
      <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-center">
        {/* text-2xl: texto grande; font-bold: negrita; text-amber-400: color ámbar. */}
        <p className="text-2xl font-bold text-amber-400">{progress}%</p>
        {/* text-xs: texto muy pequeño; text-zinc-500: color gris zinc. */}
        <p className="text-xs text-zinc-500">Progreso</p>
      </div>
    </div>
  );
}
