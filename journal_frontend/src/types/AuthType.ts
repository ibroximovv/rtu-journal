import type { AllQueryType } from "./AllQueryType"

export interface UserType {
    id: string
    full_name: string
    username: string
    password: string
    email: string
    role: 'USER' | 'STUDENT' | 'ADMIN'
    createdAt: string
    updatedAt: string
}

export interface LoginType {
    username: string
    password: string
}

export interface RegisterType {
    full_name: string
    username: string
    password: string
    role: 'USER' | 'STUDENT'
}

export interface UpdateUserType {
    full_name?: string
    username?: string
    password?: string
    role?: 'USER' | 'STUDENT'
}

export interface UpdateUserResponse {
    statusCode: number
    message: string
    data: UpdateUserType
}

export interface GetAllUserResponse {
    statusCode: number
    message: string
    data: UserType[]
    page: number
    limit: number
    total: number
}

export interface GetOneUserResponse {
    statusCode: number
    message: string
    data: UserType
}

export interface DeleteUserResponse {
    statusCode: number
    message: string
    data: UserType
}

export interface LoginResponse {
    statusCode: number
    message: string
    data: UserType
}

export interface RegisterResponse {
    statusCode: number
    message: string
    data: UserType
}

export interface AuthQueryType extends AllQueryType {
    search?: string;
    searchFields?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';    
    page?: number;
    limit?: number;
    role?: 'USER' | 'STUDENT' | 'ADMIN';
}