# OPTIMUS TASK TRACKER

A futuristic task tracker with dynamic layout and cyberpunk aesthetics.

## Features

- **Dynamic Layout**: Tasks automatically distribute between left and right panels
- **Futuristic UI**: Dark blue and light blue cyberpunk theme
- **Real-time Efficiency**: Central display shows overall efficiency based on task completion
- **Interactive Tasks**: Progress sliders, delete buttons, and status tracking
- **Responsive Design**: Adapts to different screen sizes

## How It Works

1. **Task Distribution**: When you have 4 tasks, 2 go to each side. Add a 5th task and it automatically redistributes (3 left, 2 right)
2. **Efficiency Calculation**: Based on completed vs total tasks
3. **Progress Tracking**: Use sliders to update task progress
4. **Add New Tasks**: Use the form in the center to add new missions

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:3000`

## Usage

- **Add Tasks**: Enter task title and description, click "ADD MISSION"
- **Update Progress**: Use the slider on each task card
- **Delete Tasks**: Click the × button on any task card
- **View Efficiency**: Watch the central display update in real-time

## Tech Stack

- React 18
- TypeScript
- Vite
- CSS3 with animations and gradients

## Customization

The app uses CSS custom properties and can be easily themed by modifying the color variables in `src/App.css`. 