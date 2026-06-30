import { useState, useEffect } from "react";
import { useTasks } from "../context/TaskContext";
import { useModal } from "../context/ModalContext";
import { Check, X, FileText, List, Flag, Calendar } from "lucide-react";

function TaskForm() {
	const { addTask, editTask } = useTasks();
	const { closeModal, taskToEdit } = useModal();

	const [form, setForm] = useState({
		title: "",
		description: "",
		priority: "Medium",
		dueDate: "",
	});

	useEffect(() => {
		if (taskToEdit) {
			setForm({
				title: taskToEdit.title,
				description: taskToEdit.description || "",
				priority: taskToEdit.priority || "Medium",
				dueDate: taskToEdit.dueDate
					? new Date(taskToEdit.dueDate).toISOString().split("T")[0]
					: "",
			});
		} else {
			setForm({
				title: "",
				description: "",
				priority: "Medium",
				dueDate: "",
			});
		}
	}, [taskToEdit]);

	const handleChange = (e) => {
		setForm({
			...form,
			[e.target.name]: e.target.value,
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		try {
			if (taskToEdit) {
				// Edit mode
				await editTask(taskToEdit._id, form);
			} else {
				// Create mode
				await addTask(form);
			}

			setForm({
				title: "",
				description: "",
				priority: "Medium",
				dueDate: "",
			});

			closeModal();
		} catch (err) {
			console.error("Error:", err);
			const actionName = taskToEdit ? "updating" : "creating";
			alert(
				`Failed to ${actionName} task: ` +
					(err.response?.data?.errors?.[0]?.msg || err.message),
			);
		}
	};

	return (
		<form onSubmit={handleSubmit} className="space-y-5">
			<div>
				<label className="flex items-center gap-2 text-sm font-semibold mb-2 opacity-80">
					<FileText size={18} />
					Task Title
				</label>
				<input
					name="title"
					value={form.title}
					onChange={handleChange}
					placeholder="Enter task title..."
					className="neo-input w-full"
					required
				/>
			</div>

			<div>
				<label className="flex items-center gap-2 text-sm font-semibold mb-2 opacity-80">
					<List size={18} />
					Description
				</label>
				<textarea
					name="description"
					value={form.description}
					onChange={handleChange}
					placeholder="Add task details..."
					className="neo-input w-full min-h-28 resize-none"
					rows="4"
				/>
			</div>

			<div className="grid grid-cols-2 gap-4">
				<div>
					<label className="flex items-center gap-2 text-sm font-semibold mb-2 opacity-80">
						<Flag size={18} />
						Priority
					</label>
					<select
						name="priority"
						value={form.priority}
						onChange={handleChange}
						className="neo-select w-full"
					>
						<option>Low</option>
						<option>Medium</option>
						<option>High</option>
					</select>
				</div>

				<div>
					<label className="flex items-center gap-2 text-sm font-semibold mb-2 opacity-80">
						<Calendar size={18} />
						Due Date
					</label>
					<input
						type="date"
						name="dueDate"
						value={form.dueDate}
						min={new Date().toISOString().split("T")[0]}
						onChange={handleChange}
						className="neo-input w-full"
						required
					/>
				</div>
			</div>

			<div className="flex gap-3 pt-6 border-t border-zinc-200 dark:border-zinc-700">
				<button
					type="submit"
					className="neo-button flex-1 flex items-center justify-center gap-2 font-semibold"
				>
					<Check size={20} /> {taskToEdit ? "Update Task" : "Create Task"}
				</button>
				<button
					type="button"
					onClick={() => {
						setForm({
							title: "",
							description: "",
							priority: "Medium",
							dueDate: "",
						});
						closeModal();
					}}
					className="neo-button flex items-center justify-center gap-2 px-6"
				>
					<X size={20} /> Cancel
				</button>
			</div>
		</form>
	);
}

export default TaskForm;
