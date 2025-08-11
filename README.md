# HealEase - Healthcare Booking Platform

A modern healthcare booking platform built with React, TypeScript, and Supabase. Book appointments with trusted healthcare professionals quickly and securely.

## Features

- 🏥 Browse and book appointments with healthcare professionals
- 👨‍⚕️ Detailed doctor profiles and specializations
- 📅 Interactive appointment scheduling
- 👤 User profiles and health information management
- 🔐 Secure authentication and data protection
- 📱 Fully responsive design

## Technologies Used

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **Backend**: Supabase (Database, Authentication, Real-time)
- **Build Tool**: Vite
- **State Management**: TanStack Query
- **Routing**: React Router v6

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repository-url>
cd heal-ease-book
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Add your Supabase project URL and anon key

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:8080`.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── AuthPage.tsx    # Authentication component
│   ├── BookingForm.tsx # Appointment booking form
│   ├── DoctorCard.tsx  # Doctor profile cards
│   ├── Footer.tsx      # Footer component
│   └── Navbar.tsx      # Navigation component
├── hooks/              # Custom React hooks
├── integrations/       # External service integrations
│   └── supabase/      # Supabase configuration and types
├── lib/               # Utility functions
├── pages/             # Page components
│   ├── Index.tsx      # Homepage
│   ├── About.tsx      # About page
│   ├── Doctors.tsx    # Doctors listing
│   ├── Contact.tsx    # Contact page
│   ├── Appointments.tsx # Appointments management
│   └── Profile.tsx    # User profile
└── App.tsx            # Main application component
```

## Database Schema

The application uses Supabase with the following main tables:

- `health_profiles`: User health information and preferences
- `auth.users`: User authentication (managed by Supabase Auth)

## Deployment

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Deploy to Vercel

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Deploy to Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Configure environment variables in Netlify dashboard

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please contact us at support@healease.com or create an issue in this repository.