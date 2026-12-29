import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import GlassNav from "../../../components/redesign/GlassNav";
import Footer from "../../../components/Footer";
import { Card, Inner, TextLink } from "../../../components/redesign/ui";
import VideoPlayer from "../../../components/videos/VideoPlayer";
import { VideoGrid } from "../../../components/videos/VideoCards";
import {
	SITE_URL,
	SUBSCRIBE_URL,
	formatDate,
	formatTime,
	isoDuration,
	thumb,
} from "../../../components/videos/format";
import { getVideos, toCard } from "../../../lib/videos";

export const getStaticPaths = () => ({
	paths: getVideos().map(({ slug }) => ({ params: { slug } })),
	fallback: false,
});

export const getStaticProps = ({ params }) => {
	const videos = getVideos();
	const video = videos.find((v) => v.slug === params.slug);
	const others = videos.filter((v) => v.slug !== video.slug);
	// Same topic first, then the newest ones
	const more = [
		...others.filter((v) => v.topic === video.topic),
		...others.filter((v) => v.topic !== video.topic),
	]
		.slice(0, 3)
		.map(toCard);
	return { props: { video, more } };
};

// Supports [label](url) links inside the JSON texts.
const RichText = ({ children }) =>
	children.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
		const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
		if (!match) return part;
		const [, label, href] = match;
		return href.startsWith("http") ? (
			<a key={i} href={href} target="_blank" rel="noopener noreferrer">
				{label}
			</a>
		) : (
			<Link key={i} href={href}>
				{label}
			</Link>
		);
	});

const buildSchema = (video, url) => {
	const image = `${SITE_URL}${thumb(video.slug)}`;
	return [
		{
			"@context": "https://schema.org",
			"@type": "VideoObject",
			"@id": `${url}#video`,
			name: video.title,
			description: video.metaDescription,
			thumbnailUrl: [image],
			uploadDate: `${video.published}T12:00:00+01:00`,
			duration: isoDuration(video.duration),
			embedUrl: `https://www.youtube.com/embed/${video.youtubeId}`,
			sameAs: `https://www.youtube.com/watch?v=${video.youtubeId}`,
			url,
			inLanguage: "de",
			author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Dennis Buchwald", url: SITE_URL },
			hasPart: video.chapters.map(([start, name], i) => ({
				"@type": "Clip",
				name,
				startOffset: start,
				endOffset: video.chapters[i + 1]?.[0] ?? video.duration,
				url: `${url}?t=${start}`,
			})),
		},
		{
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [
				{ "@type": "ListItem", position: 1, name: "Start", item: SITE_URL },
				{ "@type": "ListItem", position: 2, name: "YouTube", item: `${SITE_URL}/videos` },
				{ "@type": "ListItem", position: 3, name: video.title, item: url },
			],
		},
	];
};

const VideoPage = ({ video, more }) => {
	const url = `${SITE_URL}/videos/${video.slug}`;
	const image = `${SITE_URL}${thumb(video.slug)}`;
	const title = video.metaTitle;
	const [play, setPlay] = useState(null); // { start, id } once the visitor pressed play
	const playerRef = useRef(null);
	const { query, isReady } = useRouter();

	// Coming from another video page keeps this component mounted
	useEffect(() => setPlay(null), [video.slug]);

	// Deep link from a Google key moment, e.g. ?t=122. Sets where play starts, YouTube still waits for the click.
	const linked = isReady ? Number.parseInt(query.t, 10) : NaN;
	const linkedStart = linked > 0 && linked < video.duration ? linked : 0;

	const seek = (seconds) => {
		setPlay((prev) => ({ start: seconds, id: (prev?.id ?? 0) + 1 }));
		const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		playerRef.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
	};

	return (
		<div id="top">
			<Head>
				<title>{title}</title>
				<meta name="description" content={video.metaDescription} />
				<link rel="canonical" href={url} />
				<meta key="og:type" property="og:type" content="video.other" />
				<meta property="og:title" content={video.title} />
				<meta property="og:description" content={video.metaDescription} />
				<meta property="og:url" content={url} />
				<meta key="og:image" property="og:image" content={image} />
				<meta key="og:image:width" property="og:image:width" content="1280" />
				<meta key="og:image:height" property="og:image:height" content="720" />
				<meta key="og:image:alt" property="og:image:alt" content={video.title} />
				<meta name="twitter:title" content={video.title} />
				<meta name="twitter:description" content={video.metaDescription} />
				<meta key="twitter:image" name="twitter:image" content={image} />
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSchema(video, url)) }}
				/>
			</Head>
			<GlassNav />
			<Main>
				<Inner>
					<Crumb href="/videos">← Mein YouTube-Kanal</Crumb>
					<H1>{video.title}</H1>
					<Meta>
						{video.topic} · <time dateTime={video.published}>{formatDate(video.published)}</time> ·{" "}
						{formatTime(video.duration)} Minuten
					</Meta>
					<PlayerAnchor ref={playerRef}>
						<VideoPlayer
							video={video}
							play={play}
							onPlay={() => setPlay({ start: linkedStart, id: 0 })}
						/>
					</PlayerAnchor>

					<Columns>
						<Article>
							<Tldr aria-labelledby="tldr">
								<h2 id="tldr">TL;DR</h2>
								<ul>
									{video.tldr.map((item) => (
										<li key={item}>{item}</li>
									))}
								</ul>
							</Tldr>
							{video.intro.map((p) => (
								<Intro key={p}>
									<RichText>{p}</RichText>
								</Intro>
							))}
							{video.sections.map((s) => (
								<section key={s.heading}>
									<h2>{s.heading}</h2>
									{s.text.map((p) => (
										<p key={p}>
											<RichText>{p}</RichText>
										</p>
									))}
									{s.list && (
										<ul>
											{s.list.map((item) => (
												<li key={item}>
													<RichText>{item}</RichText>
												</li>
											))}
										</ul>
									)}
								</section>
							))}
							<TextLink href={SUBSCRIBE_URL} target="_blank" rel="noopener noreferrer">
								Kanal auf YouTube abonnieren ↗
							</TextLink>
						</Article>

						<Chapters as="nav" aria-labelledby="chapters">
							<h2 id="chapters">Kapitel</h2>
							<ol>
								{video.chapters.map(([seconds, name]) => (
									<li key={seconds}>
										<button type="button" onClick={() => seek(seconds)}>
											<span>{formatTime(seconds)}</span>
											{name}
										</button>
									</li>
								))}
							</ol>
						</Chapters>
					</Columns>

					<MoreTitle>Weitere Videos</MoreTitle>
					<VideoGrid videos={more} />
				</Inner>
			</Main>
			<Footer />
		</div>
	);
};

export default VideoPage;

const Main = styled.main`
	padding: 140px 24px 128px;

	@media (max-width: 768px) {
		padding: 112px 20px 88px;
	}
`;

const Crumb = styled(Link)`
	font-size: 15px;
	color: #4f4f58;
	text-decoration: none;

	&:hover {
		color: #5a33e0;
	}
`;

const H1 = styled.h1`
	margin: 20px 0 0;
	max-width: 900px;
	font-size: clamp(32px, 4.6vw, 56px);
	line-height: 1.07;
	letter-spacing: -0.04em;
	color: #111114;
`;

const Meta = styled.p`
	margin: 18px 0 0;
	font-size: 16px;
	color: #6e6e78;
`;

const PlayerAnchor = styled.div`
	margin-top: 36px;
	scroll-margin-top: 96px;
`;

const Columns = styled.div`
	margin-top: 64px;
	display: grid;
	grid-template-columns: minmax(0, 1fr) 340px;
	gap: 72px;
	align-items: start;

	@media (max-width: 960px) {
		grid-template-columns: 1fr;
		gap: 40px;
	}
`;

const Article = styled.article`
	max-width: 680px;

	h2 {
		margin: 48px 0 14px;
		font-size: clamp(22px, 2.2vw, 27px);
		line-height: 1.25;
		letter-spacing: -0.025em;
		color: #111114;
	}
	p,
	li {
		font-size: 18px;
		line-height: 1.65;
		color: #34343b;
	}
	p {
		margin: 0 0 16px;
	}
	ul {
		margin: 0;
		padding-left: 22px;
		display: grid;
		gap: 8px;
	}
	p a,
	li a {
		color: #5a33e0;
		text-underline-offset: 3px;
	}
	> a {
		margin-top: 48px;
	}
`;

const Tldr = styled.section`
	margin-bottom: 40px;
	padding: 26px 30px 28px;
	border-radius: 24px;
	background: #f4f3f8;

	&& h2 {
		margin: 0 0 12px;
		font-size: 20px;
	}

	@media (max-width: 600px) {
		padding: 22px 20px 24px;
	}
`;

const Intro = styled.p`
	&& {
		font-size: clamp(19px, 1.7vw, 22px);
		line-height: 1.55;
		color: #111114;
	}
`;

const Chapters = styled(Card)`
	position: sticky;
	top: 100px;
	padding: 24px 14px 14px;

	h2 {
		margin: 0 0 10px;
		padding: 0 10px;
		font-size: 18px;
		letter-spacing: -0.015em;
		color: #111114;
	}
	ol {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	button {
		display: grid;
		grid-template-columns: 44px 1fr;
		width: 100%;
		min-height: 44px;
		align-items: center;
		padding: 8px 10px;
		border: 0;
		border-radius: 12px;
		background: none;
		text-align: left;
		font: 500 15px/1.4 "Inter", "Inter Fallback", sans-serif;
		color: #34343b;
		cursor: pointer;
	}
	button:hover {
		background: #f4f3f8;
		color: #111114;
	}
	span {
		color: #5a33e0;
		font-variant-numeric: tabular-nums;
	}

	@media (max-width: 960px) {
		position: static;
		order: -1;
	}
`;

const MoreTitle = styled.h2`
	margin: 112px 0 0;
	font-size: clamp(28px, 3.2vw, 40px);
	letter-spacing: -0.035em;
	color: #111114;
`;
