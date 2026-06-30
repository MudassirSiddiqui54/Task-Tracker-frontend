import { CheckCircle, ListTodo } from "lucide-react";

function Header() {
	return (
		<header className="neo-header sticky top-0 z-40 mb-8">
			<div className="max-w-6xl mx-auto px-4 py-6">
				<div className="flex items-center justify-between">
					<div className="flex items-center gap-3">
						<CheckCircle size={32} className="dark:text-cyan-400" />
						<div>
							<h1 className="text-4xl font-bold mb-2">
								Task Tracker
							</h1>
							<p className="text-sm opacity-70 dark:opacity-60">
								Manage your daily tasks efficiently
							</p>
						</div>
					</div>
					<div className="text-4xl opacity-20 dark:opacity-40">
						<ListTodo size={40} />
					</div>
				</div>
			</div>
		</header>
	);
}

export default Header;
