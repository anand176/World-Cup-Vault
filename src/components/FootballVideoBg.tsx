import { useEffect, useRef } from 'react';

const VIDEO_SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260611_183632_c311af08-e4b7-458f-81e7-79847a49b3d3.mp4';

export default function FootballVideoBg() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let reversing = false;
    let rafId = 0;
    let failed = false;

    const onError = () => {
      failed = true;
    };

    const step = () => {
      if (failed) return;
      if (reversing) {
        if (video.currentTime <= 0.05) {
          reversing = false;
          video.play().catch(() => {});
        } else {
          video.currentTime = Math.max(0, video.currentTime - 1 / 30);
        }
      }
      rafId = requestAnimationFrame(step);
    };

    const onEnded = () => {
      reversing = true;
      video.pause();
    };

    video.addEventListener('ended', onEnded);
    video.addEventListener('error', onError);
    rafId = requestAnimationFrame(step);

    return () => {
      video.removeEventListener('ended', onEnded);
      video.removeEventListener('error', onError);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <video
        ref={videoRef}
        className="h-full w-full scale-[1.08] origin-center object-cover"
        src={VIDEO_SRC}
        autoPlay
        muted
        playsInline
        crossOrigin="anonymous"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/20" />
    </div>
  );
}
