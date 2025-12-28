import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Home, Trophy, UserPlus, Medal } from "lucide-react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./components/HomePage";
import { BracketPage } from "./components/BracketPage";
import { RegistrationPage } from "./components/RegistrationPage";
import { LeaderboardPage } from "./components/LeaderboardPage";

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  useEffect(() => {
    const handler = (e: any) => {
      if (e?.detail) setActiveTab(e.detail);
    };
    window.addEventListener("navigate", handler);
    return () => window.removeEventListener("navigate", handler);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      

      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 mb-8 bg-muted/50 p-1 h-auto gap-2">
              <TabsTrigger 
                value="home" 
                className="data-[state=active]:bg-primary data-[state=active]:text-white gap-2 py-3 transition-all hover:bg-primary/10"
              >
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Home</span>
              </TabsTrigger>
              <TabsTrigger 
                value="bracket" 
                className="data-[state=active]:bg-primary data-[state=active]:text-white gap-2 py-3 transition-all hover:bg-primary/10"
              >
                <Trophy className="w-4 h-4" />
                <span className="hidden sm:inline">Bracket</span>
              </TabsTrigger>
              <TabsTrigger 
                value="register" 
                className="data-[state=active]:bg-primary data-[state=active]:text-white gap-2 py-3 transition-all hover:bg-primary/10"
              >
                <UserPlus className="w-4 h-4" />
                <span className="hidden sm:inline">Register</span>
              </TabsTrigger>
              <TabsTrigger 
                value="leaderboard" 
                className="data-[state=active]:bg-primary data-[state=active]:text-white gap-2 py-3 transition-all hover:bg-primary/10"
              >
                <Medal className="w-4 h-4" />
                <span className="hidden sm:inline">Leaderboard</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="home" className="mt-0">
              <HomePage />
            </TabsContent>

            <TabsContent value="bracket" className="mt-0">
              <BracketPage />
            </TabsContent>

            <TabsContent value="register" className="mt-0">
              <RegistrationPage />
            </TabsContent>

            <TabsContent value="leaderboard" className="mt-0">
              <LeaderboardPage />
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
}