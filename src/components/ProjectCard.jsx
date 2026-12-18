export default function ProjectCard({ project, onRemove }) {
    return (
        <li className="project-item">
            <div className="thumb" aria-hidden="true" />

            <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
            </div>

            <button
                type="button"
                className="btn btn-subtle"
                onClick={() => onRemove(project.id)}
                aria-label={`Remove ${project.title}`}
            >
                Remove
            </button>
        </li>
    );
}
