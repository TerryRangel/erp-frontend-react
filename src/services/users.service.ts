import { api } from '../lib/http';
import type { UsersResponse, CreateUserRequest, ToggleUserActiveRequest, UpdateUserRequest, User } from '../types/user.types';

interface GetUsersParams {
    limit?: number;
    cursor?: string | null;
}

export async function getUsers(params: GetUsersParams = {}) {
    const { data } = await api.get<UsersResponse>('/users', { 
        limit: params.limit ?? 20,
        ...(params.cursor ? { cursor: params.cursor } : {}), 
    });
    return data;
}

export async function createUser(payload: CreateUserRequest) {
    const { data } = await api.post<{ ok: boolean; user: User }>('/users', payload);
    return data;
}

export async function updateUser(id: string, payload: UpdateUserRequest) {
    const { data } = await api.patch<{ ok: boolean }>(`/users/${id}`, payload);
    return data;
}

export async function toggleUserActive(userId: string, payload: ToggleUserActiveRequest) {
    const { data } = await api.patch<{ ok: boolean; user: User }>(`/users/${userId}/active`, payload);
    return data;
}