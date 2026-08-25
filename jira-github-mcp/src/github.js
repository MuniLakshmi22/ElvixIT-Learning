import axios from "axios";
import "dotenv/config";

const github = axios.create({
  baseURL: "https://api.github.com",
  headers: {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    "X-GitHub-Api-Version": "2022-11-28",
  },
});

export async function getGitHubRepositories() {
  try {
    const response = await github.get("/user/repos", {
      params: {
        per_page: 100,
        sort: "updated",
        direction: "desc",
      },
    });

    return response.data.map((repo) => ({
      id: repo.id,
      name: repo.name,
      fullName: repo.full_name,
      owner: repo.owner.login,
      description: repo.description,
      private: repo.private,
      defaultBranch: repo.default_branch,
      url: repo.html_url,
      updatedAt: repo.updated_at,
    }));
  } catch (error) {
    console.error(
      "GitHub error:",
      error.response?.data || error.message
    );

    throw new Error("Unable to fetch GitHub repositories");
  }
}

export async function getGitHubIssues(owner, repo) {
  try {
    const response = await github.get(
      `/repos/${owner}/${repo}/issues`,
      {
        params: {
          state: "open",
          per_page: 50,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error(
      "GitHub issue error:",
      error.response?.data || error.message
    );

    throw new Error(
      `Unable to fetch GitHub issues for ${owner}/${repo}`
    );
  }
}