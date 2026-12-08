import { orderSteps, site } from "@/lib/data";
import { generalWhatsAppLink } from "@/lib/whatsapp";
import { SectionHead } from "./SectionHead";
import { ArrowUpRight, WhatsAppIcon } from "./icons";

export function OrderSteps() {
  return (
    <section className="section order-section" id="cara-pesan">
      <div className="container">
        <SectionHead
          number="05"
          eyebrow="Cara pesan"
          title={
            <>
              Tiga langkah,
              <br />
              <em>tanpa ribet.</em>
            </>
          }
          lead={
            <>
              Tidak perlu membuat akun atau mengisi formulir panjang. Pilih
              menu, tentukan cara terima, lalu kirim pesan yang sudah tersusun
              rapi lewat WhatsApp.
            </>
          }
        />

        <ol className="order-steps">
          {orderSteps.map((step) => (
            <li className="order-step" key={step.number}>
              <span className="order-step__number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="order-panel">
          <div className="order-panel__copy">
            <p className="eyebrow">Contoh pesan</p>
            <h3>
              Rincian pesanan tersusun otomatis — tinggal tekan kirim.
            </h3>
            <p>
              Total, ongkir, jadwal, dan catatan ikut terkirim. Admin biasanya
              membalas {site.responseTime}.
            </p>
            <a
              className="btn btn--dark"
              href={generalWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon width={18} height={18} />
              Mulai chat
              <ArrowUpRight width={15} height={15} />
            </a>
          </div>

          <div className="order-mock" aria-hidden="true">
            <div className="order-mock__head">
              <span className="order-mock__dot" />
              WhatsApp · Seduh Senja
            </div>
            <div className="order-mock__bubble">
              <p>Halo Seduh Senja! ☕</p>
              <p>Saya mau pesan:</p>
              <p>
                1. Senja Susu × 2 — Rp70.000
                <br />
                2. Gayo Wine Natural × 1 — Rp95.000
              </p>
              <p>
                Subtotal: Rp165.000
                <br />
                Ongkir: Gratis
                <br />
                Total: Rp165.000
                <br />
                Metode: Antar
                <br />
                Jadwal: Besok, 09.00–12.00
              </p>
              <span className="order-mock__time">09.41 ✓✓</span>
            </div>
          </div>
        </div>

        <dl className="order-info">
          <div>
            <dt>Area antar</dt>
            <dd>{site.deliveryArea}</dd>
          </div>
          <div>
            <dt>Jam buka</dt>
            <dd>{site.hours}</dd>
          </div>
          <div>
            <dt>Respon chat</dt>
            <dd>{site.responseTime}</dd>
          </div>
          <div>
            <dt>Pickup</dt>
            <dd>{site.pickupHours}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
