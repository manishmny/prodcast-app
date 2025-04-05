import { PodcastApiClient } from "@/utils";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export const usePodcast = () => {
  const queryClient = useQueryClient();

  return {
    // Fetch all podcasts
    getPodcasts: useQuery({ queryKey: ["podcasts"], queryFn: PodcastApiClient.fetchPodcasts, retry: false }),

    // Fetch single podcast
    getPodcastById: (id: string) =>
      useQuery({ queryKey: ["podcast", id], queryFn: () => PodcastApiClient.fetchPodcastById(id), enabled: !!id, retry: false }),

    // Create a podcast
    createPodcast: useMutation({
      mutationFn: PodcastApiClient.createPodcast,
      onSuccess: () => queryClient.invalidateQueries({ queryKey: ["podcasts"] }),
    }),

    // Update a podcast
    updatePodcast: useMutation({
      mutationFn: PodcastApiClient.updatePodcast,
      onSuccess: () => queryClient.invalidateQueries({ queryKey: ["podcasts"] }),
    }),

    // Delete a podcast
    deletePodcast: useMutation({
      mutationFn: PodcastApiClient.deletePodcast,
      onSuccess: () => queryClient.invalidateQueries({ queryKey: ["podcasts"] }),
    }),
  };
};
