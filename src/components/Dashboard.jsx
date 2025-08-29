import { useEffect, useState, useMemo } from "react";

export default function Dashboard({ user }) {
  const [greeting, setGreeting] = useState("");
  const [pendingTasks, setPendingTasks] = useState(0);
  const [totalTasks, setTotalTasks] = useState(0);
  const [completedTasks, setCompletedTasks] = useState(0); 
  const [personalTasks, setPersonalTasks] = useState({
    pending: 0,
    total: 0,
    completed: 0, 
  });

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting("Buenos días");
    } else if (hour < 18) {
      setGreeting("Buenas tardes");
    } else {
      setGreeting("Buenas noches");
    }
  }, []);

  const storageKey = useMemo(
    () => `Todos_${user?.usuario || "anon"}`,
    [user]
  );

  const calcularTareas = () => {
    let globalPending = 0;
    let globalTotal = 0;
    let globalCompleted = 0;

    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith("Todos_")) {
        const tasks = JSON.parse(localStorage.getItem(key) || "[]");
        const pending = tasks.filter((t) => !t.done).length;
        const completed = tasks.filter((t) => t.done).length;

        globalTotal += tasks.length;
        globalPending += pending;
        globalCompleted += completed;

        if (key === storageKey) {
          setPersonalTasks({
            total: tasks.length,
            pending: pending,
            completed: completed,
          });
        }
      }
    }

    setTotalTasks(globalTotal);
    setPendingTasks(globalPending);
    setCompletedTasks(globalCompleted);
  };

  useEffect(() => {
    calcularTareas();

    const handleUpdate = () => calcularTareas();

    window.addEventListener("localStorageUpdated", handleUpdate);

    return () => {
      window.removeEventListener("localStorageUpdated", handleUpdate);
    };
  }, [user, storageKey]);


  return (
    <div className="flex flex-col items-center justify-center p-8 min-h-screen transition-colors 
      bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-gray-100">

      <div className="w-full max-w-lg bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 space-y-4">
        <h1 className="text-2xl font-bold text-center">
          {greeting}, <span className="text-blue-600 dark:text-blue-400">{user?.usuario}</span>
        </h1>

        {user?.usuario === "admin" ? (
          <>
            <p className="text-lg text-center">Estadísticas globales</p>
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-xl text-center">
                <h2 className="text-xl font-bold">{pendingTasks}</h2>
                <p>Pendientes</p>
              </div>
              <div className="bg-green-100 dark:bg-green-900 p-4 rounded-xl text-center">
                <h2 className="text-xl font-bold">{totalTasks}</h2>
                <p>Total</p>
              </div>
              <div className="bg-purple-100 dark:bg-purple-900 p-4 rounded-xl text-center">
                <h2 className="text-xl font-bold">{completedTasks}</h2>
                <p>Completadas</p>
              </div>
            </div>
          </>
        ) : (
          <>
            <p className="text-lg text-center">Tu resumen personal</p>
              <div className="bg-purple-100 dark:bg-purple-900 p-4 rounded-xl text-center">
                <h2 className="text-xl font-bold">{personalTasks.pending}</h2>
                <p>Pendientes</p>
              </div>
              <div className="bg-yellow-100 dark:bg-yellow-900 p-4 rounded-xl text-center">
                <h2 className="text-xl font-bold">{personalTasks.total}</h2>
                <p>Total</p>
              </div>
              <div className="bg-green-100 dark:bg-green-900 p-4 rounded-xl text-center">
                <h2 className="text-xl font-bold">{personalTasks.completed}</h2>
                <p>Completadas</p>
              </div>
          </>
        )}
      </div>
    </div>
  );
}
