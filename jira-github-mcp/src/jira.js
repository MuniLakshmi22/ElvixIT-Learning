import axios from "axios";
import "dotenv/config";

const jira = axios.create({
  baseURL: `${process.env.JIRA_URL}/rest/api/3`,
  auth: {
    username: process.env.JIRA_EMAIL,
    password: process.env.JIRA_API_TOKEN,
  },
  headers: {
    Accept: "application/json",
  },
});

export async function getJiraProjects() {
  try {
    const response = await jira.get("/project");

    return response.data.map((project) => ({
      id: project.id,
      key: project.key,
      name: project.name,
      projectType: project.projectTypeKey,
      url: `${process.env.JIRA_URL}/browse/${project.key}`,
    }));
  } catch (error) {
    console.error(
      "Jira error:",
      error.response?.data || error.message
    );

    throw new Error("Unable to fetch Jira projects");
  }
}

export async function getJiraIssues(projectKey) {
  try {
    const response = await jira.get("/search/jql", {
      params: {
        jql: `project = ${projectKey} ORDER BY created DESC`,
        maxResults: 50,
        fields: "summary,description,status,issuetype,assignee,priority",
      },
    });

    return response.data.issues;
  } catch (error) {
    console.error(
      "Jira issue error:",
      error.response?.data || error.message
    );

    throw new Error(`Unable to fetch issues for ${projectKey}`);
  }
}