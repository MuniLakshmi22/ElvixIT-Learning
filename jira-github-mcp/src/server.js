import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";

import {
  getJiraProjects,
  getJiraIssues,
} from "./jira.js";

import {
  getGitHubRepositories,
  getGitHubIssues,
} from "./github.js";

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

// --------------------------------------------------
// CREATE MCP SERVER
// --------------------------------------------------

function createMcpServer() {
  const server = new McpServer({
    name: "jira-github-mcp",
    version: "1.0.0",
  });

  // ------------------------------------------------
  // JIRA PROJECTS
  // ------------------------------------------------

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

  // ------------------------------------------------
  // JIRA ISSUES
  // ------------------------------------------------

  server.tool(
    "get_jira_issues",
    "Get issues from a Jira project",
    {
      projectKey: z
        .string()
        .describe("Jira project key such as KAN or SAM1"),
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

  // ------------------------------------------------
  // GITHUB REPOSITORIES
  // ------------------------------------------------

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

  // ------------------------------------------------
  // GITHUB ISSUES
  // ------------------------------------------------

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

  return server;
}

// --------------------------------------------------
// MCP HTTP ENDPOINT
// --------------------------------------------------

app.post("/mcp", async (req, res) => {
  try {
    const server = createMcpServer();

    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: true,
    });

    res.on("close", () => {
      transport.close();
      server.close();
    });

    await server.connect(transport);

    await transport.handleRequest(
      req,
      res,
      req.body
    );

  } catch (error) {
    console.error("MCP request error:", error);

    if (!res.headersSent) {
      res.status(500).json({
        error: "Internal MCP server error",
      });
    }
  }
});

// --------------------------------------------------
// BASIC HEALTH CHECK
// --------------------------------------------------

app.get("/", (req, res) => {
  res.json({
    name: "jira-github-mcp",
    status: "running",
    endpoint: "/mcp",
  });
});

// --------------------------------------------------
// START SERVER
// --------------------------------------------------

app.listen(PORT, () => {
  console.log("");
  console.log("=================================");
  console.log(" Jira + GitHub MCP Server");
  console.log("=================================");
  console.log(`Server: http://localhost:${PORT}`);
  console.log(`MCP:    http://localhost:${PORT}/mcp`);
  console.log("=================================");
  console.log("");
});
