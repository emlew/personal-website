import { Link } from "@mui/material";
import {
  StyledButton,
  StyledButtonLabel,
  StyledImage,
  StyledImgWrapper,
  StyledLinks,
  StyledName,
  StyledNameAndLogo,
  StyledNavBar,
} from "./NavBar.styles";
import { Link as RouterLink } from "react-router-dom";
import bike from "@/assets/bike.svg";
import { Envelope } from "@phosphor-icons/react";
import { CONTACT_MAILTO } from "@/constants/links";

export const NavBar: React.FC = () => {
  return (
    <StyledNavBar component="nav">
      <StyledNameAndLogo to="/" aria-label="Emily Lewis, home">
        <StyledImgWrapper>
          <StyledImage src={bike} alt="" />
        </StyledImgWrapper>
        <StyledName>Emily Lewis</StyledName>
      </StyledNameAndLogo>
      <StyledLinks>
        <Link component={RouterLink} to="/">
          Home
        </Link>
        <Link component={RouterLink} to="/projects">
          Projects
        </Link>
        <StyledButton
          variant="contained"
          href={CONTACT_MAILTO}
          aria-label="Let's Talk"
        >
          <Envelope size={20} />
          <StyledButtonLabel>Let's Talk</StyledButtonLabel>
        </StyledButton>
      </StyledLinks>
    </StyledNavBar>
  );
};
