import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-24">
      <header className="mb-20">
        <div className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-primary">
          MailMCP
        </div>
        <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
          Email inboxes<br />
          for AI&nbsp;agents.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted">
          Give every agent its own <code className="font-mono text-primary">*@mejl.to</code>{' '}
          address. Send, receive, thread, reply. REST API and Model Context Protocol.
          Self-hosted, open-source, MCP-native.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="#install"
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-background hover:opacity-90"
          >
            Install the MCP
          </Link>
          <a
            href="/docs"
            className="rounded-md border border-white/15 px-4 py-2 text-sm font-medium hover:border-primary"
          >
            Read the docs
          </a>
          <a
            href="https://github.com/mailmcp"
            className="rounded-md border border-white/15 px-4 py-2 text-sm font-medium hover:border-primary"
          >
            GitHub
          </a>
        </div>
      </header>

      <section id="install" aria-labelledby="install-heading" className="mb-16 scroll-mt-8">
        <h2
          id="install-heading"
          className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted"
        >
          Install · 30 seconds
        </h2>
        <div className="space-y-4">
          <InstallCard
            label="Claude Code"
            code={`claude mcp add --scope user --transport http mailmcp \\
  "https://mcp.mejl.to/mcp?apiKey=mmcp_YOUR_KEY"`}
          />
          <InstallCard
            label="Claude Desktop · ~/Library/Application Support/Claude/claude_desktop_config.json"
            code={`{
  "mcpServers": {
    "mailmcp": {
      "url": "https://mcp.mejl.to/mcp?apiKey=mmcp_YOUR_KEY"
    }
  }
}`}
          />
          <InstallCard
            label="Cursor · ~/.cursor/mcp.json"
            code={`{
  "mcpServers": {
    "mailmcp": {
      "url": "https://mcp.mejl.to/mcp?apiKey=mmcp_YOUR_KEY"
    }
  }
}`}
          />
        </div>
        <p className="mt-3 text-sm text-muted">
          Replace <code className="font-mono text-primary">mmcp_YOUR_KEY</code> with a key from{' '}
          <a href="https://app.mejl.to/api-keys" className="underline hover:text-primary">
            app.mejl.to/api-keys
          </a>
          .
        </p>
      </section>

      <section aria-labelledby="quickstart" className="mb-16">
        <h2 id="quickstart" className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          Or over REST
        </h2>
        <div className="rounded-lg border border-white/10 bg-white/5 p-6">
          <pre className="overflow-x-auto font-mono text-sm text-primary">
{`# Create an inbox — an @mejl.to address is live immediately
curl -X POST https://api.mejl.to/v0/inboxes \\
  -H "Authorization: Bearer mmcp_YOUR_KEY" \\
  -d '{"domain": "mejl.to", "username": "agent1"}'`}
          </pre>
        </div>
      </section>

      <section aria-labelledby="features" className="mb-16 grid gap-4 md:grid-cols-2">
        <h2 id="features" className="sr-only">Features</h2>
        {[
          {
            title: 'Instant inboxes',
            body: 'POST to /v0/inboxes and the address receives mail the next millisecond. No DNS round-trip per inbox.',
          },
          {
            title: 'MCP-native',
            body: 'Connect any MCP client — Claude Desktop, Cursor, Codex — and your agent sends mail with a tool call.',
          },
          {
            title: 'Threading + replies',
            body: 'Standard RFC 5322 threading. Webhooks fire on every inbound message, bounce, or complaint.',
          },
          {
            title: 'Self-hosted',
            body: 'Postal + Supabase. You own the data, the keys, and the API. Swap outbound provider anytime.',
          },
        ].map((f) => (
          <div key={f.title} className="rounded-lg border border-white/10 p-5">
            <h3 className="font-medium">{f.title}</h3>
            <p className="mt-2 text-sm text-muted">{f.body}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="links" className="mb-16">
        <h2 id="links" className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          Product
        </h2>
        <ul className="grid gap-3 md:grid-cols-3">
          <li>
            <a href="https://docs.mejl.to" className="block rounded-lg border border-white/10 p-4 hover:border-primary">
              <div className="font-medium">Docs</div>
              <div className="mt-1 text-sm text-muted">REST + MCP reference</div>
            </a>
          </li>
          <li>
            <a href="https://app.mejl.to" className="block rounded-lg border border-white/10 p-4 hover:border-primary">
              <div className="font-medium">Console</div>
              <div className="mt-1 text-sm text-muted">Inspect inboxes, threads, keys</div>
            </a>
          </li>
          <li>
            <a href="https://mcp.mejl.to/mcp" className="block rounded-lg border border-white/10 p-4 hover:border-primary">
              <div className="font-medium">MCP server</div>
              <div className="mt-1 text-sm text-muted">For Claude Desktop, Cursor, …</div>
            </a>
          </li>
        </ul>
      </section>

      <footer className="border-t border-white/10 pt-8 font-mono text-xs text-muted">
        mejl = Swedish for &ldquo;email&rdquo; — pronounced like &ldquo;mail&rdquo;. ·
        Running on <code className="text-primary">*.mejl.to</code>. ·
        © {new Date().getFullYear()} MailMCP.
      </footer>
    </main>
  )
}

function InstallCard({ label, code }: { label: string; code: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/5">
      <div className="border-b border-white/10 px-4 py-2 font-mono text-xs text-muted">{label}</div>
      <pre className="overflow-x-auto p-4 font-mono text-sm text-primary">{code}</pre>
    </div>
  )
}
