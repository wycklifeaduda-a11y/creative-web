import { useState } from "react";

export default function AddProjectForm({ onAddProject }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        const trimmedTitle = title.trim();
        const trimmedDesc = description.trim();

        if (!trimmedTitle || !trimmedDesc) {
            setError("Please enter both a title and a description.");
            return;
        }

        onAddProject({ title: trimmedTitle, description: trimmedDesc });
        setTitle("");
        setDescription("");
        setError("");
    };

    return (
        <section className="card" aria-labelledby="add-project-heading">
            <h2 id="add-project-heading" className="card-title">
                Add Project
            </h2>

            <form onSubmit={handleSubmit} noValidate>
                <div className="field">
                    <label htmlFor="project-title">Title</label>
                    <input
                        id="project-title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g., Weather CLI"
                        required
                    />
                </div>

                <div className="field">
                    <label htmlFor="project-description">Description</label>
                    <textarea
                        id="project-description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Short summary of what this project does..."
                        required
                    />
                </div>

                {error && (
                    <p className="error-text" role="alert">
                        {error}
                    </p>
                )}

                <button type="submit" className="btn">
                    Add
                </button>
            </form>
        </section>
    );
}
