import type { AllQueryType } from "./AllQueryType"

export interface ArticleKeywordType {
    id: number
    article_id: number
    keyword_id: number
    createdAt: string
    updatedAt: string
}

export interface CreateArticleKeywordType {
    article_id: number
    keyword_id: number
}

export interface UpdateArticleKeywordType {
    article_id?: number
    keyword_id?: number
}

export interface GetArticleKeywordResponseType {
    statusCode: number
    message: string
    data: ArticleKeywordType[]
    total: number
    page: number
    limit: number
}

export interface GetArticleKeywordOneResponseType {
    statusCode: number
    message: string
    data: ArticleKeywordType
}

export interface UpdateArticleKeywordResponseType {
    statusCode: number
    message: string
    data: ArticleKeywordType
}

export interface DeleteArticleKeywordResponseType {
    statusCode: number
    message: string
    data: ArticleKeywordType
}

export interface ArticleKeywordQueryType extends AllQueryType {
    page?: number;
    limit?: number;
    search?: string;
    searchFields?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}
