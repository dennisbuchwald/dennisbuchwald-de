import styled from "styled-components";
import { FaInstagram } from "react-icons/fa";
import BeamsCollision from "./redesign/BeamsCollision";

const CALENDAR = "https://calendar.app.google/ZeDaDauE5puu3inf6";
const MAIL = "hallo@dennisbuchwald.de";

const FinalCTA = () => (
	<Section id="kontakt">
		<Stage>
			<Panel>
				<BeamsCollision />
					<Heading>Lass uns reden.</Heading>
					<Sub>
						Du hast ein Projekt, suchst einen Speaker oder willst ein Interview?
						Buch dir einen Termin oder schreib mir eine Mail.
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
			</Panel>
		</Stage>
	</Section>
);

export default FinalCTA;

const Section = styled.section`
	padding: 32px 24px 128px;
	scroll-margin-top: 96px;

	@media (max-width: 768px) {
		padding: 16px 16px 88px;
	}
`;

const Stage = styled.div`
	position: relative;
	isolation: isolate;
	max-width: 1120px;
	margin: 0 auto;
`;

// Bookend to the hero: the same falling beams, framed in a card.
const Panel = styled.div`
	position: relative;
	isolation: isolate;
	overflow: hidden;
	padding: 96px 64px;
	border-radius: 32px;
	text-align: center;
	box-shadow: 0 0 0 1px rgba(17, 17, 20, 0.06), 0 24px 64px rgba(47, 48, 55, 0.06);

	@media (max-width: 768px) {
		padding: 48px 24px;
	}
`;

const Heading = styled.h2`
	margin: 0;
	font-size: clamp(40px, 6vw, 80px);
	font-weight: 600;
	line-height: 1;
	letter-spacing: -0.045em;
	color: #111114;
`;

const Sub = styled.p`
	margin: 24px auto 0;
	max-width: 540px;
	font-size: clamp(17px, 1.5vw, 19px);
	line-height: 1.6;
	color: #34343b;
`;

const Actions = styled.div`
	margin-top: 40px;
	display: flex;
	flex-wrap: wrap;
	justify-content: center;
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
	transition: transform 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;

	&:active {
		transform: scale(0.97);
	}
`;

const Primary = styled.a`
	${base}
	background: #111114;
	color: #fff;

	&:hover {
		background: #2a2a2e;
	}
`;

const Secondary = styled.a`
	${base}
	color: #111114;
	background: #fff;
	box-shadow: 0 0 0 1px rgba(17, 17, 20, 0.12), 0 1px 2px rgba(17, 17, 20, 0.06);

	&:hover {
		box-shadow: 0 0 0 1px rgba(17, 17, 20, 0.28), 0 2px 6px rgba(17, 17, 20, 0.08);
	}
`;
