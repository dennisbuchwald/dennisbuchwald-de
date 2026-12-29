import styled from "styled-components";
import Head from "next/head";
import GlassNav from "../../../components/redesign/GlassNav";
import Footer from "../../../components/Footer";
import { Inner, Lead, TextLink } from "../../../components/redesign/ui";
import { FeaturedVideo, VideoGrid } from "../../../components/videos/VideoCards";
import { SITE_URL, SUBSCRIBE_URL, thumb } from "../../../components/videos/format";
import { getVideos, toCard } from "../../../lib/videos";

const TITLE = "YouTube-Kanal von Dennis Buchwald: Selbstständigkeit und ADHS";
const DESCRIPTION =
	"Alle YouTube-Videos von Dennis Buchwald zum Ansehen und Nachlesen: Alltag als Unternehmer mit ADHS, Selbstexperimente und WordPress. Jeden Sonntag neu.";
const URL = `${SITE_URL}/videos`;

export const getStaticProps = () => ({ props: { videos: getVideos().map(toCard) } });

const Videos = ({ videos }) => {
	const [latest, ...rest] = videos;
	const schema = {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		name: TITLE,
		url: URL,
		author: { "@id": `${SITE_URL}/#person` },
		mainEntity: {
			"@type": "ItemList",
			itemListElement: videos.map((v, i) => ({
				"@type": "ListItem",
				position: i + 1,
				name: v.title,
				url: `${URL}/${v.slug}`,
			})),
		},
	};

	return (
		<div id="top">
			<Head>
				<title>{TITLE}</title>
				<meta name="description" content={DESCRIPTION} />
				<link rel="canonical" href={URL} />
				<meta property="og:title" content={TITLE} />
				<meta property="og:description" content={DESCRIPTION} />
				<meta property="og:url" content={URL} />
				<meta key="og:image" property="og:image" content={`${SITE_URL}${thumb(latest.slug)}`} />
				<meta key="og:image:width" property="og:image:width" content="1280" />
				<meta key="og:image:height" property="og:image:height" content="720" />
				<meta key="og:image:alt" property="og:image:alt" content={latest.title} />
				<meta key="twitter:image" name="twitter:image" content={`${SITE_URL}${thumb(latest.slug)}`} />
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
				/>
			</Head>
			<GlassNav />
			<Main>
				<Inner>
					<H1>Mein YouTube-Kanal</H1>
					<Lead>
						Jeden Sonntag ein neues Video über Selbstständigkeit, ADHS im Alltag und
						meine Sidequests. Hier kannst du alle ansehen und das Wichtigste nachlesen.
					</Lead>
					<Subscribe>
						<TextLink href={SUBSCRIBE_URL} target="_blank" rel="noopener noreferrer">
							Kanal auf YouTube abonnieren ↗
						</TextLink>
					</Subscribe>
					<FeaturedVideo video={latest} as="h2" priority />
					<VideoGrid videos={rest} as="h2" />
				</Inner>
			</Main>
			<Footer />
		</div>
	);
};

export default Videos;

const Main = styled.main`
	padding: 160px 24px 128px;

	@media (max-width: 768px) {
		padding: 120px 20px 88px;
	}
`;

const H1 = styled.h1`
	margin: 0;
	font-size: clamp(40px, 6vw, 72px);
	line-height: 1.02;
	letter-spacing: -0.045em;
	color: #111114;
`;

const Subscribe = styled.p`
	margin: 28px 0 56px;
`;
