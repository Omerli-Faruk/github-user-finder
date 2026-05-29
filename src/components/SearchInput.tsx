interface SearchInputProps {
    onSearch: (username: string) => void;
}
export default function SearchInput({onSearch}:SearchInputProps) {

    const handleFormAction = (formData: FormData) => {
        const username = formData.get("username") as string;

        if (username?.trim()) {
            onSearch(username);
        }
    };

    return (
        <form action={handleFormAction} className="flex flex-row items-center justify-center">
            <input
                name="username"
                type="text"
                placeholder="Github Username..."
                className="bg-slate-800 text-white px-4 py-2 rounded-lg border border-slate-700 w-full focus:outline-none focus:border-indigo-500"
            />
            <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg transition-colors font-medium">
                Search
            </button>
        </form>
    );
}
