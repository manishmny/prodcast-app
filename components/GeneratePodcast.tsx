import { GeneratePodcastProps } from '@/types'
import React, { FC, useState } from 'react'
import { Label } from './ui/label'
import { Textarea } from './ui/textarea'
import { Button } from './ui/button'
import { Loader } from 'lucide-react'
import { generateAudioAction } from '@/app/actions/openai'
import { v4 as uuidv4 } from 'uuid'
import { toast } from "sonner"

const useGeneratePodcast = ({ setAudio, voiceType, voicePrompt }: GeneratePodcastProps) => {
    const [isGenerating, setIsGenerating] = useState(false)

    const generatePodcast = async () => {
        setIsGenerating(true);
        setAudio('');

        if (!voicePrompt) {
            toast.error('Please provide a prompt to generate audio');
            return setIsGenerating(false);
        }

        try {

            const response = await generateAudioAction(voicePrompt, voiceType);

            const blob = new Blob([response], { type: 'audio/mpeg' });

            const fileName = `podcast-${uuidv4()}.mp3`;

            const file = new File([blob], fileName, { type: 'audio/mpeg' });

            //logic to upload file to cloudinary

            // setAudio(URL.createObjectURL(file));

            setIsGenerating(false);
            toast.success('Podcast generated successfully');

        } catch (error) {
            console.log('Error generating podcast', error)
            toast.error('Error generating podcast');
            setIsGenerating(false);
        }
    }

    return {
        isGenerating,
        generatePodcast,
    }
}

const GeneratePodcast = (props: GeneratePodcastProps) => {
    const { isGenerating, generatePodcast } = useGeneratePodcast(props)

    return (
        <div>
            <div className="flex flex-col gap-2.5">
                <Label className="text-16 font-bold text-white-1">
                    AI Prompt to generate Podcast
                </Label>
                <Textarea
                    className="input-class font-light focus-visible:ring-offset-orange-1"
                    placeholder='Provide text to generate audio'
                    rows={5}
                    value={props.voicePrompt}
                    onChange={(e) => props.setVoicePrompt(e.target.value)}
                />
            </div>
            <div className="mt-5 w-full max-w-[200px]">
                <Button type='button' className="text-16 bg-orange-1 py-4 font-bold text-white-1" onClick={generatePodcast}>
                    {isGenerating ? (
                        <>
                            Generating
                            <Loader size={20} className="animate-spin ml-2" />
                        </>
                    ) : (
                        'Generate'
                    )}
                </Button>
            </div>
            {props.audio && (
                <audio
                    controls
                    src={props.audio}
                    autoPlay
                    className="mt-5"
                    onLoadedMetadata={(e) => props.setAudioDuration(e.currentTarget.duration)}
                />
            )}
        </div>
    )
}

export default GeneratePodcast
