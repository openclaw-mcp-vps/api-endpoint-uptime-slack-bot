import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Uptime Slack Bot — Monitor Endpoints & Get Instant Alerts',
  description: 'Monitor your API endpoints and receive intelligent Slack alerts with response time trends and error categorization. Built for DevOps teams and startups.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="587b99dc-fa83-4939-9116-f8513d9587c8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
