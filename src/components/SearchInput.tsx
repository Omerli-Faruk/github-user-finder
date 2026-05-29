import {useState} from "react";

interface SearchInputProps {
    onSearch: (username: string) => void;
}
export default function SearchInput({onSearch}:SearchInputProps) {
    const [query, setQuery] = useState('')

    const handleSearch = () => {
        onSearch(query)
    }

    return (
        <div className="flex flex-row items-center justify-center">
            <input onChange={(e) => setQuery(e.target.value)} type={"text"} value={query} placeholder="Github Username..." className="bg-slate-800 text-white px-4 py-2 rounded-lg border border-slate-700 w-full focus:outline-none focus:border-indigo-500"/>
            <button onClick={handleSearch} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg transition-colors font-medium">Search</button>
        </div>
    );
}
