import type { AllQueryType } from "./AllQueryType"

export interface ArticleAuthType {
    id: number
    article_id: number
    user_id: number | null
    author_order: number | null
    author_id: number
    createdAt: string
    updatedAt: string   
}

export interface CreateArticleAuthType {
    article_id: number
    author_order?: number
    author_id: number
}

export interface UpdateArticleAuthType {
    article_id?: number
    author_order?: number
    author_id?: number
}

export interface GetArticleAuthResponseType {
    statusCode: number
    message: string
    data: ArticleAuthType[]
    total: number
    page: number
    limit: number
}

export interface GetArticleAuthOneResponseType {
    statusCode: number
    message: string
    data: ArticleAuthType
}

export interface UpdateArticleAuthResponseType {
    statusCode: number
    message: string
    data: ArticleAuthType
}

export interface DeleteArticleAuthResponseType {
    statusCode: number
    message: string
    data: ArticleAuthType
}

export interface ArticleAuthQueryType extends AllQueryType {
    page?: number;
    limit?: number;
    search?: string;
    searchFields?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}
