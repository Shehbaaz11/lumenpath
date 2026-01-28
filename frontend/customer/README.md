# DOTECH Customer Website

## Overview
This is the customer-facing website for DOTECH - a professional on-demand services marketplace in Qatar. The website allows customers to browse services, create accounts, login, and book services online.

## Features

### 🔐 Authentication System
- **Customer Signup**: New users can create accounts with name, email, phone, and password
- **Customer Login**: Existing users can login with email/phone and password
- **Session Management**: User sessions are persisted in localStorage
- **User Menu**: Logged-in users see a personalized menu with profile and logout options

### 🛍️ Dynamic Services
- **API Integration**: Services are loaded dynamically from the backend API (`/api/Services`)
- **Category Filtering**: Filter services by category (Cleaning, AC Services, Pest Control, etc.)
- **Search Functionality**: Real-time search across service names, categories, and descriptions
- **Service Cards**: Each service displays:
  - Service name and description
  - Category badge
  - Provider name with verification icon
  - Price and pricing type (Fixed/Hourly/Quote)
  - "Book Now" button

### 📅 Booking System
- **Login Required**: Users must be logged in to book services
- **Booking Form**: Includes:
  - Service date picker (future dates only)
  - Preferred time selection
  - Address input
  - Additional notes (optional)
  - Price summary
- **Booking Confirmation**: Shows success notification after booking

### 🎨 Modern UI/UX
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Professional Styling**: Modern gradient hero, card-based layout, smooth animations
- **Notification System**: Toast notifications for success/error/warning messages
- **Modal Dialogs**: Clean modals for login, signup, and booking
- **Smooth Scrolling**: Anchor links with smooth scroll behavior

## File Structure

```
frontend/customer/
├── index.html          # Main HTML structure
├── styles.css          # Complete CSS styling
├── app.js              # JavaScript application logic
└── package.json        # NPM configuration
```

## API Integration

The website connects to the DOTECH backend API at `http://localhost:5251/api`:

### Endpoints Used:
- `GET /api/Categories` - Load service categories
- `GET /api/Services` - Load available services
- `POST /api/Bookings` - Create new booking (to be implemented)
- `POST /api/Customers` - Register new customer (to be implemented)

### Demo Mode:
Currently, authentication and booking use simulated API calls for demonstration. In production:
1. Login should POST to `/api/Auth/Login`
2. Signup should POST to `/api/Customers`
3. Booking should POST to `/api/Bookings`

## Running the Website

### Option 1: Using NPM (Recommended)
```bash
cd frontend/customer
npm start
```
This will start a local server at `http://localhost:8080`

### Option 2: Using Live Server (VS Code)
1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"

### Option 3: Direct File Access
Simply open `index.html` in your browser (note: API calls may be blocked by CORS)

## User Testing Guide

### Test Scenario 1: Browse Services
1. Open the website
2. Scroll to "Our Services" section
3. Services should load automatically from the API
4. Click category filters to filter services
5. Use the search bar in the hero section

### Test Scenario 2: Customer Signup
1. Click "Sign Up" button in the header
2. Fill in the signup form:
   - Full Name: "Ahmed Al-Mansoori"
   - Email: "ahmed@example.com"
   - Phone: "+974 1234 5678"
   - Password: "Test@123"
3. Click "Create Account"
4. You should see a success notification
5. Header should now show user menu with your name

### Test Scenario 3: Customer Login
1. If logged in, click logout first
2. Click "Login" button
3. Enter any email and password (demo mode accepts any credentials)
4. Click "Login"
5. Header updates to show user menu

### Test Scenario 4: Book a Service
1. Ensure you're logged in
2. Find a service card
3. Click "Book Now"
4. Fill in the booking form:
   - Select a future date
   - Choose a time slot
   - Enter your address
   - Add notes (optional)
5. Click "Confirm Booking"
6. See success notification

### Test Scenario 5: Try Booking Without Login
1. Logout if logged in
2. Click "Book Now" on any service
3. Should see a warning to login first
4. Login modal should open automatically

## Design Highlights

### Color Scheme
- **Primary**: #14649C (DOTECH Blue)
- **Secondary**: #F97316 (Orange accent)
- **Success**: #10B981 (Green)
- **Text**: #1E293B (Dark slate)
- **Background**: #F8FAFC (Light gray)

### Typography
- **Headings**: Montserrat (Bold, 700-800 weight)
- **Body**: Inter (Regular, 400-600 weight)

### Key Components
1. **Hero Section**: Gradient background with search and stats
2. **Service Cards**: Hover effects, category badges, provider info
3. **Modals**: Smooth animations, backdrop blur
4. **Notifications**: Toast-style with auto-dismiss
5. **Forms**: Clean inputs with focus states

## Future Enhancements

### Phase 1 (Immediate)
- [ ] Connect to real authentication API
- [ ] Implement actual booking POST to backend
- [ ] Add form validation and error handling
- [ ] Show loading states during API calls

### Phase 2 (Short-term)
- [ ] My Bookings page for customers
- [ ] Customer profile management
- [ ] Service provider ratings and reviews
- [ ] Payment integration
- [ ] Email/SMS notifications

### Phase 3 (Long-term)
- [ ] Real-time booking status updates
- [ ] Chat with service providers
- [ ] Loyalty program
- [ ] Mobile app (React Native)
- [ ] Arabic language support

## Browser Compatibility
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## Notes for Developers

### State Management
- User session stored in `localStorage` as `dotech_customer`
- Services and categories cached in memory
- Selected service stored in `selectedService` variable

### Event Handling
- All event listeners set up in `setupEventListeners()`
- Modal open/close managed by `openModal()` and `closeModal()`
- Form submissions handled by async functions

### API Error Handling
- All API calls wrapped in try-catch
- Fallback demo data provided if API fails
- User-friendly error notifications

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## Support
For issues or questions, contact: support@dotech.qa

---

**Built with ❤️ for DOTECH Qatar**
