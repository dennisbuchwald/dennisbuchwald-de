import styled from "styled-components";
import Link from "next/link";

const cols = [
	{
		title: "Seite",
		links: [
			{ label: "Über mich", href: "/#about" },
			{ label: "Produkte", href: "/#projekte" },
			{ label: "Apps & Plugins", href: "/apps" },
			{ label: "Mein YouTube-Kanal", href: "/videos" },
			{ label: "Vorträge & Presse", href: "/#presse" },
		],
	},
	{
		title: "Firmen & Produkte",
		links: [
			{ label: "dbw media", href: "https://dbw-media.de" },
			{ label: "buchwald.digital", href: "https://buchwald.digital/" },
			{ label: "Flinkform", href: "https://flinkform.de/" },
			{ label: "e-mail-check.de", href: "https://e-mail-check.de/" },
		],
	},
	{
		title: "Folgen",
		links: [
			{ label: "Instagram", href: "https://www.instagram.com/dennisbuchwald/" },
			{ label: "YouTube", href: "https://www.youtube.com/@dennisbuchwald" },
			{ label: "LinkedIn", href: "https://www.linkedin.com/in/dennisbuchwald/" },
			{ label: "GitHub", href: "https://github.com/dennisbuchwald" },
		],
	},
];

const FooterLink = ({ href, children }) =>
	href.startsWith("http") ? (
		<A href={href} target="_blank" rel="noopener noreferrer">
			{children}
		</A>
	) : (
		<A as={Link} href={href}>
			{children}
		</A>
	);

const Footer = () => (
	<StyledFooter>
		<Inner>
			<Top>
				<Brand>
					<Name>Dennis Buchwald</Name>
					<Claim>
						Unternehmer aus Heilbronn. Gründer von dbw media und buchwald.digital.
					</Claim>
				</Brand>
				{cols.map((c) => (
					<nav key={c.title} aria-label={c.title}>
						<ColTitle>{c.title}</ColTitle>
						<ul>
							{c.links.map((l) => (
								<li key={l.href}>
									<FooterLink href={l.href}>{l.label}</FooterLink>
								</li>
							))}
						</ul>
					</nav>
				))}
			</Top>
			<Bottom>
				<span>© {new Date().getFullYear()} Dennis Buchwald</span>
				<span>
					<FooterLink href="/impressum">Impressum</FooterLink>
					<FooterLink href="/datenschutzerklaerung">Datenschutz</FooterLink>
				</span>
			</Bottom>
		</Inner>
	</StyledFooter>
);

export default Footer;

const StyledFooter = styled.footer`
	width: 100%;
	border-top: 1px solid rgba(17, 17, 24, 0.08);
	background: #fbfbfd;
	padding: 72px 24px 32px;
`;

const Inner = styled.div`
	max-width: 1120px;
	margin: 0 auto;
`;

const Top = styled.div`
	display: grid;
	grid-template-columns: 1.4fr repeat(3, 1fr);
	gap: 40px;

	ul {
		list-style: none;
		margin: 14px 0 0;
		padding: 0;
		display: grid;
		gap: 10px;
	}

	@media (max-width: 860px) {
		grid-template-columns: repeat(2, 1fr);
	}
	@media (max-width: 480px) {
		grid-template-columns: 1fr;
	}
`;

const Brand = styled.div`
	@media (max-width: 860px) {
		grid-column: 1 / -1;
	}
`;

const Name = styled.p`
	margin: 0;
	font-size: 18px;
	font-weight: 650;
	letter-spacing: -0.02em;
	color: #111114;
`;

const Claim = styled.p`
	margin: 10px 0 0;
	max-width: 280px;
	font-size: 15px;
	line-height: 1.55;
	color: #6e6e78;
`;

const ColTitle = styled.p`
	margin: 0;
	font-size: 13px;
	color: #6e6e78;
`;

const A = styled.a`
	font-size: 15px;
	color: #34343b;
	text-decoration: none;
	transition: color 0.15s ease;

	&:hover {
		color: #5a33e0;
	}
`;

const Bottom = styled.div`
	margin-top: 64px;
	padding-top: 24px;
	border-top: 1px solid rgba(17, 17, 24, 0.08);
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	gap: 12px;
	font-size: 14px;
	color: #6e6e78;

	span:last-child {
		display: flex;
		gap: 24px;
	}
	a {
		font-size: 14px;
	}
`;
