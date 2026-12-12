# Instagram Clone

A responsive Instagram-inspired social media web application built using **React, Vite, Bootstrap, and JSON Server**. Users can explore posts, interact with content, view stories, manage their profile, and follow other users.

## 🌐 Live Demo

**[View Instagram Clone](https://instagram-clone-1-z1dr.onrender.com/)**

## ✨ Features

- **Home Feed:** View posts from different users.
- **Stories:** View stories with automatic progression and navigation.
- **Like Posts:** Like posts and retain updated like counts through the API.
- **Comments:** Add and view comments on posts.
- **User Profiles:** View and edit profile information.
- **Follow System:** Follow users and manage followers.
- **Suggestions:** Discover other users to follow.
- **Story Viewer:** Open stories in a full-screen viewer.
- **Responsive Design:** Instagram-inspired interface for different screen sizes.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| Vite | Development and build tool |
| Bootstrap | Styling and responsive layout |
| React Router | Page navigation |
| Axios | API requests |
| JSON Server | Backend REST API |
| CSS | Custom styling |
| Render | Deployment |

## 📁 Project Structure

```text
Instagram_Clone/
│
├── Instagram/
│   ├── public/
│   │   └── assets/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── Feed.jsx
│   │   ├── Posts.jsx
│   │   ├── Profile.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Stories.jsx
│   │   ├── StoryViewer.jsx
│   │   ├── Suggestions.jsx
│   │   ├── api.js
│   │   └── index.css
│   │
│   ├── db/
│   │   └── db.json
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## ⚙️ Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Zehara-K/Instagram_Clone.git
```

### 2. Navigate to the project folder

```bash
cd Instagram_Clone/Instagram
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the backend

Open a terminal and run:

```bash
npx json-server db/db.json --host 0.0.0.0 --port 3000
```

The backend API will run at:

```text
http://localhost:3000
```

### 5. Configure the API URL

In `src/api.js`, use the local backend URL for local development:

```javascript
const API_URL = "http://localhost:3000";

export default API_URL;
```

### 6. Start the frontend

Open another terminal in the `Instagram` folder and run:

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 🚀 Deployment

- **Frontend:** Render Static Site
- **Backend:** Render Web Service
- **Repository:** GitHub

## 📌 Future Improvements

- User authentication and authorization.
- Persistent database integration.
- Real-time notifications.
- Direct messaging.
- Image and video uploads.
- Search and explore functionality.

## 👩‍💻 Project

Developed as a hands-on project to practice React development, REST API integration, state management, routing, and full-stack application deployment.

## 📸 Screenshots

### Home Feed
![Instagram Home Feed](screenshots/home.png)

### Story Viewer
![Instagram Story Viewer](screenshots/story.png)

### Profile Page
![Instagram Profile](screenshots/profile.png)

### Comments Section
![Instagram Comments](screenshots/comments.png)