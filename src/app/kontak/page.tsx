import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Edu from "@/components/Edu";
import PageHead from "@/components/PageHead";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Kontak dan Saran", description: "Sampaikan pertanyaan, saran, atau kritik untuk EduManage." };

export default function Page() {
  return (
    <>
      <PageHead title="Kontak dan Saran">
        Kami terbuka terhadap pertanyaan, saran, dan masukan demi meningkatkan kualitas EduManage. Tulis pesanmu dengan jelas dan sopan.
      </PageHead>
      <div className="wrap split">
        <ContactForm />
        <div className="panel samping">
        <Edu size={120} kata={["Punya saran? Tulis di sini.", "Koreksi isi juga boleh, ya."]} />
        <p>
          Pengelola: {site.team.group}, {site.team.program}.{" "}
          {site.contactEmail ? (
            <a className="link" href={`mailto:${site.contactEmail}`}>
              {site.contactEmail}
            </a>
          ) : (
            "Email pengelola segera diumumkan."
          )}{" "}
          <Link href="/privasi" className="link">
            Baca catatan privasi
          </Link>
        </p>
        </div>
      </div>
    </>
  );
}
