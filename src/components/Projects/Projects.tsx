import { Link, Typography } from "@mui/material";
import { ProjectCard, ProjectGrid, Section } from "@/components";
import { StyledHeader, StyledPeek } from "./Projects.styles";
import { useProjects } from "@/hooks";
import { Link as RouterLink } from "react-router-dom";

const FEATURED_COUNT = 3;

/** "Selected projects" preview below the hero; titles only. */
export const Projects: React.FC = () => {
	const { projects } = useProjects();

	return (
		<Section>
			<StyledPeek>
				<StyledHeader>
					<Typography variant="h2">Selected projects</Typography>
					<Link component={RouterLink} to="/projects">
						See all projects →
					</Link>
				</StyledHeader>
				<ProjectGrid>
					{projects.slice(0, FEATURED_COUNT).map((p) => (
						<ProjectCard
							key={p.title}
							title={p.title}
							icon={p.icon}
							link={p.link}
						/>
					))}
				</ProjectGrid>
			</StyledPeek>
		</Section>
	);
};
