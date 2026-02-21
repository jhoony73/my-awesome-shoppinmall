import Link from "next/link"

type FooterLink = string | { text: string; href: string }

const footerLinks: Record<string, FooterLink[]> = {
  Shop: ["Women", "Men", "Accessories", "New Arrivals", "Sale"],
  Company: ["About Us", { text: "채용정보", href: "/careers" }, "Press", "Sustainability"],
  Support: ["Contact", "Shipping", "Returns", "FAQ", "Size Guide"],
  Social: ["Instagram", "Pinterest", "LinkedIn", "YouTube"],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-card">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="font-serif text-2xl tracking-wider">
              MAISON
            </Link>
            <p className="mt-4 text-sm text-card/60 leading-relaxed">
              {"당신의 스타일을 완성하는 프리미엄 패션 브랜드"}
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs tracking-widest uppercase text-card/80 mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => {
                  const linkText = typeof link === 'object' ? link.text : link
                  const linkHref = typeof link === 'object' ? link.href : '#'
                  return (
                    <li key={linkText}>
                      <Link
                        href={linkHref}
                        className="text-sm text-card/50 hover:text-card transition-colors"
                      >
                        {linkText}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-card/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-card/40">
            {"2026 MAISON. All rights reserved."}
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-xs text-card/40 hover:text-card/70 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-xs text-card/40 hover:text-card/70 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
