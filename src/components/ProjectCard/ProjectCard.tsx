import { ReactNode } from "react";
import { Typography } from "@mui/material";
import { ArrowUpRight } from "@phosphor-icons/react";
import {
  StyledCard,
  StyledHeader,
  StyledIcon,
  StyledTitle,
} from "./ProjectCard.styles";

export const ProjectCard: React.FC<{
  title: string;
  icon: ReactNode;
  link: string;
  children: ReactNode;
}> = ({ title, icon, link, children }) => {
  return (
    <StyledCard component="a" href={link} target="_blank" rel="noopener">
      <StyledHeader>
        <StyledIcon>{icon}</StyledIcon>
        <StyledTitle variant="h6" component="h3">
          {title}
        </StyledTitle>
        <ArrowUpRight size={20} aria-hidden />
      </StyledHeader>
      <Typography variant="body2">{children}</Typography>
    </StyledCard>
  );
};
