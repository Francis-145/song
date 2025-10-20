import React, { useLayoutEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { songs } from '../data/songs';

const SongLyrics = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const song = songs.find(s => s.id === parseInt(id));

  if (!song) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Song not found</h2>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  // Refs for auto-fit scaling
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const [scale, setScale] = useState(1);

  // Auto-fit: scale lyrics block so the whole content fits viewport height
  useLayoutEffect(() => {
    function fitToViewport() {
      const container = containerRef.current;
      const content = contentRef.current;
      if (!container || !content) return;

      // Reset scale before measuring
      content.style.transform = 'scale(1)';
      content.style.width = '100%';

      const containerRect = container.getBoundingClientRect();
      const contentWidth = content.scrollWidth;
      const contentHeight = content.scrollHeight;
      if (contentWidth === 0 || contentHeight === 0) {
        setScale(1);
        return;
      }

      const scaleX = containerRect.width / contentWidth;
      const scaleY = containerRect.height / contentHeight;
      const nextScale = Math.min(scaleX, scaleY, 1); // never upscale beyond 1
      setScale(nextScale);
    }

    fitToViewport();
    window.addEventListener('resize', fitToViewport);
    return () => window.removeEventListener('resize', fitToViewport);
  }, [id]);

  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-purple-50 via-white to-indigo-50">
      <div className="max-w-3xl mx-auto px-4 py-6 h-full flex flex-col">
        <button
          onClick={() => navigate('/')}
          className="mb-6 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors shadow-md"
        >
          ← Back to Home
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 flex-1 overflow-hidden">
          <div ref={containerRef} className="h-full overflow-hidden">
            <div
              ref={contentRef}
              style={{
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
                width: `${(1 / Math.max(scale, 0.001)) * 100}%`,
              }}
            >
              <div className="text-center mb-8">
                <div className="inline-block bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-5 py-2 rounded-lg mb-4 shadow-md">
                  <span className="font-bold text-lg">Song #{song.number}</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3 telugu-text">
                  {song.teluguTitle}
                </h1>
                <p className="text-xl text-gray-600">{song.title}</p>
              </div>

              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-semibold text-purple-600 mb-4">
                    పల్లవి (Pallavi)
                  </h3>
                  <p className="text-lg md:text-xl leading-relaxed text-gray-700 whitespace-pre-line telugu-text">
                    {song.lyrics.pallavi}
                  </p>
                </div>

                <div className="border-t-2 border-purple-100 pt-6">
                  <h3 className="text-2xl font-semibold text-purple-600 mb-4">
                    చరణం 1 (Charanam 1)
                  </h3>
                  <p className="text-lg md:text-xl leading-relaxed text-gray-700 whitespace-pre-line telugu-text">
                    {song.lyrics.charanam1}
                  </p>
                </div>

                <div className="border-t-2 border-purple-100 pt-6">
                  <h3 className="text-2xl font-semibold text-purple-600 mb-4">
                    చరణం 2 (Charanam 2)
                  </h3>
                  <p className="text-lg md:text-xl leading-relaxed text-gray-700 whitespace-pre-line telugu-text">
                    {song.lyrics.charanam2}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SongLyrics;