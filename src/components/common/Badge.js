function joinClasses(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function Badge({
  children,
  variant = 'default',
  showDot = false,
  className = '',
}) {
  const variantClass = variant !== 'default' ? `badge--${variant}` : '';
  return (
    <span className={joinClasses('badge', variantClass, className)}>
      {showDot && <span className="badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
