import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'MailMCP — Email inboxes for AI agents'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          background: '#0a0a0a',
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ fontSize: 22, color: '#89ddff', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          MailMCP
        </div>
        <div style={{ fontSize: 96, fontWeight: 600, lineHeight: 1.05, marginTop: 24 }}>
          Email inboxes
          <br />
          for AI agents.
        </div>
        <div style={{ fontSize: 28, color: '#888', marginTop: 32, maxWidth: 900 }}>
          Programmatic *@mejl.to addresses. REST + MCP. Self-hosted.
        </div>
      </div>
    ),
    size,
  )
}
