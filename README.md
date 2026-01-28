# 🚀 DOTECH - On-Demand Services Marketplace

**Full-Stack Platform for Qatar's Home & Office Services Market**

[![.NET](https://img.shields.io/badge/.NET-8.0-512BD4)](https://dotnet.microsoft.com/)
[![React](https://img.shields.io/badge/React-18-61DAFB)](https://reactjs.org/)
[![React Native](https://img.shields.io/badge/React%20Native-Latest-61DAFB)](https://reactnative.dev/)
[![SQL Server](https://img.shields.io/badge/SQL%20Server-2022-CC2927)](https://www.microsoft.com/sql-server)
[![Azure](https://img.shields.io/badge/Azure-Cloud-0078D4)](https://azure.microsoft.com/)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Documentation](#documentation)
- [Development](#development)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

DOTECH is a production-ready, full-stack on-demand services marketplace designed specifically for the Qatar market. The platform connects customers with verified service providers across essential categories including Cleaning, AC Maintenance, Electrical, and Plumbing services.

### Key Highlights

- 🏗️ **Clean Architecture**: Scalable .NET Core backend with separation of concerns
- 📱 **Mobile-First**: Native-like experience with React Native
- 🔐 **Secure**: JWT authentication, PCI-compliant payments, comprehensive audit logging
- 💰 **Monetizable**: Built-in commission engine and provider payout system
- 🌍 **Localized**: Full English and Arabic support with RTL layout
- ☁️ **Cloud-Ready**: Azure-optimized with auto-scaling and geo-redundancy

---

## ✨ Features

### For Customers

- 📞 **Phone OTP Authentication**: Quick signup with mobile number
- 🔍 **Smart Service Discovery**: Search by category, location, rating, and price
- 📅 **Easy Booking**: Select service, date, time, and address in minutes
- 💳 **Secure Payments**: Card, Apple Pay, Google Pay support
- ⭐ **Rating & Reviews**: Rate providers and share experiences
- 📍 **Address Management**: Save multiple addresses for quick booking
- 🔔 **Real-Time Notifications**: Track booking status with push notifications

### For Service Providers

- 📝 **KYC Onboarding**: Secure verification process with document upload
- 💼 **Service Management**: Create and price your service offerings
- 📊 **Job Dashboard**: Accept/decline requests, manage schedule
- 💰 **Earnings Tracking**: Real-time earnings and payout history
- 📅 **Availability Calendar**: Set working hours and unavailable dates
- ⭐ **Reputation Building**: Showcase ratings and portfolio

### For Administrators

- 📈 **Analytics Dashboard**: Revenue, bookings, and user metrics
- ✅ **Provider Verification**: Review and approve provider applications
- 🔍 **Booking Oversight**: Monitor all bookings and resolve disputes
- 💵 **Commission Management**: Configure platform commission rates
- 📊 **Reporting**: Generate revenue and performance reports
- 🔐 **Audit Logs**: Complete system activity tracking

---

## 🛠️ Technology Stack

### Backend

- **Framework**: ASP.NET Core 8.0 Web API
- **Architecture**: Clean/Onion Architecture
- **ORM**: Entity Framework Core (Code-First)
- **Database**: Microsoft SQL Server 2022
- **Caching**: Azure Redis Cache
- **Authentication**: JWT + Refresh Tokens
- **API Documentation**: Swagger/OpenAPI

### Frontend

- **Web (Admin)**: React 18 + TypeScript + Vite
- **Mobile**: React Native (iOS & Android)
- **State Management**: Redux Toolkit + RTK Query
- **UI Library**: Material-UI (Admin), React Native Paper (Mobile)
- **Maps**: Google Maps API

### Infrastructure

- **Cloud**: Microsoft Azure
- **Containerization**: Docker
- **CI/CD**: GitHub Actions
- **Monitoring**: Application Insights
- **Storage**: Azure Blob Storage
- **CDN**: Azure Front Door

### External Services

- **Payments**: Tap Payments (Qatar-compliant)
- **SMS**: Twilio / AWS SNS
- **Push Notifications**: Firebase Cloud Messaging
- **Maps**: Google Maps Platform

---

## 📁 Project Structure

```
dotech/
├── backend/
│   ├── src/
│   │   ├── Dotech.API/              # Web API entry point
│   │   ├── Dotech.Application/      # Business logic & use cases
│   │   ├── Dotech.Domain/           # Domain entities & interfaces
│   │   └── Dotech.Infrastructure/   # Data access & external services
│   └── tests/
│       ├── Dotech.UnitTests/
│       └── Dotech.IntegrationTests/
├── frontend/
│   └── admin-panel/                 # React admin dashboard
│       ├── src/
│       │   ├── components/
│       │   ├── features/
│       │   ├── store/
│       │   └── services/
│       └── package.json
├── mobile/
│   ├── customer-app/                # Customer React Native app
│   │   ├── src/
│   │   │   ├── screens/
│   │   │   ├── components/
│   │   │   ├── navigation/
│   │   │   └── store/
│   │   ├── android/
│   │   └── ios/
│   └── provider-app/                # Provider React Native app
│       └── [similar structure]
├── database/
│   └── migrations/
│       ├── 01_CreateTables.sql
│       ├── 02_CreateIndexes.sql
│       └── 03_SeedData.sql
├── docs/
│   ├── PRD.md
│   ├── API_Endpoints.md
│   ├── Deployment_Guide.md
│   └── implementation_plan.md
├── .github/
│   └── workflows/
│       ├── backend-api.yml
│       ├── admin-panel.yml
│       └── mobile-apps.yml
├── docker-compose.yml
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [.NET 8.0 SDK](https://dotnet.microsoft.com/download)
- [Node.js 18+](https://nodejs.org/)
- [SQL Server 2022](https://www.microsoft.com/sql-server) or [Docker](https://www.docker.com/)
- [Redis](https://redis.io/) (or use Docker)
- [Git](https://git-scm.com/)

### Quick Start with Docker

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourorg/dotech.git
   cd dotech
   ```

2. **Start all services**:
   ```bash
   docker-compose up -d
   ```

3. **Apply database migrations**:
   ```bash
   docker exec -it dotech-sqlserver /opt/mssql-tools/bin/sqlcmd \
     -S localhost -U sa -P 'YourStrong@Passw0rd' \
     -i /database/migrations/01_CreateTables.sql
   ```

4. **Access the applications**:
   - API: http://localhost:5000
   - Swagger: http://localhost:5000/swagger
   - Admin Panel: http://localhost:3000

### Manual Setup

#### Backend API

```bash
cd backend/src/Dotech.API

# Restore dependencies
dotnet restore

# Update database connection string in appsettings.Development.json

# Apply migrations
dotnet ef database update --project ../Dotech.Infrastructure

# Run API
dotnet run
```

#### Admin Panel

```bash
cd frontend/admin-panel

# Install dependencies
npm install

# Set API URL in .env.development
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env.development

# Start development server
npm run dev
```

#### Mobile Apps

```bash
cd mobile/customer-app

# Install dependencies
npm install

# iOS
cd ios && pod install && cd ..
npx react-native run-ios

# Android
npx react-native run-android
```

---

## 📚 Documentation

Comprehensive documentation is available in the `docs/` directory and as artifacts:

- **[Product Requirements Document (PRD)](./docs/PRD.md)**: Complete product specifications, user personas, and feature requirements
- **[Implementation Plan](./docs/implementation_plan.md)**: Technical architecture, component design, and verification plan
- **[API Endpoints](./docs/API_Endpoints.md)**: Complete REST API documentation with request/response schemas
- **[Deployment Guide](./docs/Deployment_Guide.md)**: Azure setup, CI/CD pipelines, and production deployment procedures
- **[Task Breakdown](./docs/task.md)**: Development task checklist organized by phase

### Database Documentation

- **[Schema Scripts](./database/migrations/)**: SQL Server table creation, indexes, and seed data
- **Tables**: 21 core tables covering users, bookings, payments, reviews, and audit logs
- **Views**: Pre-built analytics views for reporting
- **Stored Procedures**: Commission calculation, booking reference generation, provider rating updates

---

## 💻 Development

### Code Style

- **Backend**: Follow [C# Coding Conventions](https://docs.microsoft.com/en-us/dotnet/csharp/fundamentals/coding-style/coding-conventions)
- **Frontend**: ESLint + Prettier configuration included
- **Commits**: Use [Conventional Commits](https://www.conventionalcommits.org/)

### Testing

**Backend**:
```bash
# Run all tests
dotnet test

# Run with coverage
dotnet test /p:CollectCoverage=true
```

**Frontend**:
```bash
# Run tests
npm test

# Run with coverage
npm test -- --coverage
```

### Database Migrations

**Create new migration**:
```bash
cd backend/src/Dotech.Infrastructure
dotnet ef migrations add MigrationName --startup-project ../Dotech.API
```

**Apply migration**:
```bash
dotnet ef database update --startup-project ../Dotech.API
```

**Generate SQL script**:
```bash
dotnet ef migrations script --output migration.sql --startup-project ../Dotech.API
```

---

## 🚢 Deployment

### Environments

- **Development**: Local development with Docker
- **Staging**: Azure App Service (auto-deploy from `develop` branch)
- **Production**: Azure App Service (manual approval from `main` branch)

### Deployment Process

1. **Merge to `develop`**: Auto-deploys to staging
2. **Run smoke tests**: Verify staging deployment
3. **Create release PR**: `develop` → `main`
4. **Approve & merge**: Triggers production deployment
5. **Monitor**: Check Application Insights for errors

See [Deployment Guide](./docs/Deployment_Guide.md) for detailed instructions.

---

## 🔐 Security

- **Authentication**: JWT with 15-minute expiry + refresh tokens
- **Authorization**: Role-based + policy-based access control
- **Data Protection**: Encryption at rest (TDE) and in transit (TLS 1.3)
- **PCI Compliance**: No card data storage, payment gateway handles all sensitive data
- **Audit Logging**: All API calls and admin actions logged
- **Rate Limiting**: 100 req/min per IP, 1000 req/hour per user

---

## 📊 Monitoring

### Application Insights

- **Performance**: API response times, database queries
- **Errors**: Exception tracking with stack traces
- **Usage**: User flows, feature adoption
- **Custom Events**: Booking lifecycle, payment transactions

### Alerts

- API error rate > 5%
- API response time > 1s (95th percentile)
- Payment failure rate > 5%
- Database DTU > 80%

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Pull Request Guidelines

- Follow code style guidelines
- Add tests for new features
- Update documentation
- Ensure all tests pass
- Get approval from 2 reviewers

---

## 📝 License

This project is proprietary and confidential. All rights reserved.

---

## 👥 Team

- **Product Manager**: [Name]
- **Tech Lead**: [Name]
- **Backend Lead**: [Name]
- **Frontend Lead**: [Name]
- **Mobile Lead**: [Name]
- **DevOps Lead**: [Name]

---

## 📞 Support

- **Email**: support@dotech.qa
- **Developer Portal**: https://developers.dotech.qa
- **Issue Tracker**: https://github.com/yourorg/dotech/issues

---

## 🗺️ Roadmap

### MVP (Months 1-3) ✅

- Core booking flow
- Phone OTP authentication
- Payment integration
- Rating system
- Admin panel

### Phase 2 (Months 4-6)

- In-app chat
- Subscription plans
- Advanced search
- Loyalty program

### Phase 3 (Months 7-12)

- Video consultations
- AI-powered matching
- Dynamic pricing
- B2B portal

### Phase 4 (Year 2+)

- GCC expansion
- Multi-currency
- White-label solution
- Marketplace for products

---

## 🙏 Acknowledgments

- Built with ❤️ for the Qatar market
- Inspired by best practices from Uber, Airbnb, and ServiceMarket
- Special thanks to the open-source community

---

**Made with 🚀 by the DOTECH Team**

