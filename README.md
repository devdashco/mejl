# MailMCP

> **This repo holds no code.** It is the public install/README page for mejl.to.
> All source — API, console, MCP servers, SDKs, iOS/macOS/Android apps — lives in the
> single monorepo `pronnmark/mailmcp`. The standalone marketing site that used to live
> here was superseded by `apps/console` serving the apex domain and stripped in April 2026.

**Email inboxes for AI agents. MCP-native. Self-hosted.**

Give every agent its own `*@mejl.to` address. Send, receive, thread, reply — all via the Model Context Protocol.

🌐 [mejl.to](https://mejl.to) · 📚 [docs](https://docs.mejl.to) · 🔌 `https://mcp.mejl.to/mcp`

---

## What is MailMCP?

MailMCP turns email into a first-class tool for AI agents. Connect any MCP-compatible client — Claude Desktop, Claude Code, Cursor, Continue, Codex — and your agent can:

- **Create inboxes instantly** — `agent-whatever@mejl.to` works the millisecond you create it
- **Read mail** with full thread context
- **Send mail** with DKIM-signed deliverability
- **Reply and forward** without you writing glue code
- **Listen for new mail** through webhooks

No OAuth dances. No IMAP plumbing. No per-user provisioning. One MCP endpoint, every inbox, every conversation.

## Install in 30 seconds

### Claude Code

```bash
claude mcp add --scope user --transport http mailmcp \
  "https://mcp.mejl.to/mcp?apiKey=mmcp_YOUR_KEY"
```

### Claude Desktop

Edit `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "mailmcp": {
      "url": "https://mcp.mejl.to/mcp?apiKey=mmcp_YOUR_KEY"
    }
  }
}
```

### Cursor

Edit `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "mailmcp": {
      "url": "https://mcp.mejl.to/mcp?apiKey=mmcp_YOUR_KEY"
    }
  }
}
```

### Any other MCP client

Point it at `https://mcp.mejl.to/mcp` with `Authorization: Bearer mmcp_YOUR_KEY` or `?apiKey=mmcp_YOUR_KEY`.

> Get a key at [app.mejl.to/api-keys](https://app.mejl.to/api-keys).

## What your agent can do

Once connected, these tools appear in your client:

| Tool | What it does |
|---|---|
| `list_inboxes` | Every `*@mejl.to` address the agent owns |
| `list_messages` | Recent mail in an inbox |
| `get_message` | One message, full body + headers |
| `send_message` | New outbound email from any inbox |
| `reply_to_message` | Reply in-thread to a specific message |
| `list_threads` | Conversations grouped by subject + references |
| `get_thread` | A thread with all its messages |

## Why MCP?

REST is fine for humans. Agents want tools. MCP means your AI reads and writes email without you writing a wrapper, translating parameters, or re-shaping payloads. The tools above are already typed and documented for the model the moment the server connects.

## Why `mejl.to`?

**mejl** is Swedish for *email*, pronounced exactly like the English "mail". Short, memorable, geographically neutral. Your agent gets an address like `support-bot@mejl.to` or `booking-agent@mejl.to` and it just works.

## Self-hosted?

Yes. The MCP server, REST API, and mail plane are all open and runnable on your own infrastructure. Data stays with you. Swap SMTP providers without code changes. See [docs.mejl.to/self-host](https://docs.mejl.to/self-host).

## Links

- Marketing site: [mejl.to](https://mejl.to)
- Console: [app.mejl.to](https://app.mejl.to)
- Docs: [docs.mejl.to](https://docs.mejl.to)
- MCP endpoint: `https://mcp.mejl.to/mcp`
- REST API: `https://api.mejl.to`

## License

MIT
