import { site } from "@/lib/data";

const notes = [
  "Kopi botolan diseduh tiap pagi",
  `Sangrai ${site.roastDays.toLowerCase()}`,
  "Single origin Gayo · Toraja · Kintamani",
  `Gratis ongkir ${site.deliveryArea} min. Rp150.000`,
  "Tanpa akun, tanpa formulir panjang",
  "Biji selalu disertai tanggal sangrai",
];

export function Ticker() {
  const row = [...notes, ...notes];

  return (
    <div className="ticker" aria-label="Informasi singkat Seduh Senja">
      <div className="ticker__track" aria-hidden="true">
        {row.map((note, index) => (
          <span className="ticker__item" key={`${note}-${index}`}>
            <span className="ticker__star">✳</span>
            {note}
          </span>
        ))}
      </div>
    </div>
  );
}
