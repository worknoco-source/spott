
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Sparkles, Users, User, MessageCircle } from "lucide-react";

const navigationItems = [
  {
    title: "Discover",
    url: createPageUrl("Discover"),
    icon: Sparkles,
    key: "discover"
  },
  {
    title: "Community",
    url: createPageUrl("Community"),
    icon: Users,
    key: "community"
  },
  {
    title: "Messages",
    url: createPageUrl("Messages"),
    icon: MessageCircle,
    key: "messages"
  },
  {
    title: "Profile",
    url: createPageUrl("Profile"),
    icon: User,
    key: "profile"
  }
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-md mx-auto relative">
      {/* Main Content */}
      <main className="flex-1 overflow-auto pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 px-6 py-2 shadow-lg">
        <div className="flex justify-around items-center">
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.url;
            return (
              <Link
                key={item.key}
                to={item.url}
                className={`flex flex-col items-center py-2 px-3 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? 'text-blue-500 bg-blue-50' 
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <item.icon className={`w-6 h-6 mb-1 ${isActive ? 'stroke-2' : 'stroke-1.5'}`} />
                <span className={`text-xs font-medium ${isActive ? 'font-semibold' : ''}`}>
                  {item.title}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      <style>{`
        :root {
          --primary: 59 130 246;
          --primary-foreground: 255 255 255;
          --secondary: 243 244 246;
          --secondary-foreground: 17 24 39;
          --accent: 249 115 22;
          --accent-foreground: 255 255 255;
        }
        
        * {
          -webkit-tap-highlight-color: transparent;
        }
        
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        
        .smooth-scroll {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}
