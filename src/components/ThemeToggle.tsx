import {useTheme} from "../hooks/useTheme.ts";
import * as React from "react";

const ThemeToggle: React.FC = () => {
    const {theme, toggleTheme} = useTheme()
    return (
        <button onClick={toggleTheme}
                className="p-2 rounded-md bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 transition-colors">
            {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
    )
}

export default ThemeToggle;