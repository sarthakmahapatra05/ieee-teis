# IEEE TEIS - CCPIS 2025 Conference Website

This is the official website for the CCPIS 2025 conference, organized by IEEE TEIS. The website is built using React, TypeScript, and Vite for a modern, responsive, and fast user experience.

## Features

- **Hero Section**: Engaging landing page with key highlights.
- **About**: Information about the conference.
- **Call for Papers (CFP)**: Details on paper submissions.
- **Keynote Speakers**: Profiles of keynote presenters.
- **Schedule**: Event timeline and sessions.
- **Themes**: Conference themes and topics.
- **Venue**: Location and logistics information.
- **Sponsors**: Acknowledgment of sponsors.
- **Pricing**: Registration fees and details.
- **FAQ**: Frequently asked questions.
- **Contact**: Organizer details and contact information.
- **Stats**: Conference statistics and highlights.

## Tech Stack

- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: CSS with custom variables for theming
- **Linting**: ESLint with TypeScript support

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/sarthakmahapatra05/ieee-teis.git
   cd ieee-teis
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the website.

### Build for Production

Build the project:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

### Linting

Run ESLint to check for code issues:
```bash
npm run lint
```

## Project Structure

```
ieeeweb/
├── public/
│   ├── vite.svg
│   └── assets/ (logos, etc.)
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── CFP.tsx
│   │   ├── Contact.tsx
│   │   ├── FAQ.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Keynote.tsx
│   │   ├── Navbar.tsx
│   │   ├── Pricing.tsx
│   │   ├── Schedule.tsx
│   │   ├── Sponsors.tsx
│   │   ├── Stats.tsx
│   │   ├── Themes.tsx
│   │   └── Venue.tsx
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a pull request.

## License

This project is licensed under the MIT License.

## Contact

For inquiries, contact the organizing chairs:
- Dr. Pratap Ranjan Mohanty: support.ccpis@silicon.ac.in
- Dr. Tapas Kumar Maji: ccpis@silicon.ac.in
