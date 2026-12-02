import styled, { keyframes } from "styled-components";
import { FaInstagram } from "react-icons/fa";
import BeamsCollision from "./BeamsCollision";
import { Chip, Nowrap, Primary } from "./ChipHero";

const CALENDAR = "https://calendar.app.google/ZeDaDauE5puu3inf6";
const INSTAGRAM = "https://www.instagram.com/dennisbuchwald/";

const RibbonHero = () => {
	return (
	<Hero>
		<BeamsCollision />
		<Content>
			<H1>
				Ich bin <Nowrap><Chip id="dennis" order={0} />.</Nowrap> Ich führe{" "}
				<Chip id="dbw" order={1} /> und <Chip id="bd" order={2} /> in Heilbronn.
			</H1>
			<Lead>
				dbw media baut Websites, die Kunden bringen. buchwald.digital richtet
				kleinen Firmen Mails, Telefon und Dateien ein. Dazu entwickle ich eigene
				Plugins wie Flinkform und spreche auf Konferenzen.
			</Lead>
			<Actions>
				<Primary href={CALENDAR} target="_blank" rel="noopener noreferrer">
					Lass uns reden
				</Primary>
				<Outline href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
					<FaInstagram aria-hidden="true" /> Folg mir auf Instagram
				</Outline>
			</Actions>
		</Content>
	</Hero>
	);
};

export default RibbonHero;

const fade = keyframes`
	from { opacity: 0; transform: translateY(10px); }
	to { opacity: 1; transform: none; }
`;

const Hero = styled.section`
	position: relative;
	isolation: isolate;
	overflow: hidden;
	min-height: min(92svh, 980px);
	display: flex;
	align-items: center;
	padding: 140px 24px 120px;
	text-align: center;
	background: #fbfbfd;

	@media (max-width: 768px) {
		min-height: 92svh;
		padding: 120px 20px 120px;
	}
`;


const Content = styled.div`
	position: relative;
	width: 100%;
	max-width: 1120px;
	margin: 0 auto;
`;

const H1 = styled.h1`
	margin: 0;
	max-width: 860px;
	margin-inline: auto;
	font-weight: 560;
	font-size: clamp(30px, 3.7vw, 54px);
	line-height: 1.3;
	letter-spacing: -0.035em;
	color: #111114;
	text-wrap: balance;
`;

const Lead = styled.p`
	margin: 28px auto 0;
	max-width: 560px;
	font-size: clamp(17px, 1.5vw, 19px);
	line-height: 1.6;
	color: #4f4f58;
	animation: ${fade} 0.7s cubic-bezier(0.215, 0.61, 0.355, 1) 0.45s both;
	@media (prefers-reduced-motion: reduce) {
		animation: none;
	}
`;

const Actions = styled.div`
	margin-top: 36px;
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 8px;
	flex-wrap: wrap;
	animation: ${fade} 0.7s cubic-bezier(0.215, 0.61, 0.355, 1) 0.55s both;
	@media (prefers-reduced-motion: reduce) {
		animation: none;
	}
`;

const Outline = styled.a`
	display: inline-flex;
	align-items: center;
	gap: 8px;
	height: 48px;
	padding: 0 20px;
	border-radius: 999px;
	background: #fff;
	color: #111;
	font-size: 16px;
	font-weight: 600;
	text-decoration: none;
	box-shadow: 0 0 0 1px rgba(17, 17, 20, 0.12), 0 1px 2px rgba(17, 17, 20, 0.06);
	transition: box-shadow 0.15s ease;
	&:hover {
		box-shadow: 0 0 0 1px rgba(17, 17, 20, 0.28), 0 2px 6px rgba(17, 17, 20, 0.08);
	}
`;
