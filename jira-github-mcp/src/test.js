import "dotenv/config";
import axios from "axios";

console.log("=================================");
console.log(" Jira + GitHub MCP API Test");
console.log("=================================\n");

// --------------------------------------------------
// CHECK ENVIRONMENT VARIABLES
// --------------------------------------------------

console.log("Checking environment variables...\n");

const requiredVariables = [
  "JIRA_URL",
  "JIRA_EMAIL",
  "JIRA_API_TOKEN",
  "GITHUB_TOKEN",
];

let missingVariable = false;

for (const variable of requiredVariables) {
  if (!process.env[variable]) {
    console.log(`❌ Missing: ${variable}`);
    missingVariable = true;
  } else {
    console.log(`✅ Found: ${variable}`);
  }
}

if (missingVariable) {
  console.log("\n❌ Please check your .env file.");
  process.exit(1);
}

console.log("\n---------------------------------");

// --------------------------------------------------
// TEST JIRA
// --------------------------------------------------

async function testJira() {
  console.log("\n🔵 Testing Jira...\n");

  try {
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

    const response = await jira.get("/project");

    console.log("✅ Jira connection successful!\n");

    if (response.data.length === 0) {
      console.log("No Jira projects were found.");
      return;
    }

    console.log("Jira Projects:\n");

    response.data.forEach((project) => {
      console.log(
        `  ${project.key} - ${project.name}`
      );
    });

  } catch (error) {
    console.log("❌ Jira connection failed!\n");

    if (error.response) {
      console.log("Status:", error.response.status);
      console.log(
        "Message:",
        error.response.data?.errorMessages ||
        error.response.data
      );
    } else {
      console.log("Error:", error.message);
    }
  }
}

// --------------------------------------------------
// TEST GITHUB
// --------------------------------------------------

async function testGitHub() {
  console.log("\n---------------------------------");
  console.log("\n🟢 Testing GitHub...\n");

  try {
    const github = axios.create({
      baseURL: "https://api.github.com",
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        "X-GitHub-Api-Version": "2022-11-28",
      },
    });

    const response = await github.get("/user/repos", {
      params: {
        per_page: 100,
        sort: "updated",
        direction: "desc",
      },
    });

    console.log("✅ GitHub connection successful!\n");

    if (response.data.length === 0) {
      console.log("No GitHub repositories were found.");
      return;
    }

    console.log("GitHub Repositories:\n");

    response.data.forEach((repo) => {
      console.log(
        `  ${repo.full_name}`
      );
    });

  } catch (error) {
    console.log("❌ GitHub connection failed!\n");

    if (error.response) {
      console.log("Status:", error.response.status);
      console.log(
        "Message:",
        error.response.data?.message ||
        error.response.data
      );
    } else {
      console.log("Error:", error.message);
    }
  }
}

// --------------------------------------------------
// RUN TESTS
// --------------------------------------------------

async function main() {
  await testJira();
  await testGitHub();

  console.log("\n=================================");
  console.log(" Test completed");
  console.log("=================================");
}

main();