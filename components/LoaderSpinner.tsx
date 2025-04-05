// "use client";

// import { Loader2 } from "lucide-react";
// import { motion } from "framer-motion";

// export default function LoadingSpinner() {
//   return (
//     <div className="flex h-screen w-full items-center justify-center bg-black-3">
//       <motion.div
//         animate={{ rotate: 360 }}
//         transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
//       >
//         <Loader2 className="h-6 w-6 animate-spin text-white-4" />
//       </motion.div>
//     </div>
//   );
// }

import { Loader } from 'lucide-react'
import React from 'react'

const LoaderSpinner = () => {
  return (
    <div className="flex-center h-screen w-full bg-black-3">
      <Loader className="animate-spin text-orange-1" size={30} />
    </div>
  )
}

export default LoaderSpinner