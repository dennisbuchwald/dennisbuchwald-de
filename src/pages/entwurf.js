import { useEffect, useState } from "react";
import Head from "next/head";
import styled from "styled-components";
import GlassNav from "../../components/redesign/GlassNav";
import ChipHero from "../../components/redesign/ChipHero";

// Design preview for the redesign. Not linked, not indexed.
// The panel lets Dennis tune the cube field; values print as props to copy.
const controls = [
	{ key: "amplitude", label: "Wellenhöhe", min: 0.1, max: 1, step: 0.05, value: 0.4 },
	{ key: "glow", label: "Farb-Leuchten", min: 0, max: 0.8, step: 0.02, value: 0.18 },
	{ key: "damping", label: "Nachschwingen", min: 0.005, max: 0.2, step: 0.005, value: 0.03 },
	{ key: "speed", label: "Tempo", min: 2, max: 12, step: 0.5, value: 6 },
	{ key: "cellSize", label: "Würfelgröße", min: 70, max: 260, step: 5, value: 150 },
	{ key: "introStrength", label: "Welle beim Laden", min: 0, max: 1.2, step: 0.05, value: 0.5 },
];

const colors = [
	{ key: "topColor", label: "Würfel oben", value: "#fbfbfd" },
	{ key: "leftColor", label: "Würfel links", value: "#ececf1" },
	{ key: "rightColor", label: "Würfel rechts", value: "#dddde5" },
	{ key: "glowColor", label: "Leuchten", value: "#7e56ff" },
];

export default function Entwurf() {
	const initial = Object.fromEntries([...controls, ...colors].map((c) => [c.key, c.value]));
	const [fade, setFade] = useState(35);
	const [draft, setDraft] = useState(initial);
	const [cubes, setCubes] = useState(initial);
	const [open, setOpen] = useState(false);

	useEffect(() => {
		if (window.innerWidth < 800) setOpen(false);
	}, []);

	// Rebuild the WebGL scene only when the slider rests.
	useEffect(() => {
		const t = setTimeout(() => setCubes(draft), 250);
		return () => clearTimeout(t);
	}, [draft]);

	return (
		<>
			<Head>
				<title>Entwurf - Dennis Buchwald</title>
				<meta name="robots" content="noindex, nofollow" />
			</Head>
			<GlassNav />
			<ChipHero cubes={cubes} fade={fade} />
			<Calm>
				<p>Hier beginnt die ruhige Fläche (nächste Sektion).</p>
			</Calm>
			<Panel>
				<PanelHead type="button" onClick={() => setOpen(!open)}>
					Effekt einstellen {open ? "−" : "+"}
				</PanelHead>
				{open && (
					<>
						{controls.map((c) => (
							<Row key={c.key}>
								<span>
									{c.label} <b>{draft[c.key]}</b>
								</span>
								<input
									type="range"
									min={c.min}
									max={c.max}
									step={c.step}
									value={draft[c.key]}
									onChange={(e) => setDraft({ ...draft, [c.key]: Number(e.target.value) })}
								/>
							</Row>
						))}
						<Row>
							<span>
								Auslauf unten <b>{fade}%</b>
							</span>
							<input type="range" min={0} max={70} step={5} value={fade} onChange={(e) => setFade(Number(e.target.value))} />
						</Row>
						<Colors>
							{colors.map((c) => (
								<label key={c.key}>
									<input
										type="color"
										value={draft[c.key]}
										onChange={(e) => setDraft({ ...draft, [c.key]: e.target.value })}
									/>
									{c.label}
								</label>
							))}
						</Colors>
						<Code>{JSON.stringify({ ...draft, fade })}</Code>
						<Reset type="button" onClick={() => { setDraft(initial); setFade(35); }}>
							Zurücksetzen
						</Reset>
					</>
				)}
			</Panel>
		</>
	);
}

const Panel = styled.aside`
	position: fixed;
	z-index: 60;
	right: 16px;
	bottom: 16px;
	width: 280px;
	max-height: calc(100vh - 32px);
	overflow: auto;
	padding: 14px 16px;
	border-radius: 16px;
	background: #fff;
	box-shadow: 0 20px 40px -16px rgba(30, 20, 60, 0.3);
	font: 13px/1.4 Inter, sans-serif;
	color: #111;
	display: grid;
	gap: 10px;
`;

const PanelHead = styled.button`
	all: unset;
	cursor: pointer;
	font-weight: 650;
	font-size: 14px;
`;

const Row = styled.label`
	display: grid;
	gap: 4px;
	b {
		font-weight: 600;
		color: #7e56ff;
	}
	input {
		width: 100%;
		accent-color: #111;
	}
`;

const Calm = styled.section`
	min-height: 60vh;
	background: #fbfbfd;
	display: flex;
	align-items: center;
	justify-content: center;
	color: #888;
	font: 15px Inter, sans-serif;
`;

const Colors = styled.div`
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 6px 10px;
	label {
		display: flex;
		align-items: center;
		gap: 6px;
		font-size: 12px;
	}
	input {
		width: 26px;
		height: 26px;
		padding: 0;
		border: 0;
		background: none;
		cursor: pointer;
	}
`;

const Code = styled.code`
	display: block;
	font-size: 10px;
	line-height: 1.35;
	color: #777;
	word-break: break-all;
	user-select: all;
`;

const Reset = styled.button`
	justify-self: start;
	border: 0;
	background: #f1f1f4;
	border-radius: 999px;
	padding: 6px 12px;
	font: 600 12px Inter, sans-serif;
	cursor: pointer;
`;
