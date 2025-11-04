import type { AllQueryType } from "./AllQueryType"

export interface IssueType {
    id: number
    volume_id: number
    issue_number: number
    publication_date: number
}

export interface CreateIssueType {
    volume_id: number
    issue_number: number
    publication_date: number
}

export interface UpdateIssueType {
    volume_id?: number
    issue_number?: number
    publication_date?: number
}

export interface GetIssueResponseType {
    statusCode: number
    message: string
    data: IssueType[]
    total: number
    page: number
    limit: number
}

export interface GetIssueOneResponseType {
    statusCode: number
    message: string
    data: IssueType
}

export interface UpdateIssueResponseType {
    statusCode: number
    message: string
    data: IssueType
}

export interface DeleteIssueResponseType {
    statusCode: number
    message: string
    data: IssueType
}

export interface IssueQueryType extends AllQueryType {
    page?: number;
    limit?: number;
    search?: string;
    searchFields?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}