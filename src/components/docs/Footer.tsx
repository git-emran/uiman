export function Footer() {
  return (
    <footer className="border-t border-border/40 py-6 md:py-0">
      <div className="container mx-auto flex max-w-screen-2xl flex-col items-center justify-between gap-4 px-4 sm:px-8 md:h-16 md:flex-row">
        <p className="text-balance text-center text-xs leading-loose text-muted-foreground md:text-left">
          Built with <span className="font-medium text-foreground">React</span> &{" "}
          <span className="font-medium text-foreground">Tailwind CSS</span>. The
          source code is copy-pasteable and yours to own.
        </p>
        <p className="text-xs text-muted-foreground">
          uiman component registry
        </p>
      </div>
    </footer>
  )
}
