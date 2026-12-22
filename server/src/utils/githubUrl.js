export const parseGitHubUrl = (input) => {
    try {
        const url = new URL(input.trim());

        if(url.protocol !== "https:" && url.protocol !== "http:"){
            return null;
        }

        if(url.hostname !== "github.com" && url.hostname !== "www.github.com"){
            return null;
        }

        const parts = url.pathname.split("/").filter(Boolean);

        if(parts.length !== 2){
            return null;
        }

        const owner = parts[0];
        let repo = parts[1];

        if(repo.endsWith(".git")){
            repo = repo.slice(0,-4);
        }

        const validName = /^[a-zA-Z0-9_.-]+$/;

        if(!validName.test(owner) || !validName.test(repo)){
            return null;
        }

        if(owner === "." || owner === ".." || repo === "." || repo === ".."){
            return null;
        }

        return {owner,repo};
    } catch(error){
        return null;
        console.log(error);
    }
};