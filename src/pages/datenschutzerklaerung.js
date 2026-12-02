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
					Letzte Änderung: 24. Juni 2023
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
					Wir verwenden keine externen Dienste, die personenbezogene Daten von
					Nutzern sammeln und verwenden.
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
