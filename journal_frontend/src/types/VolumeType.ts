import type { AllQueryType } from "./AllQueryType"

export interface VolumeType {
    id: number
    journal_id: number
    year: number
    volume_number: number    
    createdAt: string
    updatedAt: string
}

export interface VolumeQueryType extends AllQueryType {
    search?: string;
    searchFields?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';    
    page?: number;
    limit?: number;
}

export interface CreateVolumeType {
    journal_id: number
    year: number
    volume_number: number    
}

export interface UpdateVolumeType {
    journal_id?: number
    year?: number
    volume_number?: number    
}

export interface GetVolumeResponseType {
    statusCode: number
    message: string
    data: VolumeType[]
    total: number
    page: number
    limit: number
}

export interface CreateVolumeResponseType {
    statusCode: number
    message: string
    data: VolumeType
}

export interface GetVolumeOneResponseType {
    statusCode: number
    message: string
    data: VolumeType
}

export interface UpdateVolumeResponseType {
    statusCode: number
    message: string
    data: VolumeType
}

export interface DeleteVolumeResponseType {
    statusCode: number
    message: string
    data: VolumeType
}
