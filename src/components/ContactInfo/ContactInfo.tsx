import { CONTACTS } from "@/constants/links";
import { StyledLabel, StyledPill, StyledWrapper } from "./ContactInfo.styles";

export const ContactInfo: React.FC = () => {
	return (
		<StyledWrapper component="nav" aria-label="Elsewhere">
			<StyledLabel>Find me on</StyledLabel>
			{CONTACTS.map((contact) => (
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
