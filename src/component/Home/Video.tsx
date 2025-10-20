import { useEffect, useRef } from "react";
import video1 from "../../photo/shrimp.mp4";

function Video() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect((): (() => void) => {
    const videoElement = videoRef.current;
    
    // Ensure video plays on mobile devices
    if (videoElement) {
      videoElement.play().catch((error: Error) => {
        console.log("Video autoplay failed:", error);
      });
    }

    return (): void => {
      // Cleanup if needed
      if (videoElement) {
        videoElement.pause();
      }
    };
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline // Important for mobile devices
        preload="metadata"
        className="absolute top-0 left-0 w-full h-full object-cover"
        style={{ 
          minWidth: '100%', 
          minHeight: '100%' 
        }}
      >
        <source src={video1} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Content Overlay */}
      <div className="relative z-10 flex items-center justify-center h-full bg-black/40 px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold font-dancing leading-tight mb-4 animate-fade-in">
            Welcome to Shrimp Zone 🦐
          </h1>
          <p className="text-white/90 text-sm sm:text-base md:text-lg lg:text-xl font-light max-w-2xl mx-auto leading-relaxed animate-fade-in-delay">
            Discover the finest seafood experience with fresh, delicious shrimp dishes
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/70 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-delay {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          50% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-fade-in-delay {
          animation: fade-in-delay 2s ease-out;
        }

        /* Responsive text shadows for better readability */
        h1 {
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
        }

        p {
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.6);
        }

        /* Mobile-specific optimizations */
        @media (max-width: 640px) {
          h1 {
            line-height: 1.2;
          }
        }

        /* Tablet adjustments */
        @media (min-width: 641px) and (max-width: 1024px) {
          h1 {
            line-height: 1.3;
          }
        }

        /* Ensure video covers properly on all devices */
        video {
          object-position: center center;
        }

        @media (max-aspect-ratio: 16/9) {
          video {
            object-fit: cover;
            width: 100vw;
            height: 56.25vw; /* 16:9 aspect ratio */
            min-height: 100vh;
          }
        }

        @media (min-aspect-ratio: 16/9) {
          video {
            object-fit: cover;
            width: 177.78vh; /* 16:9 aspect ratio */
            height: 100vh;
            min-width: 100vw;
          }
        }
      `}</style>
    </section>
  );
}

export default Video;