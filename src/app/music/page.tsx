'use client';

import { useState } from 'react';
import { Box, Typography } from '@mui/material';
import Navbar from '@/components/Navbar';
import MusicPlayer from '@/components/MusicPlayer';
import songsData from '@/data/songs.json';

export default function MusicPage() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);

  const currentSong = songsData[currentSongIndex];

  const handleNextSong = (shuffle?: boolean) => {
    if (shuffle) {
      setCurrentSongIndex(Math.floor(Math.random() * songsData.length));
    } else {
      setCurrentSongIndex((prev) => (prev + 1) % songsData.length);
    }
  };

  const handlePrevSong = () => {
    setCurrentSongIndex((prev) => (prev - 1 + songsData.length) % songsData.length);
  };

  return (
    <Box sx={{ minHeight: '100dvh', position: 'relative', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Navbar />

      {/* Atmospheric Background */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          background: 'var(--color-bg-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Subtle radial glow */}
        <Box
          sx={{
            position: 'absolute',
            width: '80vw',
            height: '80vw',
            background: 'radial-gradient(circle, rgba(255,255,255,0.02) 0%, transparent 60%)',
            filter: 'blur(40px)',
            pointerEvents: 'none',
          }}
        />
        {/* Grain Overlay for rich texture */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: 'url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyBAMAAADsEZWCAAAAGFBMVEUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/Uq1XAAAACHRSTlMAAAAAAABhGj9yBwAAAIZJREFUOMvNU8ENwCAIQ5D/UjBfH1fHq/r+C1u8tE2SqoEwJgIBAAAAAL8S70P1N1f1t1f1l1f1x1f1u1f1i1f1W1f1K1f1E1f1w1f1Q1f1A1f1c1f1Q1f1w1f1M1f1A1f1o1f1g1f1I1f1g1f1Q1f1g1f1w1f1E1f1c1f1g1f1Q1f1M1e1H5Hj0B4AAAAA//8DAI2pAz7n10Z1AAAAAElFTkSuQmCC)',
            opacity: 0.18,
            pointerEvents: 'none',
            mixBlendMode: 'overlay',
          }}
        />
        {/* Vignette */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at center, transparent 30%, var(--color-vignette) 100%)',
            pointerEvents: 'none',
          }}
        />
      </Box>

      <Box
        component="main"
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          pt: { xs: '80px', md: '100px' },
          px: { xs: 3, md: 8 },
          pb: '120px',
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
        }}
      >
        {currentSong?.lyric ? (
          <Box
            key={currentSong.id || currentSongIndex}
            className="animate-fade-in-up"
            sx={{
              maxWidth: '960px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <Typography
              component="h1"
              sx={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(2.5rem, 6vw + 1rem, 5.5rem)',
                lineHeight: 1.2,
                color: 'var(--color-text-primary)',
                fontStyle: 'italic',
                fontWeight: 400,
                letterSpacing: '-0.02em',
                textShadow: '0 4px 24px rgba(0,0,0,0.4)',
              }}
            >
              &ldquo;{currentSong.lyric}&rdquo;
            </Typography>
            
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2, mt: 2 }}>
              <Box sx={{ width: '40px', height: '1px', background: 'var(--color-border)' }} />
              <Typography
                sx={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.875rem',
                  color: 'var(--color-text-secondary)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  fontWeight: 500,
                }}
              >
                {currentSong.artist} — {currentSong.title}
              </Typography>
              <Box sx={{ width: '40px', height: '1px', background: 'var(--color-border)' }} />
            </Box>
          </Box>
        ) : (
          <Typography
            sx={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 5vw + 1rem, 4.5rem)',
              color: 'var(--color-text-muted)',
              fontStyle: 'italic',
            }}
          >
            Playing Music...
          </Typography>
        )}
      </Box>

      <MusicPlayer 
        song={currentSong} 
        onNext={handleNextSong} 
        onPrev={handlePrevSong} 
      />
    </Box>
  );
}
