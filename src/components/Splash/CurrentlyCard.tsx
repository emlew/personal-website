import { CURRENTLY } from "@/constants/currently";
import { BookOpen, MusicNotes } from "@phosphor-icons/react";
import {
	StyledCurrently,
	StyledCurrentlyLabel,
	StyledCurrentlyRow,
} from "./Splash.styles";

/** Small card overlapping the hero photo: what Emily is reading / playing. */
export const CurrentlyCard: React.FC = () => {
	return (
		<StyledCurrently>
			<StyledCurrentlyLabel>Currently</StyledCurrentlyLabel>
			<StyledCurrentlyRow>
				<BookOpen size={18} aria-hidden />
				<span>
					Reading <strong>{CURRENTLY.reading}</strong>
				</span>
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
