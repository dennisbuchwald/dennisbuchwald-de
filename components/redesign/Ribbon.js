import styled, { keyframes } from "styled-components";

// A ribbon of fine lines in the dbw media gradient. Pure SVG, drawn once.
const STOPS = ["#ea2b1f", "#ff3c6f", "#ff4fdd", "#7e56ff", "#00b2ff"];
const LINES = 34;
const SPACING = 6;

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (t) => {
	const x = t * (STOPS.length - 1);
	const i = Math.min(Math.floor(x), STOPS.length - 2);
	const f = x - i;
	const a = hex(STOPS[i]);
	const b = hex(STOPS[i + 1]);
	return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(",")})`;
};

// Base curve sweeps from the lower middle up to the top right corner.
// Every line is the same curve, shifted along the normal and fanned out a bit.
const lines = Array.from({ length: LINES }, (_, k) => {
	const o = (k - LINES / 2) * SPACING;
	const fan = 1 + (k / LINES) * 0.35;
	const p = [
		[620 + o * 0.6, 1200 + o * 0.8],
		[1060 + o * 0.6 * fan, 960 + o * 0.85 * fan],
		[1260 + o * 0.7 * fan, 520 + o * 0.7 * fan],
		[1760 + o * 0.6, 120 + o * 0.9],
	];
	return {
		d: `M${p[0]} C${p[1]} ${p[2]} ${p[3]}`,
		color: mix(k / (LINES - 1)),
		delay: k * 12,
	};
});

const Ribbon = ({ className }) => (
	<Svg
		className={className}
		viewBox="0 0 1600 900"
		preserveAspectRatio="xMaxYMax slice"
		aria-hidden="true"
	>
		<defs>
			<filter id="ribbon-soft" x="-10%" y="-10%" width="120%" height="120%">
				<feGaussianBlur stdDeviation="22" />
			</filter>
		</defs>
		<g filter="url(#ribbon-soft)" opacity="0.28">
			{lines.filter((_, k) => k % 3 === 0).map((l) => (
				<path key={l.d} d={l.d} stroke={l.color} strokeWidth="22" fill="none" />
			))}
		</g>
		<g fill="none" strokeWidth="2.6" strokeLinecap="round">
			{lines.map((l) => (
				<Line key={l.d} d={l.d} stroke={l.color} pathLength="1" style={{ animationDelay: `${l.delay}ms` }} />
			))}
		</g>
	</Svg>
);

export default Ribbon;

const draw = keyframes`
	from { stroke-dashoffset: 1; }
	to { stroke-dashoffset: 0; }
`;

const Svg = styled.svg`
	display: block;
	width: 100%;
	height: 100%;
`;

const Line = styled.path`
	stroke-dasharray: 1;
	stroke-dashoffset: 0;
	animation: ${draw} 1.6s cubic-bezier(0.65, 0, 0.35, 1) both;

	@media (prefers-reduced-motion: reduce) {
		animation: none;
	}
`;
