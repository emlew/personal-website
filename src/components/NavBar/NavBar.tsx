import { Link } from "@mui/material";
import { NavLink } from "react-router-dom";
import bike from "@/assets/bike.svg";
import { CONTACT_MAILTO } from "@/constants/links";
import { Envelope } from "@phosphor-icons/react";
import {
  StyledButton,
  StyledButtonLabel,
  StyledImage,
  StyledImgWrapper,
  StyledInner,
  StyledLinks,
  StyledName,
  StyledNameAndLogo,
  StyledNavBar,
} from "./NavBar.styles";

export const NavBar: React.FC = () => {
  return (
    <StyledNavBar component="header">
      <StyledInner component="nav" aria-label="Main">
        <StyledNameAndLogo to="/" aria-label="Emily Lewis, home">
          <StyledImgWrapper>
            <StyledImage src={bike} alt="" />
          </StyledImgWrapper>
          <StyledName>Emily Lewis</StyledName>
        </StyledNameAndLogo>
        <StyledLinks>
          {/* NavLink adds an "active" class on the current page. */}
          <Link component={NavLink} to="/" end>
            Home
          </Link>
          <Link component={NavLink} to="/projects">
            Projects
          </Link>
          <StyledButton
            variant="contained"
            href={CONTACT_MAILTO}
            aria-label="Let's Talk"
          >
            <Envelope size={20} aria-hidden />
            <StyledButtonLabel>Let's Talk</StyledButtonLabel>
          </StyledButton>
        </StyledLinks>
      </StyledInner>
    </StyledNavBar>
  );
};
