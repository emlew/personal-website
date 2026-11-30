import picture from "@/assets/DSC_0564.JPG";
import { CONTACT_MAILTO, CV_PATH } from "@/constants/links";
import { ContactInfo } from "../ContactInfo";
import { Button, Typography } from "@mui/material";
import { DownloadSimple, Envelope } from "@phosphor-icons/react";
import {
	StyledActions,
	StyledBlurb,
	StyledImage,
	StyledWrapper,
} from "./Splash.styles";

export const Splash: React.FC = () => {
	return (
		<StyledWrapper component="section">
			<ContactInfo />
			<StyledImage src={picture} alt="Emily Lewis" />
			<StyledBlurb>
				<Typography variant="h3" component="h1">
					Hello, I'm Emily Lewis.
				</Typography>
				<Typography variant="h6" component="p">
					I'm a software developer from the Midwest who likes to design and
					build great products.
				</Typography>
				<Typography>
					I have an interest in UI/UX and studied Computer Science and
					Mathematics at DePauw University. Outside of code, I love playing
					piano, watching soccer, reading books, biking, and volunteering in
					the community.
				</Typography>
				<StyledActions>
					<Button variant="contained" href={CONTACT_MAILTO}>
						<Envelope size={20} />
						Let's Talk
					</Button>
					<Button variant="outlined" href={CV_PATH} download>
						<DownloadSimple size={20} />
						Download CV
					</Button>
				</StyledActions>
			</StyledBlurb>
		</StyledWrapper>
	);
};
