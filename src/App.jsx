import { useEffect, useMemo, useState } from "react";
import AddProjectForm from "./components/AddProjectForm";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import "./App.css";

const STORAGE_KEY = "showcase_projects_v1";

const DEFAULT_PROJECTS = [
  { id: "1", title: "Project 1", description: "Description of the project" },
  { id: "2", title: "Project 2", description: "Description of the project" },
  { id: "3", title: "Project 3", description: "Description of the project" },
];

function loadInitialProjects() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return DEFAULT_PROJECTS;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : DEFAULT_PROJECTS;
  } catch {
    return DEFAULT_PROJECTS;
  }
}

export default function App() {
  const [projects, setProjects] = useState(loadInitialProjects);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [projects]);

  const handleAddProject = ({ title, description }) => {
    const newProject = {
      id: crypto.randomUUID(),
      title,
      description,
    };
    setProjects((prev) => [newProject, ...prev]);
  };

  const handleRemoveProject = (id) => {
    setProjects((prev) => prev.filter((project) => project.id !== id));
  };

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return projects;
    return projects.filter(
      (project) =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query)
    );
  }, [projects, searchQuery]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Personal Project Showcase App</h1>
      </header>

      <main className="container">
        <AddProjectForm onAddProject={handleAddProject} />

        <section className="projects-panel" aria-label="Projects list">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <ProjectList
            projects={filteredProjects}
            searchQuery={searchQuery}
            onRemove={handleRemoveProject}
          />
        </section>
      </main>
    </div>
  );
}
