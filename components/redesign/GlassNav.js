import { useState } from "react";
import styled from "styled-components";
import Link from "next/link";
import LiquidGlass from "../ui/LiquidGlass";

const links = [
	{ text: "Über mich", href: "/#about" },
	{ text: "Firmen", href: "/#firmen" },
	{ text: "Produkte", href: "/#projekte" },
	{ text: "Vorträge & Presse", href: "/#presse" },
	{ text: "Social Media", href: "/#aktuell" },
];

const GlassNav = () => {
	const [open, setOpen] = useState(false);
	return (
		<Wrap>
			<LiquidGlass radius={999} tint={0.18} scale={44}>
				<Bar>
					<Wordmark href="/">Dennis Buchwald</Wordmark>
					<Links>
						{links.map((l) => (
							<li key={l.href}>
								<NavLink href={l.href}>{l.text}</NavLink>
							</li>
						))}
					</Links>
					<Contact href="/#kontakt">Kontakt</Contact>
					<MenuButton
						type="button"
						aria-expanded={open}
						aria-controls="mobile-menu"
						onClick={() => setOpen(!open)}
					>
						{open ? "Schließen" : "Menü"}
					</MenuButton>
				</Bar>
			</LiquidGlass>
			{open && (
				<MobileMenu id="mobile-menu">
					{links.map((l) => (
						<NavLink key={l.href} href={l.href} onClick={() => setOpen(false)}>
							{l.text}
						</NavLink>
					))}
					<NavLink href="/#kontakt" onClick={() => setOpen(false)}>
						Kontakt
					</NavLink>
				</MobileMenu>
			)}
		</Wrap>
	);
};

export default GlassNav;

const Wrap = styled.header`
	position: fixed;
	z-index: 50;
	top: 16px;
	left: 50%;
	transform: translateX(-50%);
	width: min(1100px, calc(100% - 32px));
`;

const Bar = styled.nav`
	display: flex;
	align-items: center;
	gap: 24px;
	padding: 8px 8px 8px 24px;
	box-shadow:
		inset 0 0 0 1px rgba(255, 255, 255, 0.55),
		0 10px 30px -12px rgba(30, 20, 60, 0.18);
	border-radius: 999px;
`;

const Wordmark = styled(Link)`
	font-family: "Inter", "Inter Fallback", sans-serif;
	font-weight: 650;
	font-size: 17px;
	letter-spacing: -0.02em;
	color: #111;
	text-decoration: none;
	margin-right: auto;
`;

const Links = styled.ul`
	display: flex;
	gap: 26px;
	list-style: none;
	margin: 0;
	padding: 0;

	@media (max-width: 860px) {
		display: none;
	}
`;

const NavLink = styled(Link)`
	font-size: 15px;
	color: #2a2a2e;
	text-decoration: none;
	transition: color 0.15s ease;

	&:hover {
		color: #000;
	}
`;

const Contact = styled.a`
	display: inline-flex;
	align-items: center;
	height: 42px;
	padding: 0 20px;
	border-radius: 999px;
	background: #111;
	color: #fff;
	font-size: 15px;
	font-weight: 600;
	text-decoration: none;
	transition: transform 0.15s ease, background 0.15s ease;

	&:hover {
		background: #2a2a2e;
	}
	&:active {
		transform: scale(0.97);
	}

	@media (max-width: 860px) {
		display: none;
	}
`;

const MenuButton = styled.button`
	display: none;
	height: 42px;
	padding: 0 18px;
	border: 0;
	border-radius: 999px;
	background: #111;
	color: #fff;
	font: 600 15px "Inter", "Inter Fallback", sans-serif;
	cursor: pointer;

	@media (max-width: 860px) {
		display: inline-flex;
		align-items: center;
	}
`;

const MobileMenu = styled.div`
	margin-top: 8px;
	padding: 18px 24px;
	border-radius: 24px;
	background: #fff;
	box-shadow: 0 20px 40px -16px rgba(30, 20, 60, 0.25);
	display: grid;
	gap: 14px;

	a {
		font-size: 18px;
	}
`;
