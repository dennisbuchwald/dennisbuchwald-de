import styled from "styled-components";
import { FaWordpressSimple } from "react-icons/fa";

// Brand chips that sit inline in headings ("Ich bin [Dennis]") and the
// primary pill button, shared by the hero.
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
	transition: box-shadow 0.2s ease;

	&[href]:hover {
		box-shadow:
			0 0 0 1px rgba(126, 86, 255, 0.35),
			0 6px 18px -8px rgba(126, 86, 255, 0.45);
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
