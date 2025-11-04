import type { AllQueryType } from "./AllQueryType";

export interface CreateJournalApiType {
    title: string;
    abbreviation?: string;
    ISSN?: string;
    description?: string;
    publisher?: string;
    website_url?: string;
    isActive: boolean;
    image: string;
}

export interface UpdateJournalApiType {
    title?: string;
    abbreviation?: string;
    ISSN?: string;
    description?: string;
    publisher?: string;
    website_url?: string;
    isActive?: boolean;
    image?: string;
    status?: 'ACCEPTED' | 'REJECTED' | 'PENDING';
}

export interface JournalQueryType extends AllQueryType {
    search?: string;
    searchFields?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
    status?: 'ACCEPTED' | 'REJECTED' | 'PENDING';
    isActive?: boolean;
    page?: number;
    limit?: number;
}

export interface JournalType {
    id: string;
    title: string;
    abbreviation?: string;
    ISSN?: string;
    description?: string;
    publisher?: string;
    website_url?: string;
    isActive: boolean;
    image?: string;
    user_id?: string;
    status?: 'ACCEPTED' | 'REJECTED' | 'PENDING';
    createdAt?: string;
    updatedAt?: string;
}

export interface JournalResponseType {
    statusCode: number;
    message: string;
    data: JournalType[];
    page: number;
    limit: number;
    total: number;
}

export interface JournalOneResponseType {
    statusCode: number;
    message: string;
    data: JournalType;
}
