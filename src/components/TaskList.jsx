import { useTasks } from "../context/TaskContext";
import TaskCard from "./TaskCard";
import EmptyState from "./EmptyState";
import { Clock, CheckCircle, Loader, Trash2 } from "lucide-react";
import { memo } from "react";

const TaskList = memo(function TaskList({ status }) {
	const { tasks, loading, clearCompleted } = useTasks();
	const filteredTasks = tasks.filter((task) => task.status === status);
	console.log(`[TaskList] Status: ${status}, All tasks:`, tasks);
	console.log(
		`[TaskList] Filtered tasks for status "${status}":`,
		filteredTasks,
	);
	const statusIcon = status === "Pending" ? Clock : CheckCircle;
	const StatusIcon = statusIcon;
	const statusColor =
		status === "Pending" ? "dark:text-pink-400" : "dark:text-lime-400";

	if (loading) {
		return (
			<section className="neo-box">
				<div className="flex items-center justify-center py-12 gap-2">
					<Loader size={20} className="animate-spin" />
					<p className="text-lg opacity-60">Loading...</p>
				</div>
			</section>
		);
	}

	return (
		<section className="neo-box">
			<div className="flex items-center justify-between gap-2 mb-6">
				<div className="flex items-center gap-2">
					<StatusIcon size={28} className={statusColor} />
					<h2 className={`text-2xl font-bold ${statusColor}`}>
						{status} Tasks
					</h2>
				</div>
				{status === "Completed" && filteredTasks.length > 0 && (
					<button
						onClick={() => {
							if (
								confirm(
									"Delete all completed tasks? This action cannot be undone.",
								)
							) {
								clearCompleted();
							}
						}}
						className="neo-button px-3 py-1 text-xs font-semibold hover:scale-105 flex items-center gap-2 dark:border-red-400 dark:text-red-400"
						title="Delete all completed tasks"
					>
						<Trash2 size={16} />
						Clear All
					</button>
				)}
			</div>

			{filteredTasks.length === 0 ? (
				<EmptyState status={status} />
			) : (
				<div className="space-y-4">
					{filteredTasks.map((task) => (
						<TaskCard key={task._id} task={task} />
					))}
				</div>
			)}

			<div className="mt-4 text-sm opacity-60 text-right">
				{filteredTasks.length}{" "}
				{filteredTasks.length === 1 ? "task" : "tasks"}
			</div>
		</section>
	);
});

export default TaskList;
