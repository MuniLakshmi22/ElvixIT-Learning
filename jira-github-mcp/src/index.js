import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

import {
  getJiraProjects,
  getJiraIssues,
} from "./jira.js";

import {
  getGitHubRepositories,
  getGitHubIssues,
} from "./github.js";

const server = new McpServer({
  name: "jira-github-mcp",
  version: "1.0.0",
});

// --------------------------------------------------
// TOOL 1: Get Jira Projects
// --------------------------------------------------

server.tool(
  "list_jira_projects",
  "List all Jira projects available to the authenticated user",
  {},
  async () => {
    const projects = await getJiraProjects();

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(projects, null, 2),
        },
      ],
    };
  }
);

// --------------------------------------------------
// TOOL 2: Get Jira Issues
// --------------------------------------------------

server.tool(
  "get_jira_issues",
  "Get issues from a Jira project",
  {
    projectKey: z
      .string()
      .describe("Jira project key, for example KAN"),
  },
  async ({ projectKey }) => {
    const issues = await getJiraIssues(projectKey);

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(issues, null, 2),
        },
      ],
    };
  }
);

// --------------------------------------------------
// TOOL 3: Get GitHub Repositories
// --------------------------------------------------

server.tool(
  "list_github_repositories",
  "List GitHub repositories available to the authenticated user",
  {},
  async () => {
    const repositories = await getGitHubRepositories();

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(repositories, null, 2),
        },
      ],
    };
  }
);

// --------------------------------------------------
// TOOL 4: Get GitHub Issues
// --------------------------------------------------

server.tool(
  "get_github_issues",
  "Get open issues from a GitHub repository",
  {
    owner: z
      .string()
      .describe("GitHub repository owner"),
    repo: z
      .string()
      .describe("GitHub repository name"),
  },
  async ({ owner, repo }) => {
    const issues = await getGitHubIssues(owner, repo);

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(issues, null, 2),
        },
      ],
    };
  }
);

// --------------------------------------------------
// Start MCP Server
// --------------------------------------------------

const transport = new StdioServerTransport();

await server.connect(transport);