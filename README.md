# SuperApp - All-in-One Delivery & Ride Platform

A full-stack, localization-focused platform inspired by Swiggy, Zomato, Rapido, and Blinkit.

## Features

- **Unified Dashboard**: Single interface for Food, Grocery, and Rides.
- **6 Roles**: User, Restaurant Manager, Grocery Manager, Delivery Partner, Rider, and Admin.
- **Apple-Style UI**: Liquid glass effects, 10-30-60 color rule, and smooth Framer Motion animations.
- **Live Tracking**: Real-time location updates using Mapbox and Socket.io.
- **Persistent Chat**: Secure messaging between users and partners stored in PostgreSQL.
- **Admin Control**: Centralized role management and commission tracking.
- **Distance-based Pricing**: Dynamic ride costs (₹3 - ₹15 per km).

## Tech Stack

- **Frontend**: Next.js (App Router), Tailwind CSS, Framer Motion, Shadcn UI.
- **Backend**: Node.js, Express, Socket.io, Drizzle ORM.
- **Database**: PostgreSQL.
- **Authentication**: JWT with Role-based Access Control (RBAC).
- **Notifications**: Firebase Cloud Messaging (FCM).

## Getting Started

### Prerequisites

- Node.js v18+
- PostgreSQL database
- Mapbox API Token
- Firebase Project

### Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```
3. Setup environment variables:
   - Copy `.env.example` to `.env` in both `client` and `server` folders and fill in your keys.
4. Run the development servers:
   - Server: `cd server && npm run dev`
   - Client: `cd client && npm run dev`

## UI/UX Principles

- **10-30-60 Rule**: 60% neutral background, 30% secondary colors, 10% vibrant accents.
- **Liquid Glass**: High-transparency, blurred backgrounds for a premium feel.
- **Smooth Transitions**: All state changes are accompanied by fluid animations.
