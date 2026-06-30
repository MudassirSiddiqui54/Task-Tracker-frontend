import { useState, useEffect, useCallback } from "react";
import { Search, X } from "lucide-react";
import { useTasks } from "../context/TaskContext";

function SearchBar() {
	const [search, setSearch] = useState("");
	const { fetchTasks } = useTasks();

	useEffect(() => {
		const debounceTimer = setTimeout(() => {
			if (search.trim()) {
				fetchTasks({ search: search.trim() });
			} else {
				fetchTasks();
			}
		}, 300);

		return () => clearTimeout(debounceTimer);
	}, [search]);

	const handleClear = useCallback(() => {
		setSearch("");
		fetchTasks();
	}, [fetchTasks]);

	return (
		<div className="flex-1 relative">
			<div className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50 dark:opacity-60">
				<Search size={20} />
			</div>
			<input
				type="text"
				placeholder="Search tasks by title..."
				value={search}
				onChange={(e) => setSearch(e.target.value)}
				className="neo-input w-full pl-12 pr-10 py-3 text-sm"
			/>
			{search && (
				<button
					onClick={handleClear}
					className="absolute right-4 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100 transition-opacity"
					title="Clear search"
				>
					<X size={18} />
				</button>
			)}
		</div>
	);
}

export default SearchBar;
