import { useEffect, useState, useMemo } from "react";

export default function ToDo({ user }) {
  const storageKey = useMemo(
    () => (user && user.usuario ? `Todos_${user.usuario}` : "Todos_anon"),
    [user]
  );

  const filtroKey = useMemo(
    () => (user && user.usuario ? `Filtro_${user.usuario}` : "Filtro_anon"),
    [user]
  );

  const [items, setItems] = useState(() => {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return saved;
  });

  const [texto, setTexto] = useState("");

  const [filtro, setFiltro] = useState(() => {
    return localStorage.getItem(filtroKey) || "all";
  });

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    setItems(saved);
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(items));
    window.dispatchEvent(new Event("localStorageUpdated"));

  }, [items, storageKey]);

  useEffect(() => {
    localStorage.setItem(filtroKey, filtro);
  }, [filtro, filtroKey]);

  const addToDo = (e) => {
    e.preventDefault();
    const txt = texto.trim();
    if (!txt) return;

    setItems((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text: txt, done: false },
    ]);
    setTexto("");
  };

  const toggleToDo = (id) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, done: !it.done } : it))
    );
  };

  const removeToDo = (id) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const clearCompleted = () => {
    setItems((prev) => prev.filter((it) => !it.done));
  };

  const saveEdit = (id) => {
    const newText = editText.trim();
    if (!newText) {
      setEditId(null);
      setEditText("");
      return;
    }

    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, text: newText } : it))
    );

    setEditId(null);
    setEditText("");
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditText("");
  };

  const filteredItems = items.filter((item) => {
    if (filtro === "pending") return !item.done;
    if (filtro === "done") return item.done;
    return true;
  });

  return (
    <div className="todo-container">
      <h2>Mis tareas ({user.usuario})</h2>

      <form onSubmit={addToDo} style={{ display: "flex", gap: "0.5rem" }}>
        <input
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Nueva tarea"
        />
        <button type="submit">Agregar</button>
      </form>

      <div style={{ margin: "1rem 0", display: "flex", gap: "0.5rem" }}>
        <button
          onClick={() => setFiltro("all")}
          style={{ fontWeight: filtro === "all" ? "bold" : "normal" }}
        >
          Todos
        </button>
        <button
          onClick={() => setFiltro("pending")}
          style={{ fontWeight: filtro === "pending" ? "bold" : "normal" }}
        >
          Pendientes
        </button>
        <button
          onClick={() => setFiltro("done")}
          style={{ fontWeight: filtro === "done" ? "bold" : "normal" }}
        >
          Completados
        </button>
      </div>

      <ul className="lista-tarea">
        {filteredItems.length === 0 && <li>No hay tareas</li>}
        {filteredItems.map((item) => (
          <li key={item.id}>
            <input
              type="checkbox"
              checked={item.done}
              onChange={() => toggleToDo(item.id)}
            />

            {editId === item.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") saveEdit(item.id);
                    if (e.key === "Escape") cancelEdit();
                  }}
                  autoFocus
                />
                <button onClick={() => saveEdit(item.id)}>Guardar</button>
                <button onClick={cancelEdit}>Cancelar</button>
              </>
            ) : (
              <>
                <span
                  className={item.done ? "done" : ""}
                  onDoubleClick={() => {
                    setEditId(item.id);
                    setEditText(item.text);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  {item.text}
                </span>
                <button
                  onClick={() => {
                    setEditId(item.id);
                    setEditText(item.text);
                  }}
                >
                  Editar
                </button>
                <button onClick={() => removeToDo(item.id)}>🗑</button>
              </>
            )}
          </li>
        ))}
      </ul>

      {items.length > 0 && (
        <button onClick={clearCompleted}>Borrar completadas</button>
      )}
    </div>
  );
}
