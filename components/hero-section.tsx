import Image from "next/image"
import Link from "next/link"
import { ArrowDown } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt="Fashion collection showcase"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-foreground/40" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="text-sm tracking-[0.4em] uppercase text-primary-foreground/80 mb-6">
          Since 2018
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-primary-foreground leading-tight text-balance">
          Style that defines you
        </h1>
        <p className="mt-6 text-base md:text-lg text-primary-foreground/80 max-w-xl mx-auto leading-relaxed">
          {"당신만의 스타일을 완성하는 프리미엄 패션 브랜드, MAISON에 오신 것을 환영합니다."}
        </p>
        <div className="mt-10 flex items-center justify-center gap-4 flex-wrap">
          <Link
            href="#collection"
            className="px-8 py-3 text-xs tracking-widest uppercase bg-primary-foreground text-foreground hover:bg-primary-foreground/90 transition-colors"
          >
            Explore Collection
          </Link>
          <Link
            href="#about"
            className="px-8 py-3 text-xs tracking-widest uppercase border border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
          >
            Our Story
          </Link>
        </div>
      </div>

      <Link
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-primary-foreground animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown className="h-6 w-6" />
      </Link>
    </section>
  )
}
