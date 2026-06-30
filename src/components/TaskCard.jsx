import { useTasks } from "../context/TaskContext";
import { memo } from "react";
import { useModal } from "../context/ModalContext";
import {
	Check,
	Undo2,
	Edit2,
	Trash2,
	Calendar,
	Flag,
	AlertCircle,
} from "lucide-react";

const TaskCard = memo(function TaskCard({ task }) {
	const { removeTask, toggleStatus } = useTasks();
	const { openModal } = useModal();

	const priorityConfig = {
		low: {
			icon: Flag,
			color: "dark:text-lime-400 text-lime-600",
			bg: "bg-lime-100 dark:bg-lime-900/30",
			label: "Low",
		},
		medium: {
			icon: Flag,
			color: "dark:text-yellow-400 text-yellow-600",
			bg: "bg-yellow-100 dark:bg-yellow-900/30",
			label: "Medium",
		},
		high: {
			icon: Flag,
			color: "dark:text-red-400 text-red-600",
			bg: "bg-red-100 dark:bg-red-900/30",
			label: "High",
		},
	};

	const priority =
		priorityConfig[task.priority?.toLowerCase()] || priorityConfig.medium;
	const PriorityIcon = priority.icon;

	const isCompleted = task.status === "Completed";

	// Check if task is overdue
	const dueDate = new Date(task.dueDate);
	const today = new Date();
	today.setHours(0, 0, 0, 0);
	dueDate.setHours(0, 0, 0, 0);
	const isOverdue = dueDate < today && task.status !== "Completed";
	const daysUntilDue = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
	const isDueSoon =
		daysUntilDue <= 1 && daysUntilDue >= 0 && task.status !== "Completed";

	return (
		<div className="neo-card group">
			<div className="flex items-start justify-between gap-4">
				<div className="flex-1">
					<h3
						className={`text-lg font-semibold mb-2 ${isCompleted ? "line-through opacity-60" : ""}`}
					>
						{task.title}
					</h3>

					<p className="text-sm opacity-70 dark:opacity-60 mb-4 line-clamp-2">
						{task.description || "No description"}
					</p>

					<div className="flex flex-wrap gap-2 items-center text-xs">
						{/* Priority Badge */}
						<span
							className={`flex items-center gap-1 px-3 py-1 rounded-full font-semibold ${priority.bg} ${priority.color}`}
						>
							<PriorityIcon size={14} /> {priority.label}
						</span>

						{/* Due Date Badge */}
						<span
							className={`flex items-center gap-1 px-3 py-1 rounded-full font-semibold ${
								isOverdue
									? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
									: isDueSoon
										? "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400"
										: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
							}`}
						>
							<Calendar size={14} />
							{isOverdue && <AlertCircle size={12} />}
							{new Date(task.dueDate).toLocaleDateString(
								"en-US",
								{
									month: "short",
									day: "numeric",
								},
							)}
							{isOverdue && " (Overdue)"}
						</span>

						{/* Status Badge */}
						<span
							className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
								isCompleted
									? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
									: "bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-400"
							}`}
						>
							{isCompleted ? (
								<>
									<Check size={14} /> Done
								</>
							) : (
								<>
									<Flag size={14} /> Pending
								</>
							)}
						</span>
					</div>
				</div>

				<div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
					<button
						onClick={() =>
							toggleStatus(
								task._id,
								task.status === "Pending"
									? "Completed"
									: "Pending",
							)
						}
						className="neo-button p-2 min-w-10 h-10 flex items-center justify-center hover:scale-110"
						title={
							isCompleted
								? "Mark as pending"
								: "Mark as completed"
						}
					>
						{isCompleted ? (
							<Undo2 size={18} />
						) : (
							<Check size={18} />
						)}
					</button>

					<button
						onClick={() => openModal(task)}
						className="neo-button p-2 min-w-10 h-10 flex items-center justify-center hover:scale-110"
						title="Edit task"
					>
						<Edit2 size={18} />
					</button>

					<button
						onClick={() => removeTask(task._id)}
						className="neo-button p-2 min-w-10 h-10 flex items-center justify-center hover:scale-110 dark:border-red-400 dark:text-red-400"
						title="Delete task"
					>
						<Trash2 size={18} />
					</button>
				</div>
			</div>
		</div>
	);
});

export default TaskCard;
