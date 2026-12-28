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
      {/* p-4: espacio interior; rounded-xl: esquinas redondeadas; text-center: centra el texto.
          bg-white y border-zinc-300: superficie clara; dark: aplica los colores oscuros. */}
      <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/50 border border-zinc-300 dark:border-zinc-800 text-center">
        {/* text-2xl: texto grande; font-bold: negrita; dark: usa el color del tema oscuro. */}
        <p className="text-2xl font-bold text-cyan-700 dark:text-tarea-total">{total}</p>
        {/* text-xs: texto pequeño; dark: cambia el gris en modo oscuro. */}
        <p className="text-xs text-zinc-600 dark:text-zinc-400">Total</p>
      </div>
      {/* Los mismos espacios y superficies, con colores adaptados a cada tema. */}
      <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/50 border border-zinc-300 dark:border-zinc-800 text-center">
        {/* text-emerald-700: verde para fondo claro; dark: usa el color del tema oscuro. */}
        <p className="text-2xl font-bold text-emerald-700 dark:text-tarea-completada">{completed}</p>
        {/* text-xs: texto pequeño; dark: cambia el gris en modo oscuro. */}
        <p className="text-xs text-zinc-600 dark:text-zinc-400">Completadas</p>
      </div>
      {/* Los mismos espacios y superficies, con colores adaptados a cada tema. */}
      <div className="p-4 rounded-xl bg-white dark:bg-zinc-900/50 border border-zinc-300 dark:border-zinc-800 text-center">
        {/* text-amber-700: ámbar para fondo claro; dark:text-amber-400: para fondo oscuro. */}
        <p className="text-2xl font-bold text-amber-700 dark:text-amber-400">{progress}%</p>
        {/* text-xs: texto pequeño; dark: cambia el gris en modo oscuro. */}
        <p className="text-xs text-zinc-600 dark:text-zinc-400">Progreso</p>
      </div>
    </div>
  );
}
