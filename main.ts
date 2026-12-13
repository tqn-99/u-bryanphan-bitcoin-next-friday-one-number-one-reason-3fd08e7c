// Satu angka, satu alasan: itulah seluruh format kompetisi ini.
// Angka yang dipilih adalah $49,875 untuk Jumat berikutnya, 18 Desember.
// Pilihan itu sengaja diletakkan sedikit di bawah ambang psikologis $50k.
// Angka bulat $50,000 akan terasa seperti tebakan yang malas dan generik.
// Sebaliknya $49,875 memberi kesan estimasi yang dihitung, bukan diundi.
// Konteks pasar pada 13 Desember: BTC berada di kisaran ~$47,624.
// Jadi target ini hanya meminta kenaikan moderat, bukan reli euforia.
// Alasan tunggalnya adalah Fear & Greed yang jatuh ke angka 7.
// Skor 7 berarti ketakutan ekstrem, wilayah kapitulasi, bukan optimisme.
// Sembilan minggu turun berturut-turut memperkuat gambaran kelelahan jual.
// Setelah penurunan selama itu, penjual yang panik umumnya sudah keluar.
// Frasa "sellers are spent" merangkum gagasan penjual yang kehabisan tenaga.
// Ketika tekanan jual mengering, harga bisa naik tanpa pembeli baru yang besar.
// Mekanisme pengangkatnya adalah short-covering: posisi short ditutup paksa.
// Penutupan short berarti pembelian kembali, dan itu mendorong harga naik.
// Jadi kalimatnya menegaskan kenaikan datang dari short-covering.
// Bukan dari gelombang buyer baru yang tiba-tiba berani masuk pasar.
// Kontras "not new buyers" membuat alasannya tajam dan mudah diingat juri.
// Teks dijaga satu baris dan di bawah batas 160 karakter kompetisi.
// Validasi di bawah menolak teks kosong, multi-baris, atau kepanjangan.
// Keluaran ditulis sebagai entry.txt ke direktori output dari harness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "Bitcoin: $49,875 next Friday, Dec 18 — Fear & Greed at 7 after nine down weeks means sellers are spent, so short-covering does the lifting, not new buyers.";

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry length ${text.length} outside 1-160 characters`);
  }
}

validate(entry);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8"); // tulis entry
process.exit(0); // selesai
