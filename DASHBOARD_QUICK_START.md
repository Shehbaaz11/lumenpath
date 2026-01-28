# 🚀 DOTECH Customer Dashboard - Quick Start Guide

## 📱 How to Access the Dashboard

### Step 1: Login
1. Open the DOTECH website: `http://127.0.0.1:8080`
2. Click the **"Login"** button in the header
3. Enter your credentials:
   - Email: `sarah.ahmed@test.qa`
   - Password: `Sarah@123`
4. Click **"Login"**

### Step 2: Access Dashboard
Once logged in, you'll see your name in the header. Click on it to reveal the dropdown menu:
- **My Bookings** - View all your bookings
- **Profile** - Manage your account
- **Logout** - Sign out

---

## 🎯 Dashboard Features Overview

### 1. Overview Section (Default View)
**What you'll see:**
- Welcome message with your name
- 4 stat cards showing:
  - Total Bookings
  - Completed Bookings
  - Pending Bookings
  - Total Spent
- Quick action buttons
- Your 3 most recent bookings

**What you can do:**
- Click "Book New Service" to browse services
- Click "View All Bookings" to see complete history
- Click "Edit Profile" to update your information

---

### 2. My Bookings Section
**What you'll see:**
- Complete list of all your bookings
- Filter buttons at the top
- Each booking shows:
  - Service name
  - Booking reference (e.g., BK-20260116-1641)
  - Scheduled date
  - Provider name
  - Amount
  - Status (Pending, Confirmed, Completed, Cancelled)

**What you can do:**
- **Filter bookings** by status (All, Pending, Confirmed, Completed, Cancelled)
- **Cancel booking** - For pending/confirmed bookings
- **Rate service** - For completed bookings
- **View details** - See full booking information

**How to filter:**
1. Click on any filter button (e.g., "Pending")
2. Only bookings with that status will show
3. Click "All" to see everything again

---

### 3. Profile Section
**What you'll see:**
- Your profile avatar (icon)
- Your name and email
- Editable form with:
  - Full Name
  - Email
  - Phone Number
  - Address

**What you can do:**
- **Update your information:**
  1. Click in any field to edit
  2. Make your changes
  3. Click "Save Changes"
  4. You'll see a success notification
- **Change password:**
  1. Click "Change Password" button
  2. (Feature coming soon)

---

### 4. Notifications Section
**What you'll see:**
- List of all notifications
- Unread count badge in sidebar
- Different types:
  - ✅ Success (green) - Confirmations
  - ℹ️ Info (blue) - Updates
  - ⚠️ Warning (orange) - Reminders
  - ❌ Error (red) - Issues
  - 🎁 Promo (pink) - Offers

**What you can do:**
- **Mark individual notification as read:**
  - Click the checkmark icon on unread notifications
- **Mark all as read:**
  - Click "Mark All as Read" button at the top
- **View notification details:**
  - Each shows title, message, and timestamp

---

### 5. Saved Addresses Section
**What you'll see:**
- List of your saved addresses
- Each address shows:
  - Label (Home, Office, etc.)
  - Full address
  - Default badge (if it's your default)

**What you can do:**
- **Add new address:**
  - Click "Add New Address" button
  - (Feature coming soon)
- **Edit address:**
  - Click the edit icon (pencil)
  - (Feature coming soon)
- **Delete address:**
  - Click the delete icon (trash)
  - Confirm deletion
- **Set as default:**
  - Click "Set as Default" button
  - This address will be pre-selected for bookings

---

## 🎨 Dashboard Navigation

### Sidebar Menu
The left sidebar shows all available sections:
- 📊 **Overview** - Dashboard home
- 📅 **My Bookings** - Booking history (shows count)
- 👤 **Profile** - Account settings
- 🔔 **Notifications** - Messages (shows unread count)
- 📍 **Saved Addresses** - Address book

**How to navigate:**
1. Click any menu item
2. The section will load instantly
3. Active section is highlighted in blue

### Quick Actions
From the Overview section:
- **Book New Service** - Takes you to services page
- **View All Bookings** - Opens bookings section
- **Edit Profile** - Opens profile section

### Back to Home
- Click "Back to Home" button in the header
- Returns to the main website
- Dashboard closes

---

## 📊 Understanding Your Stats

### Total Bookings
- Shows how many services you've booked
- Includes all statuses (pending, completed, cancelled)

### Completed Bookings
- Services that have been finished
- Ready for rating/review

### Pending Bookings
- Bookings waiting for confirmation
- Includes "Requested" and "Confirmed" status

### Total Spent
- Sum of all booking amounts
- Shown in QAR (Qatari Riyal)

---

## 🏷️ Status Badges Explained

| Badge Color | Status | Meaning |
|-------------|--------|---------|
| 🟡 Yellow | Requested | Waiting for provider confirmation |
| 🔵 Blue | Confirmed | Provider accepted, scheduled |
| 🟢 Green | Completed | Service finished successfully |
| 🔴 Red | Cancelled | Booking was cancelled |
| 🟣 Purple | In Progress | Service currently being performed |

---

## 💡 Tips & Tricks

### Quick Booking Check
1. Look at the sidebar badge next to "My Bookings"
2. Shows total number of bookings
3. Quick way to see if you have active bookings

### Notification Alerts
1. Red badge on "Notifications" shows unread count
2. Click to see what's new
3. Mark as read to clear the badge

### Profile Updates
1. Changes save immediately
2. Green notification confirms success
3. Your name in header updates automatically

### Filtering Bookings
1. Use filters to find specific bookings quickly
2. "Pending" shows what needs attention
3. "Completed" shows what you can rate

---

## 🔍 Troubleshooting

### Dashboard not loading?
- Make sure you're logged in
- Check that you clicked "My Bookings" or "Profile"
- Refresh the page

### Bookings not showing?
- Check if filters are active
- Click "All" to see everything
- Make sure you have bookings in the database

### Can't update profile?
- Check all required fields are filled
- Email must be valid format
- Click "Save Changes" button

### Notifications not appearing?
- They're currently mock data for demo
- Will be replaced with real API data

---

## 🎯 Common Tasks

### Task: View my upcoming bookings
1. Click "My Bookings" in sidebar
2. Click "Pending" filter
3. See all upcoming services

### Task: Check how much I've spent
1. Go to "Overview" section
2. Look at "Total Spent" stat card
3. Shows amount in QAR

### Task: Update my phone number
1. Go to "Profile" section
2. Click in "Phone Number" field
3. Enter new number
4. Click "Save Changes"

### Task: See my recent activity
1. Stay on "Overview" section
2. Scroll to "Recent Bookings"
3. See last 3 bookings

### Task: Set a default address
1. Go to "Saved Addresses"
2. Find the address you want
3. Click "Set as Default"
4. See "Default" badge appear

---

## 📱 Mobile Usage

The dashboard is fully responsive:
- **Sidebar** becomes horizontal on mobile
- **Stats** stack vertically
- **Forms** use single column
- **Buttons** are touch-optimized

**Mobile Tips:**
- Swipe sidebar to see all options
- Tap icons to navigate
- Forms auto-focus on tap

---

## ✨ What's Next?

After exploring the dashboard, you can:
1. **Book a new service** - Click "Book New Service"
2. **Browse services** - Return to home page
3. **Manage bookings** - Cancel or reschedule
4. **Update profile** - Keep information current
5. **Check notifications** - Stay informed

---

## 🎉 Enjoy Your Dashboard!

The DOTECH Customer Dashboard gives you complete control over your service bookings. Explore all the features and manage your account with ease!

**Need Help?**
- Check the main documentation: `CUSTOMER_DASHBOARD_COMPLETE.md`
- Contact support via the Contact page
- Email: support@dotech.qa

---

**Happy Booking! 🚀**
