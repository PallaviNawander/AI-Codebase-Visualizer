import { parseGitHubUrl } from "../utils/githubUrl.js";
import { getRepositoryDetails, getRepositoryTree } from "../services/githubService.js";
import { getFileTypeStats, getLanguagePercentages, getLanguageStats } from "../utils/fileStats.js";

export const validateRepository = (req,res)=>{
    const {url} = req.body || {};

    if(!url || typeof url !== "string"){
        return res.status(400).json({
            success:false,
            message:"Repository URL is required"
        });
    }

    const result = parseGitHubUrl(url);

    if(!result){
        return res.status(400).json({
            success:false,
            message: "Please provide a valid GitHub repository URL"
        });
    }

    return res.status(200).json({
        success: true,
        message: "GitHub repository URL is valid",
        owner: result.owner,
        repo: result.repo
    });
};

export const analyzeRepository = async(req, res)=>{
    try {
        const {url} = req.body || {};

        if(!url || typeof url!== "string"){
            return res.status(400).json({
                success: false,
                message: "Repository URL is required"
            });
        }

        const result = parseGitHubUrl(url);

        if(!result){
            return res.status(400).json({
                success: false,
                message: "Please provide a valid GitHub repository URL"
            });
        }

        const repository = await getRepositoryDetails(
            result.owner,
            result.repo
        );

        return res.status(200).json({
            success: true,
            message: "Repository details fetched successfully!",
            repository : {
                name : repository.name,
                fullName : repository.full_name,
                description: repository.description,
                owner: repository.owner.login,
                language: repository.language,
                stars: repository.stargazers_count,
                forks: repository.forks_count,
                defaultBranch: repository.default_branch,
                url: repository.html_url,
                createdAt: repository.created_at,
                updatedAt: repository.updated_at
            }
        });
    }catch(error){
        console.error("GitHub API Error:", {
    status: error.response?.status,
    data: error.response?.data,
    message: error.message
});

        if(error.response?.status === 404){
            return res.status(404).json({
                success: false,
                message: "Repository not found or not publicly accessible"
            });
        }

        if(error.response?.status === 403 || error.response?.status === 429){
            return res.status(503).json({
                success: false,
                message: "GitHub API request timed out"
            });
        }

        return res.status(502).json({
            success: false,
            message: "Unable to fetch repository information from GitHub"
        });
    }
};

export const getRepositoryFileTree = async (req, res)=> {
    try {
        const {owner,repo} = req.body || {};

        if(!owner || !repo){
            return res.status(400).json({
                success: false,
                message: "Repository owner and name are required"
            });
        }

        const repository = await getRepositoryDetails(owner, repo);

        const tree = await getRepositoryTree(
            owner, repo, repository.default_branch
        );

        const totalFiles = tree.tree.filter(
            item => item.type === "blob"
        ).length;

        const totalFolders = tree.tree.filter(
            item => item.type === "tree"
        ).length;

        const fileTypes = getFileTypeStats(tree.tree);
        const languages = getLanguageStats(tree.tree);
        const languagePercentages = getLanguagePercentages(languages);

        return res.status(200).json({
            success: true,
            message: "Repository analyzed successfully!",
            repository: repository.full_name,
            defaultBranch: repository.default_branch,
            totalFiles,
            totalFolders,
            fileTypes,
            languages,
            languagePercentages,
            truncated: tree.truncated,
            files: tree.tree
        });
    }catch(error){
        console.error("File Tree Error:",{
            status: error.response?.status,
            data: error.response?.data,
            message: error.message
        });

        if(error.response?.status === 404){
            return res.status(404).json({
                success:false,
                message: "Repository or branch not found"
            });
        }

        return res.status(502).json({
            success: false,
            message: "Unable to fetch repository file tree"
        });
    }
};