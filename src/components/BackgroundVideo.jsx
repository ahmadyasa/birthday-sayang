import React, { useEffect, useRef, useState } from 'react';

export default function BackgroundVideo() {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const canvasRef = useRef(null);

  // Aesthetic Rain & Romantic Maroon-Rose Stardust Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // 1. Raindrops (Falling romantic streaks)
    const rainCount = Math.min(150, Math.floor((width * height) / 9500) + 65);
    const raindrops = Array.from({ length: rainCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      length: Math.random() * 24 + 15,
      speedY: Math.random() * 5.5 + 6.5,
      speedX: -0.5 - Math.random() * 0.35,
      opacity: Math.random() * 0.35 + 0.12,
      thickness: Math.random() * 1.15 + 0.5,
      isRose: Math.random() > 0.5,
    }));

    // 2. Rain splashes / ripples near bottom
    const splashes = [];

    // 3. Gentle floating maroon-rose stardust
    const particleCount = 35;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 0.8,
      speedX: (Math.random() - 0.5) * 0.25,
      speedY: Math.random() * 0.5 + 0.15,
      opacity: Math.random() * 0.6 + 0.15,
      fadeSpeed: Math.random() * 0.007 + 0.002,
      fadingIn: Math.random() > 0.5,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw Raindrops
      ctx.lineCap = 'round';
      raindrops.forEach((drop) => {
        drop.x += drop.speedX;
        drop.y += drop.speedY;

        const endX = drop.x + drop.speedX * 1.8;
        const endY = drop.y + drop.length;

        const grad = ctx.createLinearGradient(drop.x, drop.y, endX, endY);
        if (drop.isRose) {
          grad.addColorStop(0, 'rgba(196, 104, 128, 0)');
          grad.addColorStop(1, `rgba(240, 206, 215, ${drop.opacity})`);
        } else {
          grad.addColorStop(0, 'rgba(154, 40, 70, 0)');
          grad.addColorStop(1, `rgba(226, 166, 182, ${drop.opacity * 0.9})`);
        }

        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = drop.thickness;
        ctx.stroke();

        if (drop.y > height) {
          if (Math.random() > 0.65 && splashes.length < 36) {
            splashes.push({
              x: drop.x,
              y: height - Math.random() * 40,
              radius: 1,
              maxRadius: Math.random() * 10 + 4,
              opacity: drop.opacity * 0.85,
              isRose: drop.isRose,
            });
          }
          drop.y = -drop.length;
          drop.x = Math.random() * (width + 100);
        }
        if (drop.x < -50) {
          drop.x = width + 20;
        }
      });

      // Draw & update splashes
      for (let i = splashes.length - 1; i >= 0; i--) {
        const s = splashes[i];
        s.radius += 0.32;
        s.opacity -= 0.014;

        if (s.opacity <= 0 || s.radius >= s.maxRadius) {
          splashes.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.ellipse(s.x, s.y, s.radius * 1.8, s.radius * 0.5, 0, 0, Math.PI * 2);
        ctx.strokeStyle = s.isRose
          ? `rgba(240, 206, 215, ${s.opacity})`
          : `rgba(196, 104, 128, ${s.opacity})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Draw Glowing Rose-Maroon Stardust
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.fadingIn) {
          p.opacity += p.fadeSpeed;
          if (p.opacity >= 0.75) p.fadingIn = false;
        } else {
          p.opacity -= p.fadeSpeed;
          if (p.opacity <= 0.15) p.fadingIn = true;
        }

        if (p.y > height) p.y = 0;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240, 206, 215, ${p.opacity})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = 'rgba(154, 40, 70, 0.6)';
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full -z-10 overflow-hidden pointer-events-none select-none bg-[#0B0205]">
      {/* Optional Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        onLoadedData={() => setVideoLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
          videoLoaded ? 'opacity-30' : 'opacity-0'
        }`}
      >
        <source src="./video/bg.mp4" type="video/mp4" />
      </video>

      {/* Ambient Gradient Overlays for Luxury Maroon Velvet Night Atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0205]/90 via-[#1A060C]/75 to-[#0B0205]/95" />
      <div className="absolute -top-[18%] -left-[10%] w-[65vw] h-[65vw] rounded-full bg-[#6E142C]/25 blur-[140px]" />
      <div className="absolute top-[30%] left-[25%] w-[50vw] h-[50vw] rounded-full bg-[#520D20]/20 blur-[150px]" />
      <div className="absolute -bottom-[20%] -right-[10%] w-[65vw] h-[65vw] rounded-full bg-[#8C1D3B]/20 blur-[150px]" />

      {/* Rain & Stardust Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
