'use client';

export default function VideoPlayer() {
  return (
    <div className="relative w-full overflow-hidden rounded-lg shadow-md">
      <video controls preload="metadata" className="aspect-video h-auto w-full">
        <source src="/videos/video-slider.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
