import type { CreateJournalApiType, JournalOneResponseType, JournalQueryType, JournalResponseType, JournalType, UpdateJournalApiType } from "@/types/JournalApiType";
import axiosInstance from "./axios";

export const journalApi = {
    getAllJournals: async (
        params?: JournalQueryType
    ): Promise<{
        data: JournalResponseType
    }> => {
        const response = await axiosInstance.get("/journal", { params });
        return response.data;
    },

    getOnejournal: async (
        id: string
    ): Promise<JournalType> => {
        const response = await axiosInstance.get<JournalOneResponseType>(`/journal/${id}`);
        return response.data.data;
    },

    updateJournal: async (
        id: string,
        data: UpdateJournalApiType
    ): Promise<JournalType> => {
        const response = await axiosInstance.put<JournalOneResponseType>(`/journal/${id}`, data);
        return response.data.data;
    },

    deleteJournal: async (
        id: string
    ): Promise<void> => {
        await axiosInstance.delete(`/journal/${id}`);
    },

    createJournal: async (
        data: CreateJournalApiType
    ): Promise<JournalType> => {
        const response = await axiosInstance.post<JournalOneResponseType>(`/journal`, data);
        return response.data.data;
    },
}