import type { Gambar } from "@/content/foto";

export default function Sumber({ g }: { g: Gambar }) {
  return (
    <small className="credit">
      Foto ilustrasi:{" "}
      <a href={g.url} target="_blank" rel="noopener noreferrer">
        {g.credit}
      </a>
      ,{" "}
      {g.licenseUrl ? (
        <a href={g.licenseUrl} target="_blank" rel="noopener noreferrer">
          {g.license}
        </a>
      ) : (
        g.license
      )}
    </small>
  );
}
