import { Typography } from "@mui/material";
import { ProjectCard, ProjectGrid, Section } from "@/components";
import { useProjects } from "@/hooks";

export const AllProjects: React.FC = () => {
	const { projects } = useProjects();

	return (
		<Section>
			<Typography variant="h2" component="h1" color="primary.800">
				My Projects.
			</Typography>
			<ProjectGrid>
				{projects.map((p) => (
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
