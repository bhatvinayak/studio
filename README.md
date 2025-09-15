# FlowPilot: Project Management & Issue Tracking

FlowPilot is a comprehensive project management and issue tracking software designed to streamline your development workflow. It offers a visual, Kanban-style board for managing tasks, AI-powered suggestions for assignee and completion time, and a clean, modern interface.

## Key Features

- **Drag-and-Drop Kanban Board**: Easily manage tasks by dragging them between columns (`Backlog`, `To Do`, `In Progress`, `Done`, `Canceled`).
- **AI-Powered Suggestions**: Get intelligent recommendations for task assignees and predict task completion times using integrated generative AI.
- **Detailed Issue Tracking**: Click on any task to open a detailed view with its description, priority, status, assignee, and timestamps.
- **Responsive Design**: The application is fully responsive and works seamlessly on desktop and mobile devices.
- **Modern Tech Stack**: Built with the latest web technologies for a fast, reliable, and scalable experience.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (with App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **Drag & Drop**: [`@dnd-kit`](https://dndkit.com/)
- **AI Integration**: [Genkit](https://firebase.google.com/docs/genkit)
- **Icons**: [Lucide React](https://lucide.dev/)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/flowpilot.git
    cd flowpilot
    ```

2.  **Install dependencies:**

    Using npm:
    ```bash
    npm install
    ```

    Using yarn:
    ```bash
    yarn install
    ```

3.  **Set up environment variables:**

    Create a `.env.local` file in the root of your project and add any necessary environment variables (e.g., API keys for the AI services).

    ```
    # .env.local
    GEMINI_API_KEY=your_api_key_here
    ```

### Running the Development Server

To start the development server, run one of the following commands:

Using npm:
```bash
npm run dev
```

Using yarn:
```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The Genkit flows for AI suggestions are automatically watched and will restart on change.

## Project Structure

- `src/app/`: The main application source code, following the Next.js App Router structure.
- `src/components/`: Reusable React components.
  - `src/components/board/`: Components related to the Kanban board.
  - `src/components/layout/`: Components for the main application layout (sidebar, header).
  - `src/components/ui/`: UI components from ShadCN.
- `src/ai/`: Contains the Genkit AI flows.
  - `src/ai/flows/`: Specific AI-powered flows for task suggestions and predictions.
- `src/lib/`: Shared utilities, data, and type definitions.
- `public/`: Static assets like images and icons.

## Available Scripts

- `dev`: Starts the Next.js development server.
- `build`: Builds the application for production.
- `start`: Starts a production server.
- `lint`: Lints the codebase for errors.
- `typecheck`: Runs the TypeScript compiler to check for type errors.
