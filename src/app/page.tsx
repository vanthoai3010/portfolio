'use client';

import { useRef, useState } from 'react';
import { Box, Typography, TextField, Button } from '@mui/material';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import { Icon } from '@iconify/react';

/* ─── Animated wrapper ─── */
function Reveal({ children, delay = 0, direction = 'up' }: {
  children: React.ReactNode; delay?: number; direction?: 'up' | 'left' | 'right';
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const axis = direction === 'up' ? { y: 60 } : direction === 'left' ? { x: -60 } : { x: 60 };
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, ...axis }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

/* ─── Data ─── */
const techStack = [
  { name: 'React / Next.js', icon: 'logos:react', desc: 'UI Framework' },
  { name: 'TypeScript', icon: 'logos:typescript-icon', desc: 'Type Safety' },
  { name: 'Solidity', icon: 'logos:solidity', desc: 'Smart Contracts' },
  { name: 'Ethers.js', icon: 'logos:ethers', desc: 'Blockchain SDK' },
  { name: 'Node.js', icon: 'logos:nodejs-icon', desc: 'Backend Runtime' },
  { name: 'PostgreSQL', icon: 'logos:postgresql', desc: 'Database' },
  { name: 'Docker', icon: 'logos:docker-icon', desc: 'Containers' },
  { name: 'Git', icon: 'logos:git-icon', desc: 'Version Control' },
];

const projects = [
  {
    id: '01',
    title: 'DeFi Options Protocol',
    role: 'Lead Frontend Developer',
    year: '2025',
    description: 'A decentralized protocol for trading options on Ethereum. High-performance trading interface with real-time price feeds and sub-millisecond latency.',
    link: 'https://github.com/ThoaiDev',
    tech: ['Next.js', 'Ethers.js', 'WebSockets', 'MUI'],
  },
  {
    id: '02',
    title: 'Omnichain NFT Marketplace',
    role: 'Fullstack Web3 Engineer',
    year: '2024',
    description: 'First fully interoperable NFT marketplace utilizing LayerZero. Trade assets across 7 EVM-compatible chains natively without bridging.',
    link: 'https://github.com/ThoaiDev',
    tech: ['Solidity', 'React', 'The Graph', 'Wagmi'],
    gradient: 'linear-gradient(135deg, #8b5cf6, #a78bfa)',
  },
  {
    id: '03',
    title: 'DAO Governance Dashboard',
    role: 'Smart Contract Auditor',
    year: '2024',
    description: 'Robust multi-sig governance dashboard for institutional crypto funds with advanced timelock mechanics and transparent voting pipelines.',
    link: 'https://github.com/ThoaiDev',
    tech: ['Hardhat', 'TypeScript', 'Foundry'],
    gradient: 'linear-gradient(135deg, #06b6d4, #22d3ee)',
  },
  {
    id: '04',
    title: 'Zero-Knowledge Identity Vault',
    role: 'Protocol Engineer',
    year: '2023',
    description: 'Privacy-first identity solution allowing users to prove KYC status without revealing personal data, utilizing zk-SNARKs.',
    link: 'https://github.com/ThoaiDev',
    tech: ['Circom', 'SnarkJS', 'Next.js'],
    gradient: 'linear-gradient(135deg, #ec4899, #f472b6)',
  },
];

const socialLinks = [
  { icon: 'mdi:github', href: 'https://github.com/ThoaiDev', label: 'GitHub' },
  { icon: 'mdi:telegram', href: '#', label: 'Telegram' },
  { icon: 'mdi:twitter', href: '#', label: 'Twitter / X' },
];

/* ─── Section wrapper ─── */
const Section = ({ children, id, ...sx }: { children: React.ReactNode; id?: string; [k: string]: unknown }) => (
  <Box component="section" id={id} sx={{ px: { xs: 3, md: 8 }, maxWidth: '1400px', width: '100%', mx: 'auto', ...sx }} >
    {children}
  </Box>
);

const sectionLabel = (text: string) => (
  <Typography sx={{ fontFamily: 'var(--font-sans)', mt: 7, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-accent)', mb: 4, pt: 2, borderTop: '1px solid var(--color-border)' }}>
    {'// '}{text}
  </Typography>
);

/* ============================================================
   PAGE
   ============================================================ */
export default function Home() {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  return (
    <Box sx={{ minHeight: '100dvh', position: 'relative', display: 'flex', flexDirection: 'column', bgcolor: 'var(--color-bg-primary)', overflow: 'hidden' }}>
      <Navbar />

      {/* ── HERO ── */}
      <Box component="section" id="hero" sx={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', px: { xs: 3, md: 8 }, maxWidth: '1400px', width: '100%', mx: 'auto' }}>
        {/* Gradient orbs */}
        <Box sx={{ position: 'absolute', width: '700px', height: '700px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)', top: '-250px', right: '-250px', pointerEvents: 'none', filter: 'blur(80px)' }} />
        <Box sx={{ position: 'absolute', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.10) 0%, transparent 70%)', bottom: '-150px', left: '-150px', pointerEvents: 'none', filter: 'blur(80px)' }} />

        <Box sx={{ py: { xs: 12, md: 0 } }}>
          <Reveal>
            <Typography sx={{ fontFamily: 'var(--font-sans)', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--color-accent)', mb: 3 }}>
              Web3 Developer &bull; Blockchain Engineer
            </Typography>
          </Reveal>

          <Reveal delay={0.1}>
            <Typography component="h1" sx={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(3rem, 8vw + 1rem, 7rem)', lineHeight: 1.05, color: 'var(--color-text-primary)', letterSpacing: '-0.03em', fontWeight: 400, maxWidth: '900px' }}>
              Hey, I&apos;m{' '}
              <Box component="span" sx={{ background: 'linear-gradient(135deg, #818cf8, #a78bfa, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Thoai
              </Box>
            </Typography>
          </Reveal>

          <Reveal delay={0.2}>
            <Typography sx={{ fontFamily: 'var(--font-sans)', fontSize: { xs: '1rem', md: '1.15rem' }, color: 'var(--color-text-secondary)', mt: 4, maxWidth: '580px', lineHeight: 1.7 }}>
              I build decentralized applications, blockchain protocols, and modern Web3 interfaces. Passionate about crafting premium digital products.
            </Typography>
          </Reveal>

          <Reveal delay={0.3}>
            <Box sx={{ display: 'flex', gap: 2, mt: 5, flexWrap: 'wrap' }}>
              <Button href="#projects" disableRipple sx={{ bgcolor: 'var(--color-text-primary)', color: 'var(--color-bg-primary)', fontWeight: 600, fontSize: '0.875rem', letterSpacing: '0.05em', textTransform: 'uppercase', borderRadius: 0, px: 4, py: 1.5, '&:hover': { bgcolor: 'var(--color-accent)' }, transition: 'all 0.3s' }}>
                View Projects
              </Button>
              <Button href="#contact" disableRipple sx={{ border: '1px solid var(--color-border)', color: 'var(--color-text-primary)', fontWeight: 500, fontSize: '0.875rem', letterSpacing: '0.05em', textTransform: 'uppercase', borderRadius: 0, px: 4, py: 1.5, '&:hover': { bgcolor: 'var(--color-bg-secondary)' }, transition: 'all 0.3s' }}>
                Get in Touch
              </Button>
            </Box>
          </Reveal>
        </Box>

        {/* Scroll indicator — pinned to bottom center */}
        <Reveal delay={0.5}>
          <Box sx={{ position: 'absolute', bottom: { xs: 32, md: 48 }, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
            <Typography sx={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-text-muted)' }}>
              Scroll
            </Typography>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Icon icon="mdi:chevron-down" style={{ fontSize: 28, color: 'var(--color-text-muted)', opacity: 0.7 }} />
            </motion.div>
          </Box>
        </Reveal>
      </Box>

      {/* ── ABOUT ── */}
      <Section id="about" sx={{ py: { xs: 10, md: 16 } }}>
        <Reveal>{sectionLabel('About')}</Reveal>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 4, md: 10 }, alignItems: 'start' }}>
          <Reveal>
            <Typography component="h2" sx={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 4vw + 1rem, 4rem)', lineHeight: 1.1, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', fontWeight: 400 }}>
              Passionate About Tech &amp; Innovation
            </Typography>
          </Reveal>

          <Box>
            <Reveal delay={0.1}>
              <Typography sx={{ fontSize: '1rem', color: 'var(--color-text-secondary)', lineHeight: 1.8, mb: 3 }}>
                With experience in Web3 development, I specialize in building smart contracts, DeFi protocols, and modern user interfaces. I believe blockchain will change how the world operates.
              </Typography>
            </Reveal>
            <Reveal delay={0.15}>
              <Typography sx={{ fontSize: '1rem', color: 'var(--color-text-secondary)', lineHeight: 1.8, mb: 4 }}>
                Beyond code, I love music, UI/UX design, and exploring emerging technologies. Every project is an opportunity to push the boundaries of what&apos;s possible.
              </Typography>
            </Reveal>
            <Reveal delay={0.2}>
              <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
                {[{ val: '10+', label: 'Projects' }, { val: '3+', label: 'Years Experience' }, { val: '5+', label: 'Blockchains' }].map((s) => (
                  <Box key={s.label} sx={{ borderLeft: '2px solid var(--color-accent)', pl: 2 }}>
                    <Typography sx={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: 'var(--color-text-primary)', lineHeight: 1 }}>{s.val}</Typography>
                    <Typography sx={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-muted)', mt: 0.5 }}>{s.label}</Typography>
                  </Box>
                ))}
              </Box>
            </Reveal>
          </Box>
        </Box>
      </Section>

      {/* ── TECH STACK ── */}
      <Section sx={{ py: { xs: 10, md: 16 } }}>
        <Reveal>{sectionLabel('Technologies')}</Reveal>
        <Reveal>
          <Typography component="h2" sx={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 4vw + 1rem, 4rem)', lineHeight: 1.1, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', fontWeight: 400, mb: { xs: 6, md: 8 } }}>
            Tech Stack
          </Typography>
        </Reveal>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', md: 'repeat(4, 1fr)' }, gap: 2 }}>
          {techStack.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06}>
              <Box sx={{
                border: '1px solid var(--color-border)',
                p: 3,
                display: 'flex', flexDirection: 'column', gap: 2,
                transition: 'all 0.35s cubic-bezier(0.22,1,0.36,1)',
                cursor: 'default',
                '&:hover': { borderColor: 'var(--color-accent)', bgcolor: 'var(--color-bg-secondary)', transform: 'translateY(-4px)' },
              }}>
                <Icon icon={t.icon} style={{ fontSize: 32 }} />
                <Box>
                  <Typography sx={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>{t.name}</Typography>
                  <Typography sx={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{t.desc}</Typography>
                </Box>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Section>

      {/* ── PROJECTS ── */}
      <Section id="projects" sx={{ py: { xs: 10, md: 16 } }}>
        <Reveal>{sectionLabel('Projects')}</Reveal>
        <Reveal>
          <Typography component="h2" sx={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 4vw + 1rem, 4rem)', lineHeight: 1.1, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', fontWeight: 400, mb: { xs: 6, md: 8 } }}>
            Selected Works
          </Typography>
        </Reveal>

        <Box>
          {projects.map((p, idx) => {
            const isOpen = expandedProject === p.id;
            return (
            <Reveal key={p.id} delay={idx * 0.08}>
              <Box
                onClick={() => setExpandedProject(isOpen ? null : p.id)}
                sx={{
                  display: 'block',
                  cursor: 'pointer',
                  borderTop: '1px solid var(--color-border)',
                  '&:last-child': { borderBottom: '1px solid var(--color-border)' },
                  py: { xs: 4, md: 5 },
                  px: { xs: 0, md: 2 },
                  transition: 'background-color 0.3s',
                  bgcolor: isOpen ? 'var(--color-bg-secondary)' : 'transparent',
                  '&:hover': {
                    bgcolor: 'var(--color-bg-secondary)',
                  },
                }}
              >
                {/* Main row */}
                <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 3 }}>
                  {/* Left: number + title */}
                  <Box sx={{ display: 'flex', alignItems: 'baseline', gap: { xs: 2, md: 4 }, minWidth: 0, flex: 1 }}>
                    <Typography sx={{ fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: 400, flexShrink: 0, pt: '0.3em' }}>
                      {p.id}
                    </Typography>
                    <Typography
                      component="h3"
                      sx={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: { xs: '1.5rem', md: 'clamp(1.8rem, 3vw, 2.8rem)' },
                        lineHeight: 1.15,
                        color: 'var(--color-text-primary)',
                        letterSpacing: isOpen ? '0.02em' : '-0.02em',
                        fontWeight: 400,
                        transition: 'letter-spacing 0.5s cubic-bezier(0.22,1,0.36,1)',
                      }}
                    >
                      {p.title}
                    </Typography>
                  </Box>

                  {/* Right: role + toggle icon */}
                  <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 4, flexShrink: 0 }}>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography sx={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em', fontFamily: 'var(--font-sans)' }}>
                        {p.role}
                      </Typography>
                      <Typography sx={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-sans)', mt: 0.25 }}>
                        {p.year}
                      </Typography>
                    </Box>
                    <motion.div
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Icon
                        icon="mdi:plus"
                        style={{ fontSize: 24, color: 'var(--color-text-muted)' }}
                      />
                    </motion.div>
                  </Box>

                  {/* Mobile toggle */}
                  <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center' }}>
                    <motion.div
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Icon icon="mdi:plus" style={{ fontSize: 20, color: 'var(--color-text-muted)' }} />
                    </motion.div>
                  </Box>
                </Box>

                {/* Expandable details — click to toggle */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <Box sx={{ pt: 3, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: { xs: 2, md: 6 } }}>
                        <Typography sx={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, maxWidth: '550px', pl: { xs: 0, md: '3.5rem' } }}>
                          {p.description}
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, ml: { md: 'auto' }, alignItems: { xs: 'flex-start', md: 'flex-end' } }}>
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                            {p.tech.map((t, i) => (
                              <Typography key={t} sx={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)', fontFamily: 'var(--font-sans)', whiteSpace: 'nowrap' }}>
                                {t}{i < p.tech.length - 1 ? ' /' : ''}
                              </Typography>
                            ))}
                          </Box>
                          <Box
                            component="a"
                            href={p.link}
                            target="_blank"
                            rel="noopener"
                            onClick={(e: React.MouseEvent) => e.stopPropagation()}
                            sx={{
                              display: 'inline-flex', alignItems: 'center', gap: 1, mt: 1,
                              color: 'var(--color-text-primary)', textDecoration: 'none',
                              fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 500, fontFamily: 'var(--font-sans)',
                              transition: 'gap 0.3s',
                              '&:hover': { gap: 2 },
                            }}
                          >
                            View Project <Icon icon="mdi:arrow-top-right" style={{ fontSize: 16 }} />
                          </Box>
                        </Box>
                      </Box>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Mobile meta (always visible when collapsed) */}
                {!isOpen && (
                  <Box sx={{ display: { xs: 'flex', md: 'none' }, gap: 2, mt: 1.5, alignItems: 'center' }}>
                    <Typography sx={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{p.role}</Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>·</Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{p.year}</Typography>
                  </Box>
                )}
              </Box>
            </Reveal>
            );
          })}
        </Box>
      </Section>

      {/* ── CONTACT ── */}
      <Section id="contact" sx={{ py: { xs: 10, md: 16 }, pb: { xs: 12, md: 20 } }}>
        <Reveal>{sectionLabel('Contact')}</Reveal>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 6, md: 12 }, alignItems: 'start' }}>
          <Box>
            <Reveal>
              <Typography component="h2" sx={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 4vw + 1rem, 4rem)', lineHeight: 1.1, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', fontWeight: 400, mb: 3 }}>
                Let&apos;s Connect
              </Typography>
            </Reveal>
            <Reveal delay={0.1}>
              <Typography sx={{ fontSize: '1rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, mb: 4 }}>
                Have an idea, a project, or want to collaborate? Drop me a message — I&apos;m always open to new opportunities and conversations.
              </Typography>
            </Reveal>
            <Reveal delay={0.15}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                {socialLinks.map((s) => (
                  <Box key={s.label} component="a" href={s.href} target="_blank" rel="noopener" aria-label={s.label}
                    sx={{ width: 44, height: 44, border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-secondary)', transition: 'all 0.3s', '&:hover': { borderColor: 'var(--color-accent)', color: 'var(--color-text-primary)', transform: 'translateY(-2px)' } }}>
                    <Icon icon={s.icon} style={{ fontSize: 20 }} />
                  </Box>
                ))}
              </Box>
            </Reveal>
          </Box>

          <Reveal delay={0.1}>
            <Box component="form" onSubmit={(e: React.FormEvent) => e.preventDefault()} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {[
                { label: 'Full Name', name: 'name' },
                { label: 'Email', name: 'email', type: 'email' },
              ].map((f) => (
                <TextField key={f.name} fullWidth variant="outlined" label={f.label} type={f.type || 'text'}
                  sx={{
                    '& .MuiOutlinedInput-root': { borderRadius: 0, color: 'var(--color-text-primary)', '& fieldset': { borderColor: 'var(--color-border)' }, '&:hover fieldset': { borderColor: 'var(--color-text-muted)' }, '&.Mui-focused fieldset': { borderColor: 'var(--color-accent)' } },
                    '& .MuiInputLabel-root': { color: 'var(--color-text-muted)' }, '& .MuiInputLabel-root.Mui-focused': { color: 'var(--color-accent)' },
                  }} />
              ))}
              <TextField fullWidth variant="outlined" label="Message" multiline rows={4}
                sx={{
                  '& .MuiOutlinedInput-root': { borderRadius: 0, color: 'var(--color-text-primary)', '& fieldset': { borderColor: 'var(--color-border)' }, '&:hover fieldset': { borderColor: 'var(--color-text-muted)' }, '&.Mui-focused fieldset': { borderColor: 'var(--color-accent)' } },
                  '& .MuiInputLabel-root': { color: 'var(--color-text-muted)' }, '& .MuiInputLabel-root.Mui-focused': { color: 'var(--color-accent)' },
                }} />
              <Button type="submit" disableRipple sx={{
                alignSelf: 'flex-start', bgcolor: 'var(--color-text-primary)', color: 'var(--color-bg-primary)', fontWeight: 600, mb: 4, fontSize: '0.875rem', letterSpacing: '0.05em', textTransform: 'uppercase', borderRadius: 0, px: 5, py: 1.5,
                transition: 'all 0.4s cubic-bezier(0.22,1,0.36,1)',
                '&:hover': { bgcolor: 'var(--color-accent)', px: 6 },
                '&:hover .send-icon': { transform: 'translate(3px, -3px)' },
              }}>
                Send Message <Icon icon="mdi:send" className="send-icon" style={{ marginLeft: 10, fontSize: 18, transition: 'transform 0.4s cubic-bezier(0.22,1,0.36,1)' }} />
              </Button>
            </Box>
          </Reveal>
        </Box>
      </Section>

      {/* ── FOOTER ── */}
      <Box component="footer" sx={{ borderTop: '1px solid var(--color-border)', py: 4, px: { xs: 3, md: 8 }, maxWidth: '1400px', width: '100%', mx: 'auto', display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
        <Typography sx={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', letterSpacing: '0.05em' }}>
          © {new Date().getFullYear()} Thoai. All rights reserved.
        </Typography>
        <Box sx={{ display: 'flex', gap: 3 }}>
          {socialLinks.map((s) => (
            <Box key={s.label} component="a" href={s.href} target="_blank" rel="noopener" sx={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', textDecoration: 'none', transition: 'color 0.2s', '&:hover': { color: 'var(--color-text-primary)' } }}>
              {s.label}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
