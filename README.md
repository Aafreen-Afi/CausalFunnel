# CausalFunnel Assignment

Hi! This is the analytics project I built for the assignment. It tracks when users view pages or click on things, and then shows that data on a dashboard.

## Tech Stack

Here's what I used to build it:

- **Frontend**: Next.js (It's great for React apps) and some custom CSS for the styling.
- **Backend**: Node.js with Express (Simple and reliable for APIs).
- **Database**: MongoDB (To store all the event data).
- **Tracking**: Just plain JavaScript. I didn't want to use any heavy libraries for the tracker so it loads fast.

---

## How to Run It

You'll need three terminal windows open to run everything at once.

### 1. Database

First, make sure MongoDB is running. If you have it installed as a service, it's probably already on.

```bash
mongod
# or just check if it's running
sc query MongoDB
```

### 2. Backend (The API)

In your first terminal:

```bash
cd project/backend
npm install
node server.js
```

You should see a message saying "MongoDB connected".

### 3. Frontend (The Dashboard)

In a second terminal:

```bash
cd project/frontend
npm install
npm run dev
```

Open `http://localhost:3000` to see the dashboard.

### 4. Test Page (To generate data)

In a third terminal (go back to the main folder first):

```bash
# This just serves the html file
python -m http.server 8080
```

Open `http://localhost:8080/test_page.html` and click around!

---

## How It Works

1.  **Tracking**: When you go to the test page, a small script runs. It sends data to the backend whenever you click or view the page.
2.  **Dashboard**:
    - **Sessions**: Shows a list of everyone who visited.
    - **Heatmap**: This is the cool part. Paste the URL (`http://localhost:8080/test_page.html`) and click "Visualize". It plots red dots where people clicked. You can also paste a specific **Session ID** if you only want to see what _one_ person did.

---

## 🎥 Project Preview

A short walkthrough demonstrating:
- Event tracking (page views & clicks)
- Session analytics dashboard
- User journey visualization
- Click heatmap

▶️ **Watch Demo Video:**  
https://drive.google.com/file/d/1Au6D1T2eawyFoPHI543puGLKyaHFzpjv/view?usp=sharing

---

## Why I Did Things This Way (Assumptions)

- **Session IDs**: I made the tracker generate a **new Session ID every time you refresh the page**. Usually, you'd want to remember the user, but for testing this assignment, it's annoying to manually clear cookies to start a new "session". This way, you just hit refresh to act like a new user.
- **Heatmap**: The heatmap just plots the X/Y coordinates exactly where they were clicked. In a real production app, I'd probably convert these to percentages (like "50% from the left") so it looks right on different screen sizes. For now, it assumes the screen size is roughly the same.
- **Database**: I'm writing directly to the database for every click. If this app had millions of users, I'd put a queue system (like Redis) in between so the database doesn't crash.

Hope you like it! Let me know if you have questions.
