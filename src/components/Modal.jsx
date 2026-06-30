import { X } from "lucide-react";
import { useModal } from "../context/ModalContext";

function Modal({ children, title }) {
	const { isOpen, closeModal, taskToEdit } = useModal();

	if (!isOpen) return null;

	const displayTitle = taskToEdit ? `Edit Task: ${taskToEdit.title}` : title;

	return (
		<div className="modal-overlay" onClick={closeModal}>
			<div className="modal-content" onClick={(e) => e.stopPropagation()}>
				<div className="neo-header flex items-center justify-between sticky top-0 z-10">
					<h2 className="text-2xl font-bold">{displayTitle}</h2>
					<button
						onClick={closeModal}
						className="neo-button p-2 min-w-10 h-10 flex items-center justify-center hover:scale-110"
						title="Close modal"
					>
						<X size={20} />
					</button>
				</div>
				<div className="p-6">{children}</div>
			</div>
		</div>
	);
}

export default Modal;
