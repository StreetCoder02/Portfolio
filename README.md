# Aniruddha Pratap Singh | ZeroGravity Personal Portfolio 🚀

A futuristic, zero-gravity inspired 3D web portfolio built for a 2nd-year B.Tech CSE (AI/ML) student. 

[**Live Demo**](https://your-live-demo-link.com) <!-- Replace with your actual live demo link -->

![Portfolio Preview](./preview.png) *(Add a screenshot here)*

## 🌟 Features
- **3D Particles Background:** Upward drifting antigravity particles using Three.js with mouse parallax effect.
- **Antigravity Aesthetics:** Glassmorphism UI, CSS floating keyframes, and custom scrolling animations.
- **AI Chat Widget:** Built-in interactive assistant powered by the Anthropic Claude API to answer questions about skills and projects.
- **Interactive UI:** Custom glowing cursor, magnetic buttons, 3D tilt cards, and 3D flip animations.
- **Responsive Design:** Optimized performance with reduced particle count and single-column layouts for mobile devices.

## 🛠 Tech Stack
- **HTML5 & CSS3** (Vanilla, no frameworks)
- **JavaScript (ES6+)**
- **Three.js** (WebGL 3D Rendering)
- **GSAP & ScrollTrigger** (Scroll Animations)
- **Anthropic Claude API** (AI Assistant integration)

## 🚀 How to Run Locally
Getting the portfolio up and running on your local machine is extremely simple:
1. Clone this repository or download the files.
2. Open `index.html` in any modern web browser.
*(No build tools, package managers, or Node.js required!)*

## ⚙️ Configuring the Claude API Key
To enable the "Ask Aniruddha" AI Chat Widget, you need to provide your own API key:
1. Open `index.html` in your text editor.
2. Locate the JavaScript section near the bottom of the file.
3. Replace the placeholder variable with your actual Anthropic API key:
   ```javascript
   const ANTHROPIC_API_KEY = "YOUR_CLAUDE_API_KEY_HERE";
   ```
   *Note: For production deployments, it is recommended to proxy API requests through a backend server to keep your API key secure.*

## 📄 License
This project is licensed under the MIT License.
