# PUSKAR DAS Portfolio

A modern React portfolio website for presenting projects, skills, experience direction, and contact links in a professional way.

The project uses Vite for fast local development and a clean component-based React structure, making it easy to update content and deploy as a static site.

## Live Demo

View the deployed portfolio here:

[https://puskar-das-portfolio.vercel.app](https://puskar-das-portfolio.vercel.app)

## Features

- React + Vite project setup
- Responsive portfolio layout for desktop, tablet, and mobile
- Professional hero section with profile summary
- Featured project cards with technology tags
- Skills section with progress indicators
- Experience direction / career goals section
- Interactive React playground using component state
- Contact footer with GitHub, LinkedIn, and email links
- Clean, reusable data-driven component structure

## Tech Stack

- React
- Vite
- JavaScript
- CSS3
- Lucide React icons

## Project Structure

```text
Portfolio_Project/
|-- index.html
|-- package.json
|-- vite.config.js
|-- src/
|   |-- App.jsx
|   |-- main.jsx
|   `-- styles.css
`-- README.md
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Customization

Most portfolio content is stored in arrays near the top of `src/App.jsx`.

Update these items before publishing:

- Email address in the contact and navigation buttons
- Project descriptions and technology tags
- GitHub and LinkedIn links
- Skills and skill levels
- Profile image source if needed
- Resume or live project links when available

## Deployment

This app is deployed on Vercel:

[https://puskar-das-portfolio.vercel.app](https://puskar-das-portfolio.vercel.app)

It can also be deployed as a static site on other platforms.

Recommended options:

- Vercel
- Netlify
- GitHub Pages

For most static hosts, use:

```bash
npm run build
```

Then deploy the generated `dist/` folder.

## Author

**PUSKAR DAS**

- GitHub: [PuskarDas](https://github.com/PuskarDas)
- LinkedIn: [PUSKAR DAS](https://www.linkedin.com/in/puskar-das-058a45276/)

## License

This project is open for personal use and customization.
