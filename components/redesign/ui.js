import styled from "styled-components";

// Shared building blocks for the redesigned pages.

export const Section = styled.section`
	padding: 128px 24px;
	scroll-margin-top: 96px;

	@media (max-width: 768px) {
		padding: 88px 20px;
	}
`;

export const Inner = styled.div`
	max-width: 1120px;
	margin: 0 auto;
`;

export const H2 = styled.h2`
	margin: 0;
	max-width: 780px;
	font-size: clamp(32px, 4.2vw, 54px);
	font-weight: 600;
	line-height: 1.08;
	letter-spacing: -0.038em;
	color: #111114;
`;

export const Lead = styled.p`
	margin: 22px 0 0;
	max-width: 640px;
	font-size: clamp(17px, 1.4vw, 19px);
	line-height: 1.6;
	color: #4f4f58;
`;

export const Card = styled.div`
	background: #fff;
	border-radius: 24px;
	box-shadow:
		0 0 0 1px rgba(17, 17, 24, 0.07),
		0 1px 2px rgba(17, 17, 24, 0.04);
`;

export const TextLink = styled.a`
	display: inline-flex;
	align-items: center;
	gap: 6px;
	font-size: 16px;
	font-weight: 600;
	color: #111114;
	text-decoration: none;
	border-bottom: 1px solid rgba(17, 17, 24, 0.2);
	padding-bottom: 2px;
	transition: border-color 0.15s ease, color 0.15s ease;

	&:hover {
		color: #5a33e0;
		border-color: currentColor;
	}
`;

// Static inline chip, same look as the hero chips but without entrance motion.
export const InlineChip = ({ icon, photo, mark, badgeBg, href, children }) => {
	const external = href && href.startsWith("http");
	return (
		<ChipBox
			as={href ? "a" : "span"}
			href={href}
			target={external ? "_blank" : undefined}
			rel={external ? "noopener noreferrer" : undefined}
		>
			<ChipBadge style={{ background: badgeBg || "#fff" }}>
				{(photo || icon) && <img src={photo || icon} alt="" data-icon={icon ? "" : undefined} />}
				{mark}
			</ChipBadge>
			{children}
		</ChipBox>
	);
};

const ChipBox = styled.span`
	display: inline-flex;
	align-items: center;
	gap: 0.26em;
	margin: 0 -0.04em 0 0.06em;
	padding: 0.07em 0.42em 0.07em 0.1em;
	border-radius: 999px;
	background: #fff;
	color: inherit;
	line-height: 1;
	vertical-align: middle;
	transform: translateY(-0.06em);
	text-decoration: none;
	white-space: nowrap;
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

const ChipBadge = styled.span`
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

export const BdMark = () => (
	<svg viewBox="0 0 24 24" aria-hidden="true">
		<rect x="7.5" y="7.5" width="9" height="9" fill="#7e56ff" />
	</svg>
);

// Plain text layout for legal pages.
export const LegalMain = styled.main`
	flex-grow: 1;
	width: 100%;
	max-width: 760px;
	margin: 0 auto;
	padding: 150px 24px 112px;
	color: #34343b;

	h1 {
		margin: 0 0 40px;
		font-size: clamp(36px, 5vw, 54px);
		line-height: 1.05;
		letter-spacing: -0.04em;
		color: #111114;
	}
	h2 {
		margin: 44px 0 12px;
		font-size: 22px;
		letter-spacing: -0.02em;
		color: #111114;
	}
	p {
		margin: 0;
		font-size: 17px;
		line-height: 1.7;
	}
	a {
		color: #111114;
		text-decoration: underline;
		text-decoration-color: rgba(17, 17, 20, 0.25);
		text-underline-offset: 3px;
		transition: text-decoration-color 0.15s ease;
	}
	a:hover {
		text-decoration-color: #111114;
	}
`;
