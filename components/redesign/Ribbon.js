import styled, { keyframes } from "styled-components";

// A silk ribbon of fine lines in the dbw media gradient. Pure SVG, drawn once.
const STOPS = ["#ea2b1f", "#ff3c6f", "#ff4fdd", "#7e56ff", "#00b2ff"];
const LINES = 72;
const STEPS = 80;

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (t) => {
	const x = t * (STOPS.length - 1);
	const i = Math.min(Math.floor(x), STOPS.length - 2);
	const f = x - i;
	const a = hex(STOPS[i]);
	const b = hex(STOPS[i + 1]);
	return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(",")})`;
};

// Spine: one long, calm swoosh. It enters far off the left edge, low,
// and leaves far off the right edge, so it never stops inside the frame.
const spine = (t) => {
	const x = -500 + t * 2700;
	const y = 410 - 380 * Math.pow(t, 1.8) + 20 * Math.sin(t * Math.PI);
	return [x, y];
};

const lines = Array.from({ length: LINES }, (_, k) => {
	const u = k / (LINES - 1) - 0.5;
	const pts = [];
	for (let s = 0; s <= STEPS; s++) {
		const t = s / STEPS;
		const [x, y] = spine(t);
		const [x2, y2] = spine(Math.min(1, t + 0.005));
		const dx = x2 - x || 1e-6;
		const dy = y2 - y;
		const len = Math.hypot(dx, dy);
		const nx = -dy / len;
		const ny = dx / len;
		// The band widens as it rises, with a faint silk ripple in the spacing.
		const width = 90 + 120 * t;
		const ripple = 6 * Math.sin(t * 7 + u * 5);
		const off = u * width + ripple;
		pts.push(`${(x + nx * off).toFixed(1)} ${(y + ny * off).toFixed(1)}`);
	}
	return { d: `M${pts.join("L")}`, color: mix(1 - k / (LINES - 1)), delay: Math.round(k * 4) };
});

const Ribbon = ({ className, animate = true, id = "ribbon-soft" }) => (
	<Svg
		className={className}
		viewBox="0 0 1600 500"
		preserveAspectRatio="xMidYMax slice"
		aria-hidden="true"
	>
		<defs>
			<filter id={id} x="-20%" y="-20%" width="140%" height="140%">
				<feGaussianBlur stdDeviation="28" />
			</filter>
		</defs>
		<g filter={`url(#${id})`} opacity="0.22">
			{lines
				.filter((_, k) => k % 8 === 0)
				.map((l) => (
					<path key={l.d} d={l.d} stroke={l.color} strokeWidth="40" fill="none" />
				))}
		</g>
		<g fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
			{lines.map((l) =>
				animate ? (
					<Line key={l.d} d={l.d} stroke={l.color} pathLength="1" style={{ animationDelay: `${l.delay}ms` }} />
				) : (
					<path key={l.d} d={l.d} stroke={l.color} />
				),
			)}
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
	animation: ${draw} 1.8s cubic-bezier(0.65, 0, 0.35, 1) both;

	@media (prefers-reduced-motion: reduce) {
		animation: none;
	}
`;
