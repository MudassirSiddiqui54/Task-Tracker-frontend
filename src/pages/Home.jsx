import { useState } from "react";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import TaskList from "../components/TaskList";
import ThemeToggle from "../components/ThemeToggle";
import AddTaskButton from "../components/AddTaskButton";
import Modal from "../components/Modal";
import TaskForm from "../components/TaskForm";
import { ModalProvider } from "../context/ModalContext";

function Home() {
	return (
		<ModalProvider>
			<main className="min-h-screen bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white">
				<Header />

				<div className="max-w-6xl mx-auto px-4 py-8">
					<div className="mb-8">
						<SearchBar />
					</div>

					<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
						<TaskList status="Pending" />
						<TaskList status="Completed" />
					</div>
				</div>

				{/* Floating Action Buttons - Bottom Right */}
				<div className="fixed bottom-8 right-8 flex flex-col gap-4 items-center">
					<ThemeToggle />
					<AddTaskButton />
				</div>

				{/* Task Form Modal */}
				<Modal title="Create New Task">
					<TaskForm />
				</Modal>
			</main>
		</ModalProvider>
	);
}

export default Home;
