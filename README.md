# 🧭 Knowledge Navigator AI

Welcome to **Knowledge Navigator**, an intelligent learning companion powered by Next.js and Google's Gemini Flash AI. This application takes any topic—from Quantum Computing to Medieval Architecture to React.js—and instantly synthesizes a structured, highly actionable roadmap to empower your learning journey.

🚀 **Version 1.0 is live!**

---

## ✨ Features

### Two Powerful Search Modes
**1. Standard Learning Roadmap**
Get a quick, comprehensive breakdown for getting started in any subject:
- **Topic Overview** & **Key Concepts**
- **Structured Learning Paths** organized by Beginner, Intermediate, and Advanced stages
- **Best Learning Resources** & **Practical Projects to Build**

**2. Deep Research Mode**
Activate the Deep Research toggle when you need professional-grade, in-depth breakdowns:
- **Subtopic Breakdown**: Granular exploration of specific domains
- **Important Research Papers & Books**: The defining literature for the topic
- **Tools and Frameworks**: The actual software or techniques professionals use
- **Real-World Applications**: Where this knowledge is applied today

### Beautiful & Responsive UI
- **Glassmorphism Design**: Sleek, modern cards with subtle transparency and professional hover states.
- **Dynamic Loading Experience**: A pulsing UI orb with "thinking" status updates (*"Researching topic..."*, *"Analyzing concepts..."*, *"Building learning roadmap..."*) that make the app feel alive.
- **Lucide Icons**: Crisp, professional iconography for an organized, readable structure.

---

## 🛠️ Technology Stack

- **Frontend**: Next.js 14+ (App Router), React, CSS Modules (Custom CSS)
- **Backend**: Next.js App Router API Routes (`/api/generate-roadmap`)
- **AI Integration**: `@google/genai` (Gemini 2.5 Flash / Gemini 2.0 Flash)
- **Icons**: `lucide-react`
- **Styling**: Vanilla CSS with modern flexbox, CSS Grid, animations, gradients, and custom scrollbars

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- A [Google Gemini API Key](https://aistudio.google.com/app/apikey)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/knowledge-navigator.git
   cd knowledge-navigator
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open the app:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔮 Future Roadmap
- [ ] **PDF/Markdown Export**: Download your custom roadmaps offline.
- [ ] **Progress Tracking**: Check off steps in your learning path as you complete them.
- [ ] **Saved Histories**: Store past research queries locally or in a database (e.g., Supabase/Firebase).
- [ ] **Custom Prompts**: Let users adjust the depth or target audience of the explanation (e.g. "Explain like I'm 5").

---

## 🤝 Contributing
Contributions are always welcome! Feel free to open an issue or submit a Pull Request if you'd like to improve the knowledge extraction logic or enhance the frontend layout.

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.
