interface AreaEditInterface {
	text: string;
	setText: (value: string | ((prev: string) => string)) => void;
	placeholder?: string;
	maxSize: number;
}

const AreaEdit = ({
	text,
	setText,
	placeholder,
	maxSize,
}: AreaEditInterface) => {
	return (
		<textarea
			className="
                w-full
				rounded-sm
				border border-gray-300
				bg-slate-50
                dark:bg-slate-600
				px-4 py-2.5
				text-gray-900
                dark:text-slate-50
                dark:caret-slate-50
				placeholder:text-gray-400
				shadow-sm
				outline-none
				transition-all duration-200
				hover:border-blue-400
				focus:border-blue-600
				focus:ring-2
				focus:ring-blue-600/20
				resize-y
				max-h-80
				min-h-32"
			maxLength={maxSize ?? 500}
			value={text}
			onChange={(e) => setText(e.target.value)}
			placeholder={placeholder ?? ""}
		/>
	);
};

export { AreaEdit, type AreaEditInterface };
