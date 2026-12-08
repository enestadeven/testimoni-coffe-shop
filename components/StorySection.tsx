import Image from "next/image";
import { site, story } from "@/lib/data";
import { SectionHead } from "./SectionHead";

export function StorySection() {
  return (
    <section className="section story-section" id="cerita">
      <div className="container">
        <SectionHead
          number="02"
          eyebrow="Cerita di balik seduhan"
          title={
            <>
              Kopi yang jujur,
              <br />
              <em>dari kebun kecil.</em>
            </>
          }
        />

        <div className="story">
          <div className="story__media">
            <figure className="story__main">
              <Image
                src="/images/story-pour.jpg"
                alt="Air panas dituang perlahan ke dripper di atas cangkir"
                fill
                sizes="(max-width: 900px) 100vw, 46vw"
                className="cover"
              />
            </figure>
            <figure className="story__inset">
              <Image
                src="/images/story-barista.jpg"
                alt="Barista menyiapkan kopi di balik bar"
                fill
                sizes="(max-width: 900px) 40vw, 18vw"
                className="cover"
              />
            </figure>
            <p className="story__caption">
              Di kedai Cigadung — seduhan manual, satu cangkir setiap kali.
            </p>
          </div>

          <div className="story__content">
            <blockquote className="story__quote">
              “Kami tidak ingin kopi yang sekadar pahit. Kami ingin kopi yang
              bisa diceritakan — dari siapa petaninya, sampai bagaimana rasanya
              di cangkirmu.”
            </blockquote>
            <p className="story__quote-by">
              Redja Atmaja <span>· pendiri Seduh Senja</span>
            </p>

            <ol className="story__steps">
              {story.map((item) => (
                <li key={item.number} className="story__step">
                  <span className="story__step-number">{item.number}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="story__meta">
              {site.address} · {site.hours}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
