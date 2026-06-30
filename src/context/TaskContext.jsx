import {
	createContext,
	useContext,
	useEffect,
	useState,
	useCallback,
} from "react";

import * as taskApi from "../api/taskApi";

const TaskContext = createContext();

export function TaskProvider({ children }) {
	const [tasks, setTasks] = useState([]);

	const [loading, setLoading] = useState(false);

	const [error, setError] = useState(null);

	// -------------------------

	const fetchTasks = useCallback(async (params = {}) => {
		try {
			setLoading(true);
			const data = await taskApi.getTasks(params);
			console.log("[TaskContext] Fetched tasks:", data);
			setTasks(data);
		} catch (err) {
			const errorMsg = err.response?.data?.message || err.message;
			console.error("[TaskContext] Error fetching tasks:", errorMsg);
			setError(errorMsg);
		} finally {
			setLoading(false);
		}
	}, []);

	// -------------------------

	const addTask = useCallback(async (task) => {
		try {
			console.log("[TaskContext] Creating task:", task);
			const created = await taskApi.createTask(task);
			console.log("[TaskContext] Task created successfully:", created);
			setTasks((prev) => [...prev, created]);
		} catch (err) {
			const errorMsg = err.response?.data?.message || err.message;
			console.error(
				"[TaskContext] Error adding task:",
				errorMsg,
				err.response?.data,
			);
			throw err;
		}
	}, []);

	// -------------------------

	const editTask = useCallback(async (id, task) => {
		const updated = await taskApi.updateTask(id, task);

		setTasks((prev) =>
			prev.map((t) => (t._id === updated._id ? updated : t)),
		);
	}, []);

	// -------------------------

	const toggleStatus = useCallback(async (id, status) => {
		const updated = await taskApi.updateTaskStatus(id, status);

		setTasks((prev) =>
			prev.map((t) => (t._id === updated.task._id ? updated.task : t)),
		);
	}, []);

	// -------------------------

	const removeTask = useCallback(async (id) => {
		await taskApi.deleteTask(id);

		setTasks((prev) => prev.filter((task) => task._id !== id));
	}, []);

	// -------------------------

	const clearCompleted = useCallback(async () => {
		await taskApi.deleteCompletedTasks();

		setTasks((prev) => prev.filter((task) => task.status !== "Completed"));
	}, []);

	// -------------------------

	useEffect(() => {
		fetchTasks();
	}, [fetchTasks]);

	// -------------------------

	return (
		<TaskContext.Provider
			value={{
				tasks,

				loading,

				error,

				fetchTasks,

				addTask,

				editTask,

				toggleStatus,

				removeTask,

				clearCompleted,
			}}
		>
			{children}
		</TaskContext.Provider>
	);
}

export const useTasks = () => useContext(TaskContext);
