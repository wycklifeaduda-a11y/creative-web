import ProjectCard from "./ProjectCard";

export default function ProjectList({ projects, searchQuery, onRemove }) {
    if (projects.length === 0) {
        return (
            <ul className="project-list">
                <li className="empty-state">
                    {searchQuery.trim()
                        ? `No projects match "${searchQuery.trim()}".`
                        : "No projects yet. Add one using the form."}
                </li>
            </ul>
        );
    }

    return (
        <ul className="project-list">
            {projects.map((project) => (
                <ProjectCard key={project.id} project={project} onRemove={onRemove} />
            ))}
        </ul>
    );
}
