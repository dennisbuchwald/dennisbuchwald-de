export const SITE_URL = "https://www.dennisbuchwald.de";
export const CHANNEL_URL = "https://www.youtube.com/@dennisbuchwald";
export const SUBSCRIBE_URL = `${CHANNEL_URL}?sub_confirmation=1`;

export const thumb = (slug) => `/videos/${slug}.jpg`;

export const formatTime = (seconds) =>
	`${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

export const formatDate = (date) =>
	new Intl.DateTimeFormat("de-DE", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	}).format(new Date(`${date}T00:00:00Z`));

export const isoDuration = (seconds) =>
	`PT${Math.floor(seconds / 60)}M${seconds % 60}S`;
