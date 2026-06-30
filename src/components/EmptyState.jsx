import { CheckCircle, Sparkles } from "lucide-react";

function EmptyState({ status }) {
	const messages = {
		Pending: {
			icon: Sparkles,
			title: "All clear!",
			subtitle: "No pending tasks. Create one to get started!",
		},
		Completed: {
			icon: CheckCircle,
			title: "No completions yet",
			subtitle: "Mark tasks as done to see them here!",
		},
	};

	const message = messages[status] || messages["Pending"];
	const Icon = message.icon;

	return (
		<div className="flex flex-col items-center justify-center py-12 px-4">
			<Icon size={64} className="mb-4 opacity-30 dark:opacity-40" />
			<h3 className="text-2xl font-bold mb-2 dark:text-cyan-400">
				{message.title}
			</h3>
			<p className="text-center opacity-60 dark:opacity-70 max-w-md">
				{message.subtitle}
			</p>
		</div>
	);
}

export default EmptyState;
