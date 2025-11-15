# Emotion Journal Web App

A modern, clean, and intuitive web application that allows users to track their emotions and journal entries. Built with React frontend and Express backend.

## Live Demo

Frontend deployed on Vercel: [https://your-vercel-app-url.vercel.app](https://your-vercel-app-url.vercel.app)
Backend deployed on Render: [https://emotion-journal-web-app-xj6x.onrender.com](https://emotion-journal-web-app-xj6x.onrender.app)

## Reflection Questions

### Architecture Thinking: Why this frontend + backend? How do they communicate?

The application follows a client-server architecture with a React frontend and Express backend to separate concerns and enable scalability. The frontend handles user interface interactions and presentation logic, while the backend manages data persistence and business logic. They communicate through a RESTful API over HTTP, with the frontend making AJAX requests to backend endpoints. This separation allows independent development, testing, and deployment of each component while maintaining a clear data flow through standardized JSON payloads.

### Problem Solving: What was the hardest part, and how did you solve it?

The most challenging aspect was implementing the authentication system while maintaining data isolation between users. This required designing a secure token-based authentication flow using JWT, implementing password hashing with bcrypt, and ensuring that emotion entries were properly associated with user accounts. The solution involved creating middleware to verify authentication tokens and modifying the data structure to include user IDs with each entry, ensuring that users only see their own emotion history.

### Database Design: How is the data structured? How would you scale it for 1M users?

Data is currently structured using JSON files for simplicity: one for user accounts (with hashed passwords) and one for emotion entries (linked to user IDs). For 1 million users, I would migrate to a production database like PostgreSQL or MongoDB, implement database indexing on user IDs and timestamps, add caching layers (Redis), and use database sharding to distribute load. Additionally, I would implement connection pooling, read replicas, and CDN for static assets to handle the increased traffic.

### User Experience: How did you ensure smooth, simple UX?

The UX was designed with simplicity and emotional well-being in mind. I implemented a clean, calming interface with soft colors and ample whitespace to create a peaceful journaling environment. The emotion selection uses visual emoji-based chips that are intuitive to understand. Smooth animations and transitions provide feedback without being distracting. The responsive design ensures accessibility across devices, and the layout progressively discloses functionality to avoid overwhelming users.

### Improvement Vision: If you had 3 more days, what would you improve?

With additional time, I would implement data visualization features to show emotion trends over time with charts and graphs. I would add emotion tagging and search functionality to help users find specific entries. I'd also implement offline support with service workers and local storage synchronization. Additional improvements would include adding user preferences (themes, notification reminders), implementing data export functionality, and adding social features like sharing entries with trusted contacts or professional counselors.

### Deployment Steps: List a clear, step-by-step guide to deploy both frontend & backend

1. **Prerequisites**: Ensure Node.js (v14 or higher) is installed on the deployment server

2. **Backend Deployment (Render)**:
   - Create an account on [Render](https://render.com)
   - Create a new Web Service
   - Connect your GitHub repository
   - Set the build command to: `npm install`
   - Set the start command to: `npm start`
   - Add environment variables (PORT, JWT_SECRET) in the Render dashboard
   - Deploy the service

3. **Frontend Deployment (Vercel)**:
   - Create an account on [Vercel](https://vercel.com)
   - Create a new project and import your GitHub repository
   - Set the framework preset to "Create React App"
   - Set the root directory to `/frontend`
   - Set the build command to: `npm run build`
   - Set the output directory to `build`
   - Add the deployed backend URL to your frontend code (already configured in `src/api.js`)
   - Deploy the project

4. **Production Setup**:
   - Configure custom domain names for both frontend and backend
   - Set up SSL certificates (automatically provided by Vercel and Render)
   - Monitor application performance and errors using built-in tools
   - Set up automated deployments for continuous integration