export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a className="text-lg font-bold tracking-tight" href="/">
          <span aria-hidden="true" className="mr-2">✦</span>
          LinkUp
        </a>
        <span className="text-sm text-slate-500">Good plans. Better people.</span>
      </nav>
    </header>
  );
}
