import axios from "axios";

const GITHUB_API = "https://api.github.com";

export const getRepositoryDetails = async (owner , repo) => {
    const response = await axios.get(
        `${GITHUB_API}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
        {
            headers: {
                Accept: "application/vnd.github+json",
                "X-GitHub-Api-Version": "2022-11-28"
            },
            timeout: 10000,
            maxRedirects: 5
        }
    );
    return response.data;
}

export const getRepositoryTree = async(owner, repo, branch) => {
    const response = await axios.get(
        `${GITHUB_API}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/git/trees/${encodeURIComponent(branch)}`,
        {
            params: {
                recursive: 1
            },
            headers: {
                Accept: "application/vnd.github+json",
                "X-GitHub-Api-Version": "2022-11-28"
            },
            timeout :20000,
            maxRedirects:5
        }
    );
    return response.data;
}

export const getRepositoryFileContent = async (owner, repo, filePath, branch) => {
    const encodedPath = filePath.split("/").map(segment => encodeURIComponent(segment)).join("/");

    const response = await axios.get(
        `${GITHUB_API}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${encodedPath}`,
        {
            params: {
                ref: branch
            },
            headers: {
                Accept: "application/vnd.github+json",
                "X-GitHub-Api-Version": "2022-11-28"
            },
            timeout: 15000,
            maxRedirects: 5
        }
    );
    return response.data;
}