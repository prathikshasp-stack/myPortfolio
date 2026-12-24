import { Card } from './Card';

export function EmptyState({
  title = 'Nothing to display yet',
  description = 'Content will appear here once available.',
  action,
  className = '',
}) {
  return (
    <Card
      variant="glass"
      className={`empty-state ${className}`.trim()}
      role="status"
    >
      <div className="empty-state__icon" aria-hidden="true">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="18" height="14" x="3" y="5" rx="2" />
          <path d="M3 10h18" />
        </svg>
      </div>
      <h3 className="card__title">{title}</h3>
      <p className="card__description" style={{ maxWidth: '30rem' }}>
        {description}
      </p>
      {action && <div style={{ marginTop: 'var(--space-2)' }}>{action}</div>}
    </Card>
  );
}
