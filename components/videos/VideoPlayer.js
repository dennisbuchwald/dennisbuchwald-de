import styled from "styled-components";
import Image from "next/image";
import Link from "next/link";
import { FaPlay } from "react-icons/fa";
import { thumb } from "./format";

// Nothing is requested from YouTube until the visitor presses play.
const VideoPlayer = ({ video, play, onPlay }) => (
	<div>
		<Frame>
			{play ? (
				<iframe
					key={play.id}
					src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&start=${play.start}`}
					title={video.title}
					allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
					referrerPolicy="strict-origin-when-cross-origin"
					allowFullScreen
				/>
			) : (
				<Poster type="button" onClick={onPlay} aria-label={`Video abspielen: ${video.title}`}>
					<Image
						src={thumb(video.slug)}
						alt=""
						fill
						priority
						sizes="(max-width: 1120px) 100vw, 1120px"
						style={{ objectFit: "cover" }}
					/>
					<Play aria-hidden="true">
						<FaPlay />
					</Play>
				</Poster>
			)}
		</Frame>
		<Note>
			Das Video lädt erst beim Abspielen von YouTube. Dabei werden Daten an Google
			übertragen, mehr dazu im <Link href="/datenschutzerklaerung">Datenschutz</Link>.
		</Note>
	</div>
);

export default VideoPlayer;

const Frame = styled.div`
	position: relative;
	aspect-ratio: 16 / 9;
	border-radius: 28px;
	overflow: hidden;
	background: #ececf1;

	iframe {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		border: 0;
	}

	@media (max-width: 600px) {
		border-radius: 18px;
	}
`;

const Poster = styled.button`
	position: absolute;
	inset: 0;
	width: 100%;
	padding: 0;
	border: 0;
	background: none;
	cursor: pointer;

	&:focus-visible {
		outline-offset: -4px;
	}
	&:hover > span {
		transform: translate(-50%, -50%) scale(1.05);
	}
`;

const Play = styled.span`
	position: absolute;
	top: 50%;
	left: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 88px;
	height: 88px;
	padding-left: 6px;
	border-radius: 50%;
	background: #fff;
	color: #111114;
	font-size: 28px;
	box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
	transform: translate(-50%, -50%);
	transition: transform 0.2s ease;

	@media (max-width: 600px) {
		width: 64px;
		height: 64px;
		font-size: 20px;
	}
`;

const Note = styled.p`
	margin: 14px 0 0;
	font-size: 14px;
	line-height: 1.5;
	color: #6e6e78;

	a {
		color: inherit;
	}
`;
