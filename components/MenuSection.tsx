"use client";

import Image from "next/image";
import { useState } from "react";
import { categories, products, type CategoryId } from "@/lib/data";
import { rupiah } from "@/lib/format";
import { AddButton } from "./AddButton";
import { SectionHead } from "./SectionHead";
import { ArrowUpRight } from "./icons";

function pad(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function MenuSection() {
  const [active, setActive] = useState<CategoryId>("all");

  const counts = Object.fromEntries(
    categories.map((category) => [
      category.id,
      category.id === "all"
        ? products.length
        : products.filter((product) => product.category === category.id).length,
    ]),
  ) as Record<CategoryId, number>;

  const visible =
    active === "all"
      ? products
      : products.filter((product) => product.category === active);

  return (
    <section className="section menu-section" id="menu">
      <div className="container">
        <SectionHead
          number="01"
          eyebrow="Menu hari ini"
          title={
            <>
              Pilih sesuai <em>suasana.</em>
            </>
          }
          lead={
            <>
              Mau yang dingin dan manis, atau biji untuk diseduh sendiri di
              rumah? Semua botolan dibuat pagi hari. Semua biji mencantumkan
              tanggal sangrai.
            </>
          }
        />

        <div className="menu-toolbar">
          <div className="menu-filters" role="group" aria-label="Filter menu">
            {categories.map((category) => {
              const isActive = category.id === active;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  className={`filter-chip${isActive ? " is-active" : ""}`}
                  onClick={() => setActive(category.id)}
                >
                  {category.label}
                  <span className="filter-chip__count" aria-hidden="true">
                    {counts[category.id]}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="menu-toolbar__note">
            Harga sudah termasuk botol &amp; kemasan.
          </p>
        </div>

        <div className="product-grid" key={active}>
          {visible.map((product, index) => (
            <article className="product-card" key={product.id}>
              <div className="product-card__media">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  className="cover"
                />
                {product.tag ? (
                  <span className="pill product-card__tag">{product.tag}</span>
                ) : null}
                <span className="product-card__index" aria-hidden="true">
                  {pad(index)}
                </span>
              </div>

              <div className="product-card__body">
                <div className="product-card__head">
                  <h3>{product.name}</h3>
                  <p className="price-tag">{rupiah(product.price)}</p>
                </div>
                <p className="product-card__unit">{product.unit}</p>
                <p className="product-card__desc">{product.description}</p>
                <ul className="notes" aria-label="Catatan rasa">
                  {product.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
                <AddButton id={product.id} name={product.name} />
              </div>
            </article>
          ))}
        </div>

        <div className="menu-footnote">
          <p>
            Bingung pilih yang mana? Ceritakan saja selera kamu — kami bantu
            pilihkan.
          </p>
          <a
            className="text-link"
            href="#cara-pesan"
            aria-label="Lihat cara pesan"
          >
            Cara pesan <ArrowUpRight width={14} height={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
