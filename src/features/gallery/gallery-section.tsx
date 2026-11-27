"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { galleryPhotos } from "@/content/gallery";
import { ArrowIcon, CloseIcon } from "@/components/ui/icons";

export function GallerySection() {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [selected, setSelected] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const photo = selected === null ? null : galleryPhotos[selected];

  function selectPhoto(index: number) {
    setLoaded(false);
    setFailed(false);
    setSelected((index + galleryPhotos.length) % galleryPhotos.length);
  }

  function openPhoto(index: number) {
    selectPhoto(index);
    dialog.current?.showModal();
  }

  return (
    <section
      className="gallery-section section-space"
      id="galeri"
      aria-labelledby="gallery-title"
    >
      <div className="container">
        <div className="section-heading gallery-heading">
          <div>
            <p className="section-kicker">Sedikit rasa, lewat lensa</p>
            <h2 id="gallery-title">
              Biar fotonya
              <br />
              <em>yang bercerita.</em>
            </h2>
          </div>
          <div className="gallery-heading-aside">
            <p>
              Dari sepiring favorit sampai sajian di tengah meja. Lihat lebih
              dekat, siapa tahu jadi ide makan hari ini.
            </p>
            <button
              className="gallery-browse"
              type="button"
              onClick={() => openPhoto(0)}
            >
              Buka galeri <ArrowIcon />
            </button>
          </div>
        </div>
        <div className="food-collage">
          {galleryPhotos.map((entry, index) => (
            <button
              className={`gallery-photo gallery-photo-${index + 1}`}
              key={entry.id}
              type="button"
              aria-label={`Lihat foto: ${entry.caption}`}
              onClick={() => openPhoto(index)}
            >
              <Image
                src={entry.src}
                alt={entry.alt}
                fill
                sizes={
                  index === 0
                    ? "(max-width: 800px) 90vw, 50vw"
                    : "(max-width: 800px) 44vw, 25vw"
                }
                style={{ objectPosition: entry.position }}
              />
              <span className="gallery-expand" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M14 5h5v5M19 5l-6 6M10 19H5v-5m0 5 6-6"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>
          ))}
        </div>
        <p className="gallery-source-note">
          Foto makanan nyata dari Pexels, sebagai ilustrasi penyajian. Pilih
          foto untuk memperbesar.
        </p>
      </div>
      <dialog
        ref={dialog}
        className="gallery-dialog"
        aria-labelledby={titleId}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (
            selected !== null &&
            (event.key === "ArrowRight" || event.key === "ArrowLeft")
          ) {
            event.preventDefault();
            selectPhoto(selected + (event.key === "ArrowRight" ? 1 : -1));
          }
        }}
      >
        <div className="gallery-viewer">
          <div className="gallery-viewer-top">
            <span>Galeri Saji</span>
            <button
              className="gallery-control"
              type="button"
              aria-label="Tutup foto"
              onClick={() => dialog.current?.close()}
            >
              <CloseIcon />
            </button>
          </div>
          <div className="gallery-stage">
            {photo && !failed && (
              <Image
                key={photo.src}
                data-loaded={loaded}
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 800px) 94vw, 1050px"
                onLoad={() => setLoaded(true)}
                onError={() => {
                  setFailed(true);
                  setLoaded(true);
                }}
              />
            )}
            {!loaded && photo && (
              <p className="gallery-load-note" role="status">
                Memuat foto...
              </p>
            )}
            {failed && (
              <p className="gallery-error" role="alert">
                Foto belum bisa dimuat. Pilih foto lain atau tutup pratinjau.
              </p>
            )}
          </div>
          <div className="gallery-viewer-bottom">
            <button
              className="gallery-control gallery-previous"
              type="button"
              aria-label="Foto sebelumnya"
              onClick={() => selectPhoto((selected ?? 0) - 1)}
            >
              <ArrowIcon />
            </button>
            <div aria-live="polite">
              <h3 id={titleId}>{photo?.caption || "Galeri hidangan"}</h3>
              <p>
                {(selected ?? 0) + 1} / {galleryPhotos.length} · Foto ilustrasi,
                Pexels
              </p>
            </div>
            <button
              className="gallery-control"
              type="button"
              aria-label="Foto berikutnya"
              onClick={() => selectPhoto((selected ?? 0) + 1)}
            >
              <ArrowIcon />
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
