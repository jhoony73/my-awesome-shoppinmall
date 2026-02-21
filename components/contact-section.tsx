import { MapPin, Phone, Mail, Clock } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: "서울특별시 강남구 압구정로 123",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+82 02-1234-5678",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@maison.kr",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon - Sat, 10:00 - 21:00",
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-secondary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-4">
              Contact
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground leading-tight text-balance">
              {"방문을 환영합니다"}
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-md">
              {"직접 매장을 방문하시거나 아래 정보를 통해 언제든지 문의해주세요. 전문 스타일리스트가 1:1 상담을 도와드립니다."}
            </p>

            <div className="mt-10 space-y-6">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-start gap-4">
                  <div className="p-2 bg-card border border-border">
                    <info.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs tracking-widest uppercase text-muted-foreground">
                      {info.label}
                    </p>
                    <p className="text-foreground mt-1">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-card border border-border p-8 lg:p-10">
            <h3 className="font-serif text-2xl text-foreground mb-6">
              {"문의하기"}
            </h3>
            <form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs tracking-widest uppercase text-muted-foreground mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-accent transition-colors"
                    placeholder="성함을 입력하세요"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs tracking-widest uppercase text-muted-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-accent transition-colors"
                    placeholder="이메일을 입력하세요"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-xs tracking-widest uppercase text-muted-foreground mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-accent transition-colors"
                  placeholder="문의 제목"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs tracking-widest uppercase text-muted-foreground mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-accent transition-colors resize-none"
                  placeholder="문의 내용을 입력하세요"
                />
              </div>
              <button
                type="submit"
                className="w-full px-8 py-3 text-xs tracking-widest uppercase bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
