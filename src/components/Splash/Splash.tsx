import picture from "@/assets/DSC_0564.JPG";
import { ContactInfo } from "@/components/ContactInfo";
import { CONTACT_MAILTO, CV_PATH } from "@/constants/links";
import { Button, Typography } from "@mui/material";
import {
	Bicycle,
	BookOpen,
	DownloadSimple,
	Envelope,
	HandHeart,
	PianoKeys,
	SoccerBall,
} from "@phosphor-icons/react";
import { CurrentlyCard } from "./CurrentlyCard";
import {
	StyledAccent,
	StyledActions,
	StyledArch,
	StyledBody,
	StyledEyebrow,
	StyledFrame,
	StyledHero,
	StyledInterest,
	StyledInterests,
	StyledMedia,
	StyledPhoto,
	StyledRing,
	StyledSquiggle,
	StyledTagline,
	StyledText,
} from "./Splash.styles";

const interests = [
	{ label: "Playing piano", Icon: PianoKeys },
	{ label: "Watching soccer", Icon: SoccerBall },
	{ label: "Reading", Icon: BookOpen },
	{ label: "Biking", Icon: Bicycle },
	{ label: "Volunteering", Icon: HandHeart },
];

export const Splash: React.FC = () => {
	return (
		<StyledHero component="section">
			<StyledText>
				<StyledEyebrow>Hello, I'm</StyledEyebrow>
				<Typography variant="h1">
					Emily Lewis<StyledAccent>.</StyledAccent>
				</Typography>
				<StyledSquiggle
					aria-hidden="true"
					width="280"
					height="18"
					viewBox="0 0 280 18"
					fill="none"
				>
					<path
						d="M3 12c30-8 50 6 80-2s50-8 80 0 50 6 114-4"
						strokeWidth="5"
						strokeLinecap="round"
					/>
				</StyledSquiggle>
				<StyledTagline>
					Midwest-based software engineer who loves designing and building great
					products.
				</StyledTagline>
				<StyledBody>
					I'm a software engineer with a background in Computer Science and
					Mathematics from DePauw University. I'm drawn to the details that make
					products feel good to use. Outside of code, you'll find me:
				</StyledBody>
				<StyledInterests aria-label="Interests">
					{interests.map(({ label, Icon }) => (
						<StyledInterest key={label}>
							<Icon size={16} aria-hidden />
							{label}
						</StyledInterest>
					))}
				</StyledInterests>
				<StyledActions>
					<Button variant="contained" href={CONTACT_MAILTO}>
						<Envelope size={20} aria-hidden />
						Let's talk
					</Button>
					<Button variant="outlined" href={CV_PATH} download>
						<DownloadSimple size={20} aria-hidden />
						Download CV
					</Button>
				</StyledActions>
				<ContactInfo />
			</StyledText>
			<StyledMedia>
				<StyledFrame>
					<StyledArch aria-hidden="true" />
					<StyledRing aria-hidden="true" />
					<StyledPhoto
						src={picture}
						alt="Emily Lewis in her graduation stole"
					/>
					<CurrentlyCard />
				</StyledFrame>
			</StyledMedia>
		</StyledHero>
	);
};
