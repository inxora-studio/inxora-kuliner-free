import business from "@/config/business.json";
import { testimonials, type Testimonial } from "@/content/testimonials";

const placeholders: Testimonial[] = [
  {
    id: "contoh-utama",
    quote:
      "[Cerita pelanggan tentang hidangan yang membuat mereka ingin kembali.]",
    author: "[Nama pelanggan]",
    detail: "[Menu yang dinikmati]",
  },
  {
    id: "contoh-rasa",
    quote: "[Ulasan asli tentang rasa dan hidangan favorit pelanggan.]",
    author: "[Nama pelanggan]",
    detail: "[Sumber ulasan]",
  },
  {
    id: "contoh-suasana",
    quote: "[Pengalaman pelanggan saat berbagi waktu makan di sini.]",
    author: "[Nama pelanggan]",
    detail: "[Sumber ulasan]",
  },
];

export function Testimonials() {
  const isPlaceholder = testimonials.length === 0;
  if (isPlaceholder && !business.demo) return null;
  const [featured, ...others] = (
    isPlaceholder ? placeholders : testimonials
  ).slice(0, 3);
  if (!featured) return null;

  function credit(entry: Testimonial) {
    return (
      <div className="review-credit">
        <span className="review-monogram" aria-hidden="true">
          {isPlaceholder ? "?" : entry.author.trim().slice(0, 1)}
        </span>
        <div>
          <cite>{entry.author}</cite>
          <p>{entry.detail}</p>
          {!isPlaceholder && entry.sourceUrl && (
            <a
              className="text-link"
              href={entry.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Baca ulasan asli
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <section
      className="testimonials-section section-space"
      id="testimoni"
      aria-labelledby="testimonials-title"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Setelah piringnya kosong</p>
            <h2 id="testimonials-title">
              Cerita dari
              <br />
              <em>meja sebelah.</em>
            </h2>
          </div>
          {isPlaceholder ? (
            <p className="review-disclosure">
              Contoh tata letak testimoni. Seluruh teks dalam tanda kurung siku
              adalah placeholder, bukan ulasan pelanggan.
            </p>
          ) : (
            <p>
              Pengalaman yang dibagikan pelanggan, dengan kata-kata mereka
              sendiri.
            </p>
          )}
        </div>
        <div
          className={`reviews-layout${others.length ? "" : " reviews-single"}`}
        >
          <figure className="featured-review">
            <span className="review-quote-mark" aria-hidden="true">
              “
            </span>
            {isPlaceholder && (
              <span className="review-placeholder-label">
                Placeholder testimoni
              </span>
            )}
            <blockquote>{featured.quote}</blockquote>
            <figcaption>{credit(featured)}</figcaption>
          </figure>
          {others.length > 0 && (
            <div className="supporting-reviews">
              {others.map((entry) => (
                <figure key={entry.id}>
                  {isPlaceholder && (
                    <span className="review-placeholder-label">
                      Placeholder testimoni
                    </span>
                  )}
                  <blockquote>{entry.quote}</blockquote>
                  <figcaption>{credit(entry)}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
