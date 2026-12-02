import styled from "styled-components";
import Link from "next/link";
import { FaGithub, FaWordpress, FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";
import { apps } from "./appsData";

const linkIcon = (type) => {
	if (type === "github") return <FaGithub />;
	if (type === "wordpress") return <FaWordpress />;
	return <FaExternalLinkAlt />;
};

const AppsGrid = () => {
	return (
		<Grid>
			{apps.map((app) => (
				<Card key={app.slug}>
					<CardTop>
						<IconTile $hasIcon={!!app.icon}>
							{app.icon ? (
								<AppIcon src={app.icon} alt={app.name} />
							) : (
								<FaWordpress />
							)}
						</IconTile>
						<Badges>{app.badges.join(" · ")}</Badges>
					</CardTop>
					<CardTitle>{app.name}</CardTitle>
					<Tagline>{app.tagline}</Tagline>
					<Description>{app.description}</Description>
					<Tags>{app.tags.join(" · ")}</Tags>
					<Links>
						<LinksLeft>
							{app.links.map((link) => (
								<CardLink
									key={link.href}
									href={link.href}
									target="_blank"
									rel="noopener noreferrer"
								>
									{linkIcon(link.type)} {link.label}
								</CardLink>
							))}
						</LinksLeft>
						{app.detailPage && (
							<DetailLink href={app.detailPage}>
								Mehr erfahren <FaArrowRight />
							</DetailLink>
						)}
					</Links>
				</Card>
			))}
		</Grid>
	);
};

export default AppsGrid;

const Grid = styled.div`
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 1.5rem;
	width: 100%;

	@media (max-width: 1024px) {
		grid-template-columns: repeat(2, 1fr);
	}

	@media (max-width: 700px) {
		grid-template-columns: 1fr;
	}
`;

const Card = styled.div`
	display: flex;
	flex-direction: column;
	gap: 0.75rem;
	padding: 1.75rem;
	background: ${(props) => props.theme.bgCard};
	border: 1px solid ${(props) => props.theme.borderCard};
	border-radius: 1.25rem;
	transition: border-color 0.2s ease, transform 0.2s ease;

	&:hover {
		border-color: ${(props) => props.theme.borderCardHover};
		transform: translateY(-3px);
	}
`;

const CardTop = styled.div`
	display: flex;
	justify-content: space-between;
	align-items: flex-start;
	gap: 0.75rem;
	margin-bottom: 0.5rem;
`;

const IconTile = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;
	width: ${(props) => (props.$hasIcon ? "100px" : "3rem")};
	height: ${(props) => (props.$hasIcon ? "100px" : "3rem")};
	flex-shrink: 0;
	border-radius: ${(props) => (props.$hasIcon ? "0" : "0.85rem")};
	font-size: 1.5rem;
	color: #fff;
	background: ${(props) => (props.$hasIcon ? "none" : props.theme.gradient)};
`;

const AppIcon = styled.img`
	width: 100%;
	height: 100%;
`;

const Badges = styled.p`
	margin: 0;
	text-align: right;
	font-size: 0.8rem;
	color: ${(props) => props.theme.textMuted};
`;

const CardTitle = styled.h3`
	font-size: 1.2rem;
	font-weight: 700;
	color: ${(props) => props.theme.text};
	margin: 0;
`;

const Tagline = styled.p`
	font-size: 0.95rem;
	font-weight: 600;
	color: ${(props) => props.theme.accentHover};
	margin: 0;
`;

const Description = styled.p`
	font-size: 0.9rem;
	line-height: 1.65;
	color: ${(props) => props.theme.textSecondary};
	margin: 0;
	flex: 1;
`;

const Tags = styled.p`
	margin: 0;
	font-size: 0.8rem;
	color: ${(props) => props.theme.textMuted};
`;

const DetailLink = styled(Link)`
	display: flex;
	align-items: center;
	gap: 0.35rem;
	font-size: 0.85rem;
	font-weight: 600;
	color: ${(props) => props.theme.accent};
	text-decoration: none;
	transition: color 0.2s ease;

	svg {
		font-size: 0.65rem;
		transition: transform 0.2s ease;
	}

	&:hover {
		color: ${(props) => props.theme.accentHover};

		svg {
			transform: translateX(3px);
		}
	}
`;

const Links = styled.div`
	display: flex;
	justify-content: space-between;
	align-items: center;
	gap: 1rem;
	margin-top: 0.25rem;
`;

const LinksLeft = styled.div`
	display: flex;
	gap: 1rem;
`;

const CardLink = styled.a`
	display: flex;
	align-items: center;
	gap: 0.35rem;
	font-size: 0.85rem;
	color: ${(props) => props.theme.textSecondary};
	text-decoration: none;
	transition: color 0.2s ease;

	&:hover {
		color: ${(props) => props.theme.accent};
	}
`;
