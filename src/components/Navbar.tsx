'use client';

import { useState, useEffect } from 'react';
import { Box, Button, IconButton, Drawer } from '@mui/material';
import { Icon } from '@iconify/react';
import { useTheme } from 'next-themes';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
  { label: 'Music', href: '/music' }, 
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Box
      component="header"
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1200,
        display: 'flex',
        justifyContent: 'center',
        px: { xs: 2, md: 4 },
        py: { xs: 2, md: 3 },
        background: scrolled ? 'var(--color-bg-primary)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          maxWidth: '1400px',
        }}
      >
        {/* Logo */}
        <Box
          component="a"
          href="#"
          sx={{
            textDecoration: 'none',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'baseline',
            gap: 1,
            flexShrink: 0,
          }}
        >
          <Box
            component="span"
            sx={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 400,
              fontSize: '1.5rem',
              color: 'var(--color-text-primary)',
              letterSpacing: '-0.02em',
              lineHeight: 1,
            }}
          >
            Thoai
          </Box>
          <Box
            component="span"
            sx={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 300,
              fontSize: '0.875rem',
              color: 'var(--color-text-secondary)',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}
          >
            Dev
          </Box>
        </Box>

        {/* Desktop Links */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 4, alignItems: 'center' }}>
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Box
                key={link.label}
                component={Link}
                href={link.href}
                sx={{
                  color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                  fontWeight: 500,
                  fontSize: '0.875rem',
                  textDecoration: 'none',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  transition: 'color 0.2s',
                  position: 'relative',
                  '&:hover': {
                    color: 'var(--color-text-primary)',
                  },
                  '&::after': isActive ? {
                    content: '""',
                    position: 'absolute',
                    bottom: -4,
                    left: 0,
                    width: '100%',
                    height: '1px',
                    backgroundColor: 'var(--color-text-primary)',
                  } : {},
                }}
              >
                {link.label}
              </Box>
            );
          })}
        </Box>

        {/* Desktop Right */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 3, flexShrink: 0 }}>
          {mounted && (
            <IconButton
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              sx={{
                color: 'var(--color-text-secondary)',
                transition: 'color 0.2s',
                '&:hover': { color: 'var(--color-text-primary)' },
              }}
            >
              <Icon icon={resolvedTheme === 'dark' ? 'mdi:weather-sunny' : 'mdi:weather-night'} style={{ fontSize: 22 }} />
            </IconButton>
          )}

          <Box
            component="a"
            href="https://github.com/ThoaiDev"
            target="_blank"
            sx={{
              color: 'var(--color-text-secondary)',
              display: 'flex',
              alignItems: 'center',
              transition: 'color 0.2s',
              '&:hover': { color: 'var(--color-text-primary)' },
            }}
          >
            <Icon icon="mdi:github" style={{ fontSize: 24 }} />
          </Box>

          <Button
            href="#contact"
            disableRipple
            sx={{
              background: 'transparent',
              color: 'var(--color-text-primary)',
              border: '1px solid var(--color-border)',
              fontWeight: 500,
              fontSize: '0.875rem',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              borderRadius: 0,
              px: 3,
              py: 1,
              '&:hover': { 
                background: 'var(--color-text-primary)', 
                color: 'var(--color-bg-primary)' 
              },
              transition: 'all 0.2s ease',
            }}
          >
            Contact
          </Button>
        </Box>

        {/* Mobile Menu Toggle */}
        <IconButton
          sx={{
            display: { xs: 'inline-flex', md: 'none' },
            color: 'var(--color-text-primary)',
            borderRadius: 0,
          }}
          onClick={() => setOpen(true)}
        >
          <Icon icon="mdi:menu" />
        </IconButton>

        <Drawer
          anchor="right"
          open={open}
          onClose={() => setOpen(false)}
          sx={{
            '& .MuiDrawer-paper': {
              width: '100%',
              backgroundColor: 'var(--color-bg-primary)',
              borderLeft: '1px solid var(--color-border)',
              color: 'var(--color-text-primary)',
              p: 4,
              display: 'flex',
              flexDirection: 'column',
            }
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 8 }}>
            <Box component="span" sx={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>
              Thoai
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {mounted && (
                <IconButton
                  onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                  sx={{ color: 'var(--color-text-primary)', borderRadius: 0 }}
                >
                  <Icon icon={resolvedTheme === 'dark' ? 'mdi:weather-sunny' : 'mdi:weather-night'} />
                </IconButton>
              )}
              <IconButton onClick={() => setOpen(false)} sx={{ color: 'var(--color-text-primary)', borderRadius: 0 }}>
                <Icon icon="mdi:close" />
              </IconButton>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Box
                  key={link.label}
                  component={Link}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  sx={{
                    color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                    textDecoration: 'none',
                    fontSize: '2rem',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 400,
                    transition: 'opacity 0.2s',
                    '&:hover': { opacity: 0.7 }
                  }}
                >
                  {link.label}
                </Box>
              );
            })}
          </Box>
        </Drawer>
      </Box>
    </Box>
  );
}