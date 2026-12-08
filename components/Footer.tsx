import { navLinks, site } from "@/lib/data";
import { generalWhatsAppLink } from "@/lib/whatsapp";
import { ArrowUpRight, SunIcon, WhatsAppIcon } from "./icons";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <p className="site-footer__mark">
              Seduh <em>Senja</em>
            </p>
            <p className="site-footer__tagline">
              Kopi sangrai kecil, diseduh harian di {site.city}. Sampai sebelum
              senja.
            </p>
            <a
              className="btn btn--terracotta"
              href={generalWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon width={17} height={17} />
              {site.whatsappDisplay}
            </a>
          </div>

          <div className="site-footer__columns">
            <div>
              <h2 className="site-footer__label">Jelajahi</h2>
              <ul>
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="site-footer__label">Kunjungi</h2>
              <ul>
                <li>
                  <a href={site.mapsUrl} target="_blank" rel="noreferrer">
                    {site.address}
                  </a>
                </li>
                <li>{site.hours}</li>
                <li>{site.pickupHours}</li>
              </ul>
            </div>

            <div>
              <h2 className="site-footer__label">Terhubung</h2>
              <ul>
                <li>
                  <a
                    href={site.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Instagram {site.instagramHandle}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
                <li>
                  <a href="#bundling">Langganan mingguan</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer__wordmark" aria-hidden="true">
          <span>Seduh</span>
          <em>Senja</em>
          <SunIcon className="site-footer__sun" />
        </div>

        <div className="site-footer__bottom">
          <p>
            © {year} {site.name}. Dibuat dengan kopi &amp; senja.
          </p>
          <p>
            {site.city}, Indonesia ·{" "}
            <a href="#atas">
              Kembali ke atas <ArrowUpRight width={13} height={13} />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
