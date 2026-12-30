import Link from "next/link";

export function Header({ onHome = false }: { onHome?: boolean }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="site-name" href="/">
          Joseph Karuga
        </Link>
        <nav aria-label="Main">
          <ul className="header-nav">
            <li>
              <a href={onHome ? "#work" : "/#work"}>Work</a>
            </li>
            <li>
              <a href={onHome ? "#about" : "/#about"}>About</a>
            </li>
            <li>
              <a href={onHome ? "#contact" : "/#contact"}>Contact</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
