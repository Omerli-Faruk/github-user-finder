import {useState} from "react";
import Loader from "./components/Loader"
import UserCard from "./components/UserCard"
import SearchInput from "./components/SearchInput"
import type {GitHubUser} from "./types/github";
import ThemeToggle from "./components/ThemeToggle.tsx";

interface repo {
    id: number;
    name: string;
}

export default function App() {
    const [user, setUser] = useState<GitHubUser | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [repos, setRepos] = useState<repo[]>([])


    const handleSearch = async (username: string) => {
        const url = `https://api.github.com/users/${username}`;
        const urlRepo = `https://api.github.com/users/${username}/repos?per_page=5&page=1&sort=created&direction=desc`;
        try {
            setError(null)
            setUser(null)
            setLoading(true)
            setRepos([])
            const response = await fetch(url)
            const responseRepos = await fetch(urlRepo, {
                headers: {
                    'Accept': 'application/vnd.github+json'
                }
            });
            if (!response.ok || !responseRepos.ok) {
                throw new Error(`Response Status: ${response.status}`)
            }
            const result = await response.json();
            const data = await responseRepos.json();
            setUser(result)
            setRepos(data)
            setLoading(false)
        } catch (error) {
            setLoading(false)
            setError("User not found")
            console.error(error)
        }
    }
    return (
        <div className="w-screen h-screen bg-slate-300 dark:bg-slate-700">
            <div className="flex justify-center items-center flex-col gap-y-32">
                <header>
                    <h1 className="text-xl">Github Developer Finder</h1>
                    <ThemeToggle />
                </header>
                <main className="gap-y-5 flex flex-col items-center justify-center">
                    {loading && <Loader/>}
                    {error && <p>{error}</p>}
                    {user && <UserCard user={user}/>}
                    {repos?.length > 0 ? <ul>
                        {repos.map((repo) => (
                            <li key={repo.id}>{repo.name}</li>
                        ))}
                    </ul> : null}
                    <SearchInput onSearch={handleSearch}/>
                </main>
            </div>
        </div>
    )
}
