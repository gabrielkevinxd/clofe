import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ScrollVideoHeader = ({ frameCount = 300, heroImage }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const imagesRef = useRef([]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Termina a animação em 70% do scroll, deixando os últimos 30% travados no último frame
  const frameIndex = useTransform(scrollYProgress, [0, 0.7], [0, frameCount - 1], { clamp: true });

  useEffect(() => {
    // Preload frames
    const preloadImages = () => {
      for (let i = 0; i < frameCount; i++) {
        const img = new Image();
        const frameNum = i.toString().padStart(3, '0');
        img.src = `/assets/video-sequence/frame_${frameNum}.jpg`;
        imagesRef.current[i] = img;
      }
    };

    preloadImages();
  }, [frameCount]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');

    const updateCanvas = (index) => {
      const idx = Math.floor(index);
      context.clearRect(0, 0, canvas.width, canvas.height);

      const activeImage = imagesRef.current[idx];

      if (activeImage && activeImage.complete) {
        context.drawImage(activeImage, 0, 0, canvas.width, canvas.height);
      } else if (heroImage) {
        // Fallback to hero image if frame not loaded
        const img = new Image();
        img.src = heroImage;
        context.drawImage(img, 0, 0, canvas.width, canvas.height);
      } else {
        context.fillStyle = '#0A0A0A';
        context.fillRect(0, 0, canvas.width, canvas.height);
      }
    };

    const unsubscribe = frameIndex.on('change', (latest) => {
      updateCanvas(latest);
    });

    // Initial draw
    updateCanvas(0);

    return () => unsubscribe();
  }, [frameIndex, heroImage]);

  return (
    <div ref={containerRef} style={{ height: '600vh', position: 'relative' }}>
      <div style={{
        position: 'sticky',
        top: 0,
        height: '100vh',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#000'
      }}>
        <canvas
          ref={canvasRef}
          width={1920}
          height={1080}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top'
          }}
        />

        {/* Overlay Content */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.7))',
          pointerEvents: 'none'
        }} />

        <div style={{ position: 'absolute', textAlign: 'center', zIndex: 10 }}>
          <motion.div
            style={{ opacity: useTransform(scrollYProgress, [0, 0.2], [1, 0]) }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ fontSize: '7rem', marginBottom: '1rem', fontFamily: 'var(--font-serif)', fontWeight: '400', letterSpacing: '-0.02em', fontStyle: 'italic', color: '#fff' }}
            >
              Clo<span style={{ color: 'var(--color-gold)' }}>fe</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{ fontSize: '1.2rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--color-gold)' }}
            >
              A Arte do Efêmero
            </motion.p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ScrollVideoHeader;
