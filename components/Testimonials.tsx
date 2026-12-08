import { testimonials } from "@/lib/data";
import { SectionHead } from "./SectionHead";
import { StarIcon } from "./icons";

export function Testimonials() {
  return (
    <section className="section testimonials-section">
      <div className="container">
        <div className="testimonials__head">
          <SectionHead
            number="04"
            eyebrow="Kata mereka"
            title={
              <>
                Sudah jadi bagian
                <br />
                <em>rutinitas.</em>
              </>
            }
            tone="dark"
          />
          <div className="rating-card">
            <p className="rating-card__score">4.9</p>
            <div>
              <span className="rating-card__stars" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((star) => (
                  <StarIcon key={star} width={13} height={13} />
                ))}
              </span>
              <p>dari 240+ pesanan &amp; ulasan</p>
            </div>
          </div>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((item, index) => (
            <figure className="testimonial" key={item.name}>
              <span className="testimonial__index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <blockquote>
                <p>“{item.quote}”</p>
              </blockquote>
              <figcaption>
                <span className="testimonial__avatar">{item.initials}</span>
                <span>
                  <strong>{item.name}</strong>
                  <span className="testimonial__role">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
