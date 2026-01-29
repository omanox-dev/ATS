# ATSMASTER  You're Scanning My Code, Aren't You?

Hey. Yeah, you. The one reading this. Welcome to the repository. You're looking at **ATSMASTER**, a project built by **Omnox-dev** to help you sneak past those soulless Applicant Tracking Systems. 

🚀 **Live Demo:** Don't want to run it locally? Use it here: [https://atsmaster.vercel.app/](https://atsmaster.vercel.app/)

Wait, don't look at that variable in `src/App.jsx` yet! Let's get through the basics first.

---

## What is this? (Why are you here?)
This isn't just another resume analyzer. It's a React-powered beast that talks to Gemini (the AI, not the star sign) via a secure proxy. Why a proxy? Because exposing API keys in a client-side app is like leaving your front door open in a zombie apocalypse. I wouldn't do that to you.

### Features (The Good Stuff)
- **AI Analysis:** I use Gemini to tear your resume apart and put it back together.
- **Improved Resumes:** It rewrites your resume. It's like having a professional editor who doesn't charge /hr.
- **PDF Export:** High-quality PDFs because recruiters love PDFs.
- **Mobile First:** Look at it on your phone during your morning commute. 
- **Secure Proxy:** Your secrets are safe with me (and Express).

---

## Getting Started (The Ritual)

I'm assuming you have **Node.js** installed. If not, what are you doing with your life? Go get it. You'll also need a **Gemini API Key**.

### 1. Step into the circle
\\\ash
git clone https://github.com/omnox-dev/ATS.git
cd ATS
npm install
\\\

### 2. The Secret Sauce
Copy \.env.example\ to \.env\. I can't do this for you. I'm just a file.
Set your \GEMINI_API_KEY\ and a secret \ADMIN_PASSWORD\. 

### 3. Wake the beast
Start the frontend:
\\\ash
npm run dev
\\\
And don't forget the backend (it's lonely without it):
\\\ash
node api/index.js
\\\

---

## Looking Under the Hood
- **api/**  Where the Express server lives. It's the brains.
- **src/**  The React frontend. It's the face.
- **public/**  Static stuff. Icons, images, etc.
- **submissions/**  I'm watching what you submit. (Just kidding... or am I?)

## Security (Is anyone watching?)
We use \.env\ files because we're professionals. The admin panel at \/admin\ requires a password. Don't guess it. You won't.

---

**Omnox-dev** built this. You're using it. Let's make it work. 

Now go ahead, [start the analyzer](https://atsmaster.vercel.app/) and get that job. I'll be here, waiting in the code.

[Manifesto](src/components/Manifesto.jsx) | [Support](src/components/Support.jsx) | [Privacy](src/components/PrivacyModal.jsx)

