"use client";

import { Loader, Loader2 } from "lucide-react";

const LoadingOverlay = ({ isLoading }: { isLoading: boolean }) => {
  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="flex flex-col items-center">
        {/* <Loader2 className="h-6 w-6 animate-spin text-white-1" /> */}
        <Loader className="animate-spin text-orange-1" size={30} />

      </div>
    </div>
  );
};

export default LoadingOverlay;
