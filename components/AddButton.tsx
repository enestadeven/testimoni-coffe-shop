"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "./CartProvider";
import { CheckIcon, PlusIcon } from "./icons";

type AddButtonProps = {
  id: string;
  name?: string;
  label?: string;
  tone?: "default" | "light";
};

export function AddButton({
  id,
  name,
  label = "Tambah",
  tone = "default",
}: AddButtonProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function handleClick() {
    addItem(id);
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`add-button${tone === "light" ? " add-button--light" : ""}${
        added ? " is-added" : ""
      }`}
      aria-label={`${label}${name ? ` ${name}` : ""} ke keranjang`}
    >
      {added ? (
        <CheckIcon width={16} height={16} />
      ) : (
        <PlusIcon width={16} height={16} />
      )}
      <span>{added ? "Masuk keranjang" : label}</span>
    </button>
  );
}
