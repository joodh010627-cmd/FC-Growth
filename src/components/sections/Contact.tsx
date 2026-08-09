import { useState, type FormEvent } from 'react';
import { PROGRAMS, SITE } from '@/data/site';
import { cn } from '@/lib/cn';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHead } from '@/components/ui/SectionHead';
import { ArrowRight, Chevron, Clock, Phone, Pin } from '@/components/graphics/Icons';

type Form = {
  parent: string;
  phone: string;
  child: string;
  program: string;
  memo: string;
};

const EMPTY: Form = { parent: '', phone: '', child: '', program: PROGRAMS[0].name, memo: '' };

/**
 * No backend on GitHub Pages, so the form composes the enquiry text and hands it
 * to the channels the centre actually answers on (전화 / 카카오톡).
 */
function compose(f: Form) {
  return [
    '[FC GROWTH 상담 신청]',
    `학부모님 성함: ${f.parent}`,
    `연락처: ${f.phone}`,
    `아이 나이·학년: ${f.child}`,
    `관심 클래스: ${f.program}`,
    f.memo && `문의 내용: ${f.memo}`,
  ]
    .filter(Boolean)
    .join('\n');
}

export function Contact() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const set = (key: keyof Form) => (e: { target: { value: string } }) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setCopied(false);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(compose(form));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="grain relative section-anchor overflow-hidden bg-green py-20 md:py-32">
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(110% 80% at 85% 10%, #00794A 0%, #006039 45%, #00301C 100%)' }}
      />

      <div className="shell relative grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div>
          <SectionHead
            tone="dark"
            eyebrow="Booking & enquiry"
            title={
              <>
                무료 체험 수업으로
                <br />
                먼저 만나보세요
              </>
            }
            description="상담을 남겨주시면 담당 코치가 24시간 안에 연락드려 아이에게 맞는 클래스와 일정을 안내해 드립니다."
          />

          <div className="mt-10 space-y-0 md:mt-12">
            {[
              { icon: <Phone className="h-4 w-4" />, label: '전화 상담', value: SITE.phone, href: SITE.phoneHref },
              { icon: <Pin className="h-4 w-4" />, label: '오시는 길', value: SITE.address, href: SITE.naverPlace },
              { icon: <Clock className="h-4 w-4" />, label: '운영 시간', value: SITE.hours },
            ].map((row, i) => (
              <Reveal key={row.label} delay={i * 80}>
                <div className="flex items-start gap-4 border-t border-white/12 py-5 last:border-b">
                  <span className="mt-0.5 text-gold">{row.icon}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] tracking-label text-white/40">{row.label}</p>
                    {row.href ? (
                      <a
                        href={row.href}
                        target={row.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="mt-1.5 block text-[15px] font-medium text-white underline-offset-4 hover:underline"
                      >
                        {row.value}
                      </a>
                    ) : (
                      <p className="mt-1.5 text-[15px] font-medium text-white">{row.value}</p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={120}>
          <div className="rounded-3xl bg-paper p-6 md:p-10">
            {!submitted ? (
              <form onSubmit={onSubmit} className="space-y-6">
                <p className="text-[10px] tracking-label text-green">CONSULTATION FORM</p>

                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[12px] font-medium text-ink-soft">학부모님 성함</span>
                    <input
                      required
                      value={form.parent}
                      onChange={set('parent')}
                      placeholder="홍길동"
                      className="field"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[12px] font-medium text-ink-soft">연락처</span>
                    <input
                      required
                      type="tel"
                      inputMode="tel"
                      value={form.phone}
                      onChange={set('phone')}
                      placeholder="010-0000-0000"
                      className="field"
                    />
                  </label>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[12px] font-medium text-ink-soft">아이 나이 · 학년</span>
                    <input
                      required
                      value={form.child}
                      onChange={set('child')}
                      placeholder="초등 3학년 / 10세"
                      className="field"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[12px] font-medium text-ink-soft">관심 클래스</span>
                    <span className="relative block">
                      <select
                        value={form.program}
                        onChange={set('program')}
                        className="field appearance-none pr-8"
                      >
                        {PROGRAMS.map((p) => (
                          <option key={p.id}>{p.name}</option>
                        ))}
                        <option>아직 잘 모르겠어요</option>
                      </select>
                      <Chevron className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                    </span>
                  </label>
                </div>

                <label className="block">
                  <span className="text-[12px] font-medium text-ink-soft">문의 내용 (선택)</span>
                  <textarea
                    rows={3}
                    value={form.memo}
                    onChange={set('memo')}
                    placeholder="희망 요일·시간, 궁금한 점을 자유롭게 적어주세요."
                    className="field resize-none"
                  />
                </label>

                <button type="submit" className="btn-solid group w-full">
                  상담 신청서 만들기
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <p className="text-center text-[11.5px] leading-relaxed text-ink-muted">
                  입력하신 내용은 전송 전까지 이 기기에만 저장되며,
                  <br />
                  전화 또는 카카오톡으로 보내실 수 있습니다.
                </p>
              </form>
            ) : (
              <div className="animate-sheet-in">
                <p className="text-[10px] tracking-label text-green">READY TO SEND</p>
                <h3 className="mt-4 text-[22px] font-semibold tracking-tightest text-ink md:text-[26px]">
                  {form.parent ? `${form.parent}님, ` : ''}상담 내용이 준비됐어요
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">
                  아래 내용을 복사해 카카오톡으로 보내시거나, 바로 전화 주시면 담당 코치가
                  안내해 드립니다.
                </p>

                <pre className="mt-6 whitespace-pre-wrap rounded-2xl border border-ink-line bg-white p-5 font-sans text-[13px] leading-[1.9] text-ink-soft">
                  {compose(form)}
                </pre>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <a href={SITE.phoneHref} className="btn-solid">
                    <Phone className="h-4 w-4" /> 전화로 상담
                  </a>
                  <a
                    href={SITE.kakao}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={copy}
                    className="btn-outline"
                  >
                    카카오톡으로 보내기
                  </a>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={copy}
                    className={cn(
                      'text-[12.5px] font-semibold transition-colors',
                      copied ? 'text-green' : 'text-ink-muted hover:text-green',
                    )}
                  >
                    {copied ? '복사했습니다' : '내용 복사하기'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-[12.5px] text-ink-muted hover:text-ink"
                  >
                    다시 작성
                  </button>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
