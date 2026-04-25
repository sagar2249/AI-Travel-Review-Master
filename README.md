# 🌍 AI-Travel-Review-Master – AI-Powered Review Analyst

**AI-Travel-Review-Master** is a high-performance Chrome Extension I built to instantly transform long, repetitive accommodation reviews into concise, actionable insights. Using advanced AI, it extracts the "truth" from guest feedback across all major travel platforms in under a second.

## 🚀 Features

🌍 **Multi-Site Support** – Optimized for Airbnb, Booking.com, MakeMyTrip, Expedia, and more.  
⚡ **Instant AI Analysis** – Summarizes massive amounts of text into clear Pros & Cons.  
📑 **Side-Panel UI** – A non-intrusive interface that lets you browse and analyze simultaneously.  
🎯 **Smart Extraction** – Automatically identifies sentiment, skipping the "fluff" in reviews.  
✅ **Pros & Cons Visualization** – Uses a card-based layout with visual indicators for quick reading.  
🛠️ **Bypasses Site Restrictions** – Engineered specifically to work around strict Content Security Policies (CSP).

## 🛠️ The Technical Journey (Why I built this)

Developing this project was a battle against modern web security. I faced and overcame two major hurdles:

* **The "Blockade" Fix:** Most travel sites block external AI scripts. I solved this by moving the entire application into the **Chrome Side Panel API**, allowing the extension to run independently of the website's security headers.
* **The API Pivot:** After facing significant "Model Not Found" issues and complex project restrictions with standard APIs, I migrated the backend to **Groq Cloud (Llama 3.1)**. This pivot resulted in 10x faster response times and much higher reliability.

## 📂 Project Structure

```text
AI-Travel-Review-Master/
│── manifest.json    (Extension Configuration)
│── sidepanel.html   (Modern UI Shell)
│── sidepanel.js     (AI Logic & API Integration)
│── icon.png         (Project Branding)
└── README.md        (Documentation)
```

## ⚙️ Setup Instructions

1. **Open `sidepanel.js` and add your Groq API key:**
   ```javascript
   const GROQ_KEY = 'YOUR_GROQ_API_KEY';
   ```

2. **Install in Chrome:**
   * Open `chrome://extensions/`
   * Enable **Developer Mode**
   * Click **Load Unpacked** and select the project folder.

## 🔑 API Configuration

This project uses the **Groq Cloud API** for ultra-fast Llama 3.1 inference.
* Create an account at [Groq Console](https://console.groq.com/)
* Generate an API Key
* Replace the placeholder in `sidepanel.js`

## 📸 Screenshots

<img width="1919" height="1079" alt="Screenshot 2026-04-25 224611" src="https://github.com/user-attachments/assets/048c2eac-930e-4db2-9f64-d4ee148d10bd" />


## 📈 Future Improvements

🌓 **Dark Mode Support** – For late-night travel planning.  
💾 **Save History** – Locally store analyzed summaries for later viewing.  
📊 **Sentiment Scoring** – Add a numerical rating based on the overall review tone.  
🌍 **Language Translation** – Automatically translate foreign language reviews before summarizing.

## 🙌 Acknowledgements

* AI Inference powered by **Groq Cloud**
* UI Design inspired by **Airbnb's** modern aesthetic
