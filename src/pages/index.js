import styled from "styled-components";
import Head from "next/head";
import GlassNav from "../../components/redesign/GlassNav";
import RibbonHero from "../../components/redesign/RibbonHero";
import {
	About,
	Firmen,
	Projekte,
	BuehnePresse,
	Aktuell,
} from "../../components/redesign/HomeSections";
import FinalCTA from "../../components/FinalCTA";
import Footer from "../../components/Footer";
import { getVideos, toCard } from "../../lib/videos";

export const getStaticProps = () => ({
	props: { videos: getVideos().slice(0, 4).map(toCard) },
});

const Home = ({ videos }) => {
	return (
		<div id="top">
			<Head>
				<title>
					Dennis Buchwald - Unternehmer, Gründer von dbw media & buchwald.digital
				</title>
				<meta
					name="description"
					content="Dennis Buchwald ist Unternehmer aus Heilbronn: Gründer der Digitalagentur dbw media und von buchwald.digital, Entwickler von Flinkform und Speaker beim WordCamp Wien 2026. Projekte, Presse und Kontakt."
				/>
				<link rel="canonical" href="https://www.dennisbuchwald.de" />
				<meta
					property="og:title"
					content="Dennis Buchwald - Unternehmer, Gründer von dbw media & buchwald.digital"
				/>
				<meta
					property="og:description"
					content="Unternehmer aus Heilbronn. Gründer von dbw media und buchwald.digital, Entwickler von Flinkform, Speaker beim WordCamp Wien 2026."
				/>
				<meta property="og:url" content="https://www.dennisbuchwald.de" />
				<meta
					name="twitter:title"
					content="Dennis Buchwald - Unternehmer, Gründer von dbw media & buchwald.digital"
				/>
				<meta
					name="twitter:description"
					content="Unternehmer aus Heilbronn. Gründer von dbw media und buchwald.digital, Entwickler von Flinkform, Speaker beim WordCamp Wien 2026."
				/>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify([
							{
								"@context": "https://schema.org",
								"@type": "Person",
								"@id": "https://www.dennisbuchwald.de/#person",
								name: "Dennis Buchwald",
								givenName: "Dennis",
								familyName: "Buchwald",
								url: "https://www.dennisbuchwald.de",
								image: "https://www.dennisbuchwald.de/presse/dennis-buchwald-pressefoto.jpg",
								description:
									"Dennis Buchwald ist Unternehmer aus Heilbronn. Er gründete die Digitalagentur dbw media und buchwald.digital, entwickelt eigene WordPress-Plugins wie Flinkform und spricht auf Konferenzen wie dem WordCamp Wien 2026.",
								jobTitle: [
									"Unternehmer",
									"Gründer",
									"Webentwickler",
									"Speaker",
								],
								knowsAbout: [
									"WordPress",
									"Webdesign",
									"Suchmaschinenoptimierung",
									"Online-Marketing",
									"Google Workspace",
									"Plugin-Entwicklung",
								],
								worksFor: {
									"@type": "Organization",
									"@id": "https://dbw-media.de/#organization",
									name: "dbw media",
									url: "https://dbw-media.de",
									founder: { "@id": "https://www.dennisbuchwald.de/#person" },
									address: {
										"@type": "PostalAddress",
										addressLocality: "Heilbronn",
										addressCountry: "DE",
									},
									brand: {
										"@type": "Brand",
										name: "buchwald.digital",
										url: "https://buchwald.digital",
									},
								},
								address: {
									"@type": "PostalAddress",
									addressLocality: "Heilbronn",
									addressCountry: "DE",
								},
								sameAs: [
									"https://dbw-media.de",
									"https://buchwald.digital/",
									"https://github.com/dennisbuchwald",
									"https://www.linkedin.com/in/dennisbuchwald/",
									"https://www.youtube.com/@dennisbuchwald",
									"https://www.instagram.com/dennisbuchwald/",
								],
								subjectOf: [
									{
										"@type": "NewsArticle",
										headline:
											"1000-Euro-Bu\u00dfgelddrohung im Begr\u00fc\u00dfungsbrief: Heilbronn reagiert auf Kritik eines Gr\u00fcnders",
										datePublished: "2026-08-13T09:43:00+02:00",
										author: {
											"@type": "Person",
											name: "Vanessa Lutz",
										},
										publisher: {
											"@type": "NewsMediaOrganization",
											name: "Heilbronner Stimme",
											url: "https://www.stimme.de",
										},
										url: "https://www.stimme.de/heilbronn/stadt-heilbronn/unternehmer-gruender-brief-rathaus-kritik-tiktok-buerokratie-bussgeld-drohung-muell-reaktion-aenderung-geplant-begruessung-art-5203986",
										isAccessibleForFree: false,
									},
									{
										"@type": "NewsArticle",
										headline:
											"Gr\u00fcnder kritisiert Brief von Stadt Heilbronn: \u201eDirekt Drohung mit 1000 Euro Bu\u00dfgeld\u201c",
										datePublished: "2026-08-12T11:40:00+02:00",
										author: {
											"@type": "Person",
											name: "Vanessa Lutz",
										},
										publisher: {
											"@type": "NewsMediaOrganization",
											name: "Heilbronner Stimme",
											url: "https://www.stimme.de",
										},
										url: "https://www.stimme.de/heilbronn/stadt-heilbronn/buerokratie-wahnsinn-gruender-jungunternehmer-bussgeld-drohung-1000-euro-muellgebuehr-auswandern-aerger-rathaus-brief-art-5203624",
										isAccessibleForFree: false,
									},
								],
							},
							{
								"@context": "https://schema.org",
								"@type": "Event",
								name: "Schluss mit Was kostet eine Website? - WordCamp Wien 2026",
								startDate: "2026-04-11T12:00:00+02:00",
								location: {
									"@type": "Place",
									name: "WordCamp Vienna 2026",
									address: {
										"@type": "PostalAddress",
										addressLocality: "Wien",
										addressCountry: "AT",
									},
								},
								organizer: {
									"@type": "Organization",
									name: "WordCamp Vienna",
									url: "https://vienna.wordcamp.org/2026/",
								},
								performer: {
									"@type": "Person",
									name: "Dennis Buchwald",
									url: "https://www.dennisbuchwald.de",
								},
								url: "https://vienna.wordcamp.org/2026/",
								recordedIn: {
									"@type": "VideoObject",
									name: "Schluss mit Was kostet eine Website? - So machst du dich als Dienstleister unvergleichlich",
									url: "https://wordpress.tv/2026/04/27/schluss-mit-was-kostet-eine-website-so-machst-du-dich-als-dienstleister-unvergleichlich/",
								},
								eventStatus: "https://schema.org/EventScheduled",
								eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
							},
						]),
					}}
				/>
			</Head>
			<GlassNav />
			<Main>
				<RibbonHero />
				<About />
				<Firmen />
				<Projekte />
				<BuehnePresse />
				<Aktuell videos={videos} />
				<FinalCTA />
			</Main>
			<Footer />
		</div>
	);
};

export default Home;

const Main = styled.main`
	flex-grow: 1;
`;
