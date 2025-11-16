# BaseAim ROI Studio

A premium web application for calculating ROI on AI agent implementation in customer service operations.

## Features

- Clean, modern dashboard interface
- Interactive ROI calculator with real-time results
- Visual impact matrix showing key performance indicators
- Mock API endpoints for audit and ROI calculations
- Responsive design with Tailwind CSS
- Built with Next.js 14 and TypeScript

## Getting Started

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **API**: Next.js API Routes (mock data)

## Project Structure

```
/
├── app/
│   ├── api/          # API routes
│   ├── layout.tsx    # Root layout
│   ├── page.tsx      # Main page
│   └── globals.css   # Global styles
├── components/       # React components
├── lib/             # Utilities and types
└── public/          # Static assets
```

## API Endpoints

- `POST /api/audit` - Returns audit analysis based on company data
- `POST /api/roi` - Returns ROI metrics and impact matrix

## License

MIT
