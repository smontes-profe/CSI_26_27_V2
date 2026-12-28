import { useState, type FormEvent } from "react";

type TaskFormProps = {
  onAddTask: (text: string) => void;
};

export function TaskForm({ onAddTask }: TaskFormProps) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedText = text.trim();

    // La expresión acepta letras y números Unicode, incluidas las letras con tilde.
    if (!/[\p{L}\p{N}]/u.test(trimmedText)) {
      setError("Escribe al menos una letra o un número.");
      return;
    }

    onAddTask(trimmedText);
    setText("");
    setError("");
  }

  return (
    // mb-6 separa el formulario de la lista; text-left alinea su contenido.
    <form className="mb-6 text-left" aria-label="Añadir tarea" onSubmit={handleSubmit} noValidate>
      {/* block coloca la etiqueta en una línea; text-sm y font-medium dan estilo al texto.
          dark: adapta el color al tema oscuro. */}
      <label htmlFor="task-text" className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">
        Nueva tarea (obligatoria)
      </label>

      {/* mt-2 separa el campo de la etiqueta; flex-col organiza móvil y sm:flex-row
          coloca campo y botón en una fila desde 640 px; gap-3 deja espacio entre ellos. */}
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        {/* flex-1 y min-w-0 permiten ajustar el ancho; rounded-lg, border, px-4 y py-3
            definen la caja. dark: adapta los colores; aria-invalid: marca el error;
            focus-visible: muestra un contorno para el teclado. */}
        <input
          id="task-text"
          type="text"
          className="min-w-0 flex-1 rounded-lg border border-zinc-300 bg-white px-4 py-3 text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white aria-invalid:border-red-600 dark:aria-invalid:border-red-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:focus-visible:outline-cyan-300"
          value={text}
          onChange={(event) => setText(event.target.value)}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "task-text-help task-text-error" : "task-text-help"}
        />
        {/* rounded-lg, px-4 y py-3 definen la caja; hover y active indican interacción;
            focus-visible muestra el foco y dark: adapta los colores al tema oscuro. */}
        <button
          type="submit"
          className="rounded-lg bg-cyan-700 px-4 py-3 font-medium text-white hover:bg-cyan-800 active:bg-cyan-900 dark:bg-cyan-400 dark:text-zinc-950 dark:hover:bg-cyan-300 dark:active:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:focus-visible:outline-cyan-300"
        >
          Añadir tarea
        </button>
      </div>

      {/* mt-2 separa la ayuda; text-sm ajusta su tamaño y dark: cambia el gris. */}
      <p id="task-text-help" className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Escribe al menos una letra o un número.
      </p>
      {error && (
        // mt-2 separa el error; text-sm y font-medium lo destacan; dark: adapta el rojo.
        <p id="task-text-error" className="mt-2 text-sm font-medium text-red-700 dark:text-red-400" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
