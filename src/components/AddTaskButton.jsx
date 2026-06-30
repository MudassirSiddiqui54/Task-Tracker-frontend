import { Plus } from "lucide-react";
import { useModal } from "../context/ModalContext";

function AddTaskButton() {
	const { openModal } = useModal();

	return (
		<button
			onClick={openModal}
			className="neo-button p-4 min-w-14 h-14 flex items-center justify-center hover:scale-110 rounded-full shadow-lg dark:shadow-neon-cyan"
			title="Add new task"
		>
			<Plus size={24} />
		</button>
	);
}

export default AddTaskButton;
