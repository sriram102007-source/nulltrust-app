# NullTrust - Zero-Trust Security Platform

Enterprise-grade zero-trust security web application built with Next.js, TypeScript, and Tailwind CSS.

## Philosophy

**Never Trust. Always Verify.**

NullTrust embodies zero-trust principles where no user, device, or network is trusted by default. Every access request is verified, every connection is secured, and every interaction is monitored.

## Features

- 🔐 **Zero-Trust Architecture** - Trust nothing, verify everything
- 🎨 **Enterprise Design** - Maroon-themed, minimal, and professional
- 🔄 **Contact Verification** - Continuous verification with trust levels
- 📱 **Responsive UI** - Mobile-first design with Tailwind CSS
- ♿ **Accessible** - High contrast, WCAG compliant
- 📦 **Production-Ready** - Well-structured, documented, extensible

## Tech Stack

- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Node**: 18+
- **Package Manager**: npm

## Project Structure

```
nulltrust/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with header/footer
│   ├── page.tsx                 # Home/landing page
│   ├── globals.css              # Global styles
│   ├── login/
│   │   └── page.tsx             # Login page
│   └── contacts/
│       └── page.tsx             # Contacts management page
├── components/                   # Reusable React components
│   ├── Button.tsx               # Button component
│   ├── Input.tsx                # Input field component
│   ├── Card.tsx                 # Card/container component
│   ├── Badge.tsx                # Trust level badges
│   ├── Header.tsx               # Navigation header
│   └── Hero.tsx                 # Landing page hero
├── tailwind.config.ts           # Tailwind configuration with maroon theme
├── tsconfig.json                # TypeScript configuration
├── next.config.ts               # Next.js configuration
├── package.json                 # Dependencies
└── README.md                    # This file
```

## Color Theme

### Primary Colors
- **Maroon** (#8b5a5f) - Primary brand color, used for CTAs and highlights
- **Maroon Dark** (#69393f) - Hover states and active elements
- **Stone** (neutral grays) - Backgrounds and text

### Accent Colors
- **Gold** (#c9ad84) - Muted highlights for medium trust levels
- **Green** - High trust levels
- **Red** - Low trust levels, warnings

## Pages

### Home Page (`/`)
- Hero section with zero-trust messaging
- Call-to-action buttons
- Trust principles overview
- Enterprise branding

### Login Page (`/login`)
- Email and password authentication
- SSO/SAML integration placeholders
- Zero-trust security notice
- Form validation
- Loading states

### Contacts Page (`/contacts`)
- Display list of verified contacts
- Trust level badges (Low/Medium/High)
- Last verified timestamps
- Search and filter functionality
- Contact verification actions
- Static dummy data (no backend yet)

## Components

### Button Component
Reusable button with variants: Primary, Secondary, Outline
Sizes: sm, md, lg
Full-width support

### Input Component
Form input with labels, error messages, helper text, and validation

### Card Component
Container with border, shadow, and hover states

### Badge Component
Trust level indicators (Low/Medium/High)

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Production Roadmap

- [ ] **Authentication**: Implement actual Zero-Trust auth flow
- [ ] **Backend API**: Replace dummy data with real endpoints
- [ ] **MFA**: Multi-factor authentication support
- [ ] **RBAC**: Role-based access control
- [ ] **Device Verification**: Device trust scoring
- [ ] **Risk Assessment**: Risk-based adaptive authentication
- [ ] **Audit Logging**: Security event logging
- [ ] **Dashboard**: User dashboard and analytics
- [ ] **Admin Panel**: Tenant and user management

## Architecture

This is a production-ready application scaffold following enterprise best practices:
- Fully typed with TypeScript
- Reusable component architecture
- Tailwind CSS theming with custom colors
- Zero-trust philosophy
- Accessible UI/UX
- Well-documented code

## License

Proprietary - NullTrust Security
