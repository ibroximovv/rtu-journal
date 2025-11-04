import type { AllQueryType } from "./AllQueryType"

export interface ArticleType {
    id: number
    issue_id: number
    title: string
    doi: string
    abstract: string
    submission_date: string
    acceptance_date: string
    published_date: string
    page_start: number
    page_end: number
    category_id: number
    createdAt: string
    updatedAt: string
    user_id: string
}

export interface CreateArticleType {
    issue_id: number
    title: string
    doi?: string
    abstract?: string
    submission_date?: string
    acceptance_date?: string
    published_date?: string
    page_start?: number
    page_end?: number
    category_id: number
    user_id?: string
}

export interface UpdateArticleType {
    id: number
    issue_id?: number
    title?: string
    doi?: string
    abstract?: string
    submission_date?: string
    acceptance_date?: string
    published_date?: string
    page_start?: number
    page_end?: number
    category_id?: number
    user_id?: string
    status?: 'PENDING' | 'ACCEPTED' | 'REJECTED'
    isActive?: boolean
}

export interface GetArticleResponseType {
    statusCode: number
    message: string
    data: ArticleType[]
    total: number
    page: number
    limit: number
}

export interface GetArticleOneResponseType {
    statusCode: number
    message: string
    data: ArticleType
}

export interface UpdateArticleResponseType {
    statusCode: number
    message: string
    data: ArticleType
}

export interface DeleteArticleResponseType {
    statusCode: number
    message: string
    data: ArticleType
}

export interface ArticleQueryType extends AllQueryType {
    page?: number;
    limit?: number;
    search?: string;
    searchFields?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    status?: 'PENDING' | 'ACCEPTED' | 'REJECTED'
}