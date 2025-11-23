export function Footer() {
  return (
    <footer className="border-t bg-background py-4 px-6">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <div>
          © {new Date().getFullYear()} Your Company Name. All rights reserved.
        </div>
        <div className="flex items-center gap-1">
          <span>Powered by</span>
          <span className="font-semibold text-foreground">Your Platform</span>
        </div>
      </div>
    </footer>
  );
}