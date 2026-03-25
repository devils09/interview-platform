import "./globals.css"
import { Providers } from "./providers"

export const metadata = {
  title: "InterView - Hiring Platform",
  description: "AI-powered interview platform for modern hiring teams",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
