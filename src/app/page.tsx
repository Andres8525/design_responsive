import { Search, Bell, Plus, Settings, LogOut, Users, Film } from 'lucide-react';

export default function NetflixWatchParty() {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-44 bg-white shadow-lg flex flex-col">
        {/* Logo */}
        <div className="p-6">
          <h1 className="text-2xl font-bold text-red-600">Netflix.</h1>
        </div>

        {/* Menu Section */}
        <nav className="flex-1 px-4">
          <p className="text-xs text-gray-400 mb-3 px-2">Menu</p>
          
          <button className="w-full flex items-center gap-3 px-3 py-2.5 text-red-600 bg-red-50 rounded-lg mb-1 border-l-4 border-red-600">
            <Film className="w-5 h-5" />
            <span className="font-medium">Browse</span>
          </button>
          
          <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-lg mb-1">
            <div className="w-5 h-5 border-2 border-gray-400 rounded"></div>
            <span>Watchlist</span>
          </button>
          
          <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-lg mb-6">
            <div className="w-5 h-5 border-2 border-gray-400 rounded flex items-center justify-center">
              <Plus className="w-3 h-3" />
            </div>
            <span>Coming soon</span>
          </button>

          {/* Social Section */}
          <p className="text-xs text-gray-400 mb-3 px-2">Social</p>
          
          <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-lg mb-1">
            <Users className="w-5 h-5" />
            <span>Friends</span>
          </button>
          
          <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-lg mb-6">
            <Users className="w-5 h-5" />
            <span>Parties</span>
          </button>

          {/* General Section */}
          <p className="text-xs text-gray-400 mb-3 px-2">General</p>
          
          <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-lg mb-1">
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
          
          <button className="w-full flex items-center gap-3 px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-lg">
            <LogOut className="w-5 h-5" />
            <span>Log out</span>
          </button>
        </nav>

        {/* Popcorn Addict Card */}
        <div className="m-4 p-4 bg-blue-100 rounded-xl text-center">
          <div className="w-12 h-12 bg-blue-200 rounded-full mx-auto mb-2 flex items-center justify-center">
            <Film className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="font-semibold text-sm mb-1">Popcorn Addict</h3>
          <p className="text-xs text-gray-600 mb-3">4,865 movies binge</p>
          <button className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-lg font-medium">
            View challenges
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="bg-white shadow-sm px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-gray-100 rounded-lg">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="relative p-2 hover:bg-gray-100 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8">
          {/* Hero Banner - The Witcher */}
          <div className="relative rounded-2xl overflow-hidden mb-8 h-80 shadow-xl">
            {/* FOTO: Banner principal de The Witcher */}
            <img 
              src="/thewitcher.jpg" 
              alt="The Witcher" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent">
              <div className="h-full flex flex-col justify-between p-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded text-white text-sm">
                      10XP / episode
                    </span>
                    <div className="flex items-center gap-2">
                      {/* FOTO: Mini avatares de amigos viendo */}
                      <div className="flex -space-x-2">
                        <div className="w-6 h-6 rounded-full bg-blue-500 border-2 border-white"></div>
                        <div className="w-6 h-6 rounded-full bg-green-500 border-2 border-white"></div>
                        <div className="w-6 h-6 rounded-full bg-purple-500 border-2 border-white"></div>
                      </div>
                      <span className="text-white text-sm">26 friends are watching</span>
                    </div>
                  </div>
                  
                  <h2 className="text-5xl font-bold text-white mb-3">The Witcher</h2>
                  <p className="text-white/90 text-sm mb-1">69% Match · 3 seasons</p>
                </div>

                <div className="flex items-center gap-3">
                  <button className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold flex items-center gap-2">
                    Watch
                  </button>
                  <button className="p-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg">
                    <Plus className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>
            </div>

            {/* Action buttons on right */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3">
              <button className="p-3 bg-gray-500/50 backdrop-blur-sm rounded-lg">
                <div className="w-6 h-6 bg-gray-300 rounded"></div>
              </button>
              <button className="p-3 bg-orange-500 rounded-lg">
                <div className="w-6 h-6 bg-orange-300 rounded"></div>
              </button>
              <button className="p-3 bg-green-800 rounded-lg">
                <div className="w-6 h-6 bg-green-600 rounded"></div>
              </button>
            </div>
          </div>

          {/* Parties Section */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <h3 className="text-xl text-black font-bold">Parties</h3>

              <div className="flex-1 h-1 bg-black rounded-full">
              
                <div className="w-1/4 h-full bg-black rounded-full"></div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {/* Party Card 1 - Cadaver */}
              <div className="bg-white rounded-xl p-4 hover:shadow-lg transition-shadow">
                {/* FOTO: Poster de Cadaver */}
                <div className="w-16 h-16 bg-amber-900 rounded-full mx-auto mb-3 overflow-hidden">
                  <img src="/thewalking.webp" className="w-full h-full object-cover" />
                </div>
                <h4 className="font-semibold text-black text-center">The Walking Dead</h4>
                <p className="text-xs text-black  text-center">Horror marathon</p>
              </div>

              {/* Party Card 2 - Bladerunner 2049 */}
              <div className="bg-white rounded-xl p-4 hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-orange-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <Users className="w-8 h-8 text-white" />  
                  <img src="/thewalking.webp" className="w-full h-full object-cover" />             
                   </div>
                <h4 className="font-semibold text-black text-center">Bladerunner 2049</h4>
                <p className="text-xs text-gray-500 text-center">Sci-fi binge</p>
              </div>

              {/* Party Card 3 - Monsters Inc */}
              <div className="bg-white rounded-xl p-4 hover:shadow-lg transition-shadow">
                {/* FOTO: Poster de Monsters Inc */}
                <div className="w-16 h-16 bg-blue-400 rounded-full mx-auto mb-3 overflow-hidden">
                  <img src="/Monster.avif" alt="Monsters Inc" className="w-full h-full object-cover" />
                </div>
                <h4 className="font-semibold text-black text-center">Monsters Inc.</h4>
                <p className="text-xs text-gray-500 text-center">Don't make me grow up</p>
              </div>

              {/* Party Card 4 - Friends */}
              <div className="bg-white rounded-xl p-4 hover:shadow-lg transition-shadow">
                {/* FOTO: Grupo de avatares de amigos */}
                <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-3 overflow-hidden">
                  <img src="/friends.jpg" alt="Friends" className="w-full h-full object-cover" />
                </div>
                <h4 className="font-semibold text-black text-center">Friends</h4>
                <p className="text-xs text-gray-500 text-center">We were on a break!</p>
              </div>
            </div>
          </div>

          {/* Continue Watching Section */}
          <div>
            <h3 className="text-xl text-black font-bold mb-4">Continue watching</h3>
            <div className="grid grid-cols-4 gap-4">
              {/* Show 1 - Haunting of Hill House */}
              <div className="group cursor-pointer">
                <div className="relative rounded-lg overflow-hidden mb-2 h-36">
                  {/* FOTO: Thumbnail de Haunting of Hill House */}
                  <img 
                    src="/haunting.jpg" 
                    alt="Haunting of Hill House" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute top-2 left-2 px-2 py-1 bg-black/70 rounded text-white text-xs">
                    10XP
                  </div>
                </div>
                <h4 className="font-semibold text-black text-sm">Haunting of Hill House</h4>
              </div>

              {/* Show 2 - Ratched */}
              <div className="group cursor-pointer">
                <div className="relative rounded-lg overflow-hidden mb-2 h-36">
                  {/* FOTO: Thumbnail de Ratched */}
                  <img 
                    src="/thumbnail.jpg" 
                    alt="Ratched" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute top-2 left-2 px-2 py-1 bg-black/70 rounded text-white text-xs">
                    10XP
                  </div>
                </div>
                <h4 className="font-semibold text-black text-sm">Ratched</h4>
              </div>

              {/* Show 3 - El Camino */}
              <div className="group cursor-pointer">
                <div className="relative rounded-lg overflow-hidden mb-2 h-36">
                  {/* FOTO: Thumbnail de El Camino */}
                  <img 
                    src="/elcamino.jpg" 
                    alt="El Camino" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <h4 className="font-semibold text-black text-sm">El Camino</h4>
              </div>

              {/* Show 4 - Stranger Things */}
              <div className="group cursor-pointer">
                <div className="relative rounded-lg overflow-hidden mb-2 h-36">
                  {/* FOTO: Thumbnail de Stranger Things */}
                  <img 
                    src="/stranger.jpg" 
                    alt="Stranger Things" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute top-2 left-2 px-2 py-1 bg-black/70 rounded text-white text-xs">
                    10XP
                  </div>
                </div>
                <h4 className="font-semibold text-black text-sm">Stranger Things</h4>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Right Sidebar - Friends List */}
      <aside className="w-20 bg-white shadow-lg flex flex-col items-center py-4 gap-3">
        <button className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600">
          <Plus className="w-6 h-6" />
        </button>
        
        {/* FOTO: Avatares de amigos en la barra lateral derecha */}
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <div key={i} className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full overflow-hidden border-2 border-white cursor-pointer hover:scale-110 transition-transform">
              <img src={`/friend-${i}.jpg`} alt={`Friend ${i}`} className="w-full h-full object-cover" />
            </div>
            {i % 3 === 0 && (
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
            )}
          </div>
        ))}
      </aside>
    </div>
  );
}