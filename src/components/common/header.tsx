import Link from "next/link";

export default function Header() {
  return (
    <header className="h-header border-b border-default bg-default">
      <div className="mx-auto flex h-full w-full max-w-page items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-semibold text-strong">
          Ecommerce
        </Link>

        <nav aria-label="Nawigacja główna">
          <ul className="flex items-center gap-6 text-sm text-muted">
            <li>
              <Link href="/">Strona główna</Link>
            </li>
            <li>
              <Link href="/design-system">Design system</Link>
            </li>
          </ul>
        </nav>

        <div></div>
      </div>
    </header>
  );
}
