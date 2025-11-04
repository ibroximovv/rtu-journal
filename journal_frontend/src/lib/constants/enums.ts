export const StatusEnum = {
  PENDING: "PENDING",
  ACCEPTED: "ACCEPTED",
  REJECTED: "REJECTED",
} as const;

export type StatusEnum = typeof StatusEnum[keyof typeof StatusEnum];

export const FileTypeEnum = {
  PDF: "PDF",
  DOC: "DOC",
  DOCX: "DOCX",
  WORD: "WORD",
} as const;
export type FileTypeEnum = typeof FileTypeEnum[keyof typeof FileTypeEnum];

export const UserRole = {
  ADMIN: "ADMIN",
  USER: "USER",
  STUDENT: "STUDENT",
} as const;
export type UserRole = typeof UserRole[keyof typeof UserRole];