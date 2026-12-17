# EmoSense

Emotion-aware AI support chatbot interface that pairs written messages with **optional real-time facial expression context** so conversations feel grounded and empathetic.

> **Disclaimer:** EmoSense is built for everyday emotional support and academic demonstration. It is **not a medical diagnostic system** and does not replace professional mental-health care.

## Features

- **Opening Hero Experience:** Minimal animated landing page with direct access to Login, Create Account, or the no-login Live Demo.
- **Workspace Hub:** Clean post-login hub displaying the user name, `@username`, and Logout control, with dedicated blocks for Main Backend Chat, Live Demo, and To Know More (About, Features, 9-step workflow, Tech Stack, and FAQ).
- **Live Browser CV Demo:** Real-time webcam detection for **Happy, Sad, Neutral, and Angry** using `face-api.js`, live bounding box overlay, per-class probability bars, adjustable confidence gate (τ) slider, optional Web Speech API TTS, and quick-test scenarios.
- **Dark / Light Theme Toggle**

## Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Styling & Motion:** Tailwind CSS, Framer Motion, Lucide Icons
- **In-Browser CV Demo:** `face-api.js` (TinyFaceDetector + FaceExpressionNet)
- **Planned Backend Pipeline:** ResNet-18 (FER2013), OpenCV, FastAPI, Google Gemini

## Getting Started

Run `npm install` then `npm run dev` and open `http://localhost:5173/`.

## Team

Final-year CSE project at East Point College of Engineering and Technology (VTU) by Sanoop K Vinu, Priyansh Dubey, Rohan Joseph Binu, and Sandesh Sabane, mentored by Prof. Bharat M.
