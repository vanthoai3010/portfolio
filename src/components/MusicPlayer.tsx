'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Box, IconButton, Slider, Tooltip, Typography } from '@mui/material';
import { Icon } from '@iconify/react';

export interface Song {
  id: string;
  title: string;
  artist: string;
  src: string;
  cover: string;
  lyric: string;
}

interface MusicPlayerProps {
  song: Song;
  onNext?: (shuffle?: boolean) => void;
  onPrev?: () => void;
}

const formatTime = (timeInSecs: number) => {
  if (isNaN(timeInSecs)) return "0:00";
  const min = Math.floor(timeInSecs / 60);
  const sec = Math.floor(timeInSecs % 60);
  return `${min}:${sec.toString().padStart(2, '0')}`;
};

export default function MusicPlayer({ song, onNext, onPrev }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(75);
  const [prevVolume, setPrevVolume] = useState(75);
  const [liked, setLiked] = useState(false);

  const [isRepeat, setIsRepeat] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  
  const [currentTimeStr, setCurrentTimeStr] = useState('0:00');
  const [durationStr, setDurationStr] = useState('0:00');
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying, song.src]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    const { currentTime, duration } = audioRef.current;
    if (!duration || isNaN(duration)) return;
    
    setProgress((currentTime / duration) * 100);
    setCurrentTimeStr(formatTime(currentTime));
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const setAudioData = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        setDurationStr(formatTime(audio.duration));
      }
    };

    if (audio.readyState >= 1) setAudioData();
    audio.addEventListener('loadedmetadata', setAudioData);
    audio.addEventListener('durationchange', setAudioData);
    audio.addEventListener('canplay', setAudioData);

    return () => {
      audio.removeEventListener('loadedmetadata', setAudioData);
      audio.removeEventListener('durationchange', setAudioData);
      audio.removeEventListener('canplay', setAudioData);
    };
  }, [song.src]);

  const handleAudioEnded = () => {
    if (isRepeat && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => setIsPlaying(false));
    } else if (onNext) {
      onNext(isShuffle);
    } else {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTimeStr('0:00');
    }
  };

  const handleProgressClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current || !audioRef.current || !audioRef.current.duration) return;
    const rect = progressRef.current.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    
    const newTime = (pct / 100) * audioRef.current.duration;
    audioRef.current.currentTime = newTime;
    setProgress(pct);
    setCurrentTimeStr(formatTime(newTime));
  }, []);

  const handleToggleMute = () => {
    if (volume === 0) {
      setVolume(prevVolume === 0 ? 75 : prevVolume);
    } else {
      setPrevVolume(volume);
      setVolume(0);
    }
  };

  const getVolumeIcon = () => {
    if (volume === 0) return 'mdi:volume-variant-off';
    if (volume < 50) return 'mdi:volume-medium';
    return 'mdi:volume-high';
  };

  return (
    <Box
      id="music-player"
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        background: 'var(--color-bg-primary)',
        borderTop: '1px solid var(--color-border)',
        userSelect: 'none',
      }}
    >
      <audio 
        ref={audioRef} 
        src={song.src} 
        onTimeUpdate={handleTimeUpdate} 
        onEnded={handleAudioEnded}
      />

      {/* Track Progress Top Line */}
      <Box
        ref={progressRef}
        onClick={handleProgressClick}
        sx={{
          height: '4px',
          background: 'var(--color-bg-secondary)',
          cursor: 'pointer',
          position: 'absolute',
          top: '-4px',
          left: 0,
          right: 0,
          '&:hover': {
            height: '6px',
            top: '-6px',
          },
          transition: 'all 0.15s ease',
        }}
      >
        <Box
          sx={{
            height: '100%',
            background: 'var(--color-text-primary)',
            width: `${progress}%`,
            transition: 'width 0.1s linear',
          }}
        />
      </Box>

      {/* Main Bar */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr auto', md: '1fr auto 1fr' },
          alignItems: 'center',
          gap: 2,
          px: { xs: 2, md: 4 },
          py: 2,
        }}
      >
        {/* LEFT: Song info */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, minWidth: 0 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              flexShrink: 0,
              background: 'var(--color-bg-secondary)',
              border: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              filter: 'grayscale(100%)',
            }}
          >
            <img
              src={song.cover}
              alt="Song cover"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              loading="lazy"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: '0.875rem',
                color: 'var(--color-text-primary)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                lineHeight: 1.2,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {song.title}
            </Typography>
            <Typography
              sx={{
                fontSize: '0.75rem',
                color: 'var(--color-text-secondary)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                mt: 0.5,
              }}
            >
              {song.artist}
            </Typography>
          </Box>

          <IconButton
            size="small"
            onClick={() => setLiked(!liked)}
            sx={{
              display: { xs: 'none', md: 'flex' },
              color: liked ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
              borderRadius: 0,
              '&:hover': { color: 'var(--color-text-primary)' },
            }}
          >
            <Icon icon={liked ? 'mdi:cards-heart' : 'mdi:cards-heart-outline'} width="20" />
          </IconButton>
        </Box>

        {/* CENTER: Controls */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'center' }}>
          <Tooltip title="Shuffle">
            <IconButton 
              size="small" 
              onClick={() => setIsShuffle(!isShuffle)}
              sx={{
                display: { xs: 'none', md: 'flex' },
                color: isShuffle ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                borderRadius: 0,
              }}
            >
              <Icon icon="mdi:shuffle" width="20" />
            </IconButton>
          </Tooltip>

          <Tooltip title="Previous">
            <IconButton size="small" onClick={onPrev} sx={{ color: 'var(--color-text-primary)', borderRadius: 0 }}>
              <Icon icon="mdi:skip-previous" width="24" />
            </IconButton>
          </Tooltip>

          <IconButton
            onClick={() => setIsPlaying(!isPlaying)}
            sx={{
              width: 40,
              height: 40,
              mx: 1,
              background: 'var(--color-text-primary)',
              color: 'var(--color-bg-primary)',
              borderRadius: 0,
              transition: 'transform 0.1s',
              '&:hover': {
                background: 'var(--color-text-primary)',
                transform: 'scale(1.05)',
              },
              '&:active': { transform: 'scale(0.95)' },
            }}
          >
            <Icon icon={isPlaying ? 'mdi:pause' : 'mdi:play'} width="24" />
          </IconButton>

          <Tooltip title="Next">
            <IconButton size="small" onClick={() => onNext && onNext(isShuffle)} sx={{ color: 'var(--color-text-primary)', borderRadius: 0 }}>
              <Icon icon="mdi:skip-next" width="24" />
            </IconButton>
          </Tooltip>

          <Tooltip title="Repeat">
            <IconButton 
              size="small" 
              onClick={() => setIsRepeat(!isRepeat)}
              sx={{
                display: { xs: 'none', md: 'flex' },
                color: isRepeat ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                borderRadius: 0,
              }}
            >
              <Icon icon="mdi:repeat" width="20" />
            </IconButton>
          </Tooltip>
        </Box>

        {/* RIGHT: Time + Volume */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 3, justifyContent: 'flex-end' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography sx={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-sans)', fontVariantNumeric: 'tabular-nums' }}>
              {currentTimeStr}
            </Typography>
            <Typography sx={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>/</Typography>
            <Typography sx={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-sans)', fontVariantNumeric: 'tabular-nums' }}>
              {durationStr}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: 100 }}>
            <Box 
              onClick={handleToggleMute} 
              sx={{ 
                cursor: 'pointer', 
                display: 'flex', 
                color: volume === 0 ? 'var(--color-text-muted)' : 'var(--color-text-secondary)',
                '&:hover': { color: 'var(--color-text-primary)' }
              }}
            >
              <Icon icon={getVolumeIcon()} width="18" />
            </Box>
            <Slider
              size="small"
              value={volume}
              onChange={(_, val) => setVolume(val as number)}
              sx={{
                color: 'var(--color-text-secondary)',
                padding: 0,
                '& .MuiSlider-track': { border: 'none' },
                '& .MuiSlider-thumb': {
                  width: 10,
                  height: 10,
                  borderRadius: 0,
                  backgroundColor: 'var(--color-text-primary)',
                  '&:before': { display: 'none' },
                  '&:hover, &.Mui-focusVisible, &.Mui-active': {
                    boxShadow: 'none',
                    transform: 'scale(1.2)'
                  },
                },
                '& .MuiSlider-rail': { opacity: 0.2, backgroundColor: 'var(--color-text-primary)' },
              }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}