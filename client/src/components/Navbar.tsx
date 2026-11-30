import { useTranslation } from "react-i18next";
import { NavbarButton, type NavbarButtonInterface } from "./NavbarButton";

const Navbar = () => {
	const { t } = useTranslation();
	const buttons: NavbarButtonInterface[] = [
		{ to: "/", text: t("navbar-main-menu"), id: 0 },
		{ to: "/threads/new", text: t("navbar-add-thread"), id: 1 },
	];
	return (
		<nav className="flex flex-no-wrap fixed top-0 w-full bg-blue-600 text-slate-200 px-6 items-center shadow-lg rounded-b-sm justify-center">
			{buttons.map((e) => (
				<NavbarButton key={e.id} {...e} />
			))}
		</nav>
	);
};

export { Navbar };
