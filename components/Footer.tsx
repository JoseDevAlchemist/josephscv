import Image from "next/image";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Image
          src="/media/spotlight-logo-cream.svg"
          alt="Spotlight"
          width={92}
          height={80}
        />
        <span>josethedev</span>
      </div>
    </footer>
  );
}
