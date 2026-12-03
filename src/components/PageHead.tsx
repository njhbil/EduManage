export default function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="wrap" style={{ paddingTop: 24, marginBottom: 28 }}>
      <div className="page-banner">
        <div>
          <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}>{title}</h1>
          {children && <p>{children}</p>}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/maskot-kepala.svg" alt="" width={190} height={180} />
      </div>
    </div>
  );
}
