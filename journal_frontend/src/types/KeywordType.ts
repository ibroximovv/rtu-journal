import type { AllQueryType } from "./AllQueryType"

export interface KeywordType {
    id: number
    name: string
    createdAt: string
    updatedAt: string
}

export interface CreateKeywordType {
    name: string
}

export interface UpdateKeywordType {
    name?: string
}

export interface GetKeywordResponseType {
    statusCode: number
    message: string
    data: KeywordType[]
    total: number
    page: number
    limit: number
}

export interface GetKeywordOneResponseType {
    statusCode: number
    message: string
    data: KeywordType
}

export interface UpdateKeywordResponseType {
    statusCode: number
    message: string
    data: KeywordType
}

export interface DeleteKeywordResponseType {
    statusCode: number
    message: string
    data: KeywordType
}

export interface KeywordQueryType extends AllQueryType {
    page?: number;
    limit?: number;
    search?: string;
    searchFields?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}
