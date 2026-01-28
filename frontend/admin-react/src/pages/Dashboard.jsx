// import { useData } from '../context/DataContext';
// import { useAuth } from '../context/AuthContext';
// import StatCard from '../components/common/StatCard';

// function Dashboard() {
//     const { customers, suppliers, users } = useData();
//     const { user } = useAuth();

//     const role = user?.role || 'Guest';

//     // Admin View
//     const renderAdminDashboard = () => (
//         <div className="content">
//             <div className="stats-grid">
//                 <StatCard icon="fas fa-users" count={customers.length} label="Total Customers" colorClass="primary" />
//                 <StatCard icon="fas fa-truck" count={suppliers.length} label="Total Suppliers" colorClass="success" />
//                 <StatCard icon="fas fa-calendar-check" count={12} label="Active Bookings" colorClass="info" />
//                 <StatCard icon="fas fa-dollar-sign" count="12,450" label="Revenue (QAR)" colorClass="warning" />
//             </div>

//             <div className="dashboard-grid">
//                 <div className="card">
//                     <div className="card__header">
//                         <h2 className="card__title">Recent Activity</h2>
//                     </div>
//                     <div className="card__body">
//                         <div className="activity-list">
//                             {[
//                                 { user: 'Ahmed Al-Mansoori', action: 'Booked AC Service', time: '10 mins ago', type: 'booking' },
//                                 { user: 'Qatar Clean Services', action: 'Accepted Job #1204', time: '25 mins ago', type: 'supplier' },
//                                 { user: 'Fatima Hassan', action: 'Registered as Customer', time: '1 hour ago', type: 'customer' },
//                                 { user: 'System', action: 'Database Backup Completed', time: '2 hours ago', type: 'system' }
//                             ].map((activity, i) => (
//                                 <div key={i} className="activity-item">
//                                     <div className={`activity-icon ${activity.type}`}>
//                                         <i className={activity.type === 'booking' ? 'fas fa-calendar-check' : activity.type === 'supplier' ? 'fas fa-truck' : activity.type === 'customer' ? 'fas fa-user-plus' : 'fas fa-cog'}></i>
//                                     </div>
//                                     <div className="activity-details">
//                                         <p><strong>{activity.user}</strong> {activity.action}</p>
//                                         <span>{activity.time}</span>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </div>

//                 <div className="card">
//                     <div className="card__header">
//                         <h2 className="card__title">Pending Verifications</h2>
//                     </div>
//                     <div className="card__body">
//                         <div className="verification-list">
//                             {[
//                                 { name: 'Elite Maintenance', type: 'Supplier', date: 'Jan 13' },
//                                 { name: 'Quick Laundry', type: 'Supplier', date: 'Jan 12' },
//                                 { name: 'Salem J.', type: 'System User', date: 'Jan 12' }
//                             ].map((item, i) => (
//                                 <div key={i} className="verification-item">
//                                     <div className="item-info">
//                                         <strong>{item.name}</strong>
//                                         <span>{item.type} • {item.date}</span>
//                                     </div>
//                                     <button className="btn btn-sm btn-outline">Review</button>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );

//     // Supplier View
//     const renderSupplierDashboard = () => (
//         <div className="content">
//             <div className="stats-grid">
//                 <StatCard icon="fas fa-tasks" count={5} label="Assigned Jobs" colorClass="info" />
//                 <StatCard icon="fas fa-check-double" count={28} label="Completed" colorClass="success" />
//                 <StatCard icon="fas fa-star" count="4.9" label="Rating" colorClass="warning" />
//                 <StatCard icon="fas fa-wallet" count="3,200" label="Earnings (QAR)" colorClass="primary" />
//             </div>

//             <div className="card">
//                 <div className="card__header">
//                     <h2 className="card__title">Upcoming Jobs</h2>
//                 </div>
//                 <div className="card__body">
//                     <div className="job-list">
//                         {[
//                             { customer: 'John Doe', service: 'Deep Cleaning', time: 'Today, 2:00 PM', address: 'West Bay' },
//                             { customer: 'Fatima H.', service: 'AC Repair', time: 'Tomorrow, 10:00 AM', address: 'Lusail' }
//                         ].map((job, i) => (
//                             <div key={i} className="job-item">
//                                 <div className="job-info">
//                                     <strong>{job.service}</strong>
//                                     <p>{job.customer} • {job.address}</p>
//                                     <span>{job.time}</span>
//                                 </div>
//                                 <div className="job-actions">
//                                     <button className="btn btn-sm btn-primary">Start Job</button>
//                                     <button className="btn btn-sm btn-outline">View Details</button>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );

//     // Customer View
//     const renderCustomerDashboard = () => (
//         <div className="content">
//             <div className="card welcome-card">
//                 <div className="card__body">
//                     <h2>Hello, {user?.name || 'Customer'}! 👋</h2>
//                     <p>What service do you need today?</p>
//                     <div className="quick-search">
//                         <input type="text" placeholder="Search for cleaning, AC repair..." />
//                         <button className="btn btn-primary">Search</button>
//                     </div>
//                 </div>
//             </div>

//             <div className="category-grid mt-4">
//                 {[
//                     { icon: 'fas fa-broom', name: 'Cleaning' },
//                     { icon: 'fas fa-snowflake', name: 'AC Services' },
//                     { icon: 'fas fa-bug', name: 'Pest Control' },
//                     { icon: 'fas fa-wrench', name: 'Maintenance' }
//                 ].map((cat, i) => (
//                     <div key={i} className="category-item">
//                         <i className={cat.icon}></i>
//                         <span>{cat.name}</span>
//                     </div>
//                 ))}
//             </div>

//             <div className="card mt-4">
//                 <div className="card__header">
//                     <h2 className="card__title">My Active Bookings</h2>
//                 </div>
//                 <div className="card__body">
//                     <div className="booking-status">
//                         <div className="status-empty">
//                             <i className="fas fa-calendar-alt"></i>
//                             <p>No active bookings. <a href="/book-service">Book one now!</a></p>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );

//     const renderContent = () => {
//         switch (role) {
//             case 'Super Admin':
//             case 'Admin':
//             case 'Manager':
//             case 'Support':
//                 return renderAdminDashboard();
//             case 'Supplier':
//                 return renderSupplierDashboard();
//             case 'Customer':
//                 return renderCustomerDashboard();
//             default:
//                 return renderAdminDashboard();
//         }
//     };

//     return (
//         <>
//             {renderContent()}

//             <style>{`
//                 .dashboard-grid {
//                     display: grid;
//                     grid-template-columns: 2fr 1fr;
//                     gap: 24px;
//                     margin-top: 24px;
//                 }

//                 @media (max-width: 992px) {
//                     .dashboard-grid {
//                         grid-template-columns: 1fr;
//                     }
//                 }

//                 .activity-list, .verification-list, .job-list {
//                     display: flex;
//                     flex-direction: column;
//                     gap: 16px;
//                 }

//                 .activity-item, .verification-item, .job-item {
//                     display: flex;
//                     align-items: center;
//                     gap: 12px;
//                     padding: 12px;
//                     background: #F8F9FA;
//                     border-radius: 12px;
//                     transition: all 0.2s ease;
//                 }

//                 .activity-item:hover {
//                     background: #F1F5F9;
//                 }

//                 .activity-icon {
//                     width: 40px;
//                     height: 40px;
//                     border-radius: 10px;
//                     display: flex;
//                     align-items: center;
//                     justify-content: center;
//                     color: white;
//                 }

//                 .activity-icon.booking { background: #3B82F6; }
//                 .activity-icon.supplier { background: #10B981; }
//                 .activity-icon.customer { background: #F59E0B; }
//                 .activity-icon.system { background: #64748B; }

//                 .activity-details p { margin: 0; font-size: 14px; }
//                 .activity-details span { font-size: 12px; color: #64748B; }

//                 .verification-item, .job-item { justify-content: space-between; }
//                 .item-info, .job-info { display: flex; flex-direction: column; }
//                 .item-info span, .job-info p { font-size: 12px; color: #64748B; margin: 0; }
//                 .job-info span { font-size: 11px; font-weight: 600; color: #14649C; }

//                 .welcome-card { background: linear-gradient(135deg, #14649C 0%, #0F4D7A 100%); color: white; }
//                 .welcome-card h2 { margin-bottom: 8px; font-family: 'Montserrat', sans-serif; }
                
//                 .quick-search { display: flex; gap: 8px; margin-top: 20px; max-width: 500px; }
//                 .quick-search input { flex: 1; padding: 12px 16px; border-radius: 8px; border: none; }

//                 .category-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 16px; }
//                 .category-item { background: white; padding: 20px; border-radius: 16px; display: flex; flex-direction: column; align-items: center; gap: 12px; cursor: pointer; transition: all 0.3s ease; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
//                 .category-item:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.1); color: #14649C; }
//                 .category-item i { font-size: 24px; color: #14649C; }

//                 .status-empty { text-align: center; padding: 40px; color: #64748B; }
//                 .status-empty i { font-size: 48px; margin-bottom: 16px; opacity: 0.2; }
//             `}</style>
//         </>
//     );
// }

// export default Dashboard;

import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import StatCard from '../components/common/StatCard';

function Dashboard() {
    // We pull 'loading' to show a spinner or dots while the database responds
    const { customers, suppliers, bookings = [], loading } = useData();
    const { user } = useAuth();

    const role = user?.role || 'Guest';

    // CALCULATING REAL DATA FROM DATABASE
    // This counts how many bookings are actually active
    const activeBookingsCount = bookings.filter(b => 
        b.status === 'Requested' || b.status === 'Confirmed'
    ).length;

    // This calculates real revenue from completed bookings
    const totalRevenue = bookings
        .filter(b => b.status === 'Completed')
        .reduce((sum, b) => sum + (b.finalPrice || 0), 0);

    // --- ADMIN VIEW ---
    const renderAdminDashboard = () => (
        <div className="content">
            <div className="stats-grid">
                {/* FIXED: Using 'loading' check so it doesn't just show 0 at start */}
                <StatCard 
                    icon="fas fa-users" 
                    count={loading ? "..." : customers.length} 
                    label="Total Customers" 
                    colorClass="primary" 
                />
                <StatCard 
                    icon="fas fa-truck" 
                    count={loading ? "..." : suppliers.length} 
                    label="Total Suppliers" 
                    colorClass="success" 
                />
                <StatCard 
                    icon="fas fa-calendar-check" 
                    count={loading ? "..." : activeBookingsCount} 
                    label="Active Bookings" 
                    colorClass="info" 
                />
                <StatCard 
                    icon="fas fa-dollar-sign" 
                    count={loading ? "..." : totalRevenue.toLocaleString()} 
                    label="Revenue (QAR)" 
                    colorClass="warning" 
                />
            </div>

            <div className="dashboard-grid">
                <div className="card">
                    <div className="card__header">
                        <h2 className="card__title">Recent Activity</h2>
                    </div>
                    <div className="card__body">
                        <div className="activity-list">
                            {[
                                { user: 'Ahmed Al-Mansoori', action: 'Booked AC Service', time: '10 mins ago', type: 'booking' },
                                { user: 'Qatar Clean Services', action: 'Accepted Job #1204', time: '25 mins ago', type: 'supplier' },
                                { user: 'Fatima Hassan', action: 'Registered as Customer', time: '1 hour ago', type: 'customer' },
                                { user: 'System', action: 'Database Backup Completed', time: '2 hours ago', type: 'system' }
                            ].map((activity, i) => (
                                <div key={i} className="activity-item">
                                    <div className={`activity-icon ${activity.type}`}>
                                        <i className={activity.type === 'booking' ? 'fas fa-calendar-check' : activity.type === 'supplier' ? 'fas fa-truck' : activity.type === 'customer' ? 'fas fa-user-plus' : 'fas fa-cog'}></i>
                                    </div>
                                    <div className="activity-details">
                                        <p><strong>{activity.user}</strong> {activity.action}</p>
                                        <span>{activity.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card__header">
                        <h2 className="card__title">Pending Verifications</h2>
                    </div>
                    <div className="card__body">
                        <div className="verification-list">
                            {[
                                { name: 'Elite Maintenance', type: 'Supplier', date: 'Jan 13' },
                                { name: 'Quick Laundry', type: 'Supplier', date: 'Jan 12' },
                                { name: 'Salem J.', type: 'System User', date: 'Jan 12' }
                            ].map((item, i) => (
                                <div key={i} className="verification-item">
                                    <div className="item-info">
                                        <strong>{item.name}</strong>
                                        <span>{item.type} • {item.date}</span>
                                    </div>
                                    <button className="btn btn-sm btn-outline">Review</button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderContent = () => {
        switch (role) {
            case 'Super Admin':
            case 'Admin':
            case 'Manager':
            case 'Support':
                return renderAdminDashboard();
            default:
                return renderAdminDashboard();
        }
    };

    return (
        <>
            {renderContent()}
            <style>{`
                .dashboard-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; margin-top: 24px; }
                .activity-list { display: flex; flex-direction: column; gap: 16px; }
                .activity-item { display: flex; align-items: center; gap: 12px; padding: 12px; background: #F8F9FA; border-radius: 12px; }
                .activity-icon { width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; color: white; }
                .activity-icon.booking { background: #3B82F6; }
                .activity-icon.supplier { background: #10B981; }
                .activity-icon.customer { background: #F59E0B; }
                .activity-icon.system { background: #64748B; }
            `}</style>
        </>
    );
}

export default Dashboard;