import Image from "next/image"

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text content */}
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-4">
              Our Story
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground leading-tight text-balance">
              {"패션의 본질을 탐구하다"}
            </h2>
            <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
              <p>
                {"MAISON은 2018년, '진정한 스타일은 시대를 초월한다'는 철학 아래 설립되었습니다. 우리는 유행을 따르기보다, 시간이 흘러도 빛을 잃지 않는 클래식한 아름다움을 추구합니다."}
              </p>
              <p>
                {"최고급 소재와 장인정신을 바탕으로 하나하나 정성스럽게 제작된 의류는 착용하는 순간 특별한 경험을 선사합니다. 서울에서 출발한 MAISON은 현재 글로벌 패션 시장으로 영역을 넓혀가고 있습니다."}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-8">
              <div>
                <p className="font-serif text-3xl text-foreground">7+</p>
                <p className="text-sm text-muted-foreground mt-1">{"Years of Craft"}</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-foreground">50K+</p>
                <p className="text-sm text-muted-foreground mt-1">{"Happy Customers"}</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-foreground">12</p>
                <p className="text-sm text-muted-foreground mt-1">{"Global Stores"}</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/about.jpg"
              alt="Premium clothing details"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
