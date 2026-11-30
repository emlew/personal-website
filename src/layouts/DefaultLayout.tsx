import { NavBar } from "@/components";
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { MainContent, StyledWrapper } from "./DefaultLayout.styles";

export const DefaultLayout: React.FC = () => {
	const { pathname } = useLocation();

	useEffect(() => {
		window.scrollTo(0, 0);
	}, [pathname]);

	return (
		<StyledWrapper>
			<NavBar />
			<MainContent component="main">
				<Outlet />
			</MainContent>
		</StyledWrapper>
	);
};
