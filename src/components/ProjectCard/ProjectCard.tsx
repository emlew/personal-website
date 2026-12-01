import { ReactNode } from "react";
import { Typography } from "@mui/material";
import {
	StyledBody,
	StyledCard,
	StyledDescription,
	StyledThumb,
} from "./ProjectCard.styles";

export const ProjectCard: React.FC<{
	title: string;
	icon: ReactNode;
	link: string;
	children?: ReactNode;
}> = ({ title, icon, link, children }) => {
	return (
		<StyledCard href={link} target="_blank" rel="noopener">
			<StyledThumb aria-hidden="true">{icon}</StyledThumb>
			<StyledBody>
				<Typography variant="h3">{title}</Typography>
				{children && <StyledDescription>{children}</StyledDescription>}
			</StyledBody>
		</StyledCard>
	);
};
