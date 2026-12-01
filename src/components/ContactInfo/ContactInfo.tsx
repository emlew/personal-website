import { StyledLabel, StyledPill, StyledWrapper } from "./ContactInfo.styles";

const contacts = [
	{ label: "GitHub", link: "https://github.com/emlew" },
	{
		label: "LinkedIn",
		link: "https://www.linkedin.com/in/emily-lewis-390a51228/",
	},
	{
		label: "Spotify",
		link: "https://open.spotify.com/user/em.lewi?si=b7cd18867b654a65",
	},
	{
		label: "Goodreads",
		link: "https://www.goodreads.com/user/show/159340810-emily-lewis",
	},
];

export const ContactInfo: React.FC = () => {
	return (
		<StyledWrapper component="nav" aria-label="Elsewhere">
			<StyledLabel>Find me on</StyledLabel>
			{contacts.map((contact) => (
				<StyledPill
					key={contact.label}
					href={contact.link}
					target="_blank"
					rel="noopener"
				>
					{contact.label}
				</StyledPill>
			))}
		</StyledWrapper>
	);
};
