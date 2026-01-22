# Liver Workbench - React Version

A modern React-based website for the Liver Workbench, an NIH-funded research initiative providing comprehensive liver research resources.

## Features

- **Home**: Landing page with overview of the Liver Workbench
- **Research Resources**: Access to genomics, proteomics, metabolomics, and other datasets
- **Anatomical Maps**: Explore detailed 3D liver structures and anatomy
- **Cell Maps**: Single-cell analysis and cellular composition data
- **Disease Data**: Hepatology and disease-related research information

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS framework

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The development server will open automatically at `http://localhost:3000`.

## Project Structure

```
src/
├── components/
│   ├── Header.tsx      # Navigation header
│   └── Footer.tsx      # Footer section
├── pages/
│   ├── Home.tsx        # Home page
│   ├── Resources.tsx   # Research resources
│   ├── Anatomy.tsx     # Anatomical maps
│   ├── CellMap.tsx     # Cell maps
│   └── Disease.tsx     # Disease data
├── App.tsx             # Main app component
├── main.tsx            # Entry point
└── App.css             # Global styles
```

## Styling

This project uses Tailwind CSS for styling. Configuration can be found in:
- `tailwind.config.js` - Tailwind configuration
- `postcss.config.js` - PostCSS configuration

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - © 2025 Liver Workbench

## About

The Liver Workbench is an NIH-funded research initiative from the Subramaniam Lab at UCSD, providing comprehensive liver research resources and data visualization tools for the scientific community.
