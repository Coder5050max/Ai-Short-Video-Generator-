import React from 'react'
import { ArrowLeft, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

function VideoInfo({ videoData }) {
  return (
    <div className="p-6">
      {/* Back Navigation */}
      <div className="flex items-center mb-6 text-gray-400 hover:text-white cursor-pointer">
        <ArrowLeft className="w-4 h-4 mr-2" />
        <span>Back to Dashboard</span>
      </div>

      {/* Project Title */}
      <div className="mb-6">
        <h2 className="text-white text-lg">
          Project Title: {videoData?.title || 'Untitled Video'}
        </h2>
      </div>

      {/* Script Section */}
      <div className="mb-6">
        <h3 className="text-white text-lg mb-3">Script:</h3>
        <div className="bg-gray-800 p-4 rounded-lg">
          <p className="text-gray-300 text-sm leading-relaxed">
            {videoData?.script || 'No script available'}
          </p>
        </div>
      </div>

      {/* Video Style */}
      <div className="mb-8">
        <h3 className="text-white text-lg">
          Video Style: {videoData?.videoStyle || 'Not specified'}
        </h3>
      </div>

      {/* Export Button */}
      <Button className="w-full bg-white text-black hover:bg-gray-200 flex items-center justify-center gap-2">
        <Download className="w-4 h-4" />
        Export and Download
      </Button>
    </div>
  )
}

export default VideoInfo
