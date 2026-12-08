import Image from "next/image";
import { bundles } from "@/lib/data";
import { rupiah } from "@/lib/format";
import { AddButton } from "./AddButton";
import { SectionHead } from "./SectionHead";
import { CheckIcon } from "./icons";

export function BundlesSection() {
  return (
    <section className="section bundles-section" id="bundling">
      <div className="container">
        <SectionHead
          number="03"
          eyebrow="Bundling & langganan"
          title={
            <>
              Lebih hemat, <em>lebih sering.</em>
            </>
          }
          lead={
            <>
              Untuk yang sudah punya favorit, atau tim kantor yang butuh stok
              rapat pagi. Pesan sekali, nikmati beberapa hari.
            </>
          }
        />

        <div className="bundle-grid">
          {bundles.map((bundle) => {
            const featured = Boolean(bundle.featured);
            return (
              <article
                className={`bundle-card${featured ? " bundle-card--featured" : ""}`}
                key={bundle.id}
              >
                <div className="bundle-card__media">
                  <Image
                    src={bundle.image}
                    alt={bundle.imageAlt}
                    fill
                    sizes="(max-width: 720px) 100vw, 33vw"
                    className="cover"
                  />
                  {bundle.tag ? (
                    <span className="pill bundle-card__tag">{bundle.tag}</span>
                  ) : null}
                </div>

                <div className="bundle-card__body">
                  <p className="bundle-card__unit">{bundle.unit}</p>
                  <h3>{bundle.name}</h3>
                  <p className="bundle-card__desc">{bundle.description}</p>

                  <ul className="bundle-card__includes">
                    {bundle.includes.map((item) => (
                      <li key={item}>
                        <span className="bundle-card__check">
                          <CheckIcon width={11} height={11} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="bundle-card__footer">
                    <div className="bundle-card__price">
                      <span className="bundle-card__compare">
                        {rupiah(bundle.compareAt)}
                      </span>
                      <strong>{rupiah(bundle.price)}</strong>
                    </div>
                    <span className="bundle-card__note">{bundle.note}</span>
                  </div>

                  <AddButton
                    id={bundle.id}
                    name={bundle.name}
                    label="Tambah paket"
                    tone={featured ? "light" : "default"}
                  />
                </div>
              </article>
            );
          })}
        </div>

        <p className="bundles-note">
          Langganan bisa dijeda atau dihentikan kapan saja — cukup kabari lewat
          WhatsApp sebelum jadwal berikutnya.
        </p>
      </div>
    </section>
  );
}
