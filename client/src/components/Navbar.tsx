import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { logout, me } from "../services/authService.ts";
import { NavbarButton, type NavbarButtonInterface } from "./NavbarButton";

const Navbar = () => {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const buttons: NavbarButtonInterface[] = [
		{ to: "/", text: t("navbar-main-menu"), id: 0 },
		{ to: "/threads/new", text: t("navbar-add-thread"), id: 1 },
	];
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
	const handleLoginRedirectionButton = () => {
		navigate("/login");
	};
	const handleRegisterRedirectionButton = () => {
		navigate("/register");
	};
	return (
		<nav className="flex flex-no-wrap fixed top-0 w-full bg-blue-600 text-slate-200 px-6 items-center shadow-lg rounded-b-sm justify-center">
			{buttons.map((e) => (
				<NavbarButton key={e.id} {...e} />
			))}
			{isLoggedIn ? (<button onClick={handleLogout}>logout</button>) : (
				<>
					<button onClick={handleLoginRedirectionButton}>Log in</button>
					<button onClick={handleRegisterRedirectionButton}>Register</button>
				</>
	)}
		</nav>
	);
};

export { Navbar };
