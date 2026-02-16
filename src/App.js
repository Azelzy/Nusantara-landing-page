import React, { useState } from "react";
import "./App.css";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { 
  Shield, 
  Flame, 
  Heart, 
  Construction,
  Skull,
  Crown,
  Users,
  MessageCircle,
  DollarSign,
  Mail,
  Music2,
  ArrowRight,
  Star,
  CheckCircle2
} from "lucide-react";

function App() {
  const [activeTab, setActiveTab] = useState("rules");

  // Mock Data
  const galleryImages = [
    "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80",
    "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80",
    "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80",
    "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&q=80",
    "https://images.unsplash.com/photo-1496568816309-51d7c20e3b21?w=800&q=80",
    "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&q=80"
  ];

  const rules = [
    { id: 1, title: "FRP (Fail Roleplay)", desc: "Melakukan roleplay yang tidak realistis atau tidak masuk akal" },
    { id: 2, title: "RDM (Random Deathmatch)", desc: "Membunuh pemain lain tanpa alasan roleplay yang jelas" },
    { id: 3, title: "VDM (Vehicle Deathmatch)", desc: "Menabrak pemain lain dengan kendaraan tanpa alasan RP" },
    { id: 4, title: "NLR (New Life Rule)", desc: "Setelah respawn, lupakan kejadian sebelumnya" },
    { id: 5, title: "Meta Gaming", desc: "Menggunakan informasi OOC untuk kepentingan IC" },
    { id: 6, title: "Power Gaming", desc: "Memaksakan roleplay tanpa memberi kesempatan untuk merespon" }
  ];

  const dictionary = [
    { term: "IC", meaning: "In Character - Sedang bermain sebagai karakter" },
    { term: "OOC", meaning: "Out Of Character - Real life / di luar karakter" },
    { term: "RP", meaning: "Roleplay - Bermain peran" },
    { term: "CK", meaning: "Character Kill - Karakter mati permanen" },
    { term: "PK", meaning: "Player Kill - Karakter mati sementara" },
    { term: "AFK", meaning: "Away From Keyboard - Tidak aktif" },
    { term: "KOS", meaning: "Kill On Sight - Bunuh saat terlihat" },
    { term: "LEO", meaning: "Law Enforcement Officer - Petugas hukum" }
  ];

  const goodside = [
    {
      icon: Shield,
      name: "Police Department",
      desc: "Menjaga keamanan dan ketertiban kota Nusantara",
      color: "from-blue-600 to-blue-800"
    },
    {
      icon: Flame,
      name: "Fire Department",
      desc: "Menangani kebakaran dan penyelamatan darurat",
      color: "from-red-600 to-orange-600"
    },
    {
      icon: Heart,
      name: "Medical Service",
      desc: "Memberikan pelayanan kesehatan dan pertolongan medis",
      color: "from-green-600 to-emerald-600"
    },
    {
      icon: Construction,
      name: "Department of Transportation",
      desc: "Mengelola infrastruktur dan transportasi kota",
      color: "from-yellow-600 to-amber-700"
    }
  ];

  const badside = [
    {
      icon: Skull,
      name: "The Syndicate",
      desc: "Organisasi kriminal paling berbahaya di Nusantara",
      members: 25
    },
    {
      icon: Crown,
      name: "Street Kings",
      desc: "Geng jalanan yang menguasai wilayah downtown",
      members: 18
    },
    {
      icon: Users,
      name: "Black Market Cartel",
      desc: "Jaringan perdagangan ilegal dan penyelundupan",
      members: 20
    }
  ];

  const highCommand = [
    { name: "Alexander", role: "Founder", userId: "1" },
    { name: "Michael", role: "Founder Assistance", userId: "1" },
    { name: "Sofia", role: "Co-Founder 1", userId: "1" },
    { name: "Daniel", role: "Co-Founder 2", userId: "1" }
  ];

  const staffMembers = [
    { name: "Ryan", role: "Executive Admin", userId: "1" },
    { name: "Emma", role: "Senior Admin", userId: "1" },
    { name: "Lucas", role: "Admin", userId: "1" },
    { name: "Olivia", role: "Moderator", userId: "1" },
    { name: "Noah", role: "Moderator", userId: "1" },
    { name: "Ava", role: "Trial Moderator", userId: "1" }
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1628] via-[#0F1E35] to-[#050B15] text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1C4D8D]/95 backdrop-blur-md border-b border-[#4988C4]/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center space-x-3">
              <Shield className="w-8 h-8 sm:w-10 sm:h-10 text-[#BDE8F5]" />
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-[#BDE8F5]">NUSANTARA LIFE</h1>
                <p className="text-xs text-[#BDE8F5]/70">ROLEPLAY</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-6">
              <button onClick={() => scrollToSection('home')} className="text-[#BDE8F5] hover:text-white transition-colors">Home</button>
              <button onClick={() => scrollToSection('gallery')} className="text-[#BDE8F5] hover:text-white transition-colors">Gallery</button>
              <button onClick={() => scrollToSection('rules')} className="text-[#BDE8F5] hover:text-white transition-colors">Rules</button>
              <button onClick={() => scrollToSection('department')} className="text-[#BDE8F5] hover:text-white transition-colors">Department</button>
              <button onClick={() => scrollToSection('staff')} className="text-[#BDE8F5] hover:text-white transition-colors">Staff</button>
            </div>

            <Button className="bg-[#BDE8F5] text-[#1C4D8D] hover:bg-[#BDE8F5]/90 btn-hover font-semibold">
              Join Discord
            </Button>
          </div>
        </div>
      </nav>

      {/* home Section */}
      <section id="home" className="pt-32 sm:pt-40 pb-20 sm:pb-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#4988C4] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#BDE8F5] rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 bg-[#4988C4]/20 px-4 py-2 rounded-full mb-6 border border-[#BDE8F5]/30">
            <Star className="w-4 h-4 text-[#BDE8F5]" />
            <span className="text-sm text-[#BDE8F5]">Server ERLC Terbaik di Indonesia</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Selamat Datang di<br />
            <span className="text-glow text-[#BDE8F5]">Nusantara Life Roleplay</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Pengalaman Roleplay ERLC Terbaik di Indonesia. Bergabunglah dengan komunitas yang ramah dan profesional.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button className="bg-[#1C4D8D] hover:bg-[#1C4D8D]/90 text-white px-8 py-6 text-lg btn-hover border-2 border-[#BDE8F5]">
              <MessageCircle className="mr-2 w-5 h-5" />
              Join Discord
            </Button>
            <Button variant="outline" className="border-2 border-[#BDE8F5] text-[#BDE8F5] hover:bg-[#BDE8F5] hover:text-[#1C4D8D] px-8 py-6 text-lg btn-hover">
              Play Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-[#BDE8F5] mb-2">500+</div>
              <div className="text-sm text-gray-400">Active Players</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-[#BDE8F5] mb-2">24/7</div>
              <div className="text-sm text-gray-400">Server Online</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-[#BDE8F5] mb-2">50+</div>
              <div className="text-sm text-gray-400">Staff Ready</div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 section-title">
              Gallery Kota
            </h2>
            <p className="text-gray-400 text-lg">Lihat keindahan kota Nusantara dari berbagai sudut</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {galleryImages.map((img, idx) => (
              <div key={idx} className="gallery-item rounded-xl overflow-hidden shadow-2xl cursor-pointer">
                <img 
                  src={img} 
                  alt={`Gallery ${idx + 1}`} 
                  className="w-full h-64 object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rules & Dictionary Section */}
      <section id="rules" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 section-title">
              Panduan Bermain
            </h2>
            <p className="text-gray-400 text-lg">Pahami aturan dan bahasa roleplay sebelum bermain</p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8 bg-[#1C4D8D]/50 p-1">
              <TabsTrigger 
                value="rules" 
                className="data-[state=active]:bg-[#4988C4] data-[state=active]:text-white text-[#BDE8F5]"
              >
                Rules In-Game
              </TabsTrigger>
              <TabsTrigger 
                value="dictionary" 
                className="data-[state=active]:bg-[#4988C4] data-[state=active]:text-white text-[#BDE8F5]"
              >
                Kamus Bahasa RP
              </TabsTrigger>
            </TabsList>

            <TabsContent value="rules" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {rules.map((rule) => (
                  <Card key={rule.id} className="bg-[#1C4D8D]/30 border-[#4988C4]/50 card-hover">
                    <CardHeader>
                      <div className="flex items-start space-x-3">
                        <CheckCircle2 className="w-6 h-6 text-[#BDE8F5] flex-shrink-0 mt-1" />
                        <div>
                          <CardTitle className="text-[#BDE8F5] text-xl mb-2">{rule.title}</CardTitle>
                          <CardDescription className="text-gray-300">{rule.desc}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="dictionary">
              <Card className="bg-[#1C4D8D]/30 border-[#4988C4]/50">
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {dictionary.map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-4 p-4 bg-[#0A1628]/50 rounded-lg hover:bg-[#0A1628] transition-colors">
                        <div className="bg-[#4988C4] text-white px-3 py-1 rounded-md font-bold text-sm flex-shrink-0">
                          {item.term}
                        </div>
                        <div className="text-gray-300 text-sm">{item.meaning}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* The Goodside */}
      <section id="department" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 section-title">
              The Goodside
            </h2>
            <p className="text-gray-400 text-lg">Layanan Publik yang Melindungi Kota Nusantara</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {goodside.map((service, idx) => {
              const IconComponent = service.icon;
              return (
                <Card key={idx} className="bg-gradient-to-br from-[#1C4D8D]/40 to-[#4988C4]/20 border-[#4988C4]/50 card-hover">
                  <CardHeader>
                    <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 mx-auto`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-[#BDE8F5] text-center text-xl">{service.name}</CardTitle>
                    <CardDescription className="text-gray-300 text-center">{service.desc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full bg-[#4988C4] hover:bg-[#4988C4]/80 text-white btn-hover">
                      Join Dept Discord
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* The Badside */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#050B15] to-[#0A1628]">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 section-title text-red-400">
              The Badside
            </h2>
            <p className="text-gray-400 text-lg">Dunia Gelap yang Menguasai Jalanan Kota</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {badside.map((faction, idx) => {
              const IconComponent = faction.icon;
              return (
                <Card key={idx} className="bg-gradient-to-br from-red-950/30 to-gray-900/50 border-red-900/50 card-hover relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-full blur-3xl"></div>
                  <CardHeader className="relative z-10">
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-red-600 to-red-900 flex items-center justify-center mb-4 mx-auto">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-red-400 text-center text-xl">{faction.name}</CardTitle>
                    <CardDescription className="text-gray-300 text-center">{faction.desc}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="inline-flex items-center space-x-2 bg-red-950/50 px-4 py-2 rounded-full border border-red-900/50 mb-4">
                      <Users className="w-4 h-4 text-red-400" />
                      <span className="text-sm text-red-400">{faction.members} Members</span>
                    </div>
                    <Button variant="outline" className="w-full border-red-900 text-red-400 hover:bg-red-950 btn-hover">
                      Join Faction
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Staff Hierarchy */}
      <section id="staff" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 section-title">
              Staff Hierarchy
            </h2>
            <p className="text-gray-400 text-lg">Tim yang Berdedikasi untuk Server Terbaik</p>
          </div>

          {/* High Command */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-[#BDE8F5] mb-8 text-center">High Command</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {highCommand.map((staff, idx) => (
                <Card key={idx} className="bg-gradient-to-br from-[#1C4D8D]/50 to-[#4988C4]/30 border-[#BDE8F5]/50 card-hover text-center">
                  <CardHeader>
                    <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 border-4 border-[#BDE8F5] shadow-lg">
                      <img 
                        src={`https://www.roblox.com/headshot-thumbnail/image?userId=${staff.userId}&width=420&height=420&format=png`}
                        alt={staff.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardTitle className="text-[#BDE8F5] text-lg">{staff.name}</CardTitle>
                    <CardDescription className="text-gray-300 font-semibold">{staff.role}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>

          {/* Staff In-Game */}
          <div>
            <h3 className="text-2xl font-bold text-[#BDE8F5] mb-8 text-center">Staff In-Game</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {staffMembers.map((staff, idx) => (
                <Card key={idx} className="bg-[#1C4D8D]/30 border-[#4988C4]/50 card-hover text-center">
                  <CardHeader className="p-4">
                    <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-3 border-2 border-[#4988C4]">
                      <img 
                        src={`https://www.roblox.com/headshot-thumbnail/image?userId=${staff.userId}&width=420&height=420&format=png`}
                        alt={staff.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <CardTitle className="text-[#BDE8F5] text-sm">{staff.name}</CardTitle>
                    <CardDescription className="text-gray-400 text-xs">{staff.role}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1C4D8D]/30 border-t border-[#4988C4]/30 py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Shield className="w-8 h-8 text-[#BDE8F5]" />
                <div>
                  <h3 className="text-xl font-bold text-[#BDE8F5]">NUSANTARA RP</h3>
                  <p className="text-xs text-gray-400">Emergency Response LC</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Server roleplay terbaik di Indonesia dengan komunitas yang solid dan profesional.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-[#BDE8F5] mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-[#BDE8F5] transition-colors">Home</button></li>
                <li><button onClick={() => scrollToSection('rules')} className="hover:text-[#BDE8F5] transition-colors">Rules & Dictionary</button></li>
                <li><button onClick={() => scrollToSection('department')} className="hover:text-[#BDE8F5] transition-colors">Public department</button></li>
                <li><button onClick={() => scrollToSection('staff')} className="hover:text-[#BDE8F5] transition-colors">Staff Team</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-[#BDE8F5] mb-4">Connect With Us</h4>
              <div className="flex space-x-4">
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="border-[#BDE8F5]/50 text-[#BDE8F5] hover:bg-[#BDE8F5] hover:text-[#1C4D8D] btn-hover"
                >
                  <Music2 className="w-5 h-5" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="border-[#BDE8F5]/50 text-[#BDE8F5] hover:bg-[#BDE8F5] hover:text-[#1C4D8D] btn-hover"
                >
                  <DollarSign className="w-5 h-5" />
                </Button>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="border-[#BDE8F5]/50 text-[#BDE8F5] hover:bg-[#BDE8F5] hover:text-[#1C4D8D] btn-hover"
                >
                  <Mail className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>

          <div className="border-t border-[#4988C4]/30 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 Nusantara Roleplay. All rights reserved. Made with ❤️ for the community.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
