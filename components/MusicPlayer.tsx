
import React, { useState, useRef, useEffect } from 'react';

declare global {
  interface Window {
    onYouTubeIframeAPIReady: () => void;
    YT: any;
  }
}

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef<any>(null);
  const [isApiReady, setIsApiReady] = useState(false);

  useEffect(() => {
    // Load YouTube IFrame API
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = () => {
        setIsApiReady(true);
      };
    } else {
      setIsApiReady(true);
    }
  }, []);

  useEffect(() => {
    if (isApiReady && !playerRef.current) {
      playerRef.current = new window.YT.Player('youtube-player', {
        height: '0',
        width: '0',
        videoId: '75LBllz4n5A', // The ID from the user provided link
        playerVars: {
          autoplay: 1,
          loop: 1,
          playlist: '75LBllz4n5A',
          controls: 0,
          showinfo: 0,
          rel: 0,
          modestbranding: 1
        },
        events: {
          onReady: (event: any) => {
            event.target.setVolume(50);
            event.target.playVideo();
            setIsPlaying(true);
          },
          onStateChange: (event: any) => {
            // Re-sync state if user interacts with player directly (if it were visible)
            if (event.data === window.YT.PlayerState.PLAYING) setIsPlaying(true);
            if (event.data === window.YT.PlayerState.PAUSED) setIsPlaying(false);
          }
        }
      });
    }
  }, [isApiReady]);

  const togglePlay = () => {
    if (playerRef.current) {
      if (isPlaying) {
        playerRef.current.pauseVideo();
        setIsPlaying(false);
      } else {
        playerRef.current.playVideo();
        setIsPlaying(true);
      }
    }
  };

  return (
    <div className="fixed top-6 right-6 z-[200]">
      {/* Hidden YouTube Container */}
      <div id="youtube-player" className="hidden"></div>
      
      <button 
        onClick={togglePlay}
        className={`w-14 h-14 flex items-center justify-center rounded-full shadow-2xl border-2 transition-all transform hover:scale-110 active:scale-95 ${
          isPlaying ? 'bg-[#800000] border-[#c5a059] text-[#f9e2af] animate-pulse-slow' : 'bg-white border-[#c5a059] text-[#c5a059]'
        }`}
        aria-label={isPlaying ? 'Matikan Musik' : 'Putar Musik'}
      >
        {isPlaying ? (
          <div className="flex gap-1 items-end h-4">
             <div className="w-1 bg-current animate-music-1 h-3"></div>
             <div className="w-1 bg-current animate-music-2 h-4"></div>
             <div className="w-1 bg-current animate-music-3 h-2"></div>
             <div className="w-1 bg-current animate-music-1 h-4"></div>
          </div>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
          </svg>
        )}
      </button>

      <style>{`
        @keyframes music-1 { 0%, 100% { height: 60%; } 50% { height: 100%; } }
        @keyframes music-2 { 0%, 100% { height: 100%; } 50% { height: 40%; } }
        @keyframes music-3 { 0%, 100% { height: 40%; } 50% { height: 80%; } }
        .animate-music-1 { animation: music-1 0.8s ease infinite; }
        .animate-music-2 { animation: music-2 1.2s ease infinite; }
        .animate-music-3 { animation: music-3 1s ease infinite; }
        .animate-pulse-slow { animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .85; } }
      `}</style>
    </div>
  );
};
