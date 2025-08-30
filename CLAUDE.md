# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A React-based image gallery that displays a responsive grid of random images from Picsum Photos, built with Vite.

## Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Project Structure

- `src/App.jsx` - Main React component with image gallery functionality
- `src/App.css` - Component styling with responsive grid layout  
- `src/main.jsx` - React app entry point
- `src/index.css` - Global styles
- `vite.config.js` - Vite configuration
- `index.html` - HTML entry point
- `.gitignore` - Git ignore rules for Node.js/React projects

## Architecture

- **React Hooks** - Uses useState, useEffect, and useRef for state management
- **Responsive CSS Grid** - Automatically adjusts columns based on screen size
- **Lazy loading** - Images load as needed for better performance
- **Vite** - Fast build tool and development server with hot module replacement
- **Picsum Photos API** - Provides random placeholder images with unique timestamps