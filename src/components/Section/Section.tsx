import type { ReactNode } from "react";
import { StyledSection } from "./Section.styles";

export const Section: React.FC<{ children: ReactNode }> = ({ children }) => {
	return <StyledSection component="section">{children}</StyledSection>;
};
