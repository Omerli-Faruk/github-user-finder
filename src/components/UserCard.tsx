import type {GitHubUser} from '../types/github'

export default function UserCard({user} :{user: GitHubUser}) {
    return (
        <div className="w-full h-full rounded-xl bg-slate-800 text-white flex m-0 p-8 flex-col items-center justify-center dark:bg-slate-500 dark:text-black">
            <div className="flex m-2 items-center justify-center flex-row gap-x-5">
                <div className="flex gap-x-4 flex-row">
                    <img alt="avatar_url" src={user.avatar_url} width="50" height="50" className="rounded-full" />
                    <div>
                        <h2>{user.name}</h2>
                        <h4 className="opacity-50">{user.login}</h4>
                    </div>
                </div>
                <div className="flex-1">
                    <p className="text-wrap max-w-lg">
                        {user.bio}
                    </p>
                </div>
            </div>
            <div className="flex flex-row gap-x-4">
                <p>Public Repos: {user.public_repos}</p>
                <p>Followers: {user.followers}</p>
                <p>Following: {user.following}</p>
            </div>
            <div >
                <span>Link: {user.html_url}</span>
            </div>
        </div>
    );
}
