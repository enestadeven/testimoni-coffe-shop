"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/data";
import { rupiah } from "@/lib/format";
import { buildOrderMessage, waLink } from "@/lib/whatsapp";
import { useCart } from "./CartProvider";
import {
  BagIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  WhatsAppIcon,
} from "./icons";

const deliverySlots = [
  "Hari ini, 16.00–19.00",
  "Besok, 09.00–12.00",
  "Besok, 16.00–19.00",
  "Lusa, 09.00–12.00",
];

const pickupSlots = [
  "Hari ini, 17.00",
  "Besok, 10.00",
  "Besok, 17.00",
  "Lusa, 10.00",
];

export function CartDrawer() {
  const {
    isOpen,
    closeCart,
    lines,
    count,
    subtotal,
    removeItem,
    setQty,
    clear,
  } = useCart();

  const [method, setMethod] = useState<"delivery" | "pickup">("delivery");
  const [slot, setSlot] = useState(0);
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const panel = panelRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    panel?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !panel) return;

      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || active === panel) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    panel?.addEventListener("keydown", onKeyDown);

    return () => {
      panel?.removeEventListener("keydown", onKeyDown);
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const slots = method === "delivery" ? deliverySlots : pickupSlots;
  const schedule = slots[slot] ?? slots[0];
  const freeShipping = subtotal >= site.freeShippingMin;
  const shipping =
    method === "pickup" || freeShipping ? 0 : site.shippingFee;
  const total = subtotal + shipping;
  const remaining = Math.max(0, site.freeShippingMin - subtotal);
  const progress = Math.min(100, (subtotal / site.freeShippingMin) * 100);

  const message = buildOrderMessage({
    lines: lines.map(({ item, qty }) => ({
      name: item.name,
      unit: item.unit,
      price: item.price,
      qty,
    })),
    subtotal,
    shipping,
    method,
    schedule,
    name,
    notes,
  });

  return (
    <div className="cart-layer">
      <div className="cart-overlay" onClick={closeCart} aria-hidden="true" />

      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        tabIndex={-1}
        ref={panelRef}
      >
        <header className="cart-drawer__head">
          <div>
            <p className="eyebrow">Pesananmu</p>
            <h2 id="cart-title">
              Keranjang <span>{count}</span>
            </h2>
          </div>
          <button
            type="button"
            className="cart-close"
            onClick={closeCart}
            aria-label="Tutup keranjang"
          >
            <CloseIcon width={20} height={20} />
          </button>
        </header>

        <div className="cart-body">
          {lines.length === 0 ? (
            <div className="cart-empty">
              <span className="cart-empty__icon">
                <BagIcon width={28} height={28} />
              </span>
              <h3>Keranjang masih kosong.</h3>
              <p>
                Mulai dari Senja Susu, atau pilih biji untuk diseduh sendiri di
                rumah.
              </p>
              <a
                className="btn btn--dark"
                href="#menu"
                onClick={closeCart}
              >
                Lihat menu
              </a>
              <a
                className="text-link"
                href="#bundling"
                onClick={closeCart}
              >
                Lihat paket hemat
              </a>
            </div>
          ) : (
            <>
              <div className="cart-list-head">
                <p>{count} item</p>
                <button type="button" onClick={clear}>
                  Kosongkan
                </button>
              </div>

              <ul className="cart-lines">
                {lines.map(({ item, qty }) => (
                  <li className="cart-line" key={item.id}>
                    {item.image ? (
                      <div className="cart-line__media">
                        <Image
                          src={item.image}
                          alt={item.imageAlt ?? item.name}
                          fill
                          sizes="72px"
                          className="cover"
                        />
                      </div>
                    ) : null}

                    <div className="cart-line__info">
                      <div className="cart-line__top">
                        <h3>{item.name}</h3>
                        <button
                          type="button"
                          className="cart-line__remove"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Hapus ${item.name} dari keranjang`}
                        >
                          Hapus
                        </button>
                      </div>
                      <p className="cart-line__unit">{item.unit}</p>

                      <div className="cart-line__bottom">
                        <div className="qty">
                          <button
                            type="button"
                            onClick={() => setQty(item.id, qty - 1)}
                            aria-label={`Kurangi ${item.name}`}
                          >
                            <MinusIcon width={13} height={13} />
                          </button>
                          <span aria-live="polite">{qty}</span>
                          <button
                            type="button"
                            onClick={() => setQty(item.id, qty + 1)}
                            aria-label={`Tambah ${item.name}`}
                          >
                            <PlusIcon width={13} height={13} />
                          </button>
                        </div>
                        <strong>{rupiah(item.price * qty)}</strong>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="cart-block">
                <p className="cart-block__label">Cara terima</p>
                <div className="segmented" role="group" aria-label="Cara terima">
                  <button
                    type="button"
                    className={method === "delivery" ? "is-active" : ""}
                    aria-pressed={method === "delivery"}
                    onClick={() => {
                      setMethod("delivery");
                      setSlot(0);
                    }}
                  >
                    Antar
                  </button>
                  <button
                    type="button"
                    className={method === "pickup" ? "is-active" : ""}
                    aria-pressed={method === "pickup"}
                    onClick={() => {
                      setMethod("pickup");
                      setSlot(0);
                    }}
                  >
                    Pickup
                  </button>
                </div>

                {method === "delivery" ? (
                  <p className="cart-hint">
                    Antar ke {site.deliveryArea}. Pickup tersedia di kedai
                    Cigadung.
                  </p>
                ) : (
                  <p className="cart-hint">
                    Ambil di {site.address}. Pesanan disiapkan setelah
                    dikonfirmasi.
                  </p>
                )}

                <label className="field">
                  <span>
                    Jadwal {method === "delivery" ? "antar" : "pickup"}
                  </span>
                  <select
                    value={slot}
                    onChange={(event) => setSlot(Number(event.target.value))}
                  >
                    {slots.map((option, index) => (
                      <option value={index} key={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="field">
                  <span>Nama (opsional)</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Nama penerima"
                    autoComplete="name"
                  />
                </label>

                <label className="field">
                  <span>Catatan (opsional)</span>
                  <textarea
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder="Contoh: tanpa gula, titip di resepsionis…"
                    rows={2}
                  />
                </label>

                {method === "delivery" ? (
                  <div className="shipping-meter">
                    <p>
                      {freeShipping
                        ? "Gratis ongkir sudah aktif untuk pesanan ini."
                        : `Tambah ${rupiah(remaining)} lagi untuk gratis ongkir.`}
                    </p>
                    <div
                      className="shipping-meter__bar"
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={Math.round(progress)}
                    >
                      <span style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                ) : null}
              </div>
            </>
          )}
        </div>

        {lines.length > 0 ? (
          <footer className="cart-footer">
            <div className="cart-total">
              <div className="cart-total__row">
                <span>Subtotal</span>
                <span>{rupiah(subtotal)}</span>
              </div>
              {method === "delivery" ? (
                <div className="cart-total__row">
                  <span>Ongkir</span>
                  <span>{shipping === 0 ? "Gratis" : rupiah(shipping)}</span>
                </div>
              ) : (
                <div className="cart-total__row">
                  <span>Metode</span>
                  <span>Pickup di kedai</span>
                </div>
              )}
              <div className="cart-total__row cart-total__row--total">
                <span>Total</span>
                <strong>{rupiah(total)}</strong>
              </div>
            </div>

            <a
              className="btn btn--terracotta cart-checkout"
              href={waLink(message)}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon width={19} height={19} />
              Kirim pesanan via WhatsApp
            </a>
            <p className="cart-footer__note">
              Pesanan dikonfirmasi lewat chat. Pembayaran transfer atau COD
              tersedia.
            </p>
          </footer>
        ) : null}
      </aside>
    </div>
  );
}
