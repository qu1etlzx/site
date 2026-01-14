import { useState } from 'react';
import { videos, tips } from './data';

type Section = 'mecanicas' | 'dicas' | 'tecnicas';
type VideoCategory = 'todos' | 'basico' | 'intermediario' | 'avancado';

function App() {
  const [activeSection, setActiveSection] = useState<Section>('mecanicas');
  const [selectedVideo, setSelectedVideo] = useState(videos[0]);
  const [videoFilter, setVideoFilter] = useState<VideoCategory>('todos');

  const filteredVideos = videoFilter === 'todos' 
    ? videos 
    : videos.filter(v => v.category === videoFilter);

  const dicas = tips.filter(t => t.category === 'dica');
  const tecnicas = tips.filter(t => t.category === 'tecnica');

  return (
    <div className="min-h-screen pb-8">
      <header className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white shadow-2xl">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-2">
            Crystal PVP - Guia Basico
          </h1>
          <p className="text-center text-purple-200 text-lg">
            Guia basico - para aprender o basico do crystal pvp
          </p>
        </div>
      </header>

      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-1 md:space-x-4 py-4">
            <button
              onClick={() => setActiveSection('mecanicas')}
              className={`px-4 md:px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeSection === 'mecanicas'
                  ? 'bg-purple-600 text-white shadow-lg transform scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              🎮 mecanicas
            </button>
            <button
              onClick={() => setActiveSection('dicas')}
              className={`px-4 md:px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeSection === 'dicas'
                  ? 'bg-purple-600 text-white shadow-lg transform scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              💡 Dicas
            </button>
            <button
              onClick={() => setActiveSection('tecnicas')}
              className={`px-4 md:px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeSection === 'tecnicas'
                  ? 'bg-purple-600 text-white shadow-lg transform scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              ⚔️ Técnicas
            </button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 mt-8">
        {activeSection === 'mecanicas' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
              <div className="aspect-video">
                <iframe
                  src={selectedVideo.url}
                  title={selectedVideo.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-6">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
                  {selectedVideo.title}
                </h2>
                <p className="text-gray-600 text-lg">{selectedVideo.description}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-xl p-6">
              <div className="flex flex-wrap gap-3 mb-6">
                <button
                  onClick={() => setVideoFilter('todos')}
                  className={`px-6 py-2 rounded-full font-semibold transition-all ${
                    videoFilter === 'todos'
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Todos
                </button>
                <button
                  onClick={() => setVideoFilter('basico')}
                  className={`px-6 py-2 rounded-full font-semibold transition-all ${
                    videoFilter === 'basico'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Básico
                </button>
                <button
                  onClick={() => setVideoFilter('intermediario')}
                  className={`px-6 py-2 rounded-full font-semibold transition-all ${
                    videoFilter === 'intermediario'
                      ? 'bg-yellow-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Intermediário
                </button>
                <button
                  onClick={() => setVideoFilter('avancado')}
                  className={`px-6 py-2 rounded-full font-semibold transition-all ${
                    videoFilter === 'avancado'
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Avançado
                </button>
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Playlist de Vídeos
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredVideos.map((video) => (
                  <button
                    key={video.id}
                    onClick={() => setSelectedVideo(video)}
                    className={`text-left p-4 rounded-lg transition-all duration-300 ${
                      selectedVideo.id === video.id
                        ? 'bg-purple-100 border-2 border-purple-600 shadow-lg'
                        : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <span className="text-3xl">📹</span>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800 mb-1">
                          {video.title}
                        </h4>
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                            video.category === 'basico'
                              ? 'bg-green-200 text-green-800'
                              : video.category === 'intermediario'
                              ? 'bg-yellow-200 text-yellow-800'
                              : 'bg-red-200 text-red-800'
                          }`}
                        >
                          {video.category.charAt(0).toUpperCase() + video.category.slice(1)}
                        </span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeSection === 'dicas' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dicas.map((dica) => (
              <div
                key={dica.id}
                className="bg-white rounded-xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="text-5xl mb-4">{dica.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {dica.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{dica.content}</p>
              </div>
            ))}
          </div>
        )}

        {activeSection === 'tecnicas' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tecnicas.map((tecnica) => (
              <div
                key={tecnica.id}
                className="bg-white rounded-xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 border-l-4 border-purple-600"
              >
                <div className="flex items-start space-x-4">
                  <div className="text-4xl">{tecnica.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-3">
                      {tecnica.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {tecnica.content}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="mt-12 text-center text-white">
        <p className="text-lg font-semibold">
          Continue praticando e você se tornará um mestre do Crystal PVP!
        </p>
      </footer>
    </div>
  );
}

export default App;
