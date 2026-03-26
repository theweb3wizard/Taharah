
<div align="center">
  <h1 style="font-family: 'Space Grotesk', sans-serif; font-size: 4rem; margin-bottom: 0; color: #D4AF37; text-shadow: 0 0 8px rgba(212, 175, 55, 0.3);">
    Taharah
  </h1>
  <p style="font-family: 'Alegreya', serif; font-size: 1.5rem; margin-top: 0.5rem; color: #E6EDF3;">
    Purify your wealth. Perfect your faith.
  </p>
  <p style="font-family: sans-serif; font-size: 1rem; color: #8B949E;">
    A modern, privacy-first Zakat calculator built for the complexities of today's financial landscape.
  </p>
  <br />
  <div style="display: flex; justify-content: center; gap: 0.5rem;">
    <img src="https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs" alt="Next.js">
    <img src="https://img.shields.io/badge/React-19-blue?logo=react" alt="React">
    <img src="https://img.shields.io/badge/Firebase-blue?logo=firebase" alt="Firebase">
    <img src="https://img.shields.io/badge/Gemini-AI-purple?logo=google" alt="Gemini AI">
    <img src="https://img.shields.io/badge/License-MIT-green" alt="License: MIT">
  </div>
</div>

---

**Taharah** (طهارة, *purification*) is a Sharia-compliant Zakat calculation tool designed for the modern Muslim. It addresses the growing challenge of calculating Zakat on complex, contemporary assets like stocks, cryptocurrencies, and retirement funds, while respecting user privacy and providing scholarly-backed confidence.

This project was built for the **Firebase App Hosting Ramadan Hacks 2026**.

## The Problem: Zakat in the 21st Century

For many Muslims, fulfilling the pillar of Zakat has become a source of anxiety. Traditional calculators fall short, leaving critical questions unanswered:

-   **Scattered Portfolios:** How do you track wealth spread across brokerages, crypto exchanges, bank accounts, and physical assets?
-   **Complex Rulings:** What is the correct way to calculate Zakat on a 401(k)? Are my tech stocks zakatable on their full value or just a portion?
-   **Privacy Concerns:** Why should I have to connect all my financial accounts to a third-party app and risk my data?

Calculating Zakat shouldn't require a degree in finance and Islamic jurisprudence.

## The Solution: One Tool, Complete Clarity, Total Privacy

Taharah is engineered from the ground up to solve these problems with a beautiful, intuitive, and powerful interface.

-   **Calculates Everything:** From cash and gold to stocks, crypto, and retirement funds, Taharah handles it all.
-   **Fiqh-Verified:** Our advanced calculation engine allows you to select your school of thought (Hanafi, Shafi'i, etc.) and applies the correct, nuanced rulings automatically.
-   **100% Private:** Your financial data **never leaves your device**. All calculations and history are stored securely in your browser's local storage. No accounts, no servers, no data collection.

## Key Features

-   **Dynamic Asset Management:** A beautifully designed form that intelligently adapts to the asset you're adding, showing only the relevant fields.
-   **Advanced Fiqh Engine:**
    -   Toggle between simple and advanced calculation modes.
    -   **Fiqh School Selection:** (Hanafi, Shafi'i, Maliki, Hanbali) with school-specific rules.
    -   **Stocks/Crypto Method:** Choose between full market value (for trading) or 25% of liquid assets (for long-term investment, a modern view for non-Hanafi schools).
    -   **Personal Gold Exemption:** A specific option available for the Hanafi school.
    -   **Retirement Calculations:** Differentiates between pre-retirement (calculating on accessible value after penalties) and post-retirement.
-   **AI-Powered Rationale Explainer:**
    -   Integrated with **Google's Gemini AI via Genkit**, it provides contextual, scholarly explanations for Zakat rulings based on your selected Fiqh school.
-   **Polished, Animated UI:**
    -   Built with **ShadCN UI** and **Tailwind CSS**, styled to feel like a premium fintech product.
    -   Micro-animations powered by **Framer Motion** provide a smooth, delightful user experience.
-   **Calculation History & Reporting:**
    -   Save snapshots of your calculations to track your Zakat history over the years.
    -   Generate and download a professional **PDF report** for your records.
-   **Sharia Compliance Assistant:**
    -   Gentle warnings and detailed tooltips for potentially non-compliant assets, guiding the user with actionable, scholarly advice.

## Tech Stack

-   **Framework:** [Next.js 15](https://nextjs.org/) (App Router, Server Components)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/) & [ShadCN UI](https://ui.shadcn.com/)
-   **Animations:** [Framer Motion](https://www.framer.com/motion/)
-   **Generative AI:** [Firebase Genkit](https://firebase.google.com/docs/genkit) with [Google Gemini](https://deepmind.google/technologies/gemini/)
-   **State Management:** React Context API
-   **PDF Generation:** jsPDF & jspdf-autotable
-   **Deployment:** Firebase App Hosting

## Getting Started

### Prerequisites

-   Node.js (v18 or later)
-   npm or yarn

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/firebase/studio-extra-sauce.git
    cd studio-extra-sauce
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the project root and add your Google AI API key. This is required for the Rationale Explainer feature.
    ```
    GEMINI_API_KEY=your_google_ai_api_key_here
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:9002`.

## Our Methodology & Philosophy

Taharah is built on a foundation of transparency and respect for scholarly tradition.

-   **Scholarly-Informed:** Our calculation logic is based on the Quran, Sunnah, and resolutions from contemporary bodies like **AAOIFI** and the **Fiqh Council of North America**. We provide citations and explanations within our [Methodology guide](/methodology).
-   **Privacy as a Right:** We believe your financial data is sacred. The decision to use 100% client-side `localStorage` was a core architectural choice, not an afterthought.

> **Disclaimer:** Taharah is a powerful assistive tool, but it is not a substitute for seeking knowledge or consulting a qualified local scholar.

## Roadmap

-   [ ] **Debt & Liability Management:** Allow users to deduct debts from their zakatable assets.
-   [ ] **Multi-Currency Support:** Convert all assets to a single currency for calculation.
-   [ ] **Charity Integration:** Provide a directory of vetted charities to pay Zakat to.
-   [ ] **Localization (i18n):** Translate the app into Arabic, Urdu, and other languages.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
