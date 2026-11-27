"use client";

import { useEffect, useRef, useState } from "react";
import business from "@/config/business.json";
import { getOrderMessage } from "@/lib/order";
import { ContactAction } from "@/components/ui/contact-action";
import { WhatsAppIcon } from "@/components/ui/icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <>
      {business.demo && (
        <aside className="demo-notice" aria-label="Informasi demo">
          <span>Demo Inxora Kuliner Free</span>
          <span className="demo-detail">
            Nama usaha, menu, harga, dan lokasi adalah contoh.
          </span>
        </aside>
      )}
      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#beranda"
            className="wordmark"
            aria-label={`${business.name}, kembali ke beranda`}
          >
            {business.wordmark}
          </a>
          <button
            ref={toggle}
            className="nav-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen(!open)}
          >
            <span>{open ? "Tutup" : "Navigasi"}</span>
            <span
              className={`menu-lines${open ? " is-open" : ""}`}
              aria-hidden="true"
            >
              <i />
              <i />
            </span>
          </button>
          <nav
            id="primary-nav"
            className="primary-nav"
            data-open={open}
            aria-label="Navigasi utama"
          >
            <a href="#menu" onClick={() => setOpen(false)}>
              Menu kami
            </a>
            <a href="#cerita" onClick={() => setOpen(false)}>
              Cerita {business.name}
            </a>
            <a href="#galeri" onClick={() => setOpen(false)}>
              Galeri
            </a>
            <a href="#kunjungi" onClick={() => setOpen(false)}>
              Kunjungi kami
            </a>
          </nav>
          <ContactAction
            className="button button-dark header-order"
            message={getOrderMessage(business.name)}
            label="Pesan langsung melalui WhatsApp"
          >
            <WhatsAppIcon />
            <span>Pesan langsung</span>
          </ContactAction>
        </div>
      </header>
    </>
  );
}
