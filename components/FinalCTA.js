import styled from "styled-components";
import { FaInstagram } from "react-icons/fa";

const CALENDAR = "https://calendar.app.google/ZeDaDauE5puu3inf6";
const MAIL = "hallo@dennisbuchwald.de";

const FinalCTA = () => (
	<Section id="kontakt">
		<Inner>
			<Heading>Lass uns reden.</Heading>
			<Sub>
				Du hast ein Projekt, suchst einen Speaker oder willst ein Interview? Buch
				dir einen Termin oder schreib mir eine Mail.
			</Sub>
			<Actions>
				<Primary href={CALENDAR} target="_blank" rel="noopener noreferrer">
					Termin vereinbaren
				</Primary>
				<Secondary href={`mailto:${MAIL}`}>{MAIL}</Secondary>
				<Secondary
					href="https://www.instagram.com/dennisbuchwald/"
					target="_blank"
					rel="noopener noreferrer"
				>
					<FaInstagram aria-hidden="true" /> Instagram
				</Secondary>
			</Actions>
		</Inner>
	</Section>
);

export default FinalCTA;

const Section = styled.section`
	padding: 0 24px 128px;
	scroll-margin-top: 96px;

	@media (max-width: 768px) {
		padding: 0 16px 88px;
	}
`;

const Inner = styled.div`
	position: relative;
	max-width: 1120px;
	margin: 0 auto;
	padding: 88px 64px;
	border-radius: 32px;
	background: #111114;
	color: #fff;
	overflow: hidden;

	/* Brand gradient as a thin accent line only. */
	&::before {
		content: "";
		position: absolute;
		left: 64px;
		right: 64px;
		top: 0;
		height: 2px;
		background: linear-gradient(90deg, #ea2b1f, #ff3c6f, #ff4fdd, #7e56ff, #00b2ff);
	}

	@media (max-width: 768px) {
		padding: 56px 28px;
		border-radius: 24px;

		&::before {
			left: 28px;
			right: 28px;
		}
	}
`;

const Heading = styled.h2`
	margin: 0;
	font-size: clamp(40px, 6vw, 80px);
	font-weight: 600;
	line-height: 1;
	letter-spacing: -0.045em;
	color: #fff;
`;

const Sub = styled.p`
	margin: 24px 0 0;
	max-width: 560px;
	font-size: clamp(17px, 1.5vw, 19px);
	line-height: 1.6;
	color: rgba(255, 255, 255, 0.72);
`;

const Actions = styled.div`
	margin-top: 40px;
	display: flex;
	flex-wrap: wrap;
	gap: 10px;
`;

const base = `
	display: inline-flex;
	align-items: center;
	gap: 8px;
	height: 50px;
	padding: 0 24px;
	border-radius: 999px;
	font-size: 16px;
	font-weight: 600;
	text-decoration: none;
	transition: transform 0.15s ease, background 0.15s ease;

	&:active {
		transform: scale(0.97);
	}
`;

const Primary = styled.a`
	${base}
	background: #fff;
	color: #111114;

	&:hover {
		background: #ececf1;
	}
`;

const Secondary = styled.a`
	${base}
	color: #fff;
	box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.22);

	&:hover {
		background: rgba(255, 255, 255, 0.08);
	}
`;
