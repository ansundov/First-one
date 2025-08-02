# Home Services App

A React TypeScript application for connecting homeowners with verified service professionals including electricians, plumbers, HVAC technicians, carpenters, painters, and other home workers.

## Features

### 🔍 **Smart Search & Filtering**
- Search by provider name, service type, specialties, or location
- Filter by service type (electrician, plumber, HVAC, carpenter, painter, handyman, roofer, locksmith, appliance repair, cleaning)
- Filter by location, minimum rating, maximum price per hour
- Show only available providers

### 👤 **Provider Profiles**
- Professional profile photos
- Age, experience level, and verification status
- Star ratings with customer reviews
- Hourly pricing (higher rated providers = higher prices)
- Specialties and skills
- Availability status
- Contact information (phone & email)

### 📊 **Sorting Options**
- Highest rating first
- Price: Low to High
- Price: High to Low
- Most experience
- Alphabetical by name

### 🎨 **Modern UI/UX**
- Responsive design for all devices
- Clean, professional interface
- Hover effects and smooth transitions
- Icons for easy recognition
- Color-coded availability indicators

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Create React App

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd home-services-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

## Usage

### Finding a Service Provider

1. **Search**: Use the search bar to find providers by name, service type, or specialty
2. **Filter**: Use the filter options to narrow down results by:
   - Service type
   - Location
   - Minimum rating
   - Maximum price per hour
   - Availability status
3. **Sort**: Choose how to sort results (rating, price, experience, name)
4. **Contact**: Click "Contact Now" on available providers to get their contact information

### Understanding Provider Cards

Each provider card displays:
- **Profile photo** with verification badge (✓ for verified providers)
- **Basic info**: Name, age, service type
- **Ratings**: Star rating and number of reviews
- **Experience**: Years of experience
- **Location**: Service area
- **Pricing**: Hourly rate
- **Description**: Professional background
- **Specialties**: Areas of expertise (first 3 shown, "+X more" for additional)
- **Availability**: Green (Available) or Red (Busy) indicator
- **Contact button**: Enabled only for available providers

## Project Structure

```
src/
├── components/
│   ├── ServiceProviderCard.tsx    # Individual provider card component
│   ├── ServiceProviderList.tsx    # Main list component with search/filter
│   └── SearchFilter.tsx           # Search and filter controls
├── data/
│   └── sampleData.ts             # Sample provider data
├── types/
│   └── index.ts                  # TypeScript interfaces
├── App.tsx                       # Main app component
├── App.css                       # App styles
├── index.tsx                     # App entry point
└── index.css                     # Global styles with Tailwind
```

## Sample Data

The app includes 8 sample service providers across different categories:
- **Electricians**: Mike Johnson (master, 20 years), Tom Wilson (6 years)
- **Plumbers**: Carlos Rodriguez (15 years), Steve Anderson (25 years)
- **HVAC**: Jennifer Adams (10 years)
- **Carpenter**: Maria Garcia (18 years)
- **Handyman**: Alex Thompson (12 years)
- **Painter**: Rachel Kim (8 years)

Each provider has:
- Realistic profile information
- Customer reviews and ratings
- Pricing that correlates with experience and rating
- Varied availability status
- Location across different city areas

## Key Features Explanation

### Rating System
- 5-star rating system with half-star support
- Higher ratings typically correlate with higher hourly rates
- Review count displayed alongside rating

### Pricing Logic
- Higher rated and more experienced providers charge more
- Pricing ranges from $45-$95 per hour
- Price filtering helps users find providers within budget

### Verification System
- Green checkmark indicates verified providers
- All sample providers are verified for demonstration

### Responsive Design
- Grid layout: 1 column (mobile), 2 columns (tablet), 3 columns (desktop)
- All components are fully responsive
- Touch-friendly interface for mobile devices

## Future Enhancements

Potential features for production version:
- User authentication and profiles
- Real-time booking system
- Payment integration
- GPS-based location services
- Push notifications
- Provider dashboard
- Advanced review system
- Service request posting
- Multi-language support
- Dark mode theme

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
