export default function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="wrap page-head">
      <h1 style={{ fontSize: "clamp(1.9rem, 4vw, 2.8rem)" }}>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  );
}
