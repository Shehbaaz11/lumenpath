function SearchBar({ value, onChange, placeholder }) {
    return (
        <div className="search-bar">
            <i className="search-bar__icon fas fa-search"></i>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
            />
        </div>
    );
}

export default SearchBar;
