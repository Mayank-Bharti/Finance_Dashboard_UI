# 💎 Finance Dashboard UI

A premium, high-performance finance dashboard built with **React** and **Pure CSS Modules**. This application provides a sophisticated interface for tracking transactions, visualizing spending trends, and gaining algorithmic insights into your financial health.

---

## ✨ Key Features

### 📊 Dynamic Visualizations
- **Activity Trend:** A cumulative area chart showing your real-time total balance over the last 15 days.
- **Spending Analysis:** Interactive donut chart with tooltips and legends to categorize your expenses.
- **Monthly Overview:** Data-driven metrics for Income and Expenses with **Month-over-Month (MoM) growth** indicators.

### 🧠 Smart Insights Engine
- **Algorithmic Analysis:** Automatically calculates your **Financial Runway (Burn Rate)** and detects **Spending Spikes** in specific categories.
- **Personalized Tips:** Provides proactive advice and "Starter Tips" for new users to help improve saving habits.

### 🛠️ Professional Data Management
- **Role-Based Access:** Toggle between **Admin** (Full CRUD) and **Viewer** (Read-only) modes.
- **Advanced Transactions:** Full search, category filtering, and interactive date-based sorting.
- **Persistence:** All data is synced to **LocalStorage**, ensuring your records remain intact across sessions.

### 🌙 Premium UI/UX
- **Theme Support:** Fully integrated **Dark Mode** with a custom-crafted color palette.
- **Mobile First:** Completely responsive design featuring a sliding navigation drawer for small screens.
- **Glassmorphism:** Elegant, modern aesthetics using vanilla CSS variables and blur effects.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- npm or yarn

### Installation
1. Clone or download the repository.
2. Open your terminal in the project root:
   ```bash
   npm install
   ```

### Running the App
Start the development server:
```bash
npm run dev
```
The app will be available at `http://localhost:5173`.

---

## 📂 Project Structure

```text
src/
├── components/       # Reusable UI & Layout components
│   ├── layout/       # Sidebar, Header, Mobile Nav
│   └── ui/           # Cards, Buttons, Modals
├── context/          # FinanceContext (State Management)
├── features/         # Main business logic
│   ├── dashboard/    # Charts, Metrics, Insights, Calendar
│   └── transactions/ # List, Filters, Add/Edit Forms
├── utils/            # Mock data & date helpers
└── App.jsx           # Main App lifting state
```

---

## 🛠️ Technology Stack

- **Core:** React (JavaScript)
- **Styling:** CSS Modules (Vanilla CSS)
- **Charts:** [Recharts](https://recharts.org/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Date Handling:** [date-fns](https://date-fns.org/)

---

## 📝 License
This project was built as part of a Frontend Development evaluation. Creativity and technical robustness are prioritized.
