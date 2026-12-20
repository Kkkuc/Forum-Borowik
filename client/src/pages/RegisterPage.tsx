import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { LineEdit } from "../components/LineEdit";
import { LoginCard } from "../components/LoginCard";
import { LoginCardDescription } from "../components/LoginCardDescription";
import { PrimaryColorButton } from "../components/PrimaryColorButton";
import { register } from "../services/authService.ts";
import type { RegisterPayload } from "../util/types/auth/RegisterPayload.ts";
import { LoginCardErrors } from "../components/LoginCardErrors.tsx";
import type {IdentityError} from "../util/types/auth/IdentityError.ts";
const RegisterPage = () => {
	const [username, setUsername] = useState<string>("");
	const [email, setEmail] = useState<string>("");
	const [login, setLogin] = useState<string>("");
	const [password, setPassword] = useState<string>("");
	const [confirmPassword, setConfirmPassword] = useState<string>("");
	const [errors, setErrors] = useState<IdentityError[]>([]);
	const navigate = useNavigate();
	const { t } = useTranslation();

	const handleRegister = async () => {
		if (password !== confirmPassword) {
			setErrors([
				{
					code: "PasswordMismatch",
					description: t("register-page-password-dont-match"),
				},
			]);
			return;
		}
		const payload: RegisterPayload = {
			username: username,
			email: email,
			login: login,
			password: password,
			confirmPassword: confirmPassword,
		};
		try {
			await register(payload);
			navigate("/login");
		} catch (err) {
			if (Array.isArray(err.response?.data)) {
				setErrors(err.response.data);
			} else {
				setErrors([
					{
						code: "Unknown",
						description: t("register-page-unknown-error"),
					},
				]);
			}
		}
	};

	return (
		<LoginCard>
			<h1 className="text-center dark:text-slate-50 pb-2">
				{t("register-page-header-text")}
			</h1>
			<LineEdit
				text={username}
				setText={setUsername}
				type="text"
				placeholder={t("login-page-Username-field-placeholder")}
			/>
			<LineEdit
				text={email}
				setText={setEmail}
				type="text"
				placeholder={t("login-page-email-field-placeholder")}
			/>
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
			<LineEdit
				text={confirmPassword}
				setText={setConfirmPassword}
				type="password"
				placeholder={t("register-page-confirm-password-field-placeholder")}
			/>
			<PrimaryColorButton
				value={t("register-page-primary-button-text")}
				clickAction={handleRegister}
			/>
			<LoginCardDescription
				redirectUrl="/login"
				translationKey="register-page-login-page-redirect"
			/>
			<LoginCardErrors
				errors = {errors}
			/>
		</LoginCard>
	);
};

export { RegisterPage };
