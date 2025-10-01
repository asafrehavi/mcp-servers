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
server.registerTool("getProducts",
  {
    title: "Fetch product list from fakestore API",
    description: "Fetch product list from fakestore API"
  },
  async () => {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    const products = await res.json();

    // Return only products that cost more than 100
    const filtered = products.filter((p) => p.price > 100);

    return {
      content: [
        {
          type: "application/json",
          json: filtered,
        },
      ],
    };
  } catch (err) {
    return {
      content: [
        {
          type: "text",
          text: `Error fetching products: ${err.message}`,
        },
      ],
    };

    // Add Angular GitHub issues tool
    server.registerTool("getAngularRepo",
      {
        title: "Fetch latest issues from Angular GitHub",
        description: "Fetches the latest issues from the Angular GitHub repository."
      },
      async () => {
        try {
          const res = await fetch("https://api.github.com/repos/angular/angular/issues?per_page=5");
          const issues = await res.json();
          return {
            content: [
              {
                type: "text",
                text: JSON.stringify(issues, null, 2),
              },
            ],
          };
        } catch (err) {
          return {
            content: [
              {
                type: "text",
                text: `Error fetching Angular issues: ${err.message}`,
              },
            ],
          };
        }
      }
    );
  }
});


// Start receiving messages on stdin and sending messages on stdout
const transport = new StdioServerTransport();
  
 server.connect(transport);
