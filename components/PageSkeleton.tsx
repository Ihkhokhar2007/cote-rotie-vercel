export default function PageSkeleton({ label = "Loading" }: { label?: string }) {
  return (
    <div className="skeleton-wrap" role="status" aria-label={label}>
      <div className="skeleton-hero">
        <div className="container">
          <div className="sk sk-line sk-w40" />
          <div className="sk sk-title" />
          <div className="sk sk-line sk-w60" />
        </div>
      </div>
      <div className="container" style={{ padding: "56px 0" }}>
        <div className="sk-grid">
          <div className="sk sk-card" />
          <div className="sk sk-card" />
          <div className="sk sk-card" />
        </div>
        <div className="sk sk-line sk-w80" style={{ marginTop: 28 }} />
        <div className="sk sk-line sk-w60" />
        <div className="sk sk-line sk-w40" />
      </div>
    </div>
  );
}
