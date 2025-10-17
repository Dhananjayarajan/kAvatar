// src/pages/VoiceAgent.tsx
import React, { useState } from "react";
import { ChevronRight, Play } from "lucide-react";

import logoImg from "../assets/logo/image_2115.png";
import createIcon from "../assets/icons/System Icons (1).svg";
import voiceIcon from "../assets/icons/System Icons (2).svg";
import bookIcon from "../assets/icons/book-01.svg";
import coinIcon from "../assets/icons/coin-unbroken.svg";
import diamondIcon from "../assets/icons/diamond.svg";
import notifyIcon from "../assets/icons/System Icons (3).svg";
import helpIcon from "../assets/icons/System Icons (4).svg";

interface VoiceAgentItem {
  id: string;
  name: string;
  credits: string;
  description: string;
}

const sampleAgents: VoiceAgentItem[] = [
  {
    id: "a1",
    name: "Alice",
    credits: "000.00",
    description: "Powerful voices crafted for ads that convert.",
  },
  {
    id: "a2",
    name: "Alice",
    credits: "000.00",
    description: "Powerful voices crafted for ads that convert.",
  },
  {
    id: "a3",
    name: "Alice",
    credits: "000.00",
    description: "Powerful voices crafted for ads that convert.",
  },
];

const VoiceAgent: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState("Voice Agent");
  const [agents] = useState<VoiceAgentItem[]>(sampleAgents);

  const menuItems = [
    { name: "My Avatars", icon: createIcon },
    { name: "Voice Agent", icon: voiceIcon },
    { name: "Knowledge Base", icon: bookIcon },
    { name: "Wallet", icon: coinIcon },
  ];

  const bottomMenuItems = [
    { name: "Plan Pricing", icon: diamondIcon },
    { name: "Notifications", icon: notifyIcon },
    { name: "Help", icon: helpIcon },
  ];

  return (
    <div className="flex h-screen bg-white font-sans text-gray-800">
      {/* Sidebar */}
      <aside className="w-56 bg-white border-r border-gray-200 flex flex-col">
        <div className="flex items-start justify-start px-6 pt-3 pb-1">
          <div className="w-28 h-auto">
            <img src={logoImg} alt="Logo" className="w-full h-auto object-contain block" />
          </div>
        </div>

        <div className="px-5 mb-6 mt-1">
          <button className="w-full bg-[#316BFF] hover:bg-[#275CE6] text-white py-3 rounded-lg text-sm font-medium flex items-center gap-3 justify-start pl-4 shadow-sm transition-colors">
            <img src={createIcon} alt="" className="w-4 h-4" />
            <span>Create Avatar</span>
          </button>
        </div>

        <nav className="flex-1 px-2">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveMenu(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 mb-1 rounded-lg text-left transition-all ${
                activeMenu === item.name
                  ? "bg-blue-50 text-[#316BFF] font-medium"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <img src={item.icon} alt={item.name} className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm">{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="px-3 pb-4">
          {bottomMenuItems.map((item) => (
            <button
              key={item.name}
              className="w-full flex items-center gap-3 px-4 py-3 mb-1 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-left"
            >
              <img src={item.icon} alt={item.name} className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm">{item.name}</span>
            </button>
          ))}

          <div className="border-t border-gray-200 pt-3 mt-3">
            <button className="w-full flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-gray-50 transition-colors">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
                alt="User"
                className="w-9 h-9 rounded-full object-cover flex-shrink-0"
              />
              <span className="text-sm font-medium text-gray-900 flex-1 truncate">Muhilarasa...</span>
              <ChevronRight className="w-4 h-4 text-gray-400 flex-shr
