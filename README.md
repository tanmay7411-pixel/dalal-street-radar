<img width="1917" height="962" alt="image" src="https://github.com/user-attachments/assets/f5cb8320-31b5-43e2-ba5e-4b3e604b46b8" />
<img width="1918" height="968" alt="image" src="https://github.com/user-attachments/assets/69657f4f-ff53-42c3-b4ae-d31e10fcbaa1" />
Frontend
React 18 + Vite — fast dev server and build tooling
Tailwind CSS — utility-first styling, custom dark "terminal" theme (colors, fonts, animations defined in `tailwind.config.js`)
Recharts — the GMP history area chart
Fonts: Space Grotesk (display), Inter (body), JetBrains Mono (data/numbers)
Backend
Node.js + Express — REST API serving IPO/GMP data and powering the chatbot
Simple rule-based sentiment scoring engine (GMP momentum + subscription weighting)
Data
Currently ships with a curated mock dataset (`backend/data/ipos.json`) so the app works fully offline/out-of-the-box, no external data feed or API keys required.
# 📈 Dalal Street Radar

**Every IPO. Every GMP tick. One radar screen.**
A sleek, high-speed tracking dashboard focused entirely on the Indian financial markets. Dalal Street Radar isolates Initial Public Offerings (IPOs) and their Grey Market Premiums (GMP), providing retail investors with real-time sentiment, subscription numbers, and listing gain comparisons—all housed in a clean, dark-mode terminal interface.
## ✨ Features
* **Live IPO Pipeline:** Track upcoming, open, and recently listed IPOs all in one unified view.
* **GMP Tracking:** Monitor live Grey Market Premium ticks to estimate potential listing day gains.
* **Subscription Metrics:** View QIB, NII, and Retail subscription data at a glance to gauge market momentum.
* **Clean UI:** A distraction-free, data-heavy layout built for quick decision-making.
FYI 
Got an idea to make the radar sharper? Whether it's adding an AI sentiment bot or integrating a live stock API, contributions are welcome. Fork the repo, create a feature branch, and submit a Pull Request!
