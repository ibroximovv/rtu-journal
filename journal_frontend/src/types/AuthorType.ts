import type { AllQueryType } from "./AllQueryType"

export interface AuthorType {
    id: number
    first_name: string
    last_name: string
    email: string | null
    affiliation: string | null
    user_id: string | null
    orcid: string | null
    createdAt: string
    updatedAt: string
}

export interface CreateAuthorType {
    first_name: string
    last_name: string
    email?: string | null
    affiliation?: string | null
    orcid?: string | null
}

export interface UpdateAuthorType {
    first_name?: string
    last_name?: string
    email?: string | null
    affiliation?: string | null
    orcid?: string | null
}

export interface GetAuthorResponseType {
    statusCode: number
    message: string
    data: AuthorType[]
    total: number
    page: number
    limit: number
}

export interface GetAuthorOneResponseType {
    statusCode: number
    message: string
    data: AuthorType
}

export interface UpdateAuthorResponseType {
    statusCode: number
    message: string
    data: AuthorType
}

export interface DeleteAuthorResponseType {
    statusCode: number
    message: string
    data: AuthorType
}

export interface AuthorQueryType extends AllQueryType {
    page?: number;
    limit?: number;
    search?: string;
    searchFields?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}