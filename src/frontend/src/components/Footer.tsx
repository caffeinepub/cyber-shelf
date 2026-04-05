import { SiInstagram, SiX, SiYoutube } from "react-icons/si";

const FOOTER_LINKS = [
  {
    heading: "Products",
    links: [
      { label: "Premium Airpods Pro 2", href: "#products" },
      { label: "Cyber Transparent Earbuds", href: "#products" },
      { label: "Accessories", href: "#products" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Getting Started", href: "#support" },
      { label: "Product Documentation", href: "#support" },
      { label: "Repair & Warranty", href: "#support" },
      { label: "Contact Us", href: "#support" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Cyber Shelf", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
      { label: "Privacy Policy", href: "#" },
    ],
  },
];

const SOCIAL_LINKS = [
  { Icon: SiX, href: "#", label: "Twitter / X" },
  { Icon: SiInstagram, href: "#", label: "Instagram" },
  { Icon: SiYoutube, href: "#", label: "YouTube" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer
      id="support"
      className="pt-16 pb-8"
      style={{ backgroundColor: "oklch(0.218 0.009 258)" }}
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
          {/* Logo + tagline */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-bold text-black leading-none">
                  C
                </span>
              </div>
              <span
                className="text-xl font-bold tracking-tight"
                style={{ color: "oklch(0.92 0.006 256)" }}
              >
                Cyber Shelf
              </span>
            </div>
            <p
              className="text-sm leading-relaxed max-w-[220px]"
              style={{ color: "oklch(0.58 0.008 256)" }}
            >
              Premium wireless audio. Sound the way you deserve to hear it.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 mt-6">
              {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors hover:bg-white/10"
                  style={{ color: "oklch(0.58 0.008 256)" }}
                  data-ocid="footer.link"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="md:col-span-3 grid grid-cols-3 gap-6">
            {FOOTER_LINKS.map((col) => (
              <div key={col.heading}>
                <h3
                  className="text-xs font-bold uppercase tracking-widest mb-4"
                  style={{ color: "oklch(0.92 0.006 256)" }}
                >
                  {col.heading}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm transition-colors hover:text-white"
                        style={{ color: "oklch(0.58 0.008 256)" }}
                        data-ocid="footer.link"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px mb-6"
          style={{ backgroundColor: "oklch(0.92 0.006 256 / 0.12)" }}
        />

        {/* Bottom copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs" style={{ color: "oklch(0.46 0.009 256)" }}>
            © {year} Cyber Shelf. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: "oklch(0.46 0.009 256)" }}>
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              style={{ color: "oklch(0.58 0.008 256)" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
