# DOTECH Admin React

A modern React-based admin dashboard for managing customers, suppliers, and system users.

## Features

- ✅ Full CRUD operations for Customers, Suppliers, and Users
- ✅ Real-time search and filtering
- ✅ LocalStorage data persistence
- ✅ Responsive design
- ✅ React Router navigation
- ✅ Context API state management

## Tech Stack

- React 18
- Vite
- React Router v6
- Context API
- CSS (existing admin styles)

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
# Navigate to the project directory
cd admin-react

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── layout/          # Layout components (Sidebar, Header, Layout)
│   └── common/          # Reusable components (Modal, SearchBar, StatCard)
├── pages/               # Page components (Dashboard, Customers, Suppliers, Users)
├── context/             # React Context for state management
├── hooks/               # Custom hooks (useLocalStorage)
├── utils/               # Utility functions and mock data
└── styles/              # CSS styles
```

## Usage

The application runs on `http://localhost:3000` by default.

Navigate between pages using the sidebar:
- **Dashboard** - View statistics and recent activity
- **Customers** - Manage customer records
- **Suppliers** - Manage supplier records
- **Users** - Manage system users

## Features by Page

### Dashboard
- Statistics cards showing total counts
- Recent activity table
- Quick action buttons

### Customers/Suppliers/Users
- Search and filter functionality
- Add new records via modal forms
- Edit existing records
- Delete with confirmation
- Data persists in LocalStorage

## Development

The project uses Vite for fast development and hot module replacement.

All data is stored in browser LocalStorage with keys:
- `dotech_customers`
- `dotech_suppliers`
- `dotech_users`

## License

Private - DOTECH Internal Use Only
