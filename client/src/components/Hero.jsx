import RepoInput from './RepoInput'
function Hero(){
    return (
        <main className="hero">
            <h1> Understand your Codebase visually</h1>
            <p>
                Paste a Github repository and explore its structure, dependencies and architecture
            </p>
            <RepoInput/>
        </main>
    )
}
export default Hero