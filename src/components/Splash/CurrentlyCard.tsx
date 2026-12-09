import { useCurrentlyListening, useCurrentlyReading } from "@/hooks";
import { Link, Skeleton } from "@mui/material";
import { BookOpen, MusicNotes } from "@phosphor-icons/react";
import {
	StyledCurrently,
	StyledCurrentlyLabel,
	StyledCurrentlyRow,
} from "./Splash.styles";
import { CONTACTS } from "@/constants/links";

const LoadingTitle: React.FC<{ label: string }> = ({ label }) => (
	<Skeleton
		variant="text"
		width={140}
		sx={{ display: "inline-block", verticalAlign: "middle" }}
		aria-label={label}
	/>
);

const TitleLink: React.FC<{ href: string; title: string; by?: string }> = ({
	href,
	title,
	by,
}) => (
	<Link
		href={href}
		target="_blank"
		rel="noreferrer"
		title={by ? `${title} by ${by}` : title}
	>
		<strong>{title}</strong>
	</Link>
);

const Reading: React.FC = () => {
	const reading = useCurrentlyReading();
	const goodreadsLink =
		CONTACTS.find((c) => c.label === "Goodreads")?.link ?? "";

	if (reading.status === "loading") {
		return (
			<span>
				Reading <LoadingTitle label="Loading current book" />
			</span>
		);
	}
	if (reading.status === "ready" && reading.data) {
		const { url, title, author } = reading.data;
		return (
			<span>
				Reading <TitleLink href={url} title={title} by={author} />
			</span>
		);
	}
	// Empty shelf, or the request failed.
	return (
		<span>
			<TitleLink href={goodreadsLink} title="Between books" />
		</span>
	);
};

const Listening: React.FC = () => {
	const listening = useCurrentlyListening();
	const spotifyLink = CONTACTS.find((c) => c.label === "Spotify")?.link ?? "";

	if (listening.status === "loading") {
		return (
			<span>
				Listening to <LoadingTitle label="Loading top artist" />
			</span>
		);
	}
	if (listening.status === "ready" && listening.data) {
		const { url, name } = listening.data;
		return (
			<span>
				Listening to <TitleLink href={url} title={name} />
			</span>
		);
	}
	// Not enough listening history, or the request failed.
	return (
		<span>
			Listening to <TitleLink href={spotifyLink} title="good music" />
		</span>
	);
};

export const CurrentlyCard: React.FC = () => {
	return (
		<StyledCurrently>
			<StyledCurrentlyLabel>Currently</StyledCurrentlyLabel>
			<StyledCurrentlyRow>
				<BookOpen size={18} aria-hidden />
				<Reading />
			</StyledCurrentlyRow>
			<StyledCurrentlyRow>
				<MusicNotes size={18} aria-hidden />
				<Listening />
			</StyledCurrentlyRow>
		</StyledCurrently>
	);
};
