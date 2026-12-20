import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { logout, me } from "../services/authService.ts";
import { NavbarButton, type NavbarButtonInterface } from "./NavbarButton";
import {ActionNavbarButton} from "./ActionNavbarButton.tsx";

const Navbar = () => {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const [isLoggedIn, setIsLoggedIn] = useState(false);

	useEffect(() => {
		me()
			.then(() => setIsLoggedIn(true))
			.catch(() => setIsLoggedIn(false));
	}, []);

	const handleLogout = async () => {
		await logout();
		setIsLoggedIn(false);
		navigate(0);
	};

	const buttons: NavbarButtonInterface[] = [
		{ to: "/", text: t("navbar-main-menu"), id: 0 },
		{ to: "/threads/new", text: t("navbar-add-thread"), id: 1 },
		...(!isLoggedIn
			? [
				{ to: "/login", text: t("navbar-login"), id: 2 },
				{ to: "/register", text: t("navbar-register"), id: 3 },
			] : [])
	];

	return (
		<nav className="flex flex-no-wrap fixed top-0 w-full bg-blue-600 text-slate-200 px-6 items-center shadow-lg rounded-b-sm justify-center">
			{buttons.map((e) => (
				<NavbarButton key={e.id} {...e} />
			))}
			{isLoggedIn &&
				<ActionNavbarButton
					clickAction={handleLogout}
					text={t("navbar-logout")}
				/>}
		</nav>
	);
};

export { Navbar };
