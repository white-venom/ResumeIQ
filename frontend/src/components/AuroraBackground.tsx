"use client";

import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const SPRING_NEAR  = { stiffness: 60,  damping: 25, mass: 1.2 };
const SPRING_MID   = { stiffness: 40,  damping: 30, mass: 1.5 };
const SPRING_FAR   = { stiffness: 20,  damping: 35, mass: 2.0 };

export function AuroraBackground() {
    // Raw mouse position — never triggers a re-render
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Three spring layers — each with different stiffness for parallax depth
    const x1 = useSpring(useTransform(mouseX, v => v * 0.06), SPRING_NEAR);
    const y1 = useSpring(useTransform(mouseY, v => v * 0.06), SPRING_NEAR);

    const x2 = useSpring(useTransform(mouseX, v => v * -0.04), SPRING_MID);
    const y2 = useSpring(useTransform(mouseY, v => v * -0.04), SPRING_MID);

    const x3 = useSpring(useTransform(mouseX, v => v * 0.025), SPRING_FAR);
    const y3 = useSpring(useTransform(mouseY, v => v * 0.025), SPRING_FAR);

    // Gyroscope on mobile (replaces mouse)
    useEffect(() => {
        const onMouse = (e: MouseEvent) => {
            // Normalize to -400..400 range from center
            mouseX.set(e.clientX - window.innerWidth / 2);
            mouseY.set(e.clientY - window.innerHeight / 2);
        };

        const onGyro = (e: DeviceOrientationEvent) => {
            if (e.gamma == null || e.beta == null) return;
            mouseX.set(e.gamma * 8);
            mouseY.set((e.beta - 45) * 8);
        };

        window.addEventListener('mousemove', onMouse, { passive: true });
        window.addEventListener('deviceorientation', onGyro, { passive: true });

        return () => {
            window.removeEventListener('mousemove', onMouse);
            window.removeEventListener('deviceorientation', onGyro);
        };
    }, [mouseX, mouseY]);

    // Color palettes (Dark only)
    const c = {
        bg: '#030303',
        a1: 'rgba(139,92,246,0.50)',   // violet - increased opacity
        a2: 'rgba(37,99,235,0.40)',    // blue - increased opacity
        a3: 'rgba(6,182,212,0.35)',    // cyan - increased opacity
        noise: 'rgba(255,255,255,0.015)',
    };

    const blobBase = {
        position: 'absolute' as const,
        borderRadius: '50%',
        willChange: 'transform', // GPU compositing hint
    };

    return (
        <div
            className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
            style={{ background: c.bg, perspective: '800px' }}
        >
            {/* ── LAYER 1 (Near — fastest parallax) ── */}
            <motion.div
                style={{
                    ...blobBase,
                    width: '60vw',
                    height: '60vh',
                    top: '0%',
                    left: '0%',
                    background: `radial-gradient(ellipse at center, ${c.a1} 0%, transparent 68%)`,
                    filter: 'blur(55px)',
                    x: x1,
                    y: y1,
                }}
                animate={{ scale: [1, 1.12, 1], x: undefined, y: undefined }}
                transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* ── LAYER 2 (Mid — opposite direction) ── */}
            <motion.div
                style={{
                    ...blobBase,
                    width: '65vw',
                    height: '65vh',
                    top: '10%',
                    right: '-5%',
                    left: 'auto',
                    background: `radial-gradient(ellipse at center, ${c.a2} 0%, transparent 68%)`,
                    filter: 'blur(70px)',
                    x: x2,
                    y: y2,
                }}
                animate={{ scale: [1, 1.18, 1] }}
                transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* ── LAYER 3 (Far — slowest, biggest) ── */}
            <motion.div
                style={{
                    ...blobBase,
                    width: '60vw',
                    height: '50vh',
                    bottom: '-15%',
                    left: '10%',
                    background: `radial-gradient(ellipse at center, ${c.a3} 0%, transparent 68%)`,
                    filter: 'blur(65px)',
                    x: x3,
                    y: y3,
                }}
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* ── CSS Star Field (zero JS overhead, GPU composited) ── */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage: `
                        radial-gradient(1.5px 1.5px at 10% 15%, rgba(255,255,255,0.7) 0%, transparent 100%),
                        radial-gradient(1px 1px at 25% 40%, rgba(196,181,253,0.6) 0%, transparent 100%),
                        radial-gradient(1.5px 1.5px at 40% 8%, rgba(255,255,255,0.5) 0%, transparent 100%),
                        radial-gradient(1px 1px at 55% 30%, rgba(147,197,253,0.6) 0%, transparent 100%),
                        radial-gradient(2px 2px at 70% 12%, rgba(255,255,255,0.8) 0%, transparent 100%),
                        radial-gradient(1px 1px at 82% 45%, rgba(196,181,253,0.5) 0%, transparent 100%),
                        radial-gradient(1.5px 1.5px at 92% 25%, rgba(255,255,255,0.6) 0%, transparent 100%),
                        radial-gradient(1px 1px at 15% 70%, rgba(147,197,253,0.5) 0%, transparent 100%),
                        radial-gradient(2px 2px at 33% 85%, rgba(255,255,255,0.7) 0%, transparent 100%),
                        radial-gradient(1px 1px at 48% 60%, rgba(196,181,253,0.4) 0%, transparent 100%),
                        radial-gradient(1.5px 1.5px at 60% 75%, rgba(255,255,255,0.6) 0%, transparent 100%),
                        radial-gradient(1px 1px at 75% 88%, rgba(147,197,253,0.5) 0%, transparent 100%),
                        radial-gradient(2px 2px at 88% 65%, rgba(255,255,255,0.8) 0%, transparent 100%),
                        radial-gradient(1px 1px at 5% 50%, rgba(196,181,253,0.4) 0%, transparent 100%),
                        radial-gradient(1.5px 1.5px at 95% 80%, rgba(255,255,255,0.5) 0%, transparent 100%)
                    `,
                    opacity: 0.8,
                }}
            />

            {/* ── Subtle dot-grid overlay (CSS only, no repaint) ── */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                    maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
                    opacity: 0.3,
                }}
            />

            {/* ── Film Grain Noise Overlay (adds texture, makes it feel physical) ── */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'repeat',
                    backgroundSize: '180px 180px',
                    opacity: 0.04,
                    mixBlendMode: 'overlay',
                }}
            />
        </div>
    );
}
