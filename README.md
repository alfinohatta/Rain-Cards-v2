# Rain Cards - Interactive 3D Collectibles Website

## Catatan untuk Reviewer Dicoding

Proyek ini dibangun menggunakan **Next.js**, sebuah framework modern untuk aplikasi web. Sesuai dengan standar Next.js, file `index.html` tidak ditulis secara manual, melainkan **dihasilkan secara otomatis** setelah proses *build*.

Berkas `.zip` yang dikirimkan ini adalah hasil dari folder `out` yang berisi semua file statis yang sudah siap pakai, termasuk:
- **`index.html`** (berada di direktori utama)
- Aset CSS, JavaScript, dan gambar yang diperlukan.

Semua kriteria *submission* (elemen semantik, link profil, gambar di aside, dan layout flexbox) sudah terpenuhi di dalam kode sumber yang kemudian dikompilasi ke dalam file statis ini.

---

## Project Overview

**Rain Cards** is a modern, responsive landing page for a conceptual company specializing in interactive 3D digital collectibles. The website showcases the company's services, collections, and brand identity through a clean, immersive, and visually engaging user interface. It is built with Next.js and Tailwind CSS, following modern web development best practices.

### Category
- **Dicoding Submission:** "Belajar Membuat Website" (Learn to Build a Website).
- **Application Type:** Landing Page / Company Profile Website.

### Objectives
- Fulfill all requirements for the Dicoding final project submission.
- Demonstrate proficiency in using semantic HTML5 elements (`<header>`, `<nav>`, `<footer>`, `<main>`, `<article>`, `<aside>`).
- Implement a responsive layout using modern CSS techniques like Flexbox.
- Showcase a professional and visually appealing design.

---

## Table of Contents
- [Project Overview](#project-overview)
  - [Category](#category)
  - [Objectives](#objectives)
- [Architecture](#architecture)
  - [System Design](#system-design)
  - [Data Flow](#data-flow)
- [Project Structure](#project-structure)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Development Server](#running-the-development-server)

---

## Architecture

### System Design
The project follows a component-based, server-rendered architecture using Next.js. The structure is designed to be modular and scalable, with a clear separation of concerns between pages, layouts, components, and static assets.

```mermaid
graph TD
    subgraph Browser
        A[User] --> B{Next.js App};
    end

    subgraph "Server (Next.js)"
        B --> C{App Router};
        C --> D[src/app/page.tsx];
        D --> E[Layout: src/app/layout.tsx];
        E --> F[Header, Footer, Aside];
        D --> G[Article & Sections];
        G --> H[React Components];
        H --> I[ShadCN UI & Tailwind CSS];
    end

    F -- Renders --> B;
    G -- Renders --> B;
```

### Data Flow
1.  A user requests the main page in their browser.
2.  The Next.js server receives the request and the App Router maps it to `src/app/page.tsx`.
3.  The root layout (`src/app/layout.tsx`) is rendered, wrapping the page content. It includes the global stylesheet and fonts.
4.  The `page.tsx` file assembles the main content by rendering various section components (`Hero`, `About`, `Services`, etc.).
5.  Layout components like `<Header>`, `<Footer>`, and `<Aside>` are rendered around the main content.
6.  Each component pulls necessary data, such as placeholder images from `src/lib/placeholder-images.json`.
7.  The final HTML, CSS, and JavaScript are sent to the user's browser for rendering. Client-side interactivity (e.g., mobile menu, carousel) is managed by React.

---

## Project Structure
The project is organized into logical directories to maintain clean and scalable code.

```
/
├── public/                  # Static assets
├── src/
│   ├── app/                 # Next.js App Router (Pages & Layouts)
│   │   ├── globals.css      # Global styles & Tailwind directives
│   │   ├── layout.tsx       # Root layout component
│   │   └── page.tsx         # Main entry point for the home page
│   ├── components/
│   │   ├── effects/         # Special effects components (e.g., RainEffect)
│   │   ├── layout/          # Layout components (Header, Footer, Aside)
│   │   ├── sections/        # Main content sections of the page
│   │   └── ui/              # Reusable UI components (ShadCN)
│   ├── hooks/               # Custom React hooks
│   └── lib/                 # Utility functions and data
│       ├── placeholder-images.json # Data for placeholder images
│       └── utils.ts         # General utility functions (e.g., cn)
├── .env                     # Environment variables
├── next.config.ts           # Next.js configuration
├── package.json             # Project dependencies and scripts
└── tailwind.config.ts       # Tailwind CSS configuration
```

---

## Technology Stack
The following tools and frameworks were used to build this project:

| Icon | Technology | Description |
| :--- | :--- | :--- |
| <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg" alt="Next.js" width="24" height="24"> | **Next.js** | React framework for server-rendered applications. |
| <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" alt="React" width="24" height="24"> | **React** | JavaScript library for building user interfaces. |
| <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-plain.svg" alt="Tailwind CSS" width="24" height="24"> | **Tailwind CSS** | A utility-first CSS framework for rapid UI development. |
| <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg" alt="TypeScript" width="24" height="24"> | **TypeScript** | Statically typed superset of JavaScript. |
| <img src="https://raw.githubusercontent.com/shadcn-ui/ui/main/apps/www/public/favicon.ico" alt="ShadCN/UI" width="24" height="24"> | **ShadCN/UI** | Re-usable components built using Radix UI and Tailwind CSS. |
| <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" alt="HTML5" width="24" height="24"> | **HTML5** | Semantic markup for structuring web content. |

---

## Getting Started
Follow these instructions to set up and run the project locally for development and testing.

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.x or later)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation
1.  **Clone the repository:**
    ```sh
    git clone <repository-url>
    cd <project-directory>
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```
    or
    ```sh
    yarn install
    ```

### Running the Development Server
To start the local development server, run the following command:

```sh
npm run dev
```
or
```sh
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the website. The application will automatically reload if you make any changes to the source files.
