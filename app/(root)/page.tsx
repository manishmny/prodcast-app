"use client";

import PodcastCard from '@/components/PodcastCard'
import React from 'react'
import { usePodcast } from "@/hooks/usePodcast";
import ErrorMessage from '@/components/ErrorMessage';
import { SkeletonCard } from '@/components/SkeletonCard';

const Home = () => {

  const { getPodcasts } = usePodcast();
  const { data: podcasts, isLoading, error } = getPodcasts;

  if (error) return (
    <ErrorMessage error={error} />
  );

  return (
    <div className='mt-9 flex flex-col gap-9'>
      <section className='flex flex-col gap-5'>
        <h1 className='text-20 font-bold text-white-1'>Tranding Podcast</h1>
        <div className='podcast_grid'>
          {isLoading ?
            [1, 2, 3, 4].map((item) => (
              <SkeletonCard key={item} />
            ))
            : podcasts?.data?.map(({ _id, imageUrl, title, description}: any) => (
              <PodcastCard key={_id} imgUrl={imageUrl} title={title} description={description} podcastId={_id} />
            ))}
        </div>
      </section>
    </div>
  )
}

export default Home
