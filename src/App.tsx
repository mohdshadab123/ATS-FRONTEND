// frontend/src/App.tsx
import React from "react";
import { Outlet } from "react-router-dom"; // <-- Use Outlet for nested routes

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

const App: React.FC = () => {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1, padding: 24 }}>
        <Header />
        <main style={{ marginTop: 24 }}>
          {/* Render nested route components */}
          <Outlet />
        </main>
      </div>
    </div>
  );
};

 export default App;
