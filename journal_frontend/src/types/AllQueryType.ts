import type { FileTypeEnum, StatusEnum, UserRole } from "@/lib/constants/enums";

export interface AllQueryType {
  page?: number; 
  limit?: number; 
  search?: string; 
  searchFields?: string; 
  sortBy?: string; 
  sortOrder?: 'asc' | 'desc'; 
  status?: StatusEnum; 
  fileType?: FileTypeEnum; 
  role?: UserRole; 
  fullName?: string; 
}
