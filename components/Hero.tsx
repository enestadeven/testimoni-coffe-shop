import Image from "next/image";
import { site } from "@/lib/data";
import { generalWhatsAppLink } from "@/lib/whatsapp";
import { ArrowRight, ArrowUpRight, StarIcon, SunIcon } from "./icons";

export function Hero() {
  return (
    <section className="hero" id="atas">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--hero">
            <SunIcon width={15} height={15} />
            Kopi sangrai kecil dari {site.city}
          </p>

          <h1 className="hero__title">
            Seduh pelan,
            <br />
            <em>nikmati senja.</em>
          </h1>

          <p className="hero__lead">
            Kopi botolan segar, biji single origin, dan paket langganan yang
            datang tanpa ribet. Diseduh harian dalam batch kecil — supaya yang
            sampai di tanganmu masih terasa seperti baru digiling.
          </p>

          <div className="hero__actions">
            <a className="btn btn--dark" href="#menu">
              Lihat menu
              <ArrowRight width={17} height={17} />
            </a>
            <a
              className="btn btn--ghost"
              href={generalWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
            >
              Pesan via WhatsApp
              <ArrowUpRight width={15} height={15} />
            </a>
          </div>

          <div className="hero__facts">
            <div className="hero__fact">
              <strong>2–5 kg</strong>
              <span>batch sangrai</span>
            </div>
            <div className="hero__fact">
              <strong>18 jam</strong>
              <span>cold brew</span>
            </div>
            <div className="hero__fact">
              <strong>4.9/5</strong>
              <span className="hero__rating">
                <StarIcon width={12} height={12} />
                240+ pesanan
              </span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <figure className="hero__main">
            <Image
              src="/images/hero.jpg"
              alt="Es kopi susu dalam gelas kaca tinggi di atas meja"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 44vw"
              className="cover"
            />
            <figcaption className="hero__caption">
              <span>No. 01</span> Senja Susu — diseduh pagi ini
            </figcaption>
          </figure>

          <figure className="hero__inset">
            <Image
              src="/images/story-beans.jpg"
              alt="Biji kopi sangrai yang baru selesai di-roast"
              fill
              sizes="(max-width: 900px) 34vw, 18vw"
              className="cover"
            />
          </figure>

          <svg
            className="hero__stamp"
            viewBox="0 0 120 120"
            role="img"
            aria-label="Fresh roast, diseduh harian di Bandung"
          >
            <defs>
              <path
                id="hero-stamp-path"
                d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
              />
            </defs>
            <circle
              cx="60"
              cy="60"
              r="57"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle
              cx="60"
              cy="60"
              r="38"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              opacity="0.4"
            />
            <text fill="currentColor" fontSize="9.2" letterSpacing="2.8">
              <textPath href="#hero-stamp-path" startOffset="2%">
                FRESH ROAST · SEDUH HARIAN · BANDUNG ·
              </textPath>
            </text>
            <circle cx="60" cy="56" r="8.5" fill="currentColor" />
            <path
              d="M48 66c3.8-2 7.8-3 12-3s8.2 1 12 3"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.4"
            />
            <path
              d="M51 72c2.8-1.2 5.8-1.8 9-1.8s6.2.6 9 1.8"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.2"
              opacity="0.5"
            />
          </svg>

          <p className="hero__vertical">Diseduh harian · {site.city}</p>
        </div>
      </div>
    </section>
  );
}
