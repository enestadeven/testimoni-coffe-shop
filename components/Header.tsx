"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/data";
import { generalWhatsAppLink } from "@/lib/whatsapp";
import { useCart } from "./CartProvider";
import { BagIcon, CloseIcon, MenuIcon, WhatsAppIcon } from "./icons";

function BrandMark() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className="brand__mark-svg">
      <circle cx="22" cy="22" r="20.5" fill="none" stroke="currentColor" />
      <circle cx="22" cy="20" r="7.5" fill="currentColor" opacity="0.9" />
      <path
        d="M10 28.5c3.4-1.9 7.6-2.9 12-2.9s8.6 1 12 2.9"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.4"
      />
      <path
        d="M13 33c2.6-1.2 5.8-1.9 9-1.9s6.4.7 9 1.9"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.4"
        opacity="0.55"
      />
    </svg>
  );
}

export function Header() {
  const { count, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a
          href="#atas"
          className="brand"
          aria-label="Seduh Senja — kembali ke atas"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand__mark">
            <BrandMark />
          </span>
          <span className="brand__text">
            Seduh <em>Senja</em>
          </span>
        </a>

        <nav className="site-nav" aria-label="Navigasi utama">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="site-nav__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a
            className="header-wa"
            href={generalWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon width={17} height={17} />
            <span>Tanya stok</span>
          </a>

          <button
            type="button"
            className="cart-button"
            onClick={() => {
              setMenuOpen(false);
              openCart();
            }}
            aria-label={`Buka keranjang, ${count} item`}
          >
            <BagIcon width={18} height={18} />
            <span className="cart-button__text">Keranjang</span>
            <span className="cart-button__count" aria-hidden="true">
              {count}
            </span>
          </button>

          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <CloseIcon width={20} height={20} />
            ) : (
              <MenuIcon width={20} height={20} />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          <nav aria-label="Navigasi seluler">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="mobile-menu__link"
              >
                <span className="mobile-menu__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {link.label}
              </a>
            ))}
          </nav>
          <a
            className="btn btn--dark mobile-menu__cta"
            href={generalWhatsAppLink()}
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            <WhatsAppIcon width={17} height={17} />
            Pesan lewat WhatsApp
          </a>
          <p className="mobile-menu__meta">
            {site.hours} · {site.city}
          </p>
        </div>
      )}
    </header>
  );
}
