import { Coins, CalendarClock, TrendingUp, ClipboardCheck } from "lucide-react";

const REASONS = [
  {
    num: "01",
    title: "원화 편중을 줄이는 통화 분산",
    desc: "국내 자산에만 집중된 포트폴리오에 기축통화 달러 자산을 더해 환율 및 인플레이션 변수를 방어합니다.",
    icon: Coins,
  },
  {
    num: "02",
    title: "금리 구조와 비과세 요건 설계",
    desc: "가입 시점의 확정·보너스 금리 구조와 10년 이상 유지 등 세법상 비과세 요건을 꼼꼼히 비교합니다.",
    icon: CalendarClock,
  },
  {
    num: "03",
    title: "은퇴 이후를 위한 현금흐름",
    desc: "은퇴 생활비, 자녀 교육, 목적자금 등 생애주기 시점에 맞춰 연금 수령과 거치 전략을 설계합니다.",
    icon: TrendingUp,
  },
];

const STEPS = [
  { step: "STEP 1", title: "현황 진단", desc: "보유 자산·통화 비중·월 저축 여력 파악" },
  { step: "STEP 2", title: "플랜 비교", desc: "납입기간·연금개시·비과세 시나리오 설계" },
  { step: "STEP 3", title: "실행·점검", desc: "약관·리스크 안내 후 정기 리밸런싱 지원" },
];

export default function Benefits() {
  return (
    <section className="bg-white px-5 py-14">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs font-bold tracking-wider text-amber-700">WHY DOLLAR & CONSULTING</p>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900">
          달러연금과 재무컨설팅이 필요한 이유
        </h2>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {REASONS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.num}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-amber-600">{item.num}</span>
                  <div className="rounded-xl bg-slate-900 p-2 text-amber-400">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* 1:1 재무컨설팅 3단계 프로세스 */}
        <div className="mt-10 rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
            <ClipboardCheck className="h-4 w-4" />
            1:1 맞춤 재무컨설팅 프로세스
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.step} className="rounded-2xl bg-white/5 p-4 border border-white/10">
                <p className="text-[11px] font-bold text-amber-400">{s.step}</p>
                <p className="mt-1 text-sm font-bold text-white">{s.title}</p>
                <p className="mt-1 text-xs text-slate-300 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
            ※ 본 안내 페이지의 내용은 이해를 돕기 위한 일반적인 재무·상품 정보이며, 실제 가입 시 상품설명서 및 약관을 반드시 확인하시기 바랍니다.
          </p>
        </div>
      </div>
    </section>
  );
}