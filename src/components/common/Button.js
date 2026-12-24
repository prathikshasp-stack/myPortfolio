function joinClasses(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconOnly = false,
  href,
  className = '',
  type = 'button',
  ...props
}) {
  const classes = joinClasses(
    'btn',
    `btn--${variant}`,
    iconOnly ? 'btn--icon' : `btn--${size}`,
    className
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
