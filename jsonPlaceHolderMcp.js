const { McpServer, ResourceTemplate } = require("@modelcontextprotocol/sdk/server/mcp.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const { z } = require("zod");

// Create an MCP server
const server = new McpServer({
  name: "demo-server",
  version: "1.0.0",
  port:3003
});

// Add an addition tool
server.tool("getUserData", {
  description: "Fetch user data from JSONPlaceholder by userId",
  inputSchema: {
    type: "object",
    properties: {
      userId: {
        type: "integer",
        description: "The ID of the user to fetch",
      },
    },
    required: ["userId"],
  },
  outputSchema: {
    type: "object",
    description: "The full user data object",
  },
}, async (input) => {
  const { userId } = input;
  const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch user ${userId}: ${response.statusText}`);
  }
  const userData = await response.json();
  return userData;
});


// Start receiving messages on stdin and sending messages on stdout
const transport = new StdioServerTransport();
  
 server.connect(transport);
