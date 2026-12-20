interface NavbarButtonInterface {
    clickAction: () => void;
    text: string;

}

const ActionNavbarButton = ({ clickAction, text }: NavbarButtonInterface) => {
    return (
        <button
            className="
                inline-block
                px-4 py-4
                text-slate-200
                font-medium
                transition-all duration-200 ease-in-out
                bg-red-600
                hover:bg-red-500
                hover:text-white
                hover:shadow-md
                active:scale-95
                cursor-pointer"
            onClick={clickAction}
        >
            {text}
        </button>
    );
};

export { ActionNavbarButton, type NavbarButtonInterface };
