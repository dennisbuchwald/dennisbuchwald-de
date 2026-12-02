import styled, { css, keyframes } from "styled-components";

// Light beams fall through the hero and burst on the floor, after
// Aceternity UI "Background Beams with Collision" (MIT). CSS-only port:
// the burst is timed to the end of each fall instead of measured, so no
// animation library is needed. Brand colours; hidden with reduced motion.
const BEAMS = [
	{ x: 4, h: 56, fall: 7, wait: 3, delay: 2, c: "#ea2b1f" },
	{ x: 15, h: 24, fall: 7, wait: 7, delay: 0, c: "#ff3c6f" },
	{ x: 29, h: 56, fall: 5, wait: 14, delay: 4, c: "#ff4fdd" },
	{ x: 43, h: 56, fall: 3, wait: 3, delay: 4, c: "#7e56ff" },
	{ x: 57, h: 80, fall: 11, wait: 2, delay: 0, c: "#00b2ff" },
	{ x: 71, h: 48, fall: 4, wait: 2, delay: 1, c: "#ff3c6f" },
	{ x: 85, h: 24, fall: 6, wait: 4, delay: 2, c: "#7e56ff" },
	{ x: 96, h: 56, fall: 8, wait: 5, delay: 3, c: "#ff4fdd" },
];

// Deterministic "random" so server and client render the same sparks.
const rnd = (i, k) => {
	const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
	return v - Math.floor(v);
};

const SPARKS = 14;
const r2 = (n) => Math.round(n * 100) / 100;

const BeamsCollision = () => (
	<Wrap aria-hidden="true">
		{BEAMS.map((b, i) => {
			const cycle = b.fall + b.wait;
			const end = r2((b.fall / cycle) * 100);
			return (
				<div key={b.x}>
					<Beam $b={b} $cycle={cycle} $end={end} />
					<Burst style={{ left: `${b.x}%` }}>
						<Flash $b={b} $cycle={cycle} $end={end} />
						{Array.from({ length: SPARKS }, (_, k) => (
							<Spark
								key={k}
								$b={b}
								$cycle={cycle}
								$end={end}
								$life={0.5 + Math.round(rnd(i, k) * 3) / 2}
								style={{
									"--dx": `${Math.round(rnd(i, k + 20) * 80 - 40)}px`,
									"--dy": `${Math.round(-rnd(i, k + 40) * 50 - 10)}px`,
								}}
							/>
						))}
					</Burst>
				</div>
			);
		})}
		<Floor />
	</Wrap>
);

export default BeamsCollision;

const fall = (end) => keyframes`
	0% { top: -120px; opacity: 1; }
	${end}% { top: calc(100% - var(--h)); opacity: 1; }
	${r2(Math.min(end + 0.01, 100))}% { top: calc(100% - var(--h)); opacity: 0; }
	100% { top: calc(100% - var(--h)); opacity: 0; }
`;

// A one-off pulse right after the beam lands, `life` seconds long.
const pulse = (end, life, cycle, from, to) => {
	const out = r2(Math.min(end + (life / cycle) * 100, 99.9));
	return keyframes`
		0%, ${end}% { opacity: 0; ${from} }
		${r2(Math.min(end + 0.1, out))}% { opacity: 1; ${from} }
		${out}%, 100% { opacity: 0; ${to} }
	`;
};

const timing = (cycle, delay) => css`
	animation-duration: ${cycle}s;
	animation-delay: ${delay}s;
	animation-timing-function: linear;
	animation-iteration-count: infinite;
	animation-fill-mode: both;
`;

const Wrap = styled.div`
	position: absolute;
	inset: 0;
	z-index: -1;
	overflow: hidden;
	pointer-events: none;
	background: linear-gradient(to bottom, #fbfbfd, #f1f0f6);

	@media (prefers-reduced-motion: reduce) {
		& > div {
			display: none;
		}
	}
`;

const Beam = styled.span`
	--h: ${(p) => p.$b.h}px;
	position: absolute;
	left: ${(p) => p.$b.x}%;
	width: 1.5px;
	height: var(--h);
	border-radius: 999px;
	background: linear-gradient(to top, ${(p) => p.$b.c}, ${(p) => p.$b.c}88 45%, transparent);
	animation-name: ${(p) => fall(p.$end)};
	${(p) => timing(p.$cycle, p.$b.delay)}
`;

const Burst = styled.div`
	position: absolute;
	bottom: 0;
	width: 8px;
	height: 8px;
	transform: translate(-50%, 50%);
`;

const Flash = styled.span`
	position: absolute;
	left: 50%;
	top: 0;
	width: 80px;
	height: 8px;
	margin-left: -40px;
	border-radius: 999px;
	background: linear-gradient(to right, transparent, ${(p) => p.$b.c}, transparent);
	filter: blur(4px);
	animation-name: ${(p) => pulse(p.$end, 1.5, p.$cycle, "", "")};
	${(p) => timing(p.$cycle, p.$b.delay)}
	animation-timing-function: ease-out;
`;

const Spark = styled.span`
	position: absolute;
	left: 2px;
	top: 2px;
	width: 4px;
	height: 4px;
	border-radius: 50%;
	background: ${(p) => p.$b.c};
	animation-name: ${(p) =>
		pulse(p.$end, p.$life, p.$cycle, "transform: translate(0, 0);", "transform: translate(var(--dx), var(--dy));")};
	${(p) => timing(p.$cycle, p.$b.delay)}
	animation-timing-function: ease-out;
`;

const Floor = styled.span`
	position: absolute;
	inset: auto 0 0;
	height: 1px;
	background: rgba(34, 42, 53, 0.06);
	box-shadow: 0 0 24px rgba(34, 42, 53, 0.06), 0 16px 68px rgba(47, 48, 55, 0.05);
`;
