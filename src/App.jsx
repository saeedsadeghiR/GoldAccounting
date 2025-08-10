import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import Header from "./components/Header";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-custom bg-cover bg-center text-gray-900 dark:text-white transition-colors duration-300">
        <Header />
        <main className="flex-1 container mx-auto p-4">
          <AppRoutes />
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
