import React from 'react';

export default function HomeVideoSection({ video }) {
    if (!video || !video.youtube_url) return null;

    // Helper to get embed URL from various youtube URL formats
    const getEmbedUrl = (url) => {
        let videoId = '';
        if (url.includes('youtube.com/watch?v=')) {
            videoId = url.split('v=')[1]?.split('&')[0];
        } else if (url.includes('youtu.be/')) {
            videoId = url.split('youtu.be/')[1]?.split('?')[0];
        } else if (url.includes('youtube.com/embed/')) {
            return `${url}${url.includes('?') ? '&' : '?'}autoplay=1&mute=1`;
        }

        if (videoId) {
            return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}`;
        }
        return url;
    };

    const embedUrl = getEmbedUrl(video.youtube_url);

    return (
        <section className="bg-gray-50 py-16 border-b border-gray-100">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-12 bg-white rounded-3xl shadow-sm p-6 sm:p-10 border border-gray-100">
                    {/* Left Column: Video */}
                    <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden shadow-lg aspect-video bg-gray-100 relative">
                        {embedUrl ? (
                            <iframe
                                className="absolute top-0 left-0 w-full h-full border-none"
                                src={embedUrl}
                                title={video.title || "Presentación en Video"}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        ) : (
                            <div className="flex items-center justify-center w-full h-full text-gray-400">
                                Video no disponible
                            </div>
                        )}
                    </div>

                    {/* Right Column: Description */}
                    <div className="w-full lg:w-1/2 flex flex-col justify-center">
                        {video.title && (
                            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                                {video.title}
                            </h2>
                        )}
                        {video.description && (
                            <div className="prose prose-lg text-gray-600 whitespace-pre-wrap leading-relaxed">
                                {video.description}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
