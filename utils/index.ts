import { fetchPodcasts, fetchPodcastById, createPodcast, updatePodcast, deletePodcast } from './podcastService';
import { signUp } from './authService';

export const PodcastApiClient = {
    fetchPodcasts,
    fetchPodcastById,
    createPodcast,
    updatePodcast,
    deletePodcast,
};

export const AuthApiClient = {
    signUp,
    // forgotPassword,
    // resetPassword,
};

