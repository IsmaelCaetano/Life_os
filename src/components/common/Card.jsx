const Card = ({ title, subtitle, children, rightSlot, className = "" }) => (
  <section className={`app-card ${className}`}>
    {(title || subtitle || rightSlot) && (
      <header className="mb-4 flex items-start justify-between gap-3">
        <div>
          {title ? <h3 className="app-title text-lg">{title}</h3> : null}
          {subtitle ? <p className="muted mt-1">{subtitle}</p> : null}
        </div>
        {rightSlot}
      </header>
    )}
    {children}
  </section>
);

export default Card;
