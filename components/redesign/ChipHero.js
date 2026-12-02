import { useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";
import dynamic from "next/dynamic";
import { FaInstagram, FaWordpressSimple } from "react-icons/fa";
import LiquidGlass from "../ui/LiquidGlass";

// WebGL only in the browser; the flat ground colour shows until it is ready.
const CubesGrid = dynamic(() => import("../ui/CubesGrid"), { ssr: false });

const CALENDAR = "https://calendar.app.google/ZeDaDauE5puu3inf6";
const INSTAGRAM = "https://www.instagram.com/dennisbuchwald/";

const BdMark = () => (
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<rect x="7.5" y="7.5" width="9" height="9" fill="#7e56ff" />
	</svg>
);

// Each chip: what sits in the round badge, the word, where it links.
const chips = {
	dennis: { word: "Dennis", photo: "/redesign/dennis-chip.webp" },
	dbw: { word: "dbw media", icon: "/redesign/dbw-herz.svg", href: "https://dbw-media.de" },
	bd: { word: "buchwald.digital", badgeBg: "#16131f", mark: <BdMark />, href: "https://buchwald.digital/" },
	flink: { word: "Flinkform", icon: "/apps/icons/flinkform-app.svg", href: "https://flinkform.de/" },
	wordcamp: { word: "WordCamp", badgeBg: "#21759b", mark: <FaWordpressSimple color="#fff" />, href: "#speaking" },
};

export const Chip = ({ id, order }) => {
	const c = chips[id];
	const Tag = c.href ? "a" : "span";
	const external = c.href && c.href.startsWith("http");
	return (
		<ChipBox
			as={Tag}
			href={c.href}
			target={external ? "_blank" : undefined}
			rel={external ? "noopener noreferrer" : undefined}
			style={{ animationDelay: `${150 + order * 90}ms` }}
		>
			<Badge style={{ background: c.badgeBg || "#fff" }}>
				{c.photo && <img src={c.photo} alt="" />}
				{c.icon && <img src={c.icon} alt="" />}
				{c.mark}
			</Badge>
			{c.word}
		</ChipBox>
	);
};

// WebGL only where a mouse can play with it. Touch devices get a static
// line pattern of the same grid, which costs nothing on the main thread.
const useFinePointer = () => {
	const [fine, setFine] = useState(null);
	useEffect(() => {
		setFine(window.matchMedia("(pointer: fine) and (min-width: 769px)").matches);
	}, []);
	return fine;
};

const ChipHero = ({ cubes = {}, fade = 35, ground = "#fbfbfd" }) => {
	const fine = useFinePointer();
	return (
	<Hero style={{ background: cubes.topColor || "#fbfbfd" }}>
		{fine && <CubesGrid {...cubes} />}
		<StaticGrid aria-hidden="true" />
		{fade > 0 && (
			<Fade
				aria-hidden="true"
				style={{ height: `${fade}%`, background: `linear-gradient(to bottom, transparent, ${ground})` }}
			/>
		)}
		<Content>
			<H1>
				Ich bin <Nowrap><Chip id="dennis" order={0} />.</Nowrap> Gründer von{" "}
				<Chip id="dbw" order={1} /> und{" "}
				<Nowrap><Chip id="bd" order={2} />,</Nowrap> Entwickler von{" "}
				<Chip id="flink" order={3} /> und Speaker beim{" "}
				<Nowrap><Chip id="wordcamp" order={4} />.</Nowrap>
			</H1>
			<Lead>
				Unternehmer aus Heilbronn. Websites baue ich, seit ich elf bin. Heute mit
				eigenem Team und eigenen Produkten.
			</Lead>
			<Actions>
				<Primary href={CALENDAR} target="_blank" rel="noopener noreferrer">
					Lass uns reden
				</Primary>
				<LiquidGlass radius={999} tint={0.35} scale={30} bevelDepth={12}>
					<Secondary href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
						<FaInstagram aria-hidden="true" /> Folg mir auf Instagram
					</Secondary>
				</LiquidGlass>
			</Actions>
		</Content>
	</Hero>
	);
};

export default ChipHero;

const StaticGrid = styled.div`
	position: absolute;
	inset: 0;
	z-index: -2;
	background-image:
		repeating-linear-gradient(30deg, transparent 0 74px, rgba(17, 17, 40, 0.07) 74px 75px),
		repeating-linear-gradient(150deg, transparent 0 74px, rgba(17, 17, 40, 0.07) 74px 75px);

	@media (pointer: fine) and (min-width: 769px) {
		display: none;
	}
`;

const rise = keyframes`
	from { opacity: 0; transform: translateY(8px); filter: blur(4px); }
	to { opacity: 1; transform: translateY(0); filter: blur(0); }
`;

const Hero = styled.section`
	position: relative;
	isolation: isolate;
	min-height: min(100svh, 1000px);
	display: flex;
	align-items: center;
	justify-content: center;
	overflow: hidden;
	padding: 140px 24px 96px;
	background: #fbfbfd;

	> div:first-child {
		z-index: -2;
	}
`;

// Lets the cube field run out into a calm ground below the hero.
const Fade = styled.div`
	position: absolute;
	left: 0;
	right: 0;
	bottom: 0;
	z-index: -1;
	pointer-events: none;
`;

const Content = styled.div`
	pointer-events: none;
	max-width: 1120px;
	display: flex;
	flex-direction: column;
	align-items: center;
	text-align: center;

	a {
		pointer-events: auto;
	}
`;

const H1 = styled.h1`
	margin: 0;
	font-family: "Inter", "Inter Fallback", sans-serif;
	font-weight: 560;
	font-size: clamp(31px, 4.5vw, 64px);
	line-height: 1.34;
	letter-spacing: -0.035em;
	color: #111;
	text-wrap: balance;
`;

export const Nowrap = styled.span`
	white-space: nowrap;
`;

const ChipBox = styled.span`
	display: inline-flex;
	align-items: center;
	gap: 0.26em;
	margin: 0 -0.04em 0 0.06em;
	padding: 0.07em 0.42em 0.07em 0.1em;
	border-radius: 999px;
	background: #fff;
	color: #111;
	line-height: 1;
	vertical-align: middle;
	transform: translateY(-0.06em);
	text-decoration: none;
	box-shadow:
		0 0 0 1px rgba(0, 0, 0, 0.06),
		0 1px 2px rgba(0, 0, 0, 0.06);
	animation: ${rise} 0.6s cubic-bezier(0.215, 0.61, 0.355, 1) both;
	transition: box-shadow 0.2s ease;

	&[href]:hover {
		box-shadow:
			0 0 0 1px rgba(126, 86, 255, 0.35),
			0 6px 18px -8px rgba(126, 86, 255, 0.45);
	}

	@media (prefers-reduced-motion: reduce) {
		animation: none;
	}
`;

const Badge = styled.span`
	position: relative;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 0.92em;
	height: 0.92em;
	border-radius: 50%;
	overflow: hidden;
	box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.06);

	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	img[src*="dbw-herz"] {
		width: 72%;
		height: 72%;
		object-fit: contain;
	}
	svg {
		width: 78%;
		height: 78%;
	}
`;

const fade = keyframes`
	from { opacity: 0; transform: translateY(10px); }
	to { opacity: 1; transform: none; }
`;

const Lead = styled.p`
	margin: 32px 0 0;
	max-width: 600px;
	font-size: clamp(17px, 1.5vw, 19px);
	line-height: 1.6;
	color: #55555c;
	animation: ${fade} 0.7s cubic-bezier(0.215, 0.61, 0.355, 1) 0.6s both;
	@media (prefers-reduced-motion: reduce) {
		animation: none;
	}
`;

const Actions = styled.div`
	margin-top: 36px;
	display: flex;
	align-items: center;
	gap: 8px;
	flex-wrap: wrap;
	justify-content: center;
	animation: ${fade} 0.7s cubic-bezier(0.215, 0.61, 0.355, 1) 0.7s both;
	@media (prefers-reduced-motion: reduce) {
		animation: none;
	}
`;

export const Primary = styled.a`
	display: inline-flex;
	align-items: center;
	height: 48px;
	padding: 0 24px;
	border-radius: 999px;
	background: #111;
	color: #fff;
	font-size: 16px;
	font-weight: 600;
	text-decoration: none;
	transition: transform 0.15s ease, background 0.15s ease;
	&:hover {
		background: #2a2a2e;
	}
	&:active {
		transform: scale(0.97);
	}
`;

export const Secondary = styled.a`
	display: inline-flex;
	align-items: center;
	gap: 8px;
	height: 48px;
	padding: 0 20px;
	border-radius: 999px;
	color: #111;
	font-size: 16px;
	font-weight: 600;
	text-decoration: none;
	box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.6);
	transition: background 0.15s ease;
	&:hover {
		background: rgba(255, 255, 255, 0.35);
	}
`;
