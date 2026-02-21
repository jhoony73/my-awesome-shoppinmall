import Image from "next/image"

const team = [
  {
    name: "Kim Soyeon",
    role: "Creative Director",
    description: "파리와 밀라노에서 10년간 하이패션 경험을 쌓은 크리에이티브 디렉터.",
  },
  {
    name: "Park Jinho",
    role: "Head of Design",
    description: "지속 가능한 패션과 미니멀리즘 디자인을 이끄는 디자인 총괄.",
  },
  {
    name: "Lee Minji",
    role: "Brand Manager",
    description: "MAISON의 브랜드 아이덴티티와 글로벌 마케팅 전략을 담당.",
  },
]

export function TeamSection() {
  return (
    <section id="team" className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden order-2 lg:order-1">
            <Image
              src="/images/team.jpg"
              alt="MAISON creative team"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-4">
              Our Team
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground leading-tight text-balance mb-12">
              {"열정으로 만드는 패션"}
            </h2>

            <div className="space-y-8">
              {team.map((member, index) => (
                <div
                  key={member.name}
                  className="flex gap-6 items-start pb-8 border-b border-border last:border-b-0 last:pb-0"
                >
                  <span className="font-serif text-3xl text-border">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl text-foreground">
                      {member.name}
                    </h3>
                    <p className="text-xs tracking-widest uppercase text-accent mt-1">
                      {member.role}
                    </p>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                      {member.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
