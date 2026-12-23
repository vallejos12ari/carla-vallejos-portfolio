export default function Footer({ content }) {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="page-container flex min-h-20 items-center justify-between gap-4 py-5 text-sm text-muted">
        <p>Carla Vallejos Ari</p>
        <p>{content.portfolio}</p>
      </div>
    </footer>
  );
}
