import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { LineEdit } from "../components/LineEdit";
import { LoginCard } from "../components/LoginCard";
import { LoginCardDescription } from "../components/LoginCardDescription";
import { PrimaryColorButton } from "../components/PrimaryColorButton";
import { login as Login } from "../services/authService.ts";
import type { LoginCredentials } from "../util/types/auth/LoginCredentials.ts";

const LoginPage = () => {
	const [login, setLogin] = useState<string>("");
	const [password, setPassword] = useState<string>("");
	const navigate = useNavigate();
	const { t } = useTranslation();

	const HandleLogin = async () => {
		const credentials: LoginCredentials = {
			login: login,
			password: password,
		};
		const res = await Login(credentials);
		console.log(res);
		navigate("/");
	};
	return (
		<LoginCard>
			<h1 className="text-center dark:text-slate-50 pb-2">
				{t("login-page-header-text")}
			</h1>
			<LineEdit
				text={login}
				setText={setLogin}
				type="text"
				placeholder={t("login-page-login-field-placeholder")}
			/>
			<LineEdit
				text={password}
				setText={setPassword}
				type="password"
				placeholder={t("login-page-password-field-placeholder")}
			/>
			<PrimaryColorButton
				value={t("login-page-primary-button-text")}
				// TODO: we should consider adding constants instead of paths:V
				clickAction={HandleLogin}
			/>

			<LoginCardDescription
				redirectUrl="/register"
				translationKey="login-page-register-page-redirect"
			/>
		</LoginCard>
	);
};

export { LoginPage };
