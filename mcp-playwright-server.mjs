// mcp-playwright-server.mjs
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { chromium } from "playwright";
import * as z from "zod/v4";

const mcpServer = new McpServer({
  name: "playwright-server",
  version: "1.0.0"
});

let browser;
let page;

mcpServer.registerTool(
  "open_browser",
  {
    description: "Open a browser window",
    inputSchema: z.object({}).describe("No input required"),
  },
  async () => {
    browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    page = await context.newPage();
    return { status: "Browser launched" };
  }
);

mcpServer.registerTool(
  "navigate",
  {
    description: "Navigate the browser to a URL",
    inputSchema: z.object({ url: z.string().url() }),
  },
  async ({ url }) => {
    if (!page) {
      throw new Error("Browser is not open. Call open_browser first.");
    }
    await page.goto(url);
    return { status: `Navigated to ${url}` };
  }
);

mcpServer.registerTool(
  "click",
  {
    description: "Click a page element by selector",
    inputSchema: z.object({ selector: z.string() }),
  },
  async ({ selector }) => {
    if (!page) {
      throw new Error("Browser is not open. Call open_browser first.");
    }
    await page.click(selector);
    return { status: `Clicked ${selector}` };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await mcpServer.connect(transport);
  console.log("MCP Playwright server is running...");
}

main().catch(error => {
  console.error("Server error:", error);
  process.exit(1);
});