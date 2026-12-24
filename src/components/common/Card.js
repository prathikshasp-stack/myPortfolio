function joinClasses(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function Card({
  children,
  variant = 'default',
  as: Component = 'div',
  className = '',
  ...props
}) {
  const variantClass = variant !== 'default' ? `card--${variant}` : '';
  return (
    <Component className={joinClasses('card', variantClass, className)} {...props}>
      {children}
    </Component>
  );
}
