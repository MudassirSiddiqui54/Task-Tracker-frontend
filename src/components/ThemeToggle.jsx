import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

function ThemeToggle() {
	const { dark, setDark } = useTheme();

	return (
		<button
			onClick={() => setDark(!dark)}
			className="neo-button text-lg p-3 min-w-12 h-12 flex items-center justify-center"
		>
			{dark ? <Sun size={20} /> : <Moon size={20} />}
		</button>
	);
}

export default ThemeToggle;
