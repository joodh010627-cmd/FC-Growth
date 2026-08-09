import { NAV, SITE } from '@/data/site';
import { Crest } from '@/components/graphics/Crest';
import { Plus } from '@/components/graphics/Icons';

type Props = { onOpenArchive: () => void };

export function Footer({ onOpenArchive }: Props) {
  return (
    <footer className="grain relative overflow-hidden bg-green-deep pb-[calc(88px+env(safe-area-inset-bottom))] pt-16 md:pb-14 md:pt-24">
      <div className="shell relative">
        <div className="flex flex-col gap-10 border-b border-white/12 pb-12 md:flex-row md:justify-between">
          <div>
            <span className="flex items-center gap-3 text-white">
              <Crest className="h-9 w-9" />
              <span className="text-[19px] font-bold tracking-[0.14em]">FC GROWTH</span>
            </span>
            <p className="mt-6 max-w-xs text-[13.5px] leading-[1.85] text-white/55">
              기술, 인성, 팀워크를 갖춘 미래의 리더를 만듭니다.
              <br />
              유소년 축구교실 {SITE.nameKo}.
            </p>
            <div className="mt-7 flex gap-2">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 px-4 py-2 text-[12px] text-white/70 transition-colors hover:border-white hover:text-white">
                Instagram
              </a>
              <a href={SITE.naverPlace} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 px-4 py-2 text-[12px] text-white/70 transition-colors hover:border-white hover:text-white">
                네이버 플레이스
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-8 md:gap-x-16">
            <div>
              <p className="text-[10px] tracking-label text-gold">MENU</p>
              <ul className="mt-5 space-y-3">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="text-[13.5px] text-white/65 transition-colors hover:text-white">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[10px] tracking-label text-gold">CONTACT</p>
              <ul className="mt-5 space-y-3 text-[13.5px] text-white/65">
                <li>
                  <a href={SITE.phoneHref} className="transition-colors hover:text-white">
                    {SITE.phone}
                  </a>
                </li>
                <li className="leading-relaxed">{SITE.address}</li>
                <li className="leading-relaxed">{SITE.hours}</li>
              </ul>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenArchive}
          className="group mt-8 flex w-full items-center justify-between gap-4 rounded-2xl border border-white/12 px-5 py-4 text-left transition-colors hover:border-gold/50 md:px-6"
        >
          <span className="text-[12.5px] leading-relaxed text-white/50">
            이 홈페이지는 <span className="font-semibold text-white">Archive<span className="text-gold">+</span></span> 파트너십으로 제작되었습니다.
          </span>
          <Plus className="h-4 w-4 shrink-0 text-gold transition-transform duration-500 ease-smooth group-hover:rotate-90" />
        </button>

        <div className="mt-8 flex flex-col gap-3 text-[11.5px] text-white/35 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} FC GROWTH FOOTBALL CENTER. ALL RIGHTS RESERVED.</p>
          <p className="tracking-wide">GROWTH THROUGH FOOTBALL</p>
        </div>
      </div>
    </footer>
  );
}
