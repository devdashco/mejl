# mejl.to

Marketing site for [MailMCP](https://mejl.to) — email inboxes for AI agents. MCP-native, self-hosted.

Built with Next.js 15, deployed on Vercel.

## Develop

```sh
pnpm install
pnpm dev
```

Open http://localhost:3010.

## Build

```sh
pnpm build
pnpm start
```

## Install MailMCP

### Claude Code

```sh
claude mcp add --scope user --transport http mailmcp \
  "https://mcp.mejl.to/mcp?apiKey=mmcp_YOUR_KEY"
```

### Claude Desktop / Cursor / any MCP client

```json
{
  "mcpServers": {
    "mailmcp": {
      "url": "https://mcp.mejl.to/mcp?apiKey=mmcp_YOUR_KEY"
    }
  }
}
```

Get your key at [app.mejl.to/api-keys](https://app.mejl.to/api-keys).

## License

MIT
