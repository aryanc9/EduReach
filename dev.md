# EduReach - Technical Documentation

This document provides a technical overview of the EduReach application, including its architecture, technology stack, and project structure.

## 1. Application Architecture

EduReach is a modern web application built on the **Next.js App Router** framework. This architecture emphasizes a clear separation of concerns, leveraging server-side rendering for performance and client-side interactivity for a rich user experience.

-   **Frontend**: The user interface is built with **React** and styled using **Tailwind CSS** with **ShadCN UI** components. Pages are organized using the App Router paradigm, with layouts and individual pages residing within the `src/app` directory. Client-side interactivity is managed using React hooks (`useState`, `useEffect`, `useActionState`).

-   **Backend (Server-Side Logic)**: Next.js **Server Actions** are used to handle form submissions and data mutations securely on the server without needing to create separate API endpoints. This is evident in features like the AI summarization tools and lecture scheduling.

-   **Generative AI**: AI-powered features are implemented using **Genkit**, Google's open-source framework for building AI-powered applications. Genkit **Flows** encapsulate the logic for interacting with generative models (like Gemini). These flows are defined in `src/ai/flows` and are called by Server Actions.

-   **Data**: The application uses mock data located in `src/lib/data.ts` to simulate database interactions. This allows for rapid prototyping and UI development. In a production environment, this would be replaced with a real database integration (e.g., Firestore).

## 2. Technology Stack

-   **Framework**: [Next.js](https://nextjs.org/) (with App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **UI Library**: [React](https://react.dev/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
-   **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)
-   **Generative AI**: [Genkit](https://firebase.google.com/docs/genkit)
-   **Form Management**: [React Hook Form](https://react-hook-form.com/) (used for more complex forms)
-   **Schema Validation**: [Zod](https://zod.dev/)

## 3. Directory Structure

The project follows a standard Next.js App Router structure.

```
.
├── src/
│   ├── ai/                      # Genkit AI configuration and flows
│   │   ├── flows/
│   │   │   ├── lecture-summarization.ts
│   │   │   └── qa-session-summarization.ts
│   │   ├── dev.ts               # Genkit development server entrypoint
│   │   └── genkit.ts            # Global Genkit configuration
│   │
│   ├── app/                     # Main application source (App Router)
│   │   ├── (app)/               # Authenticated application routes group
│   │   │   ├── ai-tools/
│   │   │   ├── courses/
│   │   │   ├── dashboard/
│   │   │   ├── lectures/
│   │   │   └── layout.tsx       # Layout for authenticated routes
│   │   │
│   │   ├── login/               # Login page
│   │   ├── signup/              # Signup page
│   │   ├── globals.css          # Global styles and Tailwind directives
│   │   ├── layout.tsx           # Root layout
│   │   ├── loading.tsx          # Global loading component
│   │   └── page.tsx             # Root page (redirects to login)
│   │
│   ├── components/              # Reusable UI components
│   │   ├── ui/                  # ShadCN UI components
│   │   ├── app-sidebar.tsx
│   │   ├── course-card.tsx
│   │   ├── header.tsx
│   │   ├── lecture-card.tsx
│   │   └── ...
│   │
│   ├── hooks/                   # Custom React hooks
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   │
│   └── lib/                     # Libraries, helpers, and server-side logic
│       ├── actions.ts           # Next.js Server Actions
│       ├── data.ts              # Mock data for the application
│       ├── placeholder-images.ts
│       └── utils.ts             # Utility functions (e.g., cn for classnames)
│
├── public/                      # Static assets (images, fonts, etc.)
├── package.json
└── tailwind.config.ts
```

## 4. Key Features Breakdown

-   **Live Lecture Simulation**: Implemented in `src/app/(app)/lectures/[lectureId]/page.tsx`. It uses `navigator.mediaDevices.getUserMedia` to access the user's camera and microphone, simulating a video call interface. State is managed with `useState` to toggle camera, microphone, and the "raise hand" feature.

-   **AI Summarization Tools**: The UI is in `src/app/(app)/ai-tools/page.tsx`. Forms trigger Server Actions in `src/lib/actions.ts` (`generateLectureSummary`, `generateQASummary`), which in turn execute the corresponding Genkit flows in `src/ai/flows`. This demonstrates a full-stack, type-safe data flow from client to AI model.

-   **Routing**: The application uses a route group `(app)` for all pages that require authentication. This allows for a shared layout (`src/app/(app)/layout.tsx`) that includes the main sidebar and header, separating them from public pages like login and signup.

-   **Styling & Theming**: The look and feel are managed by Tailwind CSS. `src/app/globals.css` defines the base theme using CSS variables, making it easy to customize colors and styles consistently across the application.
