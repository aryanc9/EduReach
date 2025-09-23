# EduTech - Virtual Classroom

EduTech is a modern virtual classroom application designed for low-bandwidth environments. It provides a platform for live lectures, course management, and AI-powered learning assistance, inspired by tools like Google Meet but optimized for accessibility.

This project was bootstrapped with [Firebase Studio](https://firebase.google.com/studio).

## Key Features

- **Student Dashboard**: A central hub for students to see live lectures, recent recordings, and explore courses.
- **Faculty Dashboard**: Allows lecturers to manage their scheduled lectures and initiate live sessions.
- **Live Lecture System**: An interactive interface for live classes with features like:
  - Video and audio streaming.
  - Camera and microphone controls.
  - "Raise Hand" functionality.
- **Course Catalog**: Browse available courses and view lecture schedules.
- **AI-Powered Tools**: Leverage generative AI to summarize lecture transcripts and Q&A sessions, making it easier for students to catch up.
- **Responsive Design**: The application is designed to work on both desktop and mobile devices.

## Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) (with App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Library**: [React](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)
- **Generative AI**: [Genkit (via Firebase)](https://firebase.google.com/docs/genkit)
- **Form Management**: React Hooks and Server Actions

## Getting Started

To get the application running locally, follow these steps.

### 1. Install Dependencies

First, install the necessary npm packages:

```bash
npm install
```

### 2. Run the Development Server

Next, run the Next.js development server. This will start the main application on `http://localhost:9002`.

```bash
npm run dev
```

### 3. Run the Genkit AI Server

For the AI-powered features (like summarization) to work, you need to run the Genkit server in a separate terminal. This server handles the communication with the generative AI models.

```bash
npm run genkit:dev
```

You can now access the application in your browser and explore its features!
# EduTech# EduTech
