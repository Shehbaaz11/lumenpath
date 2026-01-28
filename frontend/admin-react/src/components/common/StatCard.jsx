function StatCard({ icon, count, label, colorClass = 'primary' }) {
    return (
        <div className="stat-card">
            <div className={`stat-card__icon ${colorClass}`}>
                <i className={icon}></i>
            </div>
            <div className="stat-card__content">
                <h3>{count}</h3>
                <p>{label}</p>
            </div>
        </div>
    );
}

export default StatCard;
