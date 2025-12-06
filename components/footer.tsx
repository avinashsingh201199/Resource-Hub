"use client"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-semibold text-foreground mb-4">Sectors</h3>
            <p className="text-sm text-muted-foreground">Explore global economic sectors and industries</p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Digital Business</h3>
            <p className="text-sm text-muted-foreground">Learn about online and digital business models</p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Fields of Study</h3>
            <p className="text-sm text-muted-foreground">Master any field through comprehensive resources</p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Learning Types</h3>
            <p className="text-sm text-muted-foreground">Multiple learning methods for every style</p>
          </div>
        </div>
        <div className="border-t border-border pt-8 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">Learning Resources Hub © {currentYear}. All rights reserved.</p>
          <p className="text-xs text-muted-foreground">Created with Next.js</p>
        </div>
      </div>
    </footer>
  )
}
