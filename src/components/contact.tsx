const links = [
  { label: "Email", href: "mailto:abbasabudzarr@gmail.com", external: false },
  { label: "GitHub", href: "https://github.com/sabba-san", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abbas-abu-dzarr/", external: true },
  { label: "Instagram", href: "https://www.instagram.com/photosbysabba/", external: true },
];

export default function Contact() {
  return (
    <section id="contact" className="px-6 pt-24 md:pt-32 pb-12 scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-[-0.04em] leading-[1] text-balance">
          Open to junior roles{" "}
          <span className="text-muted font-light">from March 2027.</span>
        </h2>

        <p className="mt-6 text-base sm:text-lg text-muted leading-relaxed max-w-[36rem]">
          AI, automation and full-stack development. Email is the fastest way
          to reach me.
        </p>

        <ul className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="text-base font-medium underline decoration-border decoration-1 underline-offset-[6px] transition-colors duration-300 hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <footer className="mt-24 md:mt-32 pt-6 border-t border-border text-sm text-muted">
          <p>&copy; {new Date().getFullYear()} Ahmad Abbas Bin Abu Dzarr</p>
        </footer>
      </div>
    </section>
  );
}
