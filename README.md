# Address Manager

A modern web application for managing addresses with Excel export functionality.

## Features

- Add addresses with name, surname, street, postal code, city, country, and info
- Country selection from a dropdown with all world countries (default: Germany)
- Display addresses as a list
- Export addresses to Excel file
- Download the Excel file

## Technologies

- Next.js 16
- TypeScript
- Tailwind CSS
- xlsx for Excel handling
- country-list for country dropdown

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## API Routes

- `GET /api/addresses` - Retrieve all addresses
- `POST /api/addresses` - Add a new address
- `GET /api/addresses/download` - Download addresses as Excel file

## Deployment

Build the project for production:

```bash
npm run build
npm start
```

## GitHub Repository

This project is set up to be pushed to a GitHub repository. Initialize git and push:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```
