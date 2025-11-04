import type { AllQueryType } from "./AllQueryType"

export interface CategoryType {
    id: number
    name: string
    createdAt: string
    updatedAt: string
}

export interface CreateAndUpdateCategoryType {
    name: string
}

export interface CategoryQueryType extends AllQueryType {
    search?: string;
    searchFields?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';    
    page?: number;
    limit?: number;
}

export interface GetAllCategoryResponse {
    statusCode: number
    message: string
    data: CategoryType[]
    total: number
    page: number
    limit: number
}

export interface GetOneCategoryResponse {
    statusCode: number
    message: string
    data: CategoryType
}

export interface UpdateCategoryResponse {
    statusCode: number
    message: string
    data: CategoryType
}

export interface DeleteCategoryResponse {
    statusCode: number
    message: string
    data: CategoryType
}