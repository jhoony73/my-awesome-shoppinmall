import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const collections = [
  {
    title: "Women's Collection",
    subtitle: "Elegant & Refined",
    image: "/images/product1.jpg",
    href: "#",
  },
  {
    title: "Men's Collection",
    subtitle: "Sharp & Sophisticated",
    image: "/images/product2.jpg",
    href: "#",
  },
  {
    title: "Accessories",
    subtitle: "The Perfect Detail",
    image: "/images/product3.jpg",
    href: "#",
  },
]

export function CollectionSection() {
  return (
    <section id="collection" className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-4">
              Our Collection
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground leading-tight text-balance">
              {"시즌 컬렉션을 만나보세요"}
            </h2>
          </div>
          <Link
            href="#"
            className="inline-flex items-center gap-2 text-sm tracking-widest uppercase text-foreground hover:text-accent transition-colors"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((collection) => (
            <Link
              key={collection.title}
              href={collection.href}
              className="group relative overflow-hidden aspect-[3/4]"
            >
              <Image
                src={collection.image}
                alt={collection.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/40 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                <p className="text-xs tracking-[0.3em] uppercase text-card/80 mb-2">
                  {collection.subtitle}
                </p>
                <h3 className="font-serif text-2xl lg:text-3xl text-card">
                  {collection.title}
                </h3>
                <div className="mt-4 flex items-center gap-2 text-card text-sm tracking-widest uppercase opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  Discover
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
