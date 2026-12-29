import { createGlobalStyle, ThemeProvider } from "styled-components";
import Head from "next/head";
import "../../public/fonts.css";

const SITE_URL = "https://www.dennisbuchwald.de";

const GlobalStyle = createGlobalStyle`
  html {
    scroll-behavior: smooth;
    scroll-padding-top: 96px;
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }

  body {
    font-family: "Inter", "Inter Fallback", -apple-system, BlinkMacSystemFont, "Segoe UI",
      "Roboto", "Helvetica Neue", sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    width: 100%;
    overflow-x: hidden;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    margin: 0;
    padding: 0;
    background-color: #fbfbfd;
    color: #111114;
    font-feature-settings: "cv11", "ss01";
  }

  #__next {
    max-width: 100%;
    overflow-x: clip;
    flex-grow: 1;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: "Inter", "Inter Fallback", -apple-system, BlinkMacSystemFont, sans-serif;
    font-weight: 600;
    letter-spacing: -0.03em;
    text-wrap: balance;
  }

  p {
    text-wrap: pretty;
  }

  ::selection {
    background-color: rgba(126, 86, 255, 0.22);
    color: #111114;
  }

  :focus-visible {
    outline: 2px solid #6d45f5;
    outline-offset: 3px;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
  }
`;

// Light theme. Components read these tokens; the legacy names stay for older code.
const theme = {
	bg: "#fbfbfd",
	bgElevated: "#ffffff",
	bgCard: "#ffffff",
	bgCardHover: "#ffffff",
	borderCard: "rgba(17, 17, 24, 0.08)",
	borderCardHover: "rgba(126, 86, 255, 0.35)",

	accent: "#6d45f5",
	accentHover: "#5a33e0",
	accentGlow: "rgba(126, 86, 255, 0.1)",

	gradient:
		"linear-gradient(135deg, #ea2b1f, #ff3c6f, #ff4fdd, #7e56ff, #00b2ff)",
	gradientGlow: "rgba(126, 86, 255, 0.15)",

	text: "#111114",
	textSecondary: "#4f4f58",
	textMuted: "#6e6e78",

	// Legacy compat
	primaryColor: "#fbfbfd",
	secondaryColor: "#ffffff",
	accentColor: "#6d45f5",
	textColor: "#111114",
	buttonTextColor: "#fff",
	cardTextColor: "#111114",
	cardBgColor: "#ffffff",
	textColorDark: "#4f4f58",
};

function MyApp({ Component, pageProps }) {
	return (
		<ThemeProvider theme={theme}>
			<GlobalStyle />
			<Head>
				<meta name="viewport" content="width=device-width, initial-scale=1.0" />
				<meta key="og:type" property="og:type" content="website" />
				<meta key="og:image" property="og:image" content={`${SITE_URL}/og.jpg`} />
				<meta key="og:image:width" property="og:image:width" content="1200" />
				<meta key="og:image:height" property="og:image:height" content="630" />
				<meta key="og:image:alt" property="og:image:alt" content="Dennis Buchwald, Gründer von dbw media und buchwald.digital in Heilbronn" />
				<meta name="twitter:card" content="summary_large_image" />
				<meta key="twitter:image" name="twitter:image" content={`${SITE_URL}/og.jpg`} />
				<link rel="icon" href="/icon.png" />
			</Head>
			<Component {...pageProps} />
		</ThemeProvider>
	);
}

export default MyApp;
