import React from 'react';
import { 
  FaSearch, 
  FaBell, 
  FaHome, 
  FaUserFriends, 
  FaStore, 
  FaVideo, 
  FaGamepad,
  FaImage,
  FaSmile,
  FaEllipsisH,
  FaThumbsUp,
  FaComment,
  FaShare,
  FaPlus
} from 'react-icons/fa';

function SidebarMenu() {
  return (
    <div className="space-y-1">
      <div className="flex items-center p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
        <FaUserFriends className="h-6 w-6 text-blue-500 mr-3" />
        <span>Amigos</span>
      </div>
      <div className="flex items-center p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
        <FaStore className="h-6 w-6 text-blue-500 mr-3" />
        <span>Marketplace</span>
      </div>
      <div className="flex items-center p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
        <FaVideo className="h-6 w-6 text-blue-500 mr-3" />
        <span>Watch</span>
      </div>
      <div className="flex items-center p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
        <FaGamepad className="h-6 w-6 text-blue-500 mr-3" />
        <span>Jogos</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-blue-600">Conecta+</h1>
              <nav className="hidden sm:ml-6 sm:flex sm:space-x-8">
                <a href="#" className="border-blue-500 text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                  Início
                </a>
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex flex-1 max-w-xl mx-4">
                <div className="relative w-full">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaSearch className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Pesquisar no Conecta+"
                  />
                </div>
              </div>
              
              <button className="p-2 text-gray-500 hover:text-gray-700">
                <FaHome className="h-6 w-6" />
              </button>
              <button className="p-2 text-gray-500 hover:text-gray-700">
                <FaUserFriends className="h-6 w-6" />
              </button>
              <button className="p-2 text-gray-500 hover:text-gray-700">
                <FaBell className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow p-4">
              <SidebarMenu />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white rounded-lg shadow p-4 mb-6">
              <div className="flex items-center space-x-4">
                <div className="h-10 w-10 rounded-full bg-gray-300"></div>
                <input
                  type="text"
                  className="flex-1 bg-gray-100 rounded-full py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="No que você está pensando?"
                />
              </div>
              <div className="flex justify-between mt-3 pt-3 border-t">
                <button className="flex items-center text-gray-500 hover:bg-gray-100 px-4 py-2 rounded-lg">
                  <FaImage className="text-green-500 mr-2" />
                  Foto/Vídeo
                </button>
                <button className="flex items-center text-gray-500 hover:bg-gray-100 px-4 py-2 rounded-lg">
              <div className="flex justify-between mt-4 pt-3 border-t">
                <button className="flex items-center text-gray-500 hover:bg-gray-100 px-4 py-2 rounded-md">
                  <FaVideo className="text-red-500 mr-2" />
                  <span>Vídeo ao vivo</span>
                </button>
                <button className="flex items-center text-gray-500 hover:bg-gray-100 px-4 py-2 rounded-md">
                  <FaImage className="text-green-500 mr-2" />
                  <span>Foto/vídeo</span>
                </button>
                <button className="flex items-center text-gray-500 hover:bg-gray-100 px-4 py-2 rounded-md">
                  <FaSmile className="text-yellow-500 mr-2" />
                  <span>Sentimento/atividade</span>
                </button>
              </div>
            </div>

            {/* Posts */}
            <div className="space-y-6">
              {/* Sample Post */}
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-full bg-gray-300"></div>
                      <div>
                        <h3 className="font-semibold">Usuário Exemplo</h3>
                        <p className="text-xs text-gray-500">2 horas atrás</p>
                      </div>
                    </div>
                    <button className="text-gray-500 hover:text-gray-700">
                      <FaEllipsisH />
                    </button>
                  </div>
                  <p className="mt-3">Este é um exemplo de postagem no Conecta+!</p>
                  <div className="mt-3 flex justify-between text-gray-500 text-sm border-t border-b py-2">
                    <button className="flex items-center space-x-1 hover:bg-gray-100 px-2 py-1 rounded">
                      <FaThumbsUp className="text-blue-500" />
                      <span>Curtir</span>
                    </button>
                    <button className="flex items-center space-x-1 hover:bg-gray-100 px-2 py-1 rounded">
                      <FaComment />
                      <span>Comentar</span>
                    </button>
                    <button className="flex items-center space-x-1 hover:bg-gray-100 px-2 py-1 rounded">
                      <FaShare />
                      <span>Compartilhar</span>
                    </button>
                  </div>
                </div>
              </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white rounded-lg shadow p-4 mb-6">
              <div className="flex items-center space-x-4">
                <div className="h-10 w-10 rounded-full bg-gray-300"></div>
                <input
                  type="text"
                  className="flex-1 bg-gray-100 rounded-full py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="No que você está pensando?"
                />
              </div>
              <div className="flex justify-between mt-4 pt-3 border-t">
                <button className="flex items-center text-gray-500 hover:bg-gray-100 px-4 py-2 rounded-md">
                  <FaVideo className="text-red-500 mr-2" />
                  <span>Vídeo ao vivo</span>
                </button>
                <button className="flex items-center text-gray-500 hover:bg-gray-100 px-4 py-2 rounded-md">
                  <FaImage className="text-green-500 mr-2" />
                  <span>Foto/vídeo</span>
                </button>
                <button className="flex items-center text-gray-500 hover:bg-gray-100 px-4 py-2 rounded-md">
                  <FaSmile className="text-yellow-500 mr-2" />
                  <span>Sentimento/atividade</span>
                </button>
              </div>
            </div>

            {/* Posts */}
            <div className="space-y-6">
              {/* Sample Post */}
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-full bg-gray-300"></div>
                      <div>
                        <h3 className="font-semibold">Usuário Exemplo</h3>
                        <p className="text-xs text-gray-500">2 horas atrás</p>
                      </div>
                    </div>
                    <button className="text-gray-500 hover:text-gray-700">
                      <FaEllipsisH />
                    </button>
                  </div>
                  <p className="mt-3">Este é um exemplo de postagem no Conecta+!</p>
                  <div className="mt-3 flex justify-between text-gray-500 text-sm border-t border-b py-2">
                    <button className="flex items-center space-x-1 hover:bg-gray-100 px-2 py-1 rounded">
                      <FaThumbsUp className="text-blue-500" />
                      <span>Curtir</span>
                    </button>
                    <button className="flex items-center space-x-1 hover:bg-gray-100 px-2 py-1 rounded">
                      <FaComment />
                      <span>Comentar</span>
                    </button>
                    <button className="flex items-center space-x-1 hover:bg-gray-100 px-2 py-1 rounded">
                      <FaShare />
                      <span>Compartilhar</span>
                    </button>

                  {/* Post Actions */}
                  <div className="p-4">
                    <div className="flex justify-between text-gray-500 mb-2">
                      <div className="flex items-center space-x-1">
                        <div className="flex">
                          <div className="h-5 w-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs">👍</div>
                          <div className="h-5 w-5 rounded-full bg-red-500 flex items-center justify-center text-white text-xs -ml-1">❤️</div>
                        </div>
                        <span>42</span>
                      </div>
                      <div className="text-sm">
                        <span>12 comentários · 5 compartilhamentos</span>
                      </div>
                    </div>
                    <div className="border-t border-b border-gray-100 py-2 my-2">
                      <div className="flex justify-around">
                        <button className="flex items-center space-x-1 text-gray-500 hover:bg-gray-100 px-4 py-1.5 rounded-lg">
                          <FaThumbsUp />
                          <span>Curtir</span>
                        </button>
                        <button className="flex items-center space-x-1 text-gray-500 hover:bg-gray-100 px-4 py-1.5 rounded-lg">
                          <FaComment />
                          <span>Comentar</span>
                        </button>
                        <button className="flex items-center space-x-1 text-gray-500 hover:bg-gray-100 px-4 py-1.5 rounded-lg">
                          <FaShare />
                          <span>Compartilhar</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Sidebar */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="space-y-4 sticky top-16">
              {/* Sponsored */}
              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="font-semibold text-gray-500 mb-3">Patrocinados</h3>
                {[1, 2].map((item) => (
                  <div key={item} className="flex items-center mb-3 cursor-pointer hover:bg-gray-50 p-1 rounded">
                    <div className="h-24 w-24 bg-gray-300 mr-3"></div>
                    <div>
                      <p className="font-medium">Anúncio {item}</p>
                      <p className="text-sm text-gray-500">exemplo.com</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Birthdays */}
              <div className="bg-white rounded-lg shadow p-4">
                <div className="flex items-center">
                  <div className="text-blue-500 mr-2">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-sm">Hoje é o aniversário de <span className="font-semibold">Maria Silva</span> e <span className="font-semibold">João Santos</span></p>
                </div>
              </div>

              {/* Contacts */}
              <div className="bg-white rounded-lg shadow p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-500">Contatos</h3>
                  <div className="flex space-x-2">
                    <button className="text-gray-400 hover:text-gray-600">
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    </button>
                    <button className="text-gray-400 hover:text-gray-600">
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 110-6 3 3 0 010 6z" />
                      </svg>
                    </button>
                    <button className="text-gray-400 hover:text-gray-600">
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  {[1, 2, 3, 4, 5].map((contact) => (
                    <div key={contact} className="flex items-center p-1.5 rounded-lg hover:bg-gray-100 cursor-pointer">
                      <div className="relative">
                        <div className="h-9 w-9 rounded-full bg-green-500 flex items-center justify-center text-white text-sm font-medium mr-2">
                          U{contact}
                        </div>
                        <div className="absolute bottom-0 right-1 h-2.5 w-2.5 bg-green-500 rounded-full border-2 border-white"></div>
                      </div>
                      <span className="text-sm">Usuário {contact}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-2 lg:hidden">
        <button className="p-2 text-blue-600">
          <FaHome className="h-6 w-6 mx-auto" />
        </button>
        <button className="p-2 text-gray-500">
          <FaUserFriends className="h-6 w-6 mx-auto" />
        </button>
        <button className="p-2 text-gray-500">
          <FaVideo className="h-6 w-6 mx-auto" />
        </button>
        <button className="p-2 text-gray-500">
          <FaStore className="h-6 w-6 mx-auto" />
        </button>
        <button className="p-2 text-gray-500">
          <FaBell className="h-6 w-6 mx-auto" />
        </button>
      </nav>
    </div>
  );
}

function SidebarMenu() {
  return (
    <div className="space-y-1">
      <div className="flex items-center p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
        <FaUserFriends className="h-6 w-6 text-blue-500 mr-3" />
        <span>Amigos</span>
      </div>
      <div className="flex items-center p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
        <FaStore className="h-6 w-6 text-blue-500 mr-3" />
        <span>Marketplace</span>
      </div>
      <div className="flex items-center p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
        <FaVideo className="h-6 w-6 text-blue-500 mr-3" />
        <span>Watch</span>
      </div>
      <div className="flex items-center p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
        <FaGamepad className="h-6 w-6 text-blue-500 mr-3" />
        <span>Jogos</span>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Your existing header and other components */}
      
      <div className="flex">
        {/* Sidebar */}
        <div className="hidden md:block w-64 bg-white h-screen sticky top-0 p-4 overflow-y-auto">
          <SidebarMenu />
        </div>
        
        {/* Main Content */}
        <div className="flex-1">

          {/* Main Feed */}
          <div className="flex-1">
            {/* Create Post */}
            <div className="bg-white rounded-lg shadow p-4 mb-4">
              <div className="flex items-center space-x-2 mb-4">
                <div className="h-10 w-10 rounded-full bg-gray-300"></div>
                <input 
                  type="text" 
                  placeholder="No que você está pensando?" 
                  className="flex-1 bg-gray-100 rounded-full px-4 py-2 focus:outline-none"
                />
              </div>
              <div className="flex justify-between border-t pt-3">
                <button className="flex items-center text-gray-500 hover:bg-gray-100 px-4 py-1 rounded-lg">
                  <FaVideo className="text-red-500 mr-2" /> Vídeo ao vivo
                </button>
                <button className="flex items-center text-gray-500 hover:bg-gray-100 px-4 py-1 rounded-lg">
                  <FaPlus className="text-green-500 mr-2" /> Foto/vídeo
                </button>
                <button className="flex items-center text-gray-500 hover:bg-gray-100 px-4 py-1 rounded-lg">
                  <FaThumbsUp className="text-yellow-500 mr-2" /> Sentimento/atividade
                </button>
              </div>
            </div>

            {/* Stories */}
            <div className="bg-white rounded-lg shadow p-4 mb-4">
              <div className="flex space-x-2 overflow-x-auto pb-2">
                {[1, 2, 3, 4, 5].map((item) => (
                  <div key={item} className="flex-shrink-0 relative rounded-lg overflow-hidden h-48 w-32">
                    <div className="bg-gray-200 h-full w-full"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 to-transparent text-white">
                      <p className="text-sm font-medium">História {item}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Posts */}
            {[1, 2, 3].map((post) => (
              <div key={post} className="bg-white rounded-lg shadow p-4 mb-4">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-gray-300 mr-2"></div>
                    <div>
                      <h3 className="font-semibold">Usuário {post}</h3>
                      <p className="text-xs text-gray-500">2h atrás · Público</p>
                    </div>
                  </div>
                  <button className="text-gray-500 hover:bg-gray-100 p-2 rounded-full">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                    </svg>
                  </button>
                </div>
                <p className="mb-3">Este é um exemplo de postagem no feed. Aqui está algum conteúdo interessante para compartilhar com meus amigos!</p>
                <div className="bg-gray-100 h-64 w-full rounded-lg mb-3"></div>
                <div className="flex justify-between text-sm text-gray-500 border-b pb-2 mb-2">
                  <div className="flex items-center">
                    <div className="flex -space-x-1">
                      <div className="h-5 w-5 rounded-full bg-blue-500 border-2 border-white"></div>
                      <div className="h-5 w-5 rounded-full bg-red-500 border-2 border-white"></div>
                    </div>
                    <span className="ml-1">42</span>
                  </div>
                  <div>
                    <span>12 comentários · 5 compartilhamentos</span>
                  </div>
                </div>
                <div className="flex justify-between pt-1">
                  <button className="flex-1 flex items-center justify-center py-2 text-gray-500 hover:bg-gray-100 rounded-lg">
                    <FaThumbsUp className="mr-2" /> Curtir
                  </button>
                  <button className="flex-1 flex items-center justify-center py-2 text-gray-500 hover:bg-gray-100 rounded-lg">
                    <FaComment className="mr-2" /> Comentar
                  </button>
                  <button className="flex-1 flex items-center justify-center py-2 text-gray-500 hover:bg-gray-100 rounded-lg">
                    <FaShare className="mr-2" /> Compartilhar
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="space-y-4 sticky top-16">
              {/* Sponsored */}
              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="font-semibold text-gray-500 mb-3">Patrocinados</h3>
                {[1, 2].map((item) => (
                  <div key={item} className="flex items-center mb-3 cursor-pointer hover:bg-gray-50 p-1 rounded">
                    <div className="h-24 w-24 bg-gray-300 mr-3"></div>
                    <div>
                      <p className="font-medium">Anúncio {item}</p>
                      <p className="text-sm text-gray-500">exemplo.com</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Birthdays */}
              <div className="bg-white rounded-lg shadow p-4">
                <div className="flex items-center">
                  <div className="text-blue-500 mr-2">
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p>Hoje é o aniversário de <span className="font-semibold">Maria Silva</span> e <span className="font-semibold">João Santos</span></p>
                </div>
              </div>

              {/* Contacts */}
              <div className="bg-white rounded-lg shadow p-4">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold text-gray-500">Contatos</h3>
                  <div className="flex space-x-2">
                    <button className="text-gray-400 hover:text-gray-600">
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    </button>
                    <button className="text-gray-400 hover:text-gray-600">
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 110-6 3 3 0 010 6z" />
                      </svg>
                    </button>
                    <button className="text-gray-400 hover:text-gray-600">
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  {[1, 2, 3, 4, 5].map((contact) => (
                    <div key={contact} className="flex items-center p-1 rounded-lg hover:bg-gray-100 cursor-pointer">
                      <div className="relative">
                        <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center text-white mr-2">
                          <span>U{contact}</span>
                        </div>
                        <div className="absolute bottom-0 right-1 h-3 w-3 bg-green-500 rounded-full border-2 border-white"></div>
                      </div>
                      <span>Usuário {contact}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-2 px-4">
        <button className="p-2 text-blue-600">
          <FaHome className="h-6 w-6 mx-auto" />
        </button>
        <button className="p-2 text-gray-500">
          <FaUserFriends className="h-6 w-6 mx-auto" />
        </button>
        <button className="p-2 text-gray-500">
          <FaVideo className="h-6 w-6 mx-auto" />
        </button>
        <button className="p-2 text-gray-500">
          <FaStore className="h-6 w-6 mx-auto" />
        </button>
        <button className="p-2 text-gray-500">
          <FaBell className="h-6 w-6 mx-auto" />
        </button>
      </div>
    </div>
  );
}
              
              <button className="w-full mt-6 bg-primary-blue text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
                Criar Publicação
              </button>
            </div>
          </aside>
          
          {/* Feed */}
          <div className="flex-1">
            {/* Create Post */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
              <div className="flex space-x-3">
                <div className="h-10 w-10 rounded-full bg-gray-200 flex-shrink-0"></div>
                <input 
                  type="text" 
                  className="flex-1 bg-gray-100 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                  placeholder="No que você está pensando?"
                />
              </div>
              <div className="flex justify-between mt-3 pt-3 border-t">
                <button className="flex items-center space-x-2 text-gray-500 hover:bg-gray-100 px-4 py-2 rounded-lg">
                  <svg className="h-5 w-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                  </svg>
                  <span>Foto/Vídeo</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-500 hover:bg-gray-100 px-4 py-2 rounded-lg">
                  <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                  <span>Vídeo ao Vivo</span>
                </button>
                <button className="flex items-center space-x-2 text-gray-500 hover:bg-gray-100 px-4 py-2 rounded-lg">
                  <svg className="h-5 w-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                  </svg>
                  <span>Sentimento/Atividade</span>
                </button>
              </div>
            </div>
            
            {/* Stories */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
              <div className="flex space-x-4 overflow-x-auto pb-2">
                {[1, 2, 3, 4, 5].map((item) => (
                  <div key={item} className="flex-shrink-0">
                    <div className="h-40 w-28 rounded-xl bg-gradient-to-br from-pink-500 to-yellow-500 p-0.5">
                      <div className="h-full w-full bg-white rounded-[10px] p-1">
                        <div className="h-full w-full bg-gray-200 rounded-lg"></div>
                      </div>
                    </div>
                    <p className="text-xs text-center mt-1">História {item}</p>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Posts */}
            <div className="space-y-6">
              {[1, 2, 3].map((post) => (
                <div key={post} className="bg-white rounded-lg shadow overflow-hidden">
                  {/* Post Header */}
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 rounded-full bg-gray-300"></div>
                        <div>
                          <h4 className="font-medium">Usuário {post}</h4>
                          <p className="text-xs text-gray-500">2h atrás · <span className="text-blue-500">Público</span></p>
                        </div>
                      </div>
                      <button className="text-gray-500 hover:bg-gray-100 p-1 rounded-full">
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                        </svg>
                      </button>
                    </div>
                    <p className="mt-3 text-gray-800">
                      Esta é uma publicação de exemplo no feed. Aqui está um exemplo de como o texto pode aparecer na plataforma.
                    </p>
                  </div>
                  
                  {/* Post Image */}
                  <div className="h-80 bg-gray-200"></div>
                  
                  {/* Post Actions */}
                  <div className="p-4">
                    <div className="flex justify-between text-gray-500 mb-2">
                      <div className="flex items-center space-x-1">
                        <div className="flex">
                          <div className="h-5 w-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs">👍</div>
                          <div className="h-5 w-5 rounded-full bg-red-500 flex items-center justify-center text-white text-xs -ml-2">❤️</div>
                        </div>
                        <span className="text-sm">123</span>
                      </div>
                      <div className="text-sm">
                        <span className="hover:underline cursor-pointer">12 comentários</span> · <span className="hover:underline cursor-pointer">5 compartilhamentos</span>
                      </div>
                    </div>
                    
                    <div className="border-t border-b border-gray-100 py-1 my-2">
                      <div className="grid grid-cols-3">
                        <button className="flex items-center justify-center space-x-2 py-2 text-gray-500 hover:bg-gray-100 rounded">
                          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                          </svg>
                          <span>Curtir</span>
                        </button>
                        <button className="flex items-center justify-center space-x-2 py-2 text-gray-500 hover:bg-gray-100 rounded">
                          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                          </svg>
                          <span>Comentar</span>
                        </button>
                        <button className="flex items-center justify-center space-x-2 py-2 text-gray-500 hover:bg-gray-100 rounded">
                          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                          </svg>
                          <span>Compartilhar</span>
                        </button>
                      </div>
                    </div>
                    
                    {/* Comments */}
                    <div className="mt-2">
                      <div className="flex items-start space-x-2">
                        <div className="h-8 w-8 rounded-full bg-gray-300 mt-1"></div>
                        <div className="flex-1 bg-gray-100 rounded-2xl px-3 py-2">
                          <p className="font-medium text-sm">Outro Usuário</p>
                          <p className="text-sm">Ótima publicação! 👏</p>
                        </div>
                      </div>
                      
                      <div className="mt-3 flex items-center space-x-2">
                        <div className="h-8 w-8 rounded-full bg-gray-200"></div>
                        <div className="flex-1">
                          <input 
                            type="text" 
                            className="w-full bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                            placeholder="Escreva um comentário..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Sidebar */}
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <div className="space-y-4">
              {/* Sponsored */}
              <div className="bg-white rounded-lg shadow p-4">
                <h3 className="font-medium text-gray-500 mb-3">Patrocinado</h3>
                <div className="space-y-3">
                  {[1, 2].map((ad) => (
                    <div key={ad} className="flex items-center space-x-3 cursor-pointer">
                      <div className="h-20 w-20 bg-gray-200 rounded-lg"></div>
                      <div>
                        <p className="font-medium">Anúncio {ad}</p>
                        <p className="text-xs text-gray-500">exemplo.com</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Birthdays */}
              <div className="bg-white rounded-lg shadow p-4">
                <div className="flex items-center space-x-2">
                  <div className="h-8 w-8 text-blue-500">
                    <svg fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-sm"><span className="font-medium">Fulano de Tal</span> e <span className="font-medium">mais 3 pessoas</span> fazem aniversário hoje</span>
                </div>
              </div>
              
              {/* Contacts */}
              <div className="bg-white rounded-lg shadow p-4">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-medium text-gray-500">Contatos</h3>
                  <div className="flex space-x-2">
                    <button className="h-8 w-8 rounded-full hover:bg-gray-100 flex items-center justify-center">
                      <svg className="h-5 w-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6z" />
                      </svg>
                    </button>
                    <button className="h-8 w-8 rounded-full hover:bg-gray-100 flex items-center justify-center">
                      <svg className="h-5 w-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                      </svg>
                    </button>
                    <button className="h-8 w-8 rounded-full hover:bg-gray-100 flex items-center justify-center">
                      <svg className="h-5 w-5 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v8a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z" />
                      </svg>
                    </button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  {[1, 2, 3, 4, 5].map((contact) => (
                    <div key={contact} className="flex items-center space-x-3 p-1 rounded-lg hover:bg-gray-100 cursor-pointer">
                      <div className="relative">
                        <div className="h-9 w-9 rounded-full bg-gray-300"></div>
                        <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-white"></div>
                      </div>
                      <span className="font-medium">Contato {contact}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* Bottom Navigation (Mobile) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-2 lg:hidden">
        <button className="p-2 text-primary-blue">
          <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
          </svg>
        </button>
        <button className="p-2 text-gray-500">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
        <button className="p-2 text-gray-500">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </button>
        <button className="p-2 text-gray-500">
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </button>
      </nav>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white" id="how-it-works">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Como Funciona
            </h2>
            <p className="mt-4 text-xl text-gray-600">
              Tudo o que você precisa em uma única plataforma
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gray-50 p-8 rounded-xl text-center">
              <div className="bg-primary-blue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Converse em Tempo Real</h3>
              <p className="text-gray-600">
                Troque mensagens instantâneas com amigos, grupos ou vendedores, com suporte a fotos, vídeos e áudios.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gray-50 p-8 rounded-xl text-center">
              <div className="bg-primary-green/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Conecte-se com Pessoas</h3>
              <p className="text-gray-600">
                Encontre e siga pessoas com interesses em comum, faça novas amizades e expanda sua rede de contatos.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gray-50 p-8 rounded-xl text-center">
              <div className="bg-red-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Compre e Venda</h3>
              <p className="text-gray-600">
                Anuncie produtos, encontre ofertas incríveis e feche negócios diretamente pelo chat.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary-blue to-primary-green py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgcGF0dGVyblRyYW5zZm9ybT0icm90YXRlKDQ1KSI+PHJlY3Qgd2lkdGg9IjUwJSIgaGVpZ2h0PSI1MCUiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjcGF0dGVybikiLz48L3N2Zz4=')]"></div>
{{ ... }}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
            Pronto para transformar sua experiência digital?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Junte-se a milhares de pessoas que já estão se conectando, compartilhando e fazendo negócios na nossa plataforma.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/register" 
              className="bg-white text-primary-green px-8 py-3 rounded-full font-medium text-lg hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Criar Conta Grátis
            </Link>
            <Link 
              href="#features" 
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-medium text-lg hover:bg-white/10 transition-colors"
            >
              Conhecer Recursos
            </Link>
          </div>
          <div className="mt-8 flex items-center justify-center space-x-6">
            <div className="flex items-center">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-white/20 border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                    {i}+K
                  </div>
                ))}
              </div>
              <span className="ml-3 text-sm text-white/80">Usuários ativos</span>
            </div>
            <div className="h-8 w-px bg-white/30"></div>
            <div className="flex items-center">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 text-white">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="ml-3 text-sm text-white/80">Sem taxas ocultas</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-white text-lg font-semibold mb-4">Conecta+</h3>
              <p className="text-sm">A plataforma que conecta pessoas e negócios de forma simples e segura.</p>
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Empresa</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Sobre nós</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Carreiras</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Recursos</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Chat</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Marketplace</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Perfis</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Segurança</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Termos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm">&copy; {new Date().getFullYear()} Conecta+. Todos os direitos reservados.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">Facebook</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">Instagram</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.415-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <span className="sr-only">Twitter</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
