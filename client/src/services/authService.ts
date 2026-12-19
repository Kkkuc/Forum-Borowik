import api from '../axios';
import type {RegisterPayload} from "../util/types/auth/RegisterPayload.ts";

export async function register(payload: RegisterPayload) {
    return await api.post('/register', payload);

    // TODO: maybe we should login automatically after registration
}