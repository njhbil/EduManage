"use client";

import { useState } from "react";
import { PaperPlaneTiltIcon } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/content/site";
import CopyButton from "./CopyButton";

const categories = ["Pertanyaan", "Saran", "Kritik", "Koreksi isi", "Lainnya"];

type Status = { kind: "idle" | "sending" } | { kind: "sent" | "mail" | "error" } | { kind: "unset"; text: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<{ email?: string; message?: string }>({});

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const name = get("nama") || "Tanpa nama";
    const email = get("email");
    const category = get("kategori");
    const message = get("pesan");

    const found: typeof errors = {};
    if (email && !/^\S+@\S+\.\S+$/.test(email)) found.email = "Format email belum benar, contoh: nama@domain.com";
    if (message.length < 10) found.message = "Tulis pesan minimal 10 karakter.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (form.elements.namedItem(first === "email" ? "email" : "pesan") as HTMLElement).focus();
      return;
    }
    if (get("situs")) return; // kolom jebakan untuk bot

    const body = `Nama: ${name}\nEmail: ${email || "-"}\nKategori: ${category}\n\n${message}`;
    const subject = `[EduManage] ${category}`;

    if (site.formKey) {
      setStatus({ kind: "sending" });
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ access_key: site.formKey, subject, from_name: name, name, email: email || undefined, category, message }),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        setStatus({ kind: "sent" });
      } catch {
        setStatus({ kind: "error" });
      }
    } else if (site.contactEmail) {
      window.location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus({ kind: "mail" });
    } else {
      setStatus({ kind: "unset", text: `${subject}\n${body}` });
    }
  }

  return (
    <form className="panel stack" onSubmit={submit} noValidate>
      <label className="field">
        Nama atau identitas (boleh dikosongkan)
        <input className="input" name="nama" autoComplete="name" maxLength={80} />
      </label>
      <label className="field">
        Email (isi jika ingin dibalas)
        <input className="input" name="email" type="email" autoComplete="email" maxLength={120} aria-invalid={!!errors.email} aria-describedby={errors.email ? "err-email" : undefined} />
        {errors.email && <span className="error" id="err-email">{errors.email}</span>}
      </label>
      <label className="field">
        Kategori pesan
        <select className="input" name="kategori">
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <label className="field">
        Pertanyaan atau saran
        <textarea className="input" name="pesan" rows={5} maxLength={2000} aria-invalid={!!errors.message} aria-describedby={errors.message ? "err-pesan" : undefined} />
        {errors.message && <span className="error" id="err-pesan">{errors.message}</span>}
      </label>
      <input name="situs" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr" />
      <p className="muted small">Data yang kamu kirim hanya dipakai untuk membalas pesan sesuai tujuan pengumpulannya.</p>
      <button className="btn" type="submit" disabled={status.kind === "sending"}>
        <PaperPlaneTiltIcon size={19} aria-hidden="true" />
        {status.kind === "sending" ? "Mengirim pesan..." : "Kirim pesan"}
      </button>
      <div aria-live="polite">
        {status.kind === "sent" && <p className="notice good">Pesan terkirim. Terima kasih sudah membantu EduManage.</p>}
        {status.kind === "mail" && <p className="notice">Aplikasi email kamu dibuka dengan pesan yang sudah terisi. Tekan kirim di sana untuk menyelesaikan.</p>}
        {status.kind === "error" && <p className="notice bad">Pesan gagal dikirim. Periksa koneksi lalu coba lagi, isianmu masih ada.</p>}
        {status.kind === "unset" && (
          <div className="notice bad stack">
            <p>Alamat penerima belum diatur oleh pengelola, jadi pesan belum terkirim. Kamu bisa menyalin pesanmu.</p>
            <CopyButton text={status.text} label="Salin pesan" />
          </div>
        )}
      </div>
    </form>
  );
}
