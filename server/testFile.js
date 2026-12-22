
import { getRepositoryFileContent } from "./src/services/githubService.js";

const test = async () => {
  try {
    const response = await getRepositoryFileContent(
  "react",
  "react",
  "packages/react/index.js",
  "main"
);

    console.log("File name:", response.name);
    console.log("File path:", response.path);
    console.log("File type:", response.type);
    console.log("Encoding:", response.encoding);

    const sourceCode = Buffer.from(
      response.content,
      "base64"
    ).toString("utf-8");

    console.log("\nDecoded source code:\n");
    console.log(sourceCode);
  } catch (error) {
    console.log("Error:", error.response?.data || error.message);
  }
};

test();
