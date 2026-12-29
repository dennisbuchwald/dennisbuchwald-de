import fs from "fs";
import path from "path";

const DIR = path.join(process.cwd(), "content/videos");

// One JSON file per video, newest first. Server-side only (getStaticProps).
export const getVideos = () =>
	fs
		.readdirSync(DIR)
		.filter((file) => file.endsWith(".json"))
		.map((file) => JSON.parse(fs.readFileSync(path.join(DIR, file), "utf8")))
		.sort((a, b) => b.published.localeCompare(a.published));

// Only the fields a card needs, keeps the page payload small.
export const toCard = ({ slug, title, teaser, topic, published, duration }) => ({
	slug,
	title,
	teaser,
	topic,
	published,
	duration,
});
