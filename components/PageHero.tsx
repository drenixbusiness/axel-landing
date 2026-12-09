/** Inner-page header: title, lead and optional actions on a subtle grid + glow. */
export function PageHero({
  title,
  lead,
  children,
}: {
  title: React.ReactNode;
  lead?: string;
  children?: React.ReactNode;
}) {
  const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
  return (
    <header className="page-hero">
      <div className="container">
        <h1 className="h1 fade-up" style={d(60)}>{title}</h1>
        {lead ? <p className="lead fade-up" style={d(140)}>{lead}</p> : null}
        {children ? <div className="fade-up" style={d(220)}>{children}</div> : null}
      </div>
    </header>
  );
}
