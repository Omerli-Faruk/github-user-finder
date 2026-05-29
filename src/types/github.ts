export interface GitHubUser {
    avatar_url: string;
    name: string | null;
    login: string;
    bio: string | null;
    public_repos: number;
    followers: number;
    following: number;
    html_url: string;
}
