# The Adaptive Brain 🧠

> AI-powered study companion that adapts academic content to every learner's unique style.

Built for the **Google Build with AI Hackathon** — EdTech track.

---

## Features

| Feature | Description |
|---|---|
| 6 Learner Profiles | Standard, ADHD, Dyslexia, ESL, Audio, Visual |
| 6 Study Modes | Summary, Flashcards, Quiz, Gamified, Listen, Plain Language |
| 🧠 Adaptive Insight | AI analyses your personal learning pattern after 3+ sessions |
| 💬 Ask More | Follow-up Q&A on any generated content |
| 🔊 Audio Player | TTS with speed control, male/female voice selection |
| 💾 Session Memory | Topics studied saved locally, XP persists |
| 🔐 Secure API | Key stays on backend — never exposed to browser |

---

## Setup (10 minutes)

### Prerequisites
- [Node.js 18+](https://nodejs.org) — download and install the LTS version
- An [Anthropic API key](https://console.anthropic.com)
- A terminal (on Windows: use PowerShell or Command Prompt)

### 1. Install frontend dependencies
```bash
npm install
```

### 2. Install backend dependencies
```bash
cd api
npm install
cd ..
```

### 3. Add your API key
```bash
# Create the .env file from the template
cp .env.example api/.env
```
Then open `api/.env` in any text editor and replace `sk-ant-your-key-here` with your real key.

> ⚠️ Never commit `.env` to git — it's already in `.gitignore`

### 4. Run both servers

Open **two terminals**:

**Terminal 1 — Backend proxy:**
```bash
cd api
node server.js
```
You should see: `✅  Adaptive Brain proxy running on http://localhost:3001`

**Terminal 2 — Frontend:**
```bash
npm run dev
```
You should see: `➜  Local: http://localhost:5173`

Open [http://localhost:5173](http://localhost:5173) in your browser. Done!

---

## Project Structure

```
adaptive-brain/
├── api/
│   ├── server.js        # Secure backend proxy (keeps API key safe)
│   ├── package.json
│   └── .env             # Your API key (never committed)
├── src/
│   ├── lib/
│   │   ├── constants.js # Profiles, modes, colours (defined once)
│   │   ├── prompts.js   # All Claude prompts centralised
│   │   ├── api.js       # API client (calls /api/chat, not Anthropic directly)
│   │   └── storage.js   # localStorage session persistence
│   ├── hooks/
│   │   ├── useStore.js  # Central state with auto-save
│   │   └── useAudio.js  # All TTS logic in one place
│   ├── components/
│   │   ├── ProfileStep.jsx    # Step 1: choose profile + mode
│   │   ├── InputStep.jsx      # Step 2: add content
│   │   ├── ResultStep.jsx     # Step 3: view result
│   │   ├── AudioPlayer.jsx    # TTS player with voice/speed controls
│   │   ├── AskMore.jsx        # Follow-up Q&A panel
│   │   ├── AdaptiveInsight.jsx # ★ WOW: AI learning pattern analysis
│   │   ├── Flashcard.jsx
│   │   ├── QuizView.jsx
│   │   └── Prose.jsx
│   ├── App.jsx          # Orchestrator only
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## Token Optimisation

- Uses **Claude Haiku** (fast, cheap) for all calls
- Max tokens capped at **900** per request
- Follow-up answers limited to **3 sentences** unless more is clearly needed
- Adaptive Insight uses a **compact session summary** (~100 tokens input)
- Audio scripts use **no markdown** — clean prose only, no wasted formatting tokens

---

## The WOW Feature: Adaptive Intelligence 🧠

After completing **2+ study sessions**, a "Your Learning Pattern" panel appears on the home screen. One click sends a compact summary of your sessions to Claude, which returns:
1. Your strongest subject areas
2. Your preferred learning mode  
3. One concrete study recommendation

This costs **<100 tokens** and gives genuinely personalised guidance. It gets smarter the more sessions you complete.
