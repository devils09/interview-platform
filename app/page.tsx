import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary">
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-primary">
            InterviewPlatform
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/login" className="text-sm font-medium hover:text-primary">
              Login
            </Link>
            <Link
              href="/register"
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      <main className="container flex flex-col items-center justify-center gap-8 py-24">
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="text-5xl font-bold tracking-tight">
            Professional Interviews, Simplified
          </h1>
          <p className="max-w-[600px] text-lg text-muted-foreground">
            AI-powered interview platform for Tech, Finance, Design, Management, and Sales teams.
            Conduct structured interviews with real-time collaboration and automated evaluation.
          </p>
          <div className="flex gap-4">
            <Link
              href="/register"
              className="rounded-md bg-primary px-8 py-3 text-lg font-medium text-primary-foreground hover:bg-primary/90"
            >
              Start Free Trial
            </Link>
            <Link
              href="/dashboard"
              className="rounded-md border border-input bg-background px-8 py-3 text-lg font-medium hover:bg-accent"
            >
              View Demo
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-5">
          {[
            { name: 'Tech', icon: '💻', color: 'from-blue-500 to-cyan-500' },
            { name: 'Finance', icon: '📊', color: 'from-green-500 to-emerald-500' },
            { name: 'Design', icon: '🎨', color: 'from-purple-500 to-pink-500' },
            { name: 'Management', icon: '👥', color: 'from-orange-500 to-red-500' },
            { name: 'Sales', icon: '📈', color: 'from-yellow-500 to-amber-500' },
          ].map((dept) => (
            <div
              key={dept.name}
              className={`flex flex-col items-center gap-3 rounded-lg border bg-card p-6 shadow-sm hover:shadow-md transition-shadow`}
            >
              <span className="text-4xl">{dept.icon}</span>
              <span className="font-semibold">{dept.name}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: 'AI-Powered Questions',
              description: 'Generate role-specific questions automatically using advanced AI models',
              icon: '🤖',
            },
            {
              title: 'Real-time Collaboration',
              description: 'Video calls, shared workspaces, and live chat for seamless interviews',
              icon: '🎥',
            },
            {
              title: 'Automated Evaluation',
              description: 'Get instant AI feedback and scoring for technical and behavioral assessments',
              icon: '📝',
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col gap-3 rounded-lg border bg-card p-6 shadow-sm"
            >
              <span className="text-3xl">{feature.icon}</span>
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t bg-background">
        <div className="container flex flex-col items-center justify-between gap-4 py-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2024 InterviewPlatform. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
              Privacy
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
              Terms
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
