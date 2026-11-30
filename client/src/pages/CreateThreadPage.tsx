import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AreaEdit } from "../components/AreaEdit";
import { LineEdit } from "../components/LineEdit";
import { LoginCard } from "../components/LoginCard";
import { PrimaryColorButton } from "../components/PrimaryColorButton";

const CreateThreadPage = () => {
	const [title, setTitle] = useState("");
	const [content, setContent] = useState("");
	const { t } = useTranslation();

	return (
		<div className="flex flex-col items-center bg-slate-100 dark:bg-slate-500 min-h-screen">
			<LoginCard>
				<h2>{t("add-thread-header")}</h2>
				<LineEdit
					text={title}
					setText={setTitle}
					type="text"
					placeholder={t("add-thread-title-placeholder")}
				/>
				<AreaEdit
					text={content}
					setText={setContent}
					maxSize={500}
					placeholder={t("add-thread-content-placeholder")}
				/>
				<PrimaryColorButton
					value={t("add-thread-submit-button")}
					clickAction={() => {}}
				/>
			</LoginCard>
		</div>
	);
};

export { CreateThreadPage };
