import { StyledLink, StyledLogo, StyledWrapper } from "./ContactInfo.styles";
import GitHub from "@/assets/github.svg";
import LinkedIn from "@/assets/linkedin.svg";
import Spotify from "@/assets/spotify.svg";
import GoodReads from "@/assets/goodreads.svg";

type Contact = {
  image: string;
  alt: string;
  link: string;
};

const contacts: Contact[] = [
  {
    image: GitHub,
    alt: "GitHub",
    link: "https://github.com/emlew",
  },
  {
    image: LinkedIn,
    alt: "LinkedIn",
    link: "https://www.linkedin.com/in/emily-lewis-390a51228/",
  },
  {
    image: Spotify,
    alt: "Spotify",
    link: "https://open.spotify.com/user/em.lewi?si=b7cd18867b654a65",
  },
  {
    image: GoodReads,
    alt: "Goodreads",
    link: "https://www.goodreads.com/user/show/159340810-emily-lewis",
  },
];

export const ContactInfo: React.FC = () => {
  return (
    <StyledWrapper component="nav" aria-label="Social links">
      {contacts.map((contact) => (
        <StyledLink
          key={contact.alt}
          href={contact.link}
          target="_blank"
          rel="noopener"
        >
          <StyledLogo src={contact.image} alt={contact.alt} />
        </StyledLink>
      ))}
    </StyledWrapper>
  );
};
