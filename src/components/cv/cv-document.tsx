import type { CvLang } from "@/lib/cv-lang";
import { BadgeCheck, Globe } from "lucide-react";
import type { ReactNode } from "react";

type Competence = { name: string };
type Role = {
	name: string;
	startDate: string;
	finishDate?: string;
	challenges?: { description: string }[];
	competences?: Competence[];
};

const T = {
	es: {
		months: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
		present: "actualidad",
		about: "Sobre mí",
		experience: "Experiencia",
		projects: "Proyectos",
		sideProject: "Proyecto personal",
		education: "Formación",
		certification: "Certificación",
		languages: "Idiomas",
		contact: "Contacto",
		links: "Enlaces",
		practices: "Buenas prácticas",
		blog: "Blog",
		techs: "Tecnologías",
		caseStudy: "Caso publicado en",
		valid: (a: string, b: string) => `Válida de ${a} a ${b}`,
		levels: {
			"Native or bilingual proficiency": "nativo",
			"Full professional proficiency": "competencia profesional completa",
			"Professional working proficiency": "competencia profesional",
			"Limited working proficiency": "competencia básica profesional",
			"Elementary proficiency": "básico",
		},
	},
	en: {
		months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
		present: "present",
		about: "About me",
		experience: "Experience",
		projects: "Projects",
		sideProject: "Side project",
		education: "Education",
		certification: "Certification",
		languages: "Languages",
		contact: "Contact",
		links: "Links",
		practices: "Good practices",
		blog: "Blog",
		techs: "Technologies",
		caseStudy: "Case study on",
		valid: (a: string, b: string) => `Valid from ${a} to ${b}`,
		levels: {
			"Native or bilingual proficiency": "native",
			"Full professional proficiency": "full professional proficiency",
			"Professional working proficiency": "professional working proficiency",
			"Limited working proficiency": "limited working proficiency",
			"Elementary proficiency": "elementary",
		},
	},
} as const;

const LINK_LABEL: Record<string, string> = {
	linkedin: "LinkedIn",
	github: "GitHub",
	twitter: "X",
};

// Brand marks from Simple Icons (CC0), 24×24.
const BRAND_PATH: Record<string, string> = {
	github:
		"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
	linkedin:
		"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
	twitter:
		"M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
};

function LinkIcon({ type }: { type: string }) {
	const d = BRAND_PATH[type];
	if (!d) return <Globe className="cv-icon" aria-hidden="true" strokeWidth={2} />;
	return (
		<svg className="cv-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
			<path d={d} />
		</svg>
	);
}

// Print-only URL (host + path), which ATS parsers recognise as a link; on
// screen the icon says it all. <wbr> lets a long path break after "/".
function linkUrl(url: string): ReactNode {
	try {
		const u = new URL(url);
		const path = u.pathname.replace(/\/+$/, "");
		const host = u.hostname.replace(/^www\./, "").replace(/^twitter\.com$/, "x.com");
		return [
			"https://",
			...(host + path).split("/").flatMap((seg, i) => {
				const part = (
					<span key={seg} className="cv-nb">
						{i === 0 ? seg : `/${seg}`}
					</span>
				);
				return i === 0 ? [part] : [<wbr key={`${seg}-wbr`} />, part];
			}),
		];
	} catch {
		return url;
	}
}

// The MAC spells some names inconsistently between sections.
const techName = (n: string) => (n === "Github Actions" ? "GitHub Actions" : n);

// Dates are "YYYY-MM-01": read them from the string, never through Date, so
// the month can't shift with the reader's time zone.
function fmtDate(iso: string, lang: CvLang) {
	const [y, m] = iso.split("-");
	if (!m) return y;
	return `${T[lang].months[Number(m) - 1]} ${y}`;
}

function Period({
	start,
	finish,
	lang,
	yearsOnly,
}: { start: string; finish?: string; lang: CvLang; yearsOnly?: boolean }) {
	const f = (d: string) => (yearsOnly ? d.slice(0, 4) : fmtDate(d, lang));
	return (
		<span className="cv-when">
			<time dateTime={start.slice(0, 7)}>{f(start)}</time>
			{" – "}
			{finish ? (
				<time dateTime={finish.slice(0, 7)}>{f(finish)}</time>
			) : (
				T[lang].present
			)}
		</span>
	);
}

// Text that only plain-text readers need (PDF/ATS parsers): hidden on screen,
// printed, so labels and values never fuse ("Stack principalGolang").
function Sep({ children }: { children: string }) {
	return <span className="cv-sep">{children}</span>;
}

function hostOf(url: string) {
	try {
		return new URL(url).hostname.replace(/^www\./, "");
	} catch {
		return url;
	}
}

const URL_RE = /(https?:\/\/[^\s]+)/g;
const ONLY_URL_RE = /^https?:\/\/\S+$/;

function linkify(text: string): ReactNode[] {
	return text.split(URL_RE).map((part, i) => {
		if (i % 2 === 0) return part;
		let host = part;
		try {
			host = new URL(part).hostname.replace(/^www\./, "");
		} catch {}
		return (
			<a key={part} href={part} target="_blank" rel="noopener noreferrer">
				{host}
			</a>
		);
	});
}

// MAC free text: blank-line paragraphs, with "* " lines as bullet lists.
function Prose({ text, lang }: { text: string; lang?: CvLang }) {
	const blocks: ReactNode[] = [];
	let para: string[] = [];
	let items: string[] = [];
	const flush = () => {
		const joined = para.join(" ");
		if (para.length && lang && ONLY_URL_RE.test(joined)) {
			// A bare link on its own line: say what it is.
			blocks.push(
				<p key={blocks.length} className="cv-ref">
					{/* Whole phrase as the link text, so no parser glues "en" to the URL */}
					<a href={joined} target="_blank" rel="noopener noreferrer">
						{`${T[lang].caseStudy} ${hostOf(joined)}`}
					</a>
				</p>,
			);
			para = [];
		} else if (para.length) {
			blocks.push(<p key={blocks.length}>{linkify(joined)}</p>);
			para = [];
		}
		if (items.length) {
			blocks.push(
				<ul key={blocks.length}>
					{items.map((it) => (
						<li key={it}>{linkify(it)}</li>
					))}
				</ul>,
			);
			items = [];
		}
	};
	for (const raw of text.trim().split("\n")) {
		const line = raw.trim();
		if (!line) flush();
		else if (line.startsWith("* ")) {
			if (para.length) flush();
			items.push(line.slice(2));
		} else {
			if (items.length) flush();
			para.push(line);
		}
	}
	flush();
	return <div className="cv-prose">{blocks}</div>;
}

function Techs({ list, lang }: { list?: Competence[]; lang: CvLang }) {
	if (!list?.length) return null;
	return (
		<ul className="cv-techs" aria-label={T[lang].techs}>
			<li className="cv-sep">{T[lang].techs}: </li>
			{list.map((c, i) => (
				<li key={c.name}>
					{techName(c.name)}
					{i < list.length - 1 && <Sep>, </Sep>}
				</li>
			))}
		</ul>
	);
}

function Section({
	title,
	className,
	children,
}: { title: string; className?: string; children: ReactNode }) {
	return (
		<section className={className ? `cv-section ${className}` : "cv-section"}>
			<h2>{title}</h2>
			<div className="cv-body">{children}</div>
		</section>
	);
}

function Entry({
	when,
	title,
	sub,
	children,
}: { when: ReactNode; title: ReactNode; sub?: ReactNode; children?: ReactNode }) {
	return (
		<div className="cv-entry">
			<div className="cv-entry-head">
				<div>
					<h3>{title}</h3>
					{sub && <p className="cv-entry-sub">{sub}</p>}
				</div>
				<div className="cv-entry-when">{when}</div>
			</div>
			{children}
		</div>
	);
}

// biome-ignore lint/suspicious/noExplicitAny: MAC JSON, shape checked by its schema upstream
export function CvDocument({ data, lang }: { data: any; lang: CvLang }) {
	const t = T[lang];
	const { profile, relevantLinks } = data.aboutMe;
	const { jobs, projects } = data.experience;
	const { languages, studies } = data.knowledge;
	const specific = data.manfredSpecificData;
	const mails: string[] = data.careerPreferences?.contact?.contactMails ?? [];
	const phones: { countryCode: number; number: string }[] =
		data.careerPreferences?.contact?.phoneNumbers ?? [];

	// Verifiable credentials, listed with the links in print
	const credentials = (studies as { studyType: string; name: string; institution: { URL?: string } }[])
		.filter((s) => s.studyType === "certification" && s.institution.URL)
		.map((s) => {
			const u = new URL(s.institution.URL as string);
			return { name: s.name, url: `${u.origin}${u.pathname}` };
		});

	const place = [
		profile.location.municipality,
		profile.location.country,
	].join(", ");

	return (
		<div className="cv" lang={lang} data-cv={lang}>
			<header className="cv-head">
				<h1>
					{/* One text node: split across elements, PDF parsers lose the space */}
					{`${profile.name} ${profile.surnames}`}
				</h1>
				<p className="cv-title">{profile.title}</p>
			</header>

			{/* Presentation: contact in a side column, summary beside it */}
			<div className="cv-intro">
				<aside className="cv-side">

					<div className="cv-side-block">
						<h2>
							{t.contact}
							<Sep>{":\u00a0"}</Sep>
						</h2>
						<ul>
							{mails.map((m) => (
								<li key={m}>
									<a href={`mailto:${m}`}>{m}</a>
								</li>
							))}
							{phones.map((ph) => (
								<li key={ph.number}>
									<a href={`tel:+${ph.countryCode}${ph.number}`}>
										{`+${ph.countryCode} ${ph.number.replace(/(\d{3})(?=\d)/g, "$1 ").trim()}`}
									</a>
								</li>
							))}
							<li>{place}</li>
						</ul>
					</div>

					<div className="cv-side-block">
						<h2>
							{t.links}
							<Sep>{":\u00a0"}</Sep>
						</h2>
						<ul className="cv-links">
							{relevantLinks.map((l: { type: string; URL: string }) => {
								const label = LINK_LABEL[l.type] ?? t.blog;
								return (
									// X adds nothing technical to a printed CV
									<li
										key={l.URL}
										className={l.type === "twitter" ? "cv-no-print" : undefined}
									>
										<a
											href={l.URL}
											target="_blank"
											rel="noopener noreferrer me"
											aria-label={label}
											title={label}
										>
											<LinkIcon type={l.type} />
											<span className="cv-print">{linkUrl(l.URL)}</span>
										</a>
									</li>
								);
							})}
							{credentials.map((c) => (
								<li key={c.url} className="cv-print">
									<a href={c.url} target="_blank" rel="noopener noreferrer">
										<BadgeCheck className="cv-icon" aria-hidden="true" strokeWidth={2} />
										<span className="cv-print">{c.url}</span>
									</a>
								</li>
							))}
						</ul>
					</div>

					<div className="cv-side-block">
						<h2>
							{t.languages}
							<Sep>{":\u00a0"}</Sep>
						</h2>
						<ul>
							{[...languages]
								.reverse()
								.map((l: { fullName: string; level: string }) => (
									<li key={l.fullName}>
										{l.fullName}
										<Sep>{":\u00a0"}</Sep>
										<span className="cv-k">{t.levels[l.level] ?? l.level}</span>
									</li>
								))}
						</ul>
					</div>
				</aside>

				<div className="cv-main">
					<Section title={t.about}>
						<Prose text={profile.description} />
					</Section>

					<Section title={t.practices}>
						<Prose text={specific.goodPractices} />
					</Section>
				</div>
			</div>

			<Section title={t.experience} className="cv-wide">
				{jobs.map((job: { organization: { name: string }; roles: Role[] }) =>
					job.roles.map((role) => (
						<Entry
							key={`${job.organization.name}-${role.startDate}`}
							when={
								<Period
									start={role.startDate}
									finish={role.finishDate}
									lang={lang}
								/>
							}
							title={role.name}
							sub={job.organization.name}
						>
							{role.challenges?.map((c) => (
								<Prose key={c.description} text={c.description} lang={lang} />
							))}
							<Techs list={role.competences} lang={lang} />
						</Entry>
					)),
				)}
			</Section>

			<Section title={t.projects} className="cv-wide">
				{projects.map(
					(p: {
						details: { name: string; description: string; URL?: string };
						roles: Role[];
					}) =>
						p.roles.map((role) => (
							<Entry
								key={p.details.name}
								when={
									<Period
										start={role.startDate}
										finish={role.finishDate}
										lang={lang}
									/>
								}
								title={
									p.details.URL ? (
										<a
											href={p.details.URL}
											target="_blank"
											rel="noopener noreferrer"
										>
											{p.details.name}
										</a>
									) : (
										p.details.name
									)
								}
								sub={`${t.sideProject}, ${role.name}`}
							>
								<Prose text={p.details.description} />
								<Techs list={role.competences} lang={lang} />
							</Entry>
						)),
				)}
			</Section>

			<Section title={t.education} className="cv-wide">
				{studies.map(
					(s: {
						name: string;
						studyType: string;
						startDate: string;
						finishDate?: string;
						institution: { name: string; description?: string; URL?: string };
					}) => {
						const cert = s.studyType === "certification";
						return (
							<Entry
								key={s.name}
								when={
									<Period
										start={s.startDate}
										finish={s.finishDate}
										lang={lang}
										yearsOnly
									/>
								}
								title={
									cert && s.institution.URL ? (
										<a
											href={s.institution.URL}
											target="_blank"
											rel="noopener noreferrer"
										>
											{s.name}
										</a>
									) : (
										s.name
									)
								}
								sub={
									cert
										? `${t.certification}, ${s.institution.name}`
										: s.institution.name
								}
							>
								{cert && s.finishDate && (
									<p className="cv-ref">
										{t.valid(fmtDate(s.startDate, lang), fmtDate(s.finishDate, lang))}
									</p>
								)}
								{!cert && s.institution.description && (
									<Prose
										text={s.institution.description
											.split("\n")
											.slice(1)
											.join("\n")}
									/>
								)}
							</Entry>
						);
					},
				)}
			</Section>
		</div>
	);
}
