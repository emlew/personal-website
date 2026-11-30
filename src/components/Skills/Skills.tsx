import { Typography } from "@mui/material";
import { StyledChip, StyledSkills, StyledWrapper } from "./Skills.styles";

const skills = ["React", "TypeScript", "Figma", "Vue", "R", "Node.js"];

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
