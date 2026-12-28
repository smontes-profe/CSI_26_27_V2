export function AppHeader() {
  return (
    // flex: activa Flexbox; items-center: centra verticalmente sus elementos;
    // gap-3: separación de 0,75 rem; mb-6: margen inferior de 1,5 rem.
    <div className="flex items-center gap-3 mb-6">
      <div>
        {/* text-xl: texto de tamaño extra grande; font-bold: negrita. */}
        <h1 className="text-xl font-bold">Lista de tareas</h1>
        {/* text-sm: texto pequeño; text-zinc-400: color gris zinc. */}
        <p className="text-sm text-zinc-400">
          Organiza las tareas de tu jornada
        </p>
      </div>
    </div>
  );
}
