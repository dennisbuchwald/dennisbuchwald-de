import { useState } from "react";
import styled from "styled-components";
import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaYoutube, FaLinkedinIn, FaPlay } from "react-icons/fa";
import { apps } from "../appsData";
import { Section, Inner, H2, Lead, Card, TextLink, InlineChip, BdMark } from "./ui";

/* ---------- Über mich ---------- */

export const About = () => (
	<Section id="about">
		<Inner>
			<AboutGrid>
				<Portrait>
					<Image
						src="/redesign/dennis-portrait.webp"
						alt="Dennis Buchwald, Gründer von dbw media und buchwald.digital"
						width={1200}
						height={1499}
						sizes="(max-width: 860px) 100vw, 460px"
						style={{ width: "100%", height: "auto", display: "block" }}
					/>
				</Portrait>
				<div>
					<H2>Mit elf die erste Website. Heute ein eigenes Team.</H2>
					<Body>
						<p>
							Ich bin Dennis Buchwald, Unternehmer aus Heilbronn. Mit elf habe ich
							meine erste Website gebaut. Heute führe ich{" "}
							<InlineChip icon="/redesign/dbw-herz.svg" href="https://dbw-media.de">
								dbw media
							</InlineChip>
							, meine Digitalagentur, und{" "}
							<InlineChip badgeBg="#16131f" mark={<BdMark />} href="https://buchwald.digital/">
								buchwald.digital
							</InlineChip>{" "}
							für alles, was im Büro einfach laufen muss.
						</p>
						<p>
							Mein Anspruch an jedes Projekt: Eine Website ist der beste
							Mitarbeiter im Team. Sie soll Anfragen, Bewerbungen oder Verkäufe
							bringen, nicht nur gut aussehen.
						</p>
						<p>
							Was ich in Kundenprojekten lerne, wird oft zum eigenen Produkt. So
							sind Flinkform, die Immo Suite und e-mail-check.de entstanden.
						</p>
					</Body>
					<Facts>
						<div>
							<dt>Sitz</dt>
							<dd>Heilbronn</dd>
						</div>
						<div>
							<dt>Firmen</dt>
							<dd>dbw media, buchwald.digital</dd>
						</div>
						<div>
							<dt>Eigene Produkte</dt>
							<dd>{apps.length} Apps & Plugins</dd>
						</div>
						<div>
							<dt>Zuletzt auf der Bühne</dt>
							<dd>WordCamp Wien 2026</dd>
						</div>
					</Facts>
				</div>
			</AboutGrid>
		</Inner>
	</Section>
);

const AboutGrid = styled.div`
	display: grid;
	grid-template-columns: minmax(0, 460px) minmax(0, 1fr);
	gap: 72px;
	align-items: center;

	@media (max-width: 860px) {
		grid-template-columns: 1fr;
		gap: 40px;
	}
`;

const Portrait = styled.div`
	border-radius: 28px;
	overflow: hidden;
	background: #f1f1f4;
	box-shadow: 0 0 0 1px rgba(17, 17, 24, 0.06);

	@media (max-width: 860px) {
		max-width: 420px;
	}
`;

const Body = styled.div`
	margin-top: 28px;
	max-width: 600px;

	p {
		margin: 0 0 18px;
		font-size: 18px;
		line-height: 1.65;
		color: #34343b;
	}
`;

const Facts = styled.dl`
	margin: 32px 0 0;
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 20px 32px;
	max-width: 600px;
	padding-top: 28px;
	border-top: 1px solid rgba(17, 17, 24, 0.08);

	dt {
		font-size: 13px;
		color: #6e6e78;
	}
	dd {
		margin: 4px 0 0;
		font-size: 16px;
		font-weight: 600;
		color: #111114;
	}
`;

/* ---------- Firmen ---------- */

const companies = [
	{
		name: "dbw media",
		logo: "/redesign/dbw-logo.png",
		logoW: 900,
		logoH: 384,
		width: 118,
		kind: "Digitalagentur",
		text: "Websites, Landingpages und Shops, die auf ein Ziel einzahlen: Anfragen, Bewerbungen, Verkäufe. Dazu SEO, Google- und Meta-Ads, Spotify Audio Ads und laufende Betreuung.",
		href: "https://dbw-media.de",
		cta: "dbw-media.de",
		extra: { href: "https://dbw-media.de/arbeiten/", label: "Kundenprojekte ansehen" },
	},
	{
		name: "buchwald.digital",
		logo: "/redesign/buchwald-digital-logo.svg",
		logoW: 647,
		logoH: 91,
		width: 200,
		kind: "IT für kleine Firmen",
		text: "Mails, Telefon und Dateien für Firmen mit 1 bis 100 Leuten: Google Workspace, Telefonanlage und Betreuung. Eingerichtet und betreut aus Heilbronn.",
		href: "https://buchwald.digital/",
		cta: "buchwald.digital",
	},
];

export const Firmen = () => (
	<Section id="firmen">
		<Inner>
			<H2>Zwei Firmen, ein Anspruch.</H2>
			<Lead>
				Beide sitzen in Heilbronn, beide führe ich selbst. Die eine macht Websites
				zum besten Mitarbeiter im Team. Die andere kümmert sich um alles, was im
				Büro einfach laufen muss.
			</Lead>
			<CompanyGrid>
				{companies.map((c) => (
					<CompanyCard key={c.name}>
						<LogoBox>
							<Image
								src={c.logo}
								alt={c.name}
								width={c.logoW}
								height={c.logoH}
								unoptimized={c.logo.endsWith(".svg")}
								style={{ width: c.width, height: "auto" }}
							/>
						</LogoBox>
						<Kind>{c.kind}</Kind>
						<CompanyText>{c.text}</CompanyText>
						<CardLinks>
							<TextLink href={c.href} target="_blank" rel="noopener noreferrer">
								{c.cta} ↗
							</TextLink>
							{c.extra && (
								<TextLink href={c.extra.href} target="_blank" rel="noopener noreferrer">
									{c.extra.label} ↗
								</TextLink>
							)}
						</CardLinks>
					</CompanyCard>
				))}
			</CompanyGrid>
		</Inner>
	</Section>
);

const CompanyGrid = styled.div`
	margin-top: 56px;
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 20px;

	@media (max-width: 860px) {
		grid-template-columns: 1fr;
	}
`;

const CompanyCard = styled(Card)`
	padding: 40px;
	display: flex;
	flex-direction: column;

	@media (max-width: 600px) {
		padding: 28px;
	}
`;

const LogoBox = styled.div`
	height: 56px;
	display: flex;
	align-items: center;
`;

const Kind = styled.p`
	margin: 28px 0 0;
	font-size: 22px;
	font-weight: 600;
	letter-spacing: -0.02em;
	color: #111114;
`;

const CompanyText = styled.p`
	margin: 10px 0 28px;
	font-size: 17px;
	line-height: 1.6;
	color: #4f4f58;
`;

const CardLinks = styled.div`
	margin-top: auto;
	display: flex;
	flex-wrap: wrap;
	gap: 12px 28px;
`;

/* ---------- Projekte ---------- */

const metaLine = (app) => (app.badges || []).join(" · ");

export const Projekte = () => (
	<Section id="projekte">
		<Inner>
			<span id="apps" />
			<H2>Eigene Produkte statt nur Projekte.</H2>
			<Lead>
				Aus echten Kundenproblemen entstanden und zu eigenen Produkten gereift:
				Plugins und Tools, die wir selbst jeden Tag einsetzen.
			</Lead>
			<AppGrid>
				{apps.map((app) => {
					const external = app.detailPage.startsWith("http");
					return (
						<AppCard
							key={app.slug}
							as={external ? "a" : Link}
							href={app.detailPage}
							target={external ? "_blank" : undefined}
							rel={external ? "noopener noreferrer" : undefined}
						>
							<AppIcon src={app.icon} alt="" width={52} height={52} />
							<AppName>{app.name}</AppName>
							<AppTagline>{app.tagline}</AppTagline>
							<AppMeta>{metaLine(app)}</AppMeta>
						</AppCard>
					);
				})}
			</AppGrid>
			<WorkRow>
				<p>
					Dazu kommen die Kundenwebsites von dbw media, vom Handwerksbetrieb
					bis zum Immobilienmakler.
				</p>
				<TextLink href="https://dbw-media.de/arbeiten/" target="_blank" rel="noopener noreferrer">
					Arbeiten von dbw media ↗
				</TextLink>
				<TextLink as={Link} href="/apps">
					Alle Apps & Plugins →
				</TextLink>
			</WorkRow>
		</Inner>
	</Section>
);

const AppGrid = styled.div`
	margin-top: 56px;
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 20px;

	@media (max-width: 960px) {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
	@media (max-width: 600px) {
		grid-template-columns: 1fr;
	}
`;

const AppCard = styled(Card)`
	display: flex;
	flex-direction: column;
	padding: 28px;
	text-decoration: none;
	color: inherit;
	transition: box-shadow 0.2s ease;

	&:hover {
		box-shadow:
			0 0 0 1px rgba(126, 86, 255, 0.3),
			0 14px 34px -18px rgba(60, 30, 140, 0.35);
	}
`;

const AppIcon = styled.img`
	width: 52px;
	height: 52px;
	border-radius: 14px;
`;

const AppName = styled.h3`
	margin: 22px 0 0;
	font-size: 19px;
	font-weight: 600;
	letter-spacing: -0.02em;
	color: #111114;
`;

const AppTagline = styled.p`
	margin: 8px 0 20px;
	font-size: 16px;
	line-height: 1.55;
	color: #4f4f58;
`;

const AppMeta = styled.p`
	margin: auto 0 0;
	font-size: 13px;
	color: #6e6e78;
`;

const WorkRow = styled.div`
	margin-top: 40px;
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 16px 32px;

	p {
		margin: 0;
		flex: 1 1 340px;
		font-size: 17px;
		line-height: 1.6;
		color: #4f4f58;
	}
`;

/* ---------- Bühne & Presse ---------- */

const TALK_URL =
	"https://wordpress.tv/2026/04/27/schluss-mit-was-kostet-eine-website-so-machst-du-dich-als-dienstleister-unvergleichlich/";

const presse = [
	{
		medium: "Heilbronner Stimme",
		datum: "13. August 2026",
		datetime: "2026-08-13",
		titel:
			"1000-Euro-Bußgelddrohung im Begrüßungsbrief: Heilbronn reagiert auf Kritik eines Gründers",
		url: "https://www.stimme.de/heilbronn/stadt-heilbronn/unternehmer-gruender-brief-rathaus-kritik-tiktok-buerokratie-bussgeld-drohung-muell-reaktion-aenderung-geplant-begruessung-art-5203986",
	},
	{
		medium: "Heilbronner Stimme",
		datum: "12. August 2026",
		datetime: "2026-08-12",
		titel:
			"Gründer kritisiert Brief von Stadt Heilbronn: „Direkt Drohung mit 1000 Euro Bußgeld“",
		url: "https://www.stimme.de/heilbronn/stadt-heilbronn/buerokratie-wahnsinn-gruender-jungunternehmer-bussgeld-drohung-1000-euro-muellgebuehr-auswandern-aerger-rathaus-brief-art-5203624",
	},
];

export const KURZPROFIL =
	"Dennis Buchwald ist Unternehmer aus Heilbronn. Er gründete die Digitalagentur dbw media und buchwald.digital, die kleinen Firmen Mails, Telefon und Dateien einrichtet und betreut. Er entwickelt eigene WordPress-Plugins wie Flinkform und spricht auf Konferenzen wie dem WordCamp Wien 2026 darüber, wie Websites Kunden gewinnen.";

export const BuehnePresse = () => {
	const [copied, setCopied] = useState(false);
	const copy = async () => {
		try {
			await navigator.clipboard.writeText(KURZPROFIL);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			setCopied(false);
		}
	};

	return (
		<Section id="presse">
			<Inner>
				<H2>Auf der Bühne und in der Zeitung.</H2>
				<Lead>
					Ich rede gern darüber, was ich im Agenturalltag lerne: auf Konferenzen,
					in Interviews und manchmal auch, wenn mich etwas ärgert.
				</Lead>

				<TalkCard id="speaking">
					<TalkImage>
						<Image
							src="/wcvie-2026-dennis-buchwald-schluss-mit-was-kostet-eine-website-so-machst-du-dich-als-dienst.jpg"
							alt="Dennis Buchwald als Speaker beim WordCamp Wien 2026"
							fill
							sizes="(max-width: 860px) 100vw, 480px"
							style={{ objectFit: "cover" }}
						/>
					</TalkImage>
					<TalkBody>
						<Small>WordCamp Wien · 11. April 2026</Small>
						<TalkTitle>
							Schluss mit „Was kostet eine Website?“ So machst du dich als
							Dienstleister unvergleichlich.
						</TalkTitle>
						<TalkText>
							Mein Weg vom klassischen Web-Dienstleister zum Lösungsanbieter, den
							niemand mehr über den Preis vergleicht.
						</TalkText>
						<CardLinks>
							<TextLink href={TALK_URL} target="_blank" rel="noopener noreferrer">
								<FaPlay aria-hidden="true" size={11} /> Talk auf WordPress.tv ↗
							</TextLink>
							<TextLink href="/#kontakt">Als Speaker anfragen</TextLink>
						</CardLinks>
					</TalkBody>
				</TalkCard>

				<PressGrid>
					<PressList>
						{presse.map((a) => (
							<li key={a.url}>
								<PressItem href={a.url} target="_blank" rel="noopener noreferrer">
									<Small>
										{a.medium} · <time dateTime={a.datetime}>{a.datum}</time>
									</Small>
									<PressTitle>{a.titel}</PressTitle>
									<PressMore>Artikel lesen ↗</PressMore>
								</PressItem>
							</li>
						))}
					</PressList>

					<KitCard>
						<KitTitle>Für Redaktionen und Veranstalter</KitTitle>
						<KitText>{KURZPROFIL}</KitText>
						<KitActions>
							<KitButton type="button" onClick={copy}>
								{copied ? "Kopiert" : "Kurzprofil kopieren"}
							</KitButton>
							<TextLink href="/presse/dennis-buchwald-pressefoto.jpg" download>
								Pressefoto laden
							</TextLink>
						</KitActions>
						<span aria-live="polite" className="sr-only">
							{copied ? "Kurzprofil kopiert" : ""}
						</span>
					</KitCard>
				</PressGrid>
			</Inner>
		</Section>
	);
};

const Small = styled.p`
	margin: 0;
	font-size: 14px;
	color: #6e6e78;
`;

const TalkCard = styled(Card)`
	margin-top: 56px;
	display: grid;
	grid-template-columns: minmax(0, 480px) minmax(0, 1fr);
	overflow: hidden;
	scroll-margin-top: 96px;

	@media (max-width: 860px) {
		grid-template-columns: 1fr;
	}
`;

const TalkImage = styled.div`
	position: relative;
	min-height: 340px;
	background: #ececf1;

	@media (max-width: 860px) {
		aspect-ratio: 4 / 3;
		min-height: 0;
	}
`;

const TalkBody = styled.div`
	padding: 44px;
	display: flex;
	flex-direction: column;

	@media (max-width: 600px) {
		padding: 28px;
	}
`;

const TalkTitle = styled.h3`
	margin: 12px 0 0;
	font-size: clamp(22px, 2.2vw, 28px);
	font-weight: 600;
	line-height: 1.25;
	letter-spacing: -0.025em;
	color: #111114;
`;

const TalkText = styled.p`
	margin: 14px 0 28px;
	font-size: 17px;
	line-height: 1.6;
	color: #4f4f58;
`;

const PressGrid = styled.div`
	margin-top: 20px;
	display: grid;
	grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
	gap: 20px;

	@media (max-width: 860px) {
		grid-template-columns: 1fr;
	}
`;

const PressList = styled.ul`
	list-style: none;
	margin: 0;
	padding: 0;
	display: grid;
	gap: 20px;
`;

const PressItem = styled.a`
	display: block;
	height: 100%;
	padding: 28px 32px;
	border-radius: 24px;
	background: #fff;
	text-decoration: none;
	box-shadow:
		0 0 0 1px rgba(17, 17, 24, 0.07),
		0 1px 2px rgba(17, 17, 24, 0.04);
	transition: box-shadow 0.2s ease;

	&:hover {
		box-shadow:
			0 0 0 1px rgba(126, 86, 255, 0.3),
			0 14px 34px -18px rgba(60, 30, 140, 0.35);
	}
`;

const PressTitle = styled.h3`
	margin: 10px 0 14px;
	font-size: 19px;
	font-weight: 600;
	line-height: 1.35;
	letter-spacing: -0.015em;
	color: #111114;
`;

const PressMore = styled.span`
	font-size: 15px;
	font-weight: 600;
	color: #5a33e0;
`;

const KitCard = styled(Card)`
	padding: 32px;
	background: #f4f3f8;
	box-shadow: none;
	display: flex;
	flex-direction: column;
`;

const KitTitle = styled.h3`
	margin: 0;
	font-size: 19px;
	font-weight: 600;
	letter-spacing: -0.015em;
	color: #111114;
`;

const KitText = styled.p`
	margin: 12px 0 24px;
	font-size: 16px;
	line-height: 1.6;
	color: #34343b;
`;

const KitActions = styled.div`
	margin-top: auto;
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 12px 24px;
`;

const KitButton = styled.button`
	height: 44px;
	min-width: 190px;
	padding: 0 20px;
	border: 0;
	border-radius: 999px;
	background: #111114;
	color: #fff;
	font: 600 15px "Inter", "Inter Fallback", sans-serif;
	cursor: pointer;
	transition: transform 0.15s ease, background 0.15s ease;

	&:hover {
		background: #2a2a2e;
	}
	&:active {
		transform: scale(0.97);
	}
`;

/* ---------- Aktuell ---------- */

const videos = [
	{
		title: "Die größten Fehler beim WordPress-Setup",
		link: "https://www.youtube.com/watch?v=XFSnKks2C2s",
		thumbnail: "https://img.youtube.com/vi/XFSnKks2C2s/maxresdefault.jpg",
	},
	{
		title: "5 Tipps für eine schnellere WordPress Website",
		link: "https://www.youtube.com/watch?v=t2APS6l_RzY",
		thumbnail: "https://img.youtube.com/vi/t2APS6l_RzY/maxresdefault.jpg",
	},
	{
		title: "Selbstexperiment: Eine Website im Darkweb",
		link: "https://www.youtube.com/watch?v=0dOk40juT-Q",
		thumbnail: "/YT/Darkweb_Website.png",
	},
	{
		title: "Pokémon Rote Edition von AliExpress",
		link: "https://www.youtube.com/watch?v=wvlB20Naaqs",
		thumbnail: "/YT/Pokemon_Aliexpress.png",
	},
];

const socials = [
	{ label: "Instagram", sub: "@dennisbuchwald", href: "https://www.instagram.com/dennisbuchwald/", icon: <FaInstagram /> },
	{ label: "YouTube", sub: "@dennisbuchwald", href: "https://www.youtube.com/@dennisbuchwald", icon: <FaYoutube /> },
	{ label: "LinkedIn", sub: "Dennis Buchwald", href: "https://www.linkedin.com/in/dennisbuchwald/", icon: <FaLinkedinIn /> },
];

export const Aktuell = () => (
	<Section id="aktuell">
		<Inner>
			<span id="youtube" />
			<H2>Was mich gerade beschäftigt.</H2>
			<Lead>
				Auf Instagram zeige ich den Alltag als Unternehmer. Auf YouTube gibt es
				WordPress-Wissen und das eine oder andere Selbstexperiment.
			</Lead>
			<SocialRow>
				{socials.map((s) => (
					<SocialLink key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
						<SocialIcon aria-hidden="true">{s.icon}</SocialIcon>
						<span>
							<strong>{s.label}</strong>
							<em>{s.sub}</em>
						</span>
					</SocialLink>
				))}
			</SocialRow>
			<VideoGrid>
				{videos.map((v) => (
					<VideoCard key={v.link} href={v.link} target="_blank" rel="noopener noreferrer">
						<Thumb>
							<Image
								src={v.thumbnail}
								alt=""
								fill
								sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 270px"
								style={{ objectFit: "cover" }}
							/>
						</Thumb>
						<VideoTitle>{v.title}</VideoTitle>
					</VideoCard>
				))}
			</VideoGrid>
		</Inner>
	</Section>
);

const SocialRow = styled.div`
	margin-top: 40px;
	display: flex;
	flex-wrap: wrap;
	gap: 12px;
`;

const SocialLink = styled.a`
	display: inline-flex;
	align-items: center;
	gap: 12px;
	padding: 10px 20px 10px 10px;
	border-radius: 999px;
	background: #fff;
	text-decoration: none;
	color: #111114;
	box-shadow: 0 0 0 1px rgba(17, 17, 24, 0.08);
	transition: box-shadow 0.2s ease;

	&:hover {
		box-shadow: 0 0 0 1px rgba(126, 86, 255, 0.4);
	}

	strong {
		display: block;
		font-size: 15px;
		font-weight: 600;
	}
	em {
		display: block;
		font-style: normal;
		font-size: 13px;
		color: #6e6e78;
	}
`;

const SocialIcon = styled.span`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 40px;
	height: 40px;
	border-radius: 50%;
	background: #111114;
	color: #fff;
	font-size: 17px;
`;

const VideoGrid = styled.div`
	margin-top: 32px;
	display: grid;
	grid-template-columns: repeat(4, minmax(0, 1fr));
	gap: 20px;

	@media (max-width: 960px) {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
	@media (max-width: 520px) {
		grid-template-columns: 1fr;
	}
`;

const VideoCard = styled.a`
	text-decoration: none;
	color: inherit;

	&:hover img {
		transform: scale(1.02);
	}
`;

const Thumb = styled.div`
	position: relative;
	aspect-ratio: 16 / 9;
	border-radius: 18px;
	overflow: hidden;
	background: #ececf1;
	box-shadow: 0 0 0 1px rgba(17, 17, 24, 0.06);

	img {
		transition: transform 0.3s ease;
	}
`;

const VideoTitle = styled.h3`
	margin: 14px 0 0;
	font-size: 16px;
	font-weight: 600;
	line-height: 1.4;
	letter-spacing: -0.01em;
	color: #111114;
`;
