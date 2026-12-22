
# Micro-Mentor

Micro-Mentor is a platform that connects learners with experienced mentors across different fields. Users can explore mentors, book learning sessions, receive personalized recommendations, and get assistance through an AI-powered chatbot.

## Live Demo
https://micro-mentor-9x69.vercel.app

## Features

- **Find Mentors:** Browse mentors based on their fields, skills, and expertise.
- **Mentor Profiles:** View mentor details, experience, ratings, and subjects.
- **User Authentication:** Register and log in with email and password, or with Google.
- **Booking System:** Book, reschedule and cancel 30-minute sessions. Bookings are saved in Firebase.
- **AI Chatbot:** Get personalized mentor recommendations and learning guidance.
- **Book Recommendations:** Discover relevant books based on a mentor's subjects using the Open Library API.
- **Responsive Design:** Access the platform on desktop and mobile devices.

## Technologies Used

- Next.js
- React
- JavaScript
- Tailwind CSS
- Firebase (Authentication and Realtime Database)
- Google Gemini AI
- LangChain
- Open Library API

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/sakshisharathshetty/MicroMentor.git
```

### 2. Navigate to the project directory

```bash
cd MicroMentor
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Copy the example file and fill in your own values:

```bash
cp .env.example .env.local
```

| Name | Where to get it |
|------|-----------------|
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase console → Project settings → Your apps |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Same place |
| `NEXT_PUBLIC_FIREBASE_DATABASE_URL` | Firebase console → Realtime Database |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase console → Project settings |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase console → Project settings → Your apps |
| `GOOGLE_API_KEY` | [Google AI Studio](https://aistudio.google.com/apikey) |

`.env.local` is ignored by Git, so keys are never uploaded. `GOOGLE_API_KEY` is secret and is only used on the server.

In Firebase, turn on **Email/Password** and **Google** under Authentication → Sign-in method, add `localhost` under Authentication → Settings → Authorized domains, and use the rules in `database.rules.json` for the Realtime Database.

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.


## Contributors

- **Saniha Shetty**
- **Sakshi Shetty**
