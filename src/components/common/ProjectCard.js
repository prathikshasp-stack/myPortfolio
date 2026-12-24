export function ProjectCard({
  preview,
  category,
  year,
  title,
  summary,
  tags = [],
  actions,
  className = '',
}) {
  return (
    <article className={`card project-card ${className}`.trim()}>
      {preview && (
        <div className="project-card__media">
          <div className="project-card__media-inner">{preview}</div>
        </div>
      )}

      <div className="project-card__body">
        {(category || year) && (
          <div className="project-card__meta">
            <span>{category}</span>
            <span>{year}</span>
          </div>
        )}

        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__summary">{summary}</p>

        {(tags.length > 0 || actions) && (
          <div className="project-card__footer">
            {tags.length > 0 && (
              <div className="tag-group" aria-label="Technologies">
                {tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}
            {actions && <div className="cluster">{actions}</div>}
          </div>
        )}
      </div>
    </article>
  );
}
