import api from '../axios';
import type {RegisterPayload} from "../util/types/auth/RegisterPayload.ts";

export async function register(payload: RegisterPayload) {
    return api.post('/auth/register', payload)
        .then((res) => {
            console.log('successful registration');
            return res;
        })
        .catch(error => {
            console.log(error);
            throw error;
        })


    // TODO: maybe we should login automatically after registration
}