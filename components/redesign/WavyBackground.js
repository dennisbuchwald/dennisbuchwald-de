import { useEffect, useRef } from "react";
import styled from "styled-components";
import { createNoise3D } from "simplex-noise";

// Soft noise waves on a canvas, after Aceternity UI "Wavy Background" (MIT).
// Plain JS, no Tailwind. The waves centre on `anchorRef` (e.g. the buttons),
// run slowly, pause off screen and stand still with reduced motion.
const WavyBackground = ({
	anchorRef,
	colors = ["#ff3c6f", "#ff4fdd", "#7e56ff"],
	waves = 5,
	waveWidth = 46,
	amplitude = 90,
	blur = 12,
	speed = 0.0006,
	opacity = 0.5,
	fill = "#fbfbfd",
}) => {
	const canvasRef = useRef(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		const host = canvas?.parentElement;
		if (!canvas || !host) return undefined;
		const ctx = canvas.getContext("2d");
		const noise = createNoise3D(() => 0.42);
		const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const safari = /Safari/.test(navigator.userAgent) && !/Chrome|Chromium/.test(navigator.userAgent);
		let w = 0;
		let h = 0;
		let cy = 0;
		let t = 0;
		let raf = 0;
		let visible = true;

		const measure = () => {
			w = canvas.width = host.clientWidth;
			h = canvas.height = host.clientHeight;
			const a = anchorRef?.current;
			if (a) {
				const r = a.getBoundingClientRect();
				cy = r.top - host.getBoundingClientRect().top + r.height / 2;
			} else cy = h * 0.6;
			if (!safari) ctx.filter = `blur(${blur}px)`;
		};

		const draw = () => {
			ctx.globalAlpha = 1;
			ctx.fillStyle = fill;
			ctx.fillRect(0, 0, w, h);
			ctx.globalAlpha = opacity;
			for (let i = 0; i < waves; i++) {
				ctx.beginPath();
				ctx.lineWidth = waveWidth;
				ctx.strokeStyle = colors[i % colors.length];
				for (let x = -20; x <= w + 20; x += 6) {
					ctx.lineTo(x, cy + noise(x / 800, 0.3 * i, t) * amplitude);
				}
				ctx.stroke();
			}
		};

		const loop = () => {
			t += speed;
			draw();
			raf = visible ? requestAnimationFrame(loop) : 0;
		};

		measure();
		draw();
		const ro = new ResizeObserver(() => {
			measure();
			draw();
		});
		ro.observe(host);
		const io = new IntersectionObserver(([e]) => {
			visible = e.isIntersecting;
			if (visible && !raf && !still) raf = requestAnimationFrame(loop);
		});
		io.observe(host);
		if (!still) raf = requestAnimationFrame(loop);

		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			io.disconnect();
		};
	}, [anchorRef, colors, waves, waveWidth, amplitude, blur, speed, opacity, fill]);

	return <Canvas ref={canvasRef} aria-hidden="true" $blur={blur} />;
};

export default WavyBackground;

const Canvas = styled.canvas`
	position: absolute;
	inset: 0;
	z-index: -1;
	width: 100%;
	height: 100%;
	pointer-events: none;

	@supports (-webkit-hyphens: none) and (not (-moz-appearance: none)) {
		filter: blur(${(p) => p.$blur}px);
	}
`;
