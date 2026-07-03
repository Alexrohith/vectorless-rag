import React, { useState } from "react";
import Navbar from "./components/Navbar";
import ChatPage from "./pages/ChatPage";
import TrainingData from "./pages/TrainingData";

function App() {
  const [currentPage, setCurrentPage] = useState("chat");

  return (
    <div className="flex flex-col h-screen w-full relative z-0">
      {/* Global Navbar */}
      <div className="absolute top-0 left-0 right-0 z-50">
        <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 w-full flex flex-col pt-24 pb-8 h-full">
        {currentPage === "chat" && <ChatPage />}
        {currentPage === "training" && <TrainingData />}
      </div>
    </div>
  );
}

export default App;