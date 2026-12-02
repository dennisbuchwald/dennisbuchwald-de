import Head from "next/head";
import Header2 from "../../components/Header2";
import { LegalMain as Main } from "../../components/redesign/ui";
import Footer from "../../components/Footer";

const Impressum = () => (
	<>
		<Head>
			<title>Impressum - Dennis Buchwald</title>
			<meta name="description" content="Impressum von Dennis Buchwald, Heilbronn." />
			<link rel="canonical" href="https://www.dennisbuchwald.de/impressum" />
			<meta name="robots" content="noindex, follow" />
		</Head>
		<Header2 />
		<Main>
			<h1>Impressum</h1>

			<h2>Angaben gemäß § 5 DDG</h2>
			<p>
				Dennis Buchwald
				<br />
				dbw media
				<br />
				Oststraße 12
				<br />
				74072 Heilbronn
			</p>

			<h2>Kontakt</h2>
			<p>
				Telefon: <a href="tel:+4971313859840">+49 7131 3859840</a>
				<br />
				E-Mail: <a href="mailto:hallo@dennisbuchwald.de">hallo@dennisbuchwald.de</a>
			</p>

			<h2>Umsatzsteuer-ID</h2>
			<p>
				Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
				<br />
				DE420957545
			</p>

			<h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
			<p>
				Dennis Buchwald
				<br />
				Oststraße 12
				<br />
				74072 Heilbronn
			</p>

			<h2>Verbraucherstreitbeilegung</h2>
			<p>
				Ich bin nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor
				einer Verbraucherschlichtungsstelle teilzunehmen.
			</p>

			<h2>Weitere Angebote</h2>
			<p>
				Die Angaben gelten auch für meine Profile auf{" "}
				<a href="https://www.instagram.com/dennisbuchwald/" target="_blank" rel="noopener noreferrer">
					Instagram
				</a>
				,{" "}
				<a href="https://www.youtube.com/@dennisbuchwald" target="_blank" rel="noopener noreferrer">
					YouTube
				</a>{" "}
				und{" "}
				<a href="https://www.linkedin.com/in/dennisbuchwald/" target="_blank" rel="noopener noreferrer">
					LinkedIn
				</a>
				. Das Impressum von dbw media findest du auf{" "}
				<a href="https://dbw-media.de/impressum/" target="_blank" rel="noopener noreferrer">
					dbw-media.de
				</a>
				.
			</p>
		</Main>
		<Footer />
	</>
);

export default Impressum;
