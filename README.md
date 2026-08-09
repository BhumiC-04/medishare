<div align="center">
  
  # 💊 MediShare
  
  **Medicine Donation & Redistribution Tracker**
  
  [![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
  [![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
  [![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![Firebase](https://img.shields.io/badge/Firebase-039BE5?style=for-the-badge&logo=Firebase&logoColor=white)](https://firebase.google.com/)
  
  Millions of unused, unexpired medicines are thrown away every year—while many struggle to afford the exact same treatments. <br/> **MediShare** bridges this gap by connecting donors with those in need safely, locally, and transparently.

</div>

<br/>

## 🎯 The Problem & Solution
**The Problem:** Millions of unused, unexpired medicines are thrown away every year — leftover prescriptions, bulk purchases, discontinued treatments — while many people, especially low-income patients and NGOs, struggle to afford the same medicines. There's no easy, trusted way to redistribute them locally.

**The Solution:** MediShare is a web platform that connects medicine donors with people and NGOs in need. Donors list unused, unexpired medicines with details like quantity, expiry date, and location. Requesters browse nearby listings and request what they need. Donors approve requests and mark them fulfilled once handed over — creating a safe, transparent, and local redistribution loop.

## ✨ Key Features
- **Secure Authentication:** Easy and secure Google Sign-In via Firebase Auth.
- **List & Donate:** List a medicine safely by providing name, quantity, expiry date, condition, and your city.
- **Browse & Search:** Search medicines by name and location using intuitive list and map views.
- **Request Workflows:** Request a medicine with a short note. Donors can approve, reject, or mark requests as fulfilled.
- **Dedicated Dashboards:** 
  - **Donor Dashboard:** Manage your listings and incoming requests.
  - **Requester Dashboard:** Track your request statuses (Pending → Approved → Fulfilled).
- **Safety First:** Built-in expiry safety checks automatically hide expired medicines.
- **Community Impact:** Real-time stats showing total medicines shared and requests fulfilled in the community.
- **Guided Onboarding:** A friendly, context-aware mascot system ("Medi") guides users through empty states and dashboards.

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites
- Node.js (v16+)
- npm or yarn
- A Firebase project (Free tier works perfectly)

### Installation

1. **Clone the repo**
   ```sh
   git clone https://github.com/your-username/MediShare.git
   cd MediShare
   ```

2. **Install dependencies**
   ```sh
   npm install
   ```

3. **Setup Firebase Credentials**
   Create a `.env` file in the root of the project and add your Firebase configuration:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

4. **Run the development server**
   ```sh
   npm run dev
   ```
   *The application will launch on `http://localhost:5173`.*

## 🛠️ Tech Stack
- **Frontend Framework:** React.js (Bootstrapped with Vite)
- **Styling:** Tailwind CSS + Custom CSS Variables for a dynamic Design System
- **Backend & Database:** Firebase (Authentication + Cloud Firestore)
- **Icons:** Lucide React
- **Routing:** React Router v6
- **Hosting:** Vercel (Recommended)

## 🤝 Team
Built with ❤️ by **Hack Devengers 1.0** — **Bhumi Chavan**

## 📄 License
Distributed under the MIT License. See `LICENSE.txt` for more information.
