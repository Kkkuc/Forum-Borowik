import api from "../axios";
import type { RegisterPayload } from "../util/types/auth/RegisterPayload.ts";
import type {LoginCredentials} from "../util/types/auth/LoginCredentials.ts";

export async function register(payload: RegisterPayload) {
	return api
		.post("/auth/register", payload)
		.then((res) => {
			console.log("successful registration");
			return res;
		})
		.catch((error) => {
			console.log(error);
			throw error;
		});

	// TODO: maybe we should login automatically after registration
}

export async function login(credentials: LoginCredentials) {
	return api.post("auth/login", credentials, {withCredentials: true});
}

export async function me(){
	return api.get("auth/me", {withCredentials: true});
}

export async function logout(){
	return api.post("auth/logout", {withCredentials: true});
}
