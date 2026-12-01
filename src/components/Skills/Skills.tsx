import { Typography } from "@mui/material";
import { StyledChip, StyledSkills, StyledWrapper } from "./Skills.styles";

const skills = [
	// Programming languages
	"Python",
	"SQL",
	"Java",
	"TypeScript",
	"C++",
	"HTML/CSS",
	// Data & databases
	"PostgreSQL",
	"DynamoDB",
	"Supabase",
	"Data Visualization",
	// Frameworks & APIs
	"React",
	"Material UI",
	// DevOps & cloud
	"Git/GitHub",
	"CI/CD",
	"Docker",
	"Terraform/Terragrunt",
	"Ansible",
	"AWS Lambda",
	"AWS SNS",
	// Practices
	"Agile",
	"Requirements Gathering",
	"Technical Documentation",
	"Production Support",
	"Figma",
	"AI-Assisted Development (Claude, GitHub Copilot)",
	// Tools
	"VS Code",
	"LaTeX",
	// Languages
	"English (Native)",
	"Spanish (Advanced)",
];

export const Skills: React.FC = () => {
	return (
		<StyledWrapper component="section">
			<Typography variant="h5" component="h2">
				Skills
			</Typography>
			<StyledSkills>
				{skills.map((skill) => (
					<StyledChip key={skill} label={skill} />
				))}
			</StyledSkills>
		</StyledWrapper>
	);
};
