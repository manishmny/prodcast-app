import React, { FC } from 'react';
import { AlertCircle } from "lucide-react"
import {
    Alert,
    AlertDescription,
    AlertTitle,
} from "@/components/ui/alert"

interface ErrorProps {
    error: {
        message: string;
    }
}

const ErrorMessage: FC<ErrorProps> = ({error}) => {
    return (
        <Alert variant="destructive" className='bg-transparent border-red-500 text-red-500'>
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
                {error.message}
            </AlertDescription>
        </Alert>
    )
}

export default ErrorMessage
