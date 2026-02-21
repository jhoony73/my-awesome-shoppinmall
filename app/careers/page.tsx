import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Briefcase, CheckCircle2, Clock, Users } from "lucide-react"

export default function CareersPage() {
  return (
    <>
      <Navigation />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-background to-muted/20 py-20">
          <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              채용정보
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              MAISON과 함께 성장할 인재를 찾고 있습니다.
            </p>
          </div>
        </section>

        {/* Job Opening Section */}
        <section className="py-20 px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="bg-card border border-border rounded-lg p-8 md:p-12 shadow-sm">
              <div className="flex items-start gap-4 mb-8">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-2">
                    의료진 (MD) 채용
                  </h2>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      정규직
                    </span>
                    <span className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      경력 무관
                    </span>
                  </div>
                </div>
              </div>

              {/* Job Description */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-foreground mb-4">직무 소개</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  MAISON은 고객의 건강과 웰빙을 최우선으로 생각합니다. 
                  우리 팀과 함께 고객에게 최상의 의료 서비스를 제공할 의료진을 모집합니다.
                </p>
              </div>

              {/* Requirements */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-foreground mb-6">자격 요건</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-foreground">의사 면허</span>
                      <p className="text-sm text-muted-foreground mt-1">
                        대한민국 의사면허 소지자 (의사면허증 필수)
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-foreground">전문의 자격</span>
                      <p className="text-sm text-muted-foreground mt-1">
                        관련 전문의 자격증 보유자 우대 (내과, 가정의학과, 재활의학과 등)
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-foreground">의료진 등록</span>
                      <p className="text-sm text-muted-foreground mt-1">
                        의료법에 따른 의료진 등록 완료자
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-foreground">의료진 윤리</span>
                      <p className="text-sm text-muted-foreground mt-1">
                        의료진 윤리 강령 준수 및 환자 중심 의료 서비스 제공 의지
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-foreground">커뮤니케이션 능력</span>
                      <p className="text-sm text-muted-foreground mt-1">
                        환자 및 보호자와의 원활한 소통 능력
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-foreground">팀워크</span>
                      <p className="text-sm text-muted-foreground mt-1">
                        의료진 간 협력 및 팀워크를 통한 통합 의료 서비스 제공 능력
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Preferred Qualifications */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-foreground mb-4">우대 사항</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>의료진 경력 3년 이상</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>건강검진 및 예방의학 관련 경험</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>의료진 교육 및 연구 활동 경험</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>외국어 능력 (영어, 중국어 등)</span>
                  </li>
                </ul>
              </div>

              {/* Application Info */}
              <div className="border-t border-border pt-8">
                <h3 className="text-lg font-semibold text-foreground mb-4">지원 방법</h3>
                <div className="space-y-3 text-muted-foreground">
                  <p>• 이메일: careers@maison.com</p>
                  <p>• 제출 서류: 이력서, 자기소개서, 의사면허증 사본</p>
                  <p>• 접수 기간: 상시 채용</p>
                  <p className="text-sm text-muted-foreground/80 mt-4">
                    * 서류 전형 후 면접 일정을 개별적으로 안내해 드립니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
