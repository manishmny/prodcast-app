import axiosInstance from "./axiosInstance";

// Fetch all podcasts
export const fetchPodcasts = async () => {
    const { data } = await axiosInstance.get("/api/podcasts");
    return data;
};

// Fetch a single podcast by ID
export const fetchPodcastById = async (id: string) => {
    const { data } = await axiosInstance.get(`/api/podcasts/${id}`);
    return data;
};

// Create a new podcast
export const createPodcast = async (podcastData: any) => {
    const { data } = await axiosInstance.post("/api/podcasts", podcastData);
    return data;
};

// Update a podcast
export const updatePodcast = async ({ id, podcastData }: { id: string; podcastData: any }) => {
    const { data } = await axiosInstance.patch(`/api/podcasts/${id}`, podcastData);
    return data;
};

// Delete a podcast
export const deletePodcast = async (id: string) => {
    const { data } = await axiosInstance.delete(`/api/podcasts/${id}`);
    return data;
};
