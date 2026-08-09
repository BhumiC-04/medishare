# MediShare — Medicine Donation & Redistribution Tracker

## Problem
Millions of unused, unexpired medicines are thrown away every year — leftover prescriptions, bulk purchases, discontinued treatments — while many people, especially low-income patients and NGOs, struggle to afford the same medicines. There's no easy, trusted way to redistribute them locally.

## Solution
MediShare is a web platform that connects medicine donors with people and NGOs in need. Donors list unused, unexpired medicines with details like quantity, expiry date, and location. Requesters browse nearby listings and request what they need. Donors approve requests and mark them fulfilled once handed over — creating a safe, transparent, and local redistribution loop.

## Key Features
- Google Sign-In authentication
- List a medicine (name, quantity, expiry date, condition, city)
- Browse and search medicines by name and location, with list and map views
- Request a medicine with a short note
- Donor dashboard to approve/reject requests and mark them fulfilled
- Requester dashboard to track request status (Pending → Approved → Fulfilled)
- Automatic expiry safety checks — expired medicines are hidden
- Impact stats showing total medicines shared and requests fulfilled
- AI-powered FAQ assistant to help users understand how the platform works
- User profile page with editable details

## Tech Stack
- **Frontend:** React + Vite + Tailwind CSS
- **Backend/Database:** Firebase (Authentication + Firestore)
- **Hosting:** Vercel

## How It Works (User Flow)
1. Sign in with Google
2. List a medicine you no longer need, or browse available medicines nearby
3. Request a medicine you need
4. Donor approves the request
5. Once handed over, donor marks it as fulfilled

## Live Demo
[Add your Vercel URL here]

## Team
**Hack Devengers 1.0** — Bhumi Chavan
