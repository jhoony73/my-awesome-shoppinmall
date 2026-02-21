import { Leaf, Gem, Heart, Sparkles } from "lucide-react"

const values = [
  {
    icon: Gem,
    title: "Premium Quality",
    description: "최상급 원단과 소재만을 엄선하여 오래도록 사랑받는 제품을 만듭니다.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "지속 가능한 패션을 위해 친환경 소재와 윤리적 생산 방식을 실천합니다.",
  },
  {
    icon: Heart,
    title: "Craftsmanship",
    description: "숙련된 장인의 손길로 하나하나 정성스럽게 완성되는 수준 높은 제작 공정.",
  },
  {
    icon: Sparkles,
    title: "Timeless Design",
    description: "유행에 흔들리지 않는, 시간이 지나도 변하지 않는 클래식한 디자인을 추구합니다.",
  },
]

export function ValuesSection() {
  return (
    <section id="values" className="py-24 lg:py-32 bg-secondary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-accent mb-4">
            Our Values
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground leading-tight text-balance">
            {"우리가 추구하는 가치"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value) => (
            <div
              key={value.title}
              className="bg-card p-8 flex flex-col items-start border border-border hover:border-accent/30 transition-colors group"
            >
              <div className="p-3 bg-secondary mb-6">
                <value.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-serif text-xl text-foreground mb-3">
                {value.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
