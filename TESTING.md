
# PRE-DEPLOYMENT TESTING PROTOCOL

This checklist is designed to be a comprehensive, step-by-step guide to validate every component of the Taharah application before it goes live. A solo developer should be able to complete this protocol in approximately 30-45 minutes.

---

### **1. CRITICAL PATH TESTS (Must pass 100%)**

These tests cover the most crucial user journeys.

| # | Test Case                                                                            | Steps                                                                                                                                                                                            | Expected Outcome                                                                                                                              | Status |
|---|--------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------|:------:|
| 1 | **Add First Asset & Calculate Zakat**                                                | 1. Go to the calculator. <br> 2. Click "Add Asset". <br> 3. Add 'Cash' asset with value $10,000. <br> 4. Ensure settings are `Hanafi`, `Gold Price: $75`, `Silver Price: $1`.                   | Nisab shows ~$595 (Silver standard). Total Zakatable Assets shows $10,000. Zakat Due shows $250.                                               |  ☐ Pass  |
| 2 | **Change Fiqh School & Verify Calculation**                                          | 1. From the state in test #1, change Fiqh School to `Shafi'i`.                                                                                                                                   | Nisab immediately updates to $6,375 (Gold standard). Zakat Due remains $250.                                                                   |  ☐ Pass  |
| 3 | **Test Advanced Rules (Stocks)**                                                     | 1. Add a 'Stocks' asset of $20,000. <br> 2. Enable "Use Advanced Fiqh Rules". <br> 3. Set "Stocks/Crypto Zakat Method" to "25% of Liquid Assets".                                               | Zakatable value for the stock asset shows $5,000 in the asset list. Total Zakatable Assets updates accordingly. A tooltip explains the rule.       |  ☐ Pass  |
| 4 | **Test Advanced Rules (Retirement)**                                                 | 1. Add a 'Retirement' asset of $50,000. <br> 2. In the form, select 'pre-retirement' with a '10%' penalty. <br> 3. Enable "Use Advanced Fiqh Rules".                                            | Zakatable value for the retirement asset shows $45,000. A tooltip explains the penalty deduction.                                             |  ☐ Pass  |
| 5 | **Save Calculation to History**                                                      | 1. With several assets added, click "Save to History".                                                                                                                                           | A toast notification confirms the save.                                                                                                       |  ☐ Pass  |
| 6 | **Restore from History**                                                             | 1. Navigate to the `/history` page. <br> 2. Click "Restore" on the most recent snapshot. <br> 3. You are navigated back to the calculator.                                                           | The dashboard is now populated with the exact assets and settings from the restored snapshot. All calculations match the saved state.             |  ☐ Pass  |
| 7 | **Generate PDF Report**                                                              | 1. Click "Generate Report" to go to the report page. <br> 2. Click "Download PDF".                                                                                                               | A PDF file named `Taharah-Zakat-Report.pdf` downloads. The PDF content matches the on-screen report and has the correct dark-theme styling.        |  ☐ Pass  |
| 8 | **Delete from History**                                                              | 1. Navigate to `/history`. <br> 2. Click the dropdown on a card and select "Delete". <br> 3. Confirm the deletion in the alert dialog.                                                             | The card is removed from the history view. `localStorage` is updated.                                                                         |  ☐ Pass  |

---

### **2. PAGE-BY-PAGE VALIDATION**

| Page / Component      | Test Item                                                                    | Expected Outcome                                                                    | Status |
|-----------------------|------------------------------------------------------------------------------|-------------------------------------------------------------------------------------|:------:|
| **Landing Page (`/`)**|                                                                              |                                                                                     |        |
|                       | Hero section text and layout                                                 | All text is correct. "طهارة" wordmark has a subtle glow. Layout is centered.          |  ☐ Pass  |
|                       | Hero background animation                                                    | Animated gradient mesh is present and smooth.                                       |  ☐ Pass  |
|                       | "Calculate Zakat" CTA                                                        | Smooth scrolls to the `/#calculator` section.                                       |  ☐ Pass  |
|                       | "Learn More" CTA                                                             | Smooth scrolls to the Problem section (`/#problem`).                                |  ☐ Pass  |
|                       | All sections (Problem, Solution, Trust, Preview) appear on scroll            | `framer-motion` triggers fade-up animations as each section enters the viewport.    |  ☐ Pass  |
|                       | Footer links                                                                 | Links for Calculator, Methodology, and GitHub work correctly.                       |  ☐ Pass  |
| **Dashboard (`/#calculator`)**|                                                                      |                                                                                     |        |
|                       | Add/Edit/Delete for every asset type                                         | `AssetForm` works for Cash, Gold, Silver, Stocks, Crypto, Retirement, Other.        |  ☐ Pass  |
|                       | Settings Panel Inputs                                                        | Changing Fiqh school, gold/silver prices, and advanced toggles works as expected.   |  ☐ Pass  |
|                       | Zakat Summary number animations                                              | All four summary cards animate their numbers smoothly on value changes.             |  ☐ Pass  |
|                       | Compliance Warnings (Tooltips)                                               | Hovering the warning icon on a non-compliant asset shows the detailed tooltip.      |  ☐ Pass  |
|                       | Rationale Explainer                                                          | AI successfully generates an explanation. Loading skeleton appears during generation. |  ☐ Pass  |
| **History (`/history`)**|                                                                            |                                                                                     |        |
|                       | Empty State                                                                  | When no history exists, the empty state with icon and CTA is shown.                 |  ☐ Pass  |
|                       | Data Persistence                                                             | History data loads correctly from `localStorage` on page refresh.                   |  ☐ Pass  |
|                       | Year Filter                                                                  | Filtering the list by year works correctly.                                         |  ☐ Pass  |
| **Methodology (`/methodology`)**|                                                                    |                                                                                     |        |
|                       | Content & Citations                                                          | All sections are present and text is formatted correctly (serif font, pull quotes). |  ☐ Pass  |
|                       | Navigation & Active State                                                    | Header link shows active state. Links within the page work.                         |  ☐ Pass  |
|                       | Accordion Interaction                                                        | Accordions for asset rulings expand and collapse correctly.                         |  ☐ Pass  |
| **Report (`/report`)**|                                                                              |                                                                                     |        |
|                       | Data Accuracy                                                                | On-screen report data perfectly matches the data from the calculator dashboard.     |  ☐ Pass  |
|                       | PDF Download Button                                                          | Shows loading state while `jsPDF` is working, then completes the download.          |  ☐ Pass  |

---

### **3. EDGE CASE TESTS**

| Category        | Test Case                                                     | Expected Outcome                                                                                                        | Status |
|-----------------|---------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------|:------:|
| **Values**      | Zero-value asset                                              | Asset is added but does not contribute to the total zakatable assets.                                                   |  ☐ Pass  |
|                 | Very large number asset (e.g., `1,000,000,000`)                | Calculations remain correct, and UI formatting does not break.                                                          |  ☐ Pass  |
|                 | Total assets exactly equal to Nisab                           | Zakat is calculated correctly (`nisab_value * 0.025`).                                                                  |  ☐ Pass  |
|                 | Total assets $1 below Nisab                                   | Zakat Due is $0.00.                                                                                                     |  ☐ Pass  |
| **Errors**      | Rationale Explainer w/o API Key                               | A user-friendly error message is displayed in an Alert component; the app does not crash.                               |  ☐ Pass  |
|                 | `localStorage` is cleared manually                            | App loads into a fresh state (no assets, no history) without crashing.                                                  |  ☐ Pass  |
| **Responsiveness** | Viewport at 320px (iPhone SE)                              | No horizontal scroll. Text is readable. Layouts stack cleanly. Mobile nav works.                                        |  ☐ Pass  |
|                 | Viewport at 375px (iPhone 13 mini)                            | No horizontal scroll.                                                                                                   |  ☐ Pass  |
|                 | Viewport at 768px (iPad portrait)                             | Layout adjusts correctly, elements are not cramped.                                                                     |  ☐ Pass  |
|                 | Viewport at 1024px (iPad landscape)                           | Desktop layout is shown. No issues.                                                                                     |  ☐ Pass  |
|                 | Viewport at 1440px (Standard Desktop)                         | Layout is centered and looks balanced. No element is overly stretched.                                                  |  ☐ Pass  |

---

### **4. CROSS-BROWSER CHECKLIST**

Verify the following features on the latest stable versions of these browsers:

| Feature / Browser | Google Chrome | Mozilla Firefox | Apple Safari | Microsoft Edge |
|-------------------|:-------------:|:---------------:|:------------:|:--------------:|
| CSS Animations    |       ✅       |        ✅        |      ✅       |        ✅       |
| Font Rendering    |       ✅       |        ✅        |      ✅       |        ✅       |
| `localStorage`    |       ✅       |        ✅        |      ✅       |        ✅       |
| PDF Generation    |       ✅       |        ✅        |      ✅       |        ✅       |
| `framer-motion`   |       ✅       |        ✅        |      ✅       |        ✅       |

---

### **5. PERFORMANCE CHECKS**

| Metric               | Tool                       | Target                                         | Actual | Status |
|----------------------|----------------------------|------------------------------------------------|:------:|:------:|
| **Lighthouse Score** | Chrome DevTools            | 90+ in Performance, Accessibility, Best Practices, SEO |        |  ☐ Pass  |
| **First Contentful Paint** | Chrome DevTools    | < 1.8 seconds                                  |        |  ☐ Pass  |
| **Bundle Size**      | `npm run build` output     | No single page/component bundle exceeds 250kB. |        |  ☐ Pass  |
| **Animation FPS**    | Browser Performance Profiler | Animations maintain a steady 60fps.            |        |  ☐ Pass  |

---

### **6. SHARIA COMPLIANCE VERIFICATION**

| Rule                             | Verification Method                                                                                                          | Expected Behavior                                                               | Status |
|----------------------------------|------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------|:------:|
| **Hanafi Nisab Standard**        | Set Fiqh school to `Hanafi` and `useAdvancedRules` to `true`.                                                                  | Nisab is calculated using the Silver price (`595 * silver_price`).              |  ☐ Pass  |
| **Non-Hanafi Nisab Standard**    | Set Fiqh school to `Shafi'i`, `Maliki`, or `Hanbali`.                                                                          | Nisab is calculated using the Gold price (`85 * gold_price`).                   |  ☐ Pass  |
| **Hanafi Personal Use Exemption**| With Hanafi school, add Gold asset, check "For Personal Use". Toggle "Exempt Personal Gold" setting.                           | When setting is on, the asset's zakatable value becomes 0. When off, it's 100%. |  ☐ Pass  |
| **Stock 25% Rule**               | With Shafi'i school, add Stock asset. Toggle "Stocks/Crypto Zakat Method" between "Full Value" and "25% of Liquid Assets".      | Zakatable value correctly switches between 100% and 25% of the stock's value.   |  ☐ Pass  |
| **Compliance Warning Content**   | Review `src/lib/compliance.ts`. Trigger each warning in the UI.                                                              | The text is scholarly, non-judgmental, and provides actionable advice.          |  ☐ Pass  |
| **Methodology Page Citations**   | Read through the Methodology page.                                                                                           | Sources (AAOIFI, FCNA, etc.) are cited for key rulings.                           |  ☐ Pass  |

---

### **7. DEPLOYMENT PREPARATION**

| Task                        | Status | Notes                                                            |
|-----------------------------|:------:|------------------------------------------------------------------|
| **Set Environment Variables** |   ☐    | `GEMINI_API_KEY` must be set in the deployment environment.      |
| **Run Production Build**      |   ☐    | `npm run build` completes without errors.                        |
| **Verify `next.config.ts`**   |   ☐    | Image remote patterns are correct. `typescript` and `eslint` ignores are in place. |
| **Verify `apphosting.yaml`** |   ☐    | `maxInstances` is set to a reasonable starting value (e.g., 1).  |
| **Firebase Project Linked**   |   ☐    | The correct Firebase project is configured for App Hosting.      |

---

### **8. FINAL SIGN-OFF CHECKLIST**

| Item                                    | Status (Pass/Fail) |
|-----------------------------------------|:------------------:|
| All Critical Path tests passed.         |                    |
| All Page-by-Page validations passed.    |                    |
| All Edge Case tests passed.             |                    |
| Cross-browser checks completed.         |                    |
| Performance targets met.                |                    |
| Sharia compliance logic verified.       |                    |
| Production build is successful.         |                    |
| Environment variables are ready.        |                    |
| **Judge-Ready Criteria:**                 |                    |
| Landing page is visually impressive.    |                    |
| Core value proposition is clear in 5s.  |                    |
| All interactions are smooth and bug-free. |                    |
| The app feels like a premium product.   |                    |

**Final Sign-Off:** _________________________

**Date:** _________________________
