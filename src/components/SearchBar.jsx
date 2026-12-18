export default function SearchBar({ value, onChange }) {
    return (
        <div className="search-row">
            <label htmlFor="search-input" className="sr-only">
                Search Projects
            </label>
            <input
                id="search-input"
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Search Projects"
                autoComplete="off"
            />
            {value && (
                <button
                    type="button"
                    className="btn btn-subtle"
                    onClick={() => onChange("")}
                >
                    Clear
                </button>
            )}
        </div>
    );
}
