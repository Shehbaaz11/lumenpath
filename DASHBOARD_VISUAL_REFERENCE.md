# 🎨 DOTECH Customer Dashboard - Visual Reference

## 📐 Layout Structure

```
┌─────────────────────────────────────────────────────────────┐
│  DOTECH Header (Fixed)                                      │
│  [Logo] [Nav Links]              [User Menu ▼]              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  Dashboard Header                                           │
│  My Dashboard                        [← Back to Home]       │
└─────────────────────────────────────────────────────────────┘

┌──────────────┬──────────────────────────────────────────────┐
│              │                                              │
│   SIDEBAR    │         MAIN CONTENT AREA                    │
│              │                                              │
│  📊 Overview │  ┌────────────────────────────────────────┐ │
│  📅 Bookings │  │                                        │ │
│  👤 Profile  │  │     Active Section Content             │ │
│  🔔 Notifs   │  │                                        │ │
│  📍 Address  │  │                                        │ │
│              │  └────────────────────────────────────────┘ │
│              │                                              │
└──────────────┴──────────────────────────────────────────────┘
```

---

## 1️⃣ Overview Section

```
┌────────────────────────────────────────────────────────────┐
│  Welcome back, Sarah!                                      │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │ 📅  5    │  │ ✅  3    │  │ ⏰  2    │  │ ⭐ 1250  │ │
│  │ Total    │  │ Complete │  │ Pending  │  │ QAR      │ │
│  │ Bookings │  │          │  │          │  │ Spent    │ │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘ │
│                                                            │
├────────────────────────────────────────────────────────────┤
│  Quick Actions                                             │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐     │
│  │ ➕ Book New  │ │ 📋 View All  │ │ ✏️ Edit      │     │
│  │   Service    │ │   Bookings   │ │   Profile    │     │
│  └──────────────┘ └──────────────┘ └──────────────┘     │
├────────────────────────────────────────────────────────────┤
│  Recent Bookings                                           │
│  ┌────────────────────────────────────────────────────┐   │
│  │ Deep Home Cleaning              [Requested]       │   │
│  │ 📅 Jan 26, 2026  👤 Ali Rahman  💰 250 QAR       │   │
│  │ Ref: BK-20260115-1518                             │   │
│  └────────────────────────────────────────────────────┘   │
│  ┌────────────────────────────────────────────────────┐   │
│  │ AC Maintenance                  [Completed]       │   │
│  │ 📅 Jan 20, 2026  👤 Mohammed    💰 150 QAR       │   │
│  │ Ref: BK-20260110-2341                             │   │
│  └────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────┘
```

---

## 2️⃣ My Bookings Section

```
┌────────────────────────────────────────────────────────────┐
│  My Bookings                                               │
│  [All] [Pending] [Confirmed] [Completed] [Cancelled]      │
├────────────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────────┐   │
│  │ Deep Home Cleaning              [🟡 Requested]    │   │
│  │ Ref: BK-20260115-1518                             │   │
│  │                                                    │   │
│  │ 📅 Scheduled: Jan 26, 2026                        │   │
│  │ 👤 Provider: Ali Rahman                           │   │
│  │ 💰 Amount: 250 QAR                                │   │
│  │ ⏰ Booked: Jan 15, 2026                           │   │
│  │                                                    │   │
│  │ [❌ Cancel] [👁️ View Details]                     │   │
│  └────────────────────────────────────────────────────┘   │
│                                                            │
│  ┌────────────────────────────────────────────────────┐   │
│  │ AC Maintenance & Repair         [🟢 Completed]    │   │
│  │ Ref: BK-20260110-2341                             │   │
│  │                                                    │   │
│  │ 📅 Scheduled: Jan 20, 2026                        │   │
│  │ 👤 Provider: Mohammed Hassan                      │   │
│  │ 💰 Amount: 150 QAR                                │   │
│  │ ⏰ Booked: Jan 10, 2026                           │   │
│  │                                                    │   │
│  │ [⭐ Rate Service] [👁️ View Details]               │   │
│  └────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────┘
```

---

## 3️⃣ Profile Section

```
┌────────────────────────────────────────────────────────────┐
│  My Profile                                                │
├────────────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────────┐   │
│  │  👤                                                │   │
│  │  [Avatar]   Sarah Ahmed                           │   │
│  │             sarah.ahmed@test.qa                   │   │
│  └────────────────────────────────────────────────────┘   │
│                                                            │
│  ┌─────────────────────┬─────────────────────┐           │
│  │ Full Name           │ Email               │           │
│  │ [Sarah Ahmed      ] │ [sarah@test.qa    ] │           │
│  └─────────────────────┴─────────────────────┘           │
│                                                            │
│  ┌─────────────────────┬─────────────────────┐           │
│  │ Phone Number        │ Address             │           │
│  │ [+974 5555 7777   ] │ [Doha, Qatar      ] │           │
│  └─────────────────────┴─────────────────────┘           │
│                                                            │
│  [💾 Save Changes]  [🔑 Change Password]                 │
└────────────────────────────────────────────────────────────┘
```

---

## 4️⃣ Notifications Section

```
┌────────────────────────────────────────────────────────────┐
│  Notifications                    [✓✓ Mark All as Read]   │
├────────────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────────┐   │
│  │ ✅  Booking Confirmed                        [✓]  │   │
│  │     Your booking for Deep Home Cleaning has been  │   │
│  │     confirmed                                     │   │
│  │     Just now                                      │   │
│  └────────────────────────────────────────────────────┘   │
│                                                            │
│  ┌────────────────────────────────────────────────────┐   │
│  │ ℹ️  Service Completed                        [✓]  │   │
│  │     Your AC Maintenance service has been          │   │
│  │     completed. Please rate your experience.       │   │
│  │     Yesterday                                     │   │
│  └────────────────────────────────────────────────────┘   │
│                                                            │
│  ┌────────────────────────────────────────────────────┐   │
│  │ 🎁  Special Offer                                 │   │
│  │     Get 20% off on your next booking!             │   │
│  │     Use code: DOTECH20                            │   │
│  │     2 days ago                                    │   │
│  └────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────┘
```

---

## 5️⃣ Saved Addresses Section

```
┌────────────────────────────────────────────────────────────┐
│  Saved Addresses                    [➕ Add New Address]  │
├────────────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────────┐   │
│  │ Home [Default]                      [✏️] [🗑️]     │   │
│  │ 📍 Villa 123, West Bay, Doha, Qatar               │   │
│  └────────────────────────────────────────────────────┘   │
│                                                            │
│  ┌────────────────────────────────────────────────────┐   │
│  │ Office                              [✏️] [🗑️]     │   │
│  │ 📍 Tower 5, Floor 12, Lusail, Qatar               │   │
│  │ [Set as Default]                                  │   │
│  └────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────┘
```

---

## 🎨 Color Coding

### Status Badges
```
🟡 Requested  - Yellow/Orange (#F59E0B)
🔵 Confirmed  - Blue (#3B82F6)
🟢 Completed  - Green (#10B981)
🔴 Cancelled  - Red (#EF4444)
🟣 In Progress- Purple (#8B5CF6)
```

### Notification Icons
```
✅ Success    - Green background
ℹ️ Info       - Blue background
⚠️ Warning    - Orange background
❌ Error      - Red background
🎁 Promo      - Pink background
```

### Stat Card Icons
```
📅 Primary    - Blue gradient
✅ Success    - Green gradient
⏰ Warning    - Orange gradient
⭐ Info       - Blue gradient
```

---

## 📱 Mobile View

```
┌─────────────────────────┐
│  DOTECH Header          │
│  [☰] DOTECH  [User ▼]  │
├─────────────────────────┤
│  Dashboard              │
│  [← Back]               │
├─────────────────────────┤
│  [📊][📅][👤][🔔][📍] │  ← Horizontal Nav
├─────────────────────────┤
│                         │
│  Welcome, Sarah!        │
│                         │
│  ┌─────────────────┐   │
│  │ 📅  5           │   │
│  │ Total Bookings  │   │
│  └─────────────────┘   │
│                         │
│  ┌─────────────────┐   │
│  │ ✅  3           │   │
│  │ Completed       │   │
│  └─────────────────┘   │
│                         │
│  ┌─────────────────┐   │
│  │ ➕ Book New     │   │
│  │   Service       │   │
│  └─────────────────┘   │
│                         │
│  Recent Bookings        │
│  ┌─────────────────┐   │
│  │ Deep Cleaning   │   │
│  │ [Requested]     │   │
│  │ 📅 Jan 26       │   │
│  │ 💰 250 QAR      │   │
│  └─────────────────┘   │
│                         │
└─────────────────────────┘
```

---

## 🎯 Interactive Elements

### Buttons
```
Primary:    [💾 Save Changes]     - Blue, white text
Outline:    [🔑 Change Password]  - Blue border, blue text
Danger:     [❌ Cancel]            - Red border, red text
Icon:       [✏️] [🗑️]             - Circular, gray background
```

### Hover Effects
```
Cards:      Lift up + shadow
Buttons:    Darken + shadow
Nav Items:  Background color change
Links:      Color change
```

### Loading States
```
┌─────────────────────┐
│   🔄 (spinning)     │
│ Loading bookings... │
└─────────────────────┘
```

### Empty States
```
┌─────────────────────┐
│   📅 (faded)        │
│ No bookings yet     │
│ [Book Service]      │
└─────────────────────┘
```

---

## 🔄 Animations

### Page Transitions
```
Fade In:    0.3s ease
Slide Up:   From 10px below
Opacity:    0 → 1
```

### Hover Effects
```
Transform:  translateY(-2px)
Shadow:     Increase
Duration:   0.3s
```

### Modal Animations
```
Entry:      Slide down from top
Exit:       Fade out
Overlay:    Blur background
```

---

## 📐 Spacing System

```
Gap between cards:      16px
Padding inside cards:   20px
Section margins:        24px
Container padding:      32px
Sidebar width:          280px
Content max-width:      100%
```

---

## 🎨 Typography

```
Page Title:       2rem (32px) - Montserrat Bold
Section Title:    1.8rem (29px) - Montserrat Bold
Card Title:       1.1rem (18px) - Montserrat Bold
Body Text:        1rem (16px) - Inter Regular
Small Text:       0.9rem (14px) - Inter Regular
Tiny Text:        0.8rem (13px) - Inter Regular
```

---

## 🖼️ Component Sizes

```
Stat Card:        200px min-width, auto height
Booking Card:     Full width, auto height
Profile Avatar:   100px × 100px
Notification Icon: 40px × 40px
Badge:            Auto width, 24px height
Button:           Auto width, 40px height
Input Field:      Full width, 44px height
```

---

This visual reference shows exactly how each section of the dashboard looks and behaves!

🎨 **Beautiful, Functional, and User-Friendly!** ✨
