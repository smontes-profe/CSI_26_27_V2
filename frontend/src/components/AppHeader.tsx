import { useEffect, useState } from "react";

type ThemeMode = "dark" | "light" | "auto";

// h-11 y w-11 dan tamaño al botón; rounded-lg y border definen la caja.
// dark: adapta los colores; aria-pressed: destaca el modo seleccionado.
// hover: cambia el fondo al pasar el puntero; focus-visible: marca el foco con teclado.
const themeButtonStyles =
  "flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-300 " +
  "bg-white text-zinc-700 hover:bg-zinc-100 " +
  "dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 " +
  "aria-pressed:border-cyan-700 aria-pressed:bg-cyan-100 aria-pressed:text-cyan-900 " +
  "dark:aria-pressed:border-cyan-400 dark:aria-pressed:bg-cyan-900 dark:aria-pressed:text-white " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:focus-visible:outline-cyan-300";

export function AppHeader() {
  const [themeMode, setThemeMode] = useState<ThemeMode>("dark");

  useEffect(() => {
    if (themeMode !== "auto") {
      document.documentElement.classList.toggle("dark", themeMode === "dark");
      return;
    }

    let timer: number;

    function updateAutomaticTheme() {
      const now = new Date();
      const hour = now.getHours();
      const isDark = hour >= 20 || hour < 8;

      document.documentElement.classList.toggle("dark", isDark);

      // Programamos el siguiente cambio para las 08:00 o las 20:00 locales.
      const nextChange = new Date(now);
      if (hour >= 20) {
        nextChange.setDate(nextChange.getDate() + 1);
      }
      nextChange.setHours(isDark ? 8 : 20, 0, 0, 0);

      window.clearTimeout(timer);
      timer = window.setTimeout(updateAutomaticTheme, nextChange.getTime() - now.getTime());
    }

    function handleVisibilityChange() {
      if (document.visibilityState === "visible") {
        updateAutomaticTheme();
      }
    }

    updateAutomaticTheme();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [themeMode]);

  return (
    // flex-col organiza la cabecera en móvil; sm:flex-row la coloca en fila desde 640 px.
    // items-start y sm:items-center alinean los elementos; sm:justify-between los separa.
    // gap-4 añade separación y mb-6 deja margen debajo de la cabecera.
    <header className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
      <div>
        {/* text-xl: texto de tamaño extra grande; font-bold: negrita. */}
        <h1 className="text-xl font-bold">Lista de tareas</h1>
        {/* text-sm: texto pequeño; dark: cambia el gris para que sea legible en ambos temas. */}
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Organiza las tareas de tu jornada
        </p>
      </div>

      {/* flex y gap-2 colocan los tres botones en fila con separación. */}
      <div className="flex gap-2" role="group" aria-label="Modo de color">
        <button
          type="button"
          className={themeButtonStyles}
          aria-label="Modo oscuro"
          aria-pressed={themeMode === "dark"}
          title="Modo oscuro"
          onClick={() => setThemeMode("dark")}
        >
          {/* h-5 y w-5 dan tamaño al icono; aria-hidden evita que se lea dos veces. */}
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
          </svg>
        </button>
        <button
          type="button"
          className={themeButtonStyles}
          aria-label="Modo claro"
          aria-pressed={themeMode === "light"}
          title="Modo claro"
          onClick={() => setThemeMode("light")}
        >
          {/* h-5 y w-5 dan tamaño al icono. */}
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path strokeLinecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </svg>
        </button>
        <button
          type="button"
          className={themeButtonStyles}
          aria-label="Modo automático"
          aria-pressed={themeMode === "auto"}
          title="Modo automático (oscuro de 20:00 a 08:00)"
          onClick={() => setThemeMode("auto")}
        >
          {/* h-5 y w-5 dan tamaño al icono. */}
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
          </svg>
        </button>
      </div>
    </header>
  );
}
