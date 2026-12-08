import { useCurrentlyReading } from "@/hooks";
import { Link, Skeleton } from "@mui/material";
import { BookOpen, MusicNotes } from "@phosphor-icons/react";
import {
	StyledCurrently,
	StyledCurrentlyLabel,
	StyledCurrentlyRow,
} from "./Splash.styles";
import { CURRENTLY } from "@/constants/currently";

/** The "Reading" line: live from Goodreads, with a static fallback. */
const Reading: React.FC = () => {
	const reading = useCurrentlyReading();
	switch (reading.status) {
		case "loading":
			return (
				<span>
					Reading{" "}
					<Skeleton
						variant="text"
						width={140}
						sx={{ display: "inline-block", verticalAlign: "middle" }}
						aria-label="Loading current book"
					/>
				</span>
			);
		case "reading":
			return (
				<span>
					Reading{" "}
					<Link
						href={reading.book.url}
						target="_blank"
						rel="noreferrer"
						title={
							reading.book.author
								? `${reading.book.title} by ${reading.book.author}`
								: reading.book.title
						}
					>
						<strong>{reading.book.title}</strong>
					</Link>
				</span>
			);
		case "between-books":
			return (
				<span>
					<strong>Between books</strong>
				</span>
			);
		case "error":
			return (
				<span>
					Reading <strong>Between books</strong>
				</span>
			);
	}
};

/** Small card overlapping the hero photo: what Emily is reading / playing. */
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
				<span>
					On repeat <strong>{CURRENTLY.onRepeat}</strong>
				</span>
			</StyledCurrentlyRow>
		</StyledCurrently>
	);
};
