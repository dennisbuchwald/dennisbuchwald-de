import styled from "styled-components";
import Image from "next/image";
import Link from "next/link";
import { Card } from "../redesign/ui";
import { formatDate, formatTime, thumb } from "./format";

const Preview = ({ video, sizes, priority }) => (
	<Thumb>
		<Image
			src={thumb(video.slug)}
			alt=""
			fill
			sizes={sizes}
			priority={priority}
			style={{ objectFit: "cover" }}
		/>
		<Duration>{formatTime(video.duration)}</Duration>
	</Thumb>
);

export const FeaturedVideo = ({ video, label = "Neuestes Video", priority, as: Heading = "h3" }) => (
	<Featured as={Link} href={`/videos/${video.slug}`}>
		<Preview video={video} sizes="(max-width: 860px) 100vw, 640px" priority={priority} />
		<FeaturedBody>
			<Meta>
				{label} · <time dateTime={video.published}>{formatDate(video.published)}</time>
			</Meta>
			<FeaturedTitle as={Heading}>{video.title}</FeaturedTitle>
			<Teaser>{video.teaser}</Teaser>
			<More>Video ansehen →</More>
		</FeaturedBody>
	</Featured>
);

export const VideoGrid = ({ videos, as: Heading = "h3" }) => (
	<Grid>
		{videos.map((video) => (
			<li key={video.slug}>
				<Item href={`/videos/${video.slug}`}>
					<Preview
						video={video}
						sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 360px"
					/>
					<Meta>
						{video.topic} · <time dateTime={video.published}>{formatDate(video.published)}</time>
					</Meta>
					<Title as={Heading}>{video.title}</Title>
				</Item>
			</li>
		))}
	</Grid>
);

const Thumb = styled.div`
	position: relative;
	aspect-ratio: 16 / 9;
	border-radius: 18px;
	overflow: hidden;
	background: #ececf1;
	box-shadow: 0 0 0 1px rgba(17, 17, 24, 0.06);
`;

const Duration = styled.span`
	position: absolute;
	right: 10px;
	bottom: 10px;
	padding: 3px 8px;
	border-radius: 8px;
	background: rgba(17, 17, 20, 0.82);
	color: #fff;
	font-size: 13px;
	font-weight: 600;
	font-variant-numeric: tabular-nums;
`;

const Meta = styled.p`
	margin: 0;
	font-size: 14px;
	color: #6e6e78;
`;

const Featured = styled(Card)`
	margin-top: 40px;
	padding: 14px;
	display: grid;
	grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
	align-items: center;
	text-decoration: none;
	color: inherit;
	transition: box-shadow 0.2s ease;

	&:hover {
		box-shadow:
			0 0 0 1px rgba(126, 86, 255, 0.3),
			0 14px 34px -18px rgba(60, 30, 140, 0.35);
	}

	@media (max-width: 860px) {
		grid-template-columns: 1fr;
	}
`;

const FeaturedBody = styled.div`
	padding: 28px 32px 28px 40px;

	@media (max-width: 860px) {
		padding: 24px 14px 18px;
	}
`;

const FeaturedTitle = styled.h3`
	margin: 12px 0 0;
	font-size: clamp(24px, 2.6vw, 34px);
	font-weight: 600;
	line-height: 1.18;
	letter-spacing: -0.03em;
	color: #111114;
`;

const Teaser = styled.p`
	margin: 14px 0 24px;
	font-size: 17px;
	line-height: 1.6;
	color: #4f4f58;
`;

const More = styled.span`
	font-size: 16px;
	font-weight: 600;
	color: #5a33e0;
`;

const Grid = styled.ul`
	list-style: none;
	margin: 40px 0 0;
	padding: 0;
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 36px 20px;

	@media (max-width: 960px) {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
	@media (max-width: 600px) {
		grid-template-columns: 1fr;
	}
`;

const Item = styled(Link)`
	display: block;
	text-decoration: none;
	color: inherit;

	${Meta} {
		margin-top: 14px;
	}
	&:hover h2,
	&:hover h3 {
		color: #5a33e0;
	}
`;

const Title = styled.h3`
	margin: 6px 0 0;
	font-size: 18px;
	font-weight: 600;
	line-height: 1.35;
	letter-spacing: -0.015em;
	color: #111114;
	transition: color 0.15s ease;
`;
