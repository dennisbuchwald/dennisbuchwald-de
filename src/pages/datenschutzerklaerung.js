import Head from "next/head";
import Header2 from "../../components/Header2";
import { LegalMain as Main } from "../../components/redesign/ui";
import Footer from "../../components/Footer";

const Datenschutzerklaerung = () => {
	const Name = "Dennis Buchwald";
	const Email = "hallo@dennisbuchwald.de";

	return (
		<>
			<Head>
				<title>Datenschutzerklärung - Dennis Buchwald</title>
				<meta name="description" content="Datenschutzerklärung von dennisbuchwald.de." />
				<link rel="canonical" href="https://www.dennisbuchwald.de/datenschutzerklaerung" />
				<meta name="robots" content="noindex, follow" />
			</Head>
			<Header2 />
			<Main>
				<h1>Datenschutzerklärung</h1>
				<p>
					Letzte Änderung: 29. Dezember 2026
					<br />
					Verantwortlicher für den Datenschutz: {Name}
					<br />
					Kontaktinformationen: {Email}
					<br />
					Für die Besucher von dennisbuchwald.de verwenden wir keine Cookies und
					erheben keine personenbezogenen Daten.
				</p>
				<h2>Als Besucher der dennisbuchwald.de Webseite</h2>
				<p>
					Es werden keine persönlichen Daten erhoben oder gespeichert. Keine
					Informationen werden an Werbefirmen weitergegeben. Es werden keine
					Informationen über persönliche und verhaltensbezogene Trends gesammelt
					und ausgewertet.
				</p>
				<h2>Externe Dienste und Datenverarbeitung</h2>
				<p>
					Außer den unten genannten YouTube-Videos verwenden wir keine externen
					Dienste, die personenbezogene Daten von Nutzern sammeln und verwenden.
				</p>
				<h2>YouTube-Videos</h2>
				<p>
					Auf unseren Videoseiten kannst du Videos von YouTube abspielen. Anbieter
					ist die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4,
					Irland. Vor dem Klick auf „Abspielen“ besteht keine Verbindung zu YouTube,
					das Vorschaubild liegt auf unserem Server. Erst mit dem Klick wird das
					Video über youtube-nocookie.com geladen. Dabei erhält Google unter anderem
					deine IP-Adresse und kann Daten auf deinem Gerät speichern, auch eine
					Übertragung in die USA ist möglich. Rechtsgrundlage ist deine Einwilligung
					durch den Klick (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Mehr dazu
					in der{" "}
					<a href="https://policies.google.com/privacy?hl=de" target="_blank" rel="noopener noreferrer">
						Datenschutzerklärung von Google
					</a>
					.
				</p>
				<h2>Ihre Datenschutzrechte</h2>
				<p>
					Da wir keine personenbezogenen Daten erheben, sind Ihre
					Datenschutzrechte in diesem Zusammenhang nicht betroffen.
				</p>
			</Main>
			<Footer />
		</>
	);
};

export default Datenschutzerklaerung;
