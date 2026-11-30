import { Button, Typography } from "@mui/material";
import { ProjectCard, ProjectGrid, Section } from "@/components";
import { StyledHeader, StyledIntro } from "./Projects.styles";
import { useProjects } from "@/hooks";
import { ArrowCircleRight } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

const FEATURED_COUNT = 3;

export const Projects: React.FC = () => {
	const { projects } = useProjects();

	return (
		<Section>
			<StyledHeader>
				<StyledIntro>
					<Typography variant="h4" component="h2">
						My Projects.
					</Typography>
					<Typography>
						I like to apply my learning through projects. Here are my most
						recent ones.
					</Typography>
				</StyledIntro>
				<Button component={Link} to="/projects" variant="contained">
					All Projects
					<ArrowCircleRight size={20} />
				</Button>
			</StyledHeader>
			<ProjectGrid>
				{projects.slice(0, FEATURED_COUNT).map((p) => (
					<ProjectCard
						key={p.title}
						title={p.title}
						icon={p.icon}
						link={p.link}
					>
						{p.description}
					</ProjectCard>
				))}
			</ProjectGrid>
		</Section>
	);
};
