'use client'

import { use } from "react";
import EmptyState from '@/components/EmptyState'
import LoaderSpinner from '@/components/LoaderSpinner'
import PodcastCard from '@/components/PodcastCard'
import { usePodcast } from '@/hooks/usePodcast'
// import PodcastDetailPlayer from '@/components/PodcastDetailPlayer'
import Image from 'next/image'
import React from 'react'
import PodcastDetailPlayer from "@/components/PodcastDetailPlayer";
import { useSession } from "next-auth/react"

const PodcastDetails = ({ params }: { params: Promise<{ podcastId: string }> }) => {
  const { podcastId } = use(params);

  // const podcast = useQuery(api.podcasts.getPodcastById, { podcastId })

  // const similarPodcasts = useQuery(api.podcasts.getPodcastByVoiceType, { podcastId })

  // const isOwner = user?.id === podcast?.authorId;

  const { data: session } = useSession();



  const { getPodcastById } = usePodcast();

  const { data: podcast, isLoading } = getPodcastById(podcastId);

  let similarPodcasts: any = [];

  const isOwner = session?.user.id === podcast?.data.user._id;

  if (!similarPodcasts || isLoading || !podcast.data) return <LoaderSpinner />

  return (
    <section className="flex w-full flex-col">
      <header className="mt-9 flex items-center justify-between">
        <h1 className="text-20 font-bold text-white-1">
          Currenty Playing
        </h1>
        <figure className="flex gap-3">
          <Image
            src="/icons/headphone.svg"
            width={24}
            height={24}
            alt="headphone"
          />
          <h2 className="text-16 font-bold text-white-1">{podcast?.data?.views}</h2>
        </figure>
      </header>

      <PodcastDetailPlayer
        isOwner={isOwner}
        podcastId={podcast._id}
        {...podcast.data}
      />

      <p className="text-white-2 text-16 pb-8 pt-[45px] font-medium max-md:text-center">{podcast?.data?.description}</p>

      <div className="flex flex-col gap-8">
        <div className='flex flex-col gap-4'>
          <h1 className='text-18 font-bold text-white-1'>Transcription</h1>
          <p className="text-16 font-medium text-white-2">{podcast?.data?.voicePrompt}</p>
        </div>
        <div className='flex flex-col gap-4'>
          <h1 className='text-18 font-bold text-white-1'>Thumbnail Prompt</h1>
          <p className="text-16 font-medium text-white-2">{podcast?.data?.imagePrompt}</p>
        </div>
      </div>
      <section className="mt-8 flex flex-col gap-5">
        <h1 className="text-20 font-bold text-white-1">Similar Podcasts</h1>

        {similarPodcasts && similarPodcasts.length > 0 ? (
          <div className="podcast_grid">
            {similarPodcasts?.map(({ _id, podcastTitle, podcastDescription, imageUrl }: any) => (
              <PodcastCard
                key={_id}
                imgUrl={imageUrl as string}
                title={podcastTitle}
                description={podcastDescription}
                podcastId={_id}
              />
            ))}
          </div>
        ) : (
          <>
            <EmptyState
              title="No similar podcasts found"
              buttonLink="/discover"
              buttonText="Discover more podcasts"
            />
          </>
        )}
      </section>

    </section>
  )
}

export default PodcastDetails