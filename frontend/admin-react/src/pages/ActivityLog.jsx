import { useState, useEffect } from 'react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5251/api';

function ActivityLog() {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchLogs();
    }, []);

    const fetchLogs = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/AuditLogs`);
            const data = await response.json();
            setLogs(data);
        } catch (err) {
            console.error('Error fetching logs:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="content"><div className="loading-spinner"></div></div>;

    return (
        <div className="content">
            <div className="card">
                <div className="card__header">
                    <h2 className="card__title">System Activity Logs</h2>
                    <button className="btn btn-outline" onClick={fetchLogs}>
                        <i className="fas fa-sync"></i> Refresh
                    </button>
                </div>
                <div className="card__body">
                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Timestamp</th>
                                    <th>User</th>
                                    <th>Action</th>
                                    <th>Entity</th>
                                    <th>IP Address</th>
                                </tr>
                            </thead>
                            <tbody>
                                {logs.length === 0 ? (
                                    <tr><td colSpan="5" style={{ textAlign: 'center', padding: '40px' }}>No activity logs found</td></tr>
                                ) : (
                                    logs.map(log => (
                                        <tr key={log.id}>
                                            <td>{new Date(log.timestamp).toLocaleString()}</td>
                                            <td><strong>{log.userName}</strong></td>
                                            <td><span className="badge badge-info">{log.action}</span></td>
                                            <td>{log.entityType} #{log.entityId}</td>
                                            <td><code style={{ fontSize: '12px' }}>{log.ipAddress}</code></td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ActivityLog;
