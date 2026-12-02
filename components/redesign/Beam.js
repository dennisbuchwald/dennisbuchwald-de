import styled, { keyframes } from "styled-components";

// A wide, crisp beam of brand-colour stripes running from the bottom-left
// edge to the top-right edge. Pure SVG, revealed once.
const COLORS = ["#00b2ff", "#3f84ff", "#7e56ff", "#bf53ee", "#ff4fdd", "#ff46a6", "#ff3c6f", "#f53347", "#ea2b1f", "#f8612e"];
// Geometry in CSS pixels relative to the hero copy (x = 0 at its left edge,
// y = 0 at its top). The SVG is offset by OX/OY so the beam can run past it.
const OX = 1600;
const OY = 600;
const W = 4200;
const H = 1800;

// Upper and lower edge of the beam: y = a + b * x (copy coordinates).
const upper = (x) => 655 - 0.6 * x + OY;
const lower = (x) => 1150 - 0.68 * x + OY;
const X0 = 0;
const X1 = W;
const shift = (x) => x - OX;

const at = (x, f) => upper(shift(x)) + (lower(shift(x)) - upper(shift(x))) * f;
const poly = (f0, f1) =>
	[[X0, at(X0, f0)], [X1, at(X1, f0)], [X1, at(X1, f1)], [X0, at(X0, f1)]]
		.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
		.join(" ");

const N = COLORS.length;
const stripes = COLORS.map((c, i) => ({ c, points: poly(i / N, (i + 1) / N + 0.002) }));
// Fine hairlines inside the beam for a little texture.
const hairs = Array.from({ length: 60 }, (_, i) => {
	const f = (i + 0.5) / 60;
	return `M${X0} ${at(X0, f).toFixed(1)}L${X1} ${at(X1, f).toFixed(1)}`;
});

const Beam = ({ className }) => (
	<Svg className={className} width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
		{stripes.map((s) => (
			<polygon key={s.c} points={s.points} fill={s.c} />
		))}
		<g stroke="#fff" strokeWidth="1" opacity="0.1">
			{hairs.map((d) => (
				<path key={d} d={d} />
			))}
		</g>
	</Svg>
);

export default Beam;

const reveal = keyframes`
	from { clip-path: inset(100% 0 0 0); }
	to { clip-path: inset(0 0 0 0); }
`;

const Svg = styled.svg`
	position: absolute;
	left: -${OX}px;
	top: -${OY}px;
	display: block;
	animation: ${reveal} 1.2s cubic-bezier(0.65, 0, 0.35, 1) 0.2s both;

	@media (prefers-reduced-motion: reduce) {
		animation: none;
	}
`;
