import { create } from "zustand";
import { api } from "@/lib/axios";

export const useApiStore = create((set) => ({
    data: null,
    loading: false,
    error: null,

    getData: async (endpoint) => {
        set({ loading: true, error: null });
        try {
            const res = await api.get(endpoint);
            set({ data: res.data });
        } catch (err) {
            set({ error: err?.response?.data || err });
        } finally {
            set({ loading: false })
            // setTimeout(() => {
            // }, 2000);
        }
    },

    postData: async (endpoint, body) => {
        set({ loading: true, error: null });
        try {
            const res = await api.post(endpoint, body);
            set({ data: res.data });
            return res.data;
        } catch (err) {
            set({ error: err?.response?.data || err });
            return err;
        } finally {
            set({ loading: false })
            // setTimeout(() => {
            // }, 2000);
        }
    },

}));
