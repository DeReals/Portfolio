export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 text-center">
      <div>
        <p className="font-mono text-sm text-accent">404 — this page took a wrong turn</p>
        <h1 className="mt-5 font-display text-5xl font-bold">Page not found</h1>
        <a href="/" className="button-primary mt-8">Back home</a>
      </div>
    </main>
  );
}
