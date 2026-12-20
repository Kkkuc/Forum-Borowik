import type {IdentityError} from "../util/types/auth/IdentityError.ts";


interface LoginCardErrors {
    errors: IdentityError[];
}

const style = "text-red-500 font-bold"
const LoginCardErrors = ({errors}: LoginCardErrors) => {
    return (
        <div className = {style}
        >
            {errors.map((err) => (
                <ul key={err.code}>
                    {err.description}
                </ul>
            ))}
        </div>
    );
}

export {LoginCardErrors}