import { createContext, useContext, useState } from "react";

const ModalContext = createContext();

export function ModalProvider({ children }) {
	const [isOpen, setIsOpen] = useState(false);
	const [taskToEdit, setTaskToEdit] = useState(null);

	const openModal = (task = null) => {
		setTaskToEdit(task);
		setIsOpen(true);
	};

	const closeModal = () => {
		setTaskToEdit(null);
		setIsOpen(false);
	};

	return (
		<ModalContext.Provider
			value={{ isOpen, openModal, closeModal, taskToEdit }}
		>
			{children}
		</ModalContext.Provider>
	);
}

export const useModal = () => useContext(ModalContext);
