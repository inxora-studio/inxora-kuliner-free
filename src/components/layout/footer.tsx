import business from "@/config/business.json";
import { testimonials } from "@/content/testimonials";
import { ContactAction } from "@/components/ui/contact-action";
import { ArrowIcon, WhatsAppIcon } from "@/components/ui/icons";
import { getOrderMessage } from "@/lib/order";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-lead">
          <div>
            <p className="footer-kicker">Dari dapur, untuk harimu.</p>
            <h2>
              Datang lapar.
              <br />
              <em>Pulang bawa cerita.</em>
            </h2>
          </div>
          <div className="footer-lead-action">
            <ContactAction
              className="button button-cream"
              message={getOrderMessage(business.name)}
            >
              <WhatsAppIcon /> Pesan dari dapur Saji
            </ContactAction>
            <p>
              {business.demo
                ? "Pratinjau pesan. Tidak ada pesanan yang dikirim."
                : "Ketersediaan menu dikonfirmasi langsung oleh dapur."}
            </p>
          </div>
        </div>
        <div className="footer-details">
          <div className="footer-about">
            <span className="footer-group-label">Sepiring rasa rumahan</span>
            <p>
              Untuk makan yang dinikmati pelan-pelan, dan cerita yang tidak
              buru-buru selesai.
            </p>
          </div>
          <nav className="footer-navigation" aria-label="Navigasi footer">
            <span className="footer-group-label">Mampir ke sini</span>
            <div>
              <a href="#menu">Menu kami</a>
              <a href="#cerita">Cerita {business.name}</a>
              <a href="#galeri">Galeri rasa</a>
              {(business.demo || testimonials.length > 0) && (
                <a href="#testimoni">Cerita pelanggan</a>
              )}
              <a href="#kunjungi">Kunjungi kami</a>
            </div>
          </nav>
          <div className="footer-location">
            <span className="footer-group-label">Ada waktu untuk singgah</span>
            <p>{business.address || `${business.city} · area contoh`}</p>
            {business.openingHours.map((entry) => (
              <p key={entry.days} className="footer-hours">
                <span>{entry.days}</span>
                <span>{entry.hours}</span>
              </p>
            ))}
            {business.demo && (
              <span className="footer-demo-label">
                Lokasi dan jam buka contoh.
              </span>
            )}
          </div>
        </div>
        <div className="footer-brand-row">
          <span className="footer-brand-art" aria-hidden="true">
            {business.wordmark}
          </span>
          <p className="footer-handnote">
            Sampai ketemu
            <br />
            di meja makan.
          </p>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {business.name}.
            {business.demo ? " Identitas usaha contoh." : ""}
          </p>
          <p>
            {business.demo ? "Demo Inxora Kuliner Free · Foto: Pexels" : ""}
          </p>
          <a className="back-to-top" href="#beranda">
            Kembali ke atas <ArrowIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
