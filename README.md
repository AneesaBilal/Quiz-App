# 🧠 QuizMaster - Automated React Quiz Platform

QuizMaster is a feature-rich, full-stack quiz and assessment application built with **React**, **TypeScript**, **Tailwind CSS**, and **Supabase**. It offers a seamless platform for users to test their knowledge, track scores on leaderboards, and enables administrators to manage content effortlessly.

---

## 🚀 Features

* **User Authentication:** Secure sign-in and registration powered by Supabase Auth.
* **Role-Based Routing:** Dedicated student dashboards and a secure Admin Control Panel.
* **Dynamic Quizzes:** Support for multiple categories, difficulty levels, and time limits.
* **Real-time Leaderboard:** Track top performers and compare scores globally.
* **Admin Management Panel:** Full CRUD capabilities for administrators to create and manage quizzes and categories.
* **Responsive Design:** Clean, modern interface optimized for desktop, tablet, and mobile devices.

---

## 🛠️ Tech Stack

* **Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router, Lucide Icons, Zustand.
* **Backend & Database:** Supabase (PostgreSQL, Authentication, Row Level Security).

---

## ⚙️ Getting Started

Follow these steps to set up the project locally on your machine.

### Prerequisites

* Node.js (v18+ recommended)
* npm or yarn

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/your-username/quizmaster.git
cd quizmaster
```

#### 2. Install Dependencies

```bash
npm install
```

#### 3. Configure Environment Variables

Create a `.env` file in the root directory and add your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

#### 4. Run the Development Server

```bash
npm run dev
```

Open your browser and navigate to:

```text
http://localhost:5173
```

---

## 🔑 Admin Access

To access the Admin Panel:

**Email:** `aneesabilal146@gmail.com`

**Password:** `#qwerty2006`

Logging in with these credentials will automatically route you directly to the administrative dashboard:

```text
/admin
```

---

## 📸 Screenshots & Page Details

### 1. Admin Control Panel — Create New Quiz

**Page/Context:** Admin Dashboard (`localhost:5173/admin`), focused on quiz creation.

#### Header & Navigation

Displays the QuizMaster logo, navigation links:

* Quizzes
* Leaderboard
* Dashboard

Also displays a user profile indicator:

* User

#### Features Tabs

Tabs allow administrators to switch between:

* Quizzes — currently active
* Categories

#### Main Section

The page is headed with:

**Admin Control Panel**

Subtitle:

> Manage platform quizzes, categories, and assessments.

#### Create New Quiz

The quiz creation card contains:

* **Quiz Title:** Text input field with a placeholder such as `Advanced JavaScript`.
* **Category:** Dropdown selector with `Select Category`.
* **Description:** Multi-line text area for a short description.
* **Difficulty:** Dropdown selector set to `Medium`.
* **Time Limit (seconds):** Numeric input field set to `600` seconds.
* **Action Button:** `Publish Quiz` button in blue.

---

### 2. Admin Control Panel — Create Category

**Page/Context:** Admin Dashboard (`localhost:5173/admin`), focused on category management.

#### Header & Navigation

Same navigation bar as the previous screen:

* QuizMaster logo
* Quizzes
* Leaderboard
* Dashboard
* User profile indicator

The active tab is switched to:

**Categories**

#### Main Section

Displays the **Create Category** form containing:

* **Category Name:** Text input field with a placeholder such as `Science`.
* **Description:** Multi-line text area with the placeholder `Category description...`.
* **Action Button:** `Add Category` button.

Below the form, a container for the **Categories List** is visible.

---

### 3. Landing Page — Hero Section

**Page/Context:** Public landing page of QuizMaster (`localhost:5173`).

#### Header & Navigation

Standard app header with:

* QuizMaster logo
* Quizzes
* Leaderboard
* Dashboard
* User profile controls

#### Hero Content

Large centered headline:

> **Test Your Knowledge. Challenge Yourself. Learn More.**

Subtext:

> Discover thousands of interactive quizzes across multiple categories, track your performance, climb the leaderboards, and master new skills.

Call-to-action buttons:

* **Explore Quizzes** — with an arrow icon
* **Get Started Free**

---

### 4. Landing Page — Features Section

**Page/Context:** Scrolled-down view of the public landing page (`localhost:5173`).

#### Section Header

**Built for Serious Learners**

Subtitle:

> Everything you need to test and improve your expertise.

#### Feature Cards

### 📖 Diverse Categories

Icon of an open book.

Explore curated topics from:

* Computer Science
* History
* Science

---

### ⏱️ Timed Assessments

Icon of a clock.

Simulate real exam pressure with:

* Countdown timers
* Secure auto-submit

---

### 🏆 Global Leaderboard

Icon of a trophy.

Compete with peers worldwide, earn points, and unlock achievements.

---

### Footer

Displays the QuizMaster logo and copyright notice:

> © 2026 QuizMaster Inc. All rights reserved.

---

## 📄 License

This project is open-source and available under the **MIT License**.


