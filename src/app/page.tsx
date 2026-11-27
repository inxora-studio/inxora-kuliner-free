import Image from "next/image";
import type { Metadata } from "next";
import business from "@/config/business.json";
import { menuItems } from "@/content/menu";
import { formatRupiah } from "@/lib/format";
import { getOrderMessage } from "@/lib/order";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { GallerySection } from "@/features/gallery/gallery-section";
import { Testimonials } from "@/components/sections/testimonials";
import { ContactAction } from "@/components/ui/contact-action";
import {
  ArrowIcon,
  ClockIcon,
  PinIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: { absolute: `${business.name} · Sepiring rasa rumahan` },
};

export default function HomePage() {
  const featured = menuItems[0];
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="hero" id="beranda" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-intro">Dapur Nusantara, untuk setiap hari.</p>
              <h1 id="hero-title">
                Rasa yang bikin <span>kangen rumah.</span>
              </h1>
              <p className="hero-description">
                Ada hari yang cukup ditemani sepiring nasi hangat dan lauk
                kesukaan. Temukan rasa akrab itu di meja Saji.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#menu">
                  Lihat menu kami <ArrowIcon />
                </a>
                <a className="text-link" href="#cerita">
                  Kenalan dengan Saji
                </a>
              </div>
              <div className="hero-footnote">
                <span className="small-line" aria-hidden="true" />
                <p>
                  Untuk makan siang, makan malam,
                  <br />
                  atau sekadar kangen masakan rumah.
                </p>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-image-wrap">
                <Image
                  src="/images/food/nasi-goreng.webp"
                  alt="Nasi goreng dengan telur, ayam renyah, sate, dan es teh di meja makan"
                  width={1440}
                  height={960}
                  sizes="(max-width: 700px) 92vw, (max-width: 1100px) 50vw, 590px"
                  priority
                  className="hero-image"
                />
              </div>
              <div className="hero-handnote" aria-hidden="true">
                Yang sederhana,
                <br />
                yang dirindukan.
                <svg viewBox="0 0 72 58" fill="none">
                  <path
                    d="M4 5C43 0 65 18 48 48m-8-9 8 10 12-5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              {featured && (
                <a href="#menu" className="hero-dish-note">
                  <span className="dish-note-label">Dari menu Saji</span>
                  <span className="dish-note-name">{featured.name}</span>
                  <span className="dish-note-price">
                    {formatRupiah(featured.price)}{" "}
                    <span>/ porsi{business.demo ? " contoh" : ""}</span>
                  </span>
                  <span className="dish-note-arrow" aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </a>
              )}
              <span className="hero-photo-caption">
                Foto hidangan asli · Pexels
              </span>
            </div>
          </div>
        </section>

        <div className="serving-strip">
          <div className="container serving-inner">
            <p>
              Masakan yang akrab.
              <br />
              <strong>Waktu makan yang hangat.</strong>
            </p>
            <div className="serving-option">
              <span className="serving-number" aria-hidden="true">
                01
              </span>
              <span>Makan di tempat</span>
            </div>
            <div className="serving-option">
              <span className="serving-number" aria-hidden="true">
                02
              </span>
              <span>Bawa pulang</span>
            </div>
            <div className="serving-option">
              <span className="serving-number" aria-hidden="true">
                03
              </span>
              <span>Pesan langsung</span>
            </div>
          </div>
        </div>

        <section
          className="menu-section section-space"
          id="menu"
          aria-labelledby="menu-title"
        >
          <div className="container">
            <div className="section-heading menu-heading">
              <div>
                <p className="section-kicker">Dari dapur Saji</p>
                <h2 id="menu-title">
                  Lagi ingin makan <em>apa?</em>
                </h2>
              </div>
              <p>
                Yang gurih, yang berbumbu, sampai yang menyegarkan. Pilih teman
                makanmu hari ini.
              </p>
            </div>
            {business.demo && (
              <p className="content-note">
                Pilihan menu dan harga berikut adalah contoh. Foto merupakan
                ilustrasi penyajian.
              </p>
            )}
            {menuItems.length > 0 ? (
              <div className="menu-grid">
                {menuItems.map((item) => (
                  <article className="menu-card" key={item.id}>
                    <div className="menu-image-wrap">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        width={640}
                        height={560}
                        sizes="(max-width: 520px) 90vw, (max-width: 1000px) 44vw, 285px"
                        style={{ objectPosition: item.imagePosition }}
                      />
                      <span className="menu-category">{item.category}</span>
                    </div>
                    <div className="menu-card-body">
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                      <div className="menu-card-bottom">
                        <span className="menu-price">
                          {formatRupiah(item.price)}
                        </span>
                        <ContactAction
                          className="menu-order"
                          message={getOrderMessage(business.name, item.name)}
                          label={`Pesan ${item.name}`}
                        >
                          <WhatsAppIcon />
                          <span>Pesan</span>
                        </ContactAction>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-menu">
                <h3>Menu sedang disiapkan.</h3>
                <p>
                  Hubungi kami untuk menanyakan hidangan yang tersedia hari ini.
                </p>
                <ContactAction message={getOrderMessage(business.name)}>
                  Tanyakan menu <WhatsAppIcon />
                </ContactAction>
              </div>
            )}
            <div className="menu-bottom-note">
              <span>Sudah tahu mau makan apa?</span>
              <p>
                Pesan langsung lewat WhatsApp. Ketersediaan dan pesanan
                dikonfirmasi oleh dapur.
              </p>
            </div>
          </div>
        </section>

        <section
          className="story-section"
          id="cerita"
          aria-labelledby="story-title"
        >
          <div className="container story-grid">
            <div className="story-visual">
              <Image
                src="/images/food/nasi-rempah.webp"
                alt="Hidangan Nusantara tersaji bersama di atas meja kayu"
                width={900}
                height={1350}
                sizes="(max-width: 800px) 90vw, 48vw"
              />
              <div className="story-image-note">
                <span>saji.</span>
                <p>
                  Rasa rumahan.
                  <br />
                  Meja untuk kebersamaan.
                </p>
              </div>
            </div>
            <div className="story-copy">
              <p className="section-kicker">Cerita di balik sepiring Saji</p>
              <h2 id="story-title">
                Karena makan
                <br /> bukan cuma
                <br /> <em>soal kenyang.</em>
              </h2>
              <p>
                Ini tentang aroma bumbu yang terasa akrab. Tentang obrolan yang
                berlanjut setelah piring kosong. Tentang menyisihkan waktu untuk
                duduk dan menikmati.
              </p>
              <p>
                Saji adalah ajakan untuk kembali ke hal sederhana: masakan
                Nusantara dan waktu makan bersama orang terdekat.
              </p>
              <a className="text-link" href="#kunjungi">
                Sampai ketemu di meja makan
              </a>
              <span className="story-signature" aria-hidden="true">
                Salam hangat, Saji.
              </span>
            </div>
          </div>
        </section>

        <GallerySection />
        <Testimonials />
        <section
          className="visit-section section-space"
          id="kunjungi"
          aria-labelledby="visit-title"
        >
          <div className="container">
            <div className="visit-grid">
              <div className="visit-copy">
                <p className="section-kicker">Satu meja, banyak cerita</p>
                <h2 id="visit-title">
                  Singgah, <em>yuk.</em>
                </h2>
                <p className="visit-description">
                  Ajak teman makanmu. Atau bawa pulang sedikit kehangatan untuk
                  orang rumah.
                </p>
                <div className="visit-detail">
                  <PinIcon />
                  <div>
                    <h3>Temukan Saji</h3>
                    <p>
                      {business.address || `${business.city} · area contoh`}
                    </p>
                    {!business.address && (
                      <p className="detail-note">
                        Alamat lengkap akan ditambahkan.
                      </p>
                    )}
                    {business.mapsUrl && !business.demo && (
                      <a
                        className="text-link"
                        href={business.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Petunjuk arah
                      </a>
                    )}
                  </div>
                </div>
                <div className="visit-detail">
                  <ClockIcon />
                  <div>
                    <h3>
                      Waktu untuk mampir{business.demo ? " (contoh)" : ""}
                    </h3>
                    {business.openingHours.length ? (
                      <dl className="opening-hours">
                        {business.openingHours.map((entry) => (
                          <div key={entry.days}>
                            <dt>{entry.days}</dt>
                            <dd>{entry.hours}</dd>
                          </div>
                        ))}
                      </dl>
                    ) : (
                      <p>Hubungi kami untuk menanyakan jam buka.</p>
                    )}
                  </div>
                </div>
                <ContactAction message={getOrderMessage(business.name)}>
                  <WhatsAppIcon /> Tanyakan menu hari ini
                </ContactAction>
                <p className="visit-small">
                  {business.demo
                    ? "Mode demo: lihat contoh pesan, tanpa mengirim pesanan."
                    : "Kami akan mengonfirmasi menu dan pesananmu melalui WhatsApp."}
                </p>
              </div>
              <div className="visit-photo">
                <Image
                  src="/images/food/ruang-makan.webp"
                  alt="Ilustrasi ruang makan dengan meja kayu dan pencahayaan hangat"
                  width={1100}
                  height={1650}
                  sizes="(max-width: 800px) 90vw, 48vw"
                />
                <span className="photo-disclaimer">
                  Foto suasana sebagai ilustrasi · Pexels
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
