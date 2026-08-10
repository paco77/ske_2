import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Edit({ setting }) {
    const { data, setData, post, processing, errors, recentlySuccessful } = useForm({
        title: setting?.title || '',
        description: setting?.description || '',
        youtube_url: setting?.youtube_url || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('admin.home_video.update'));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-bold leading-tight text-gray-800">
                    Sección de Video (Inicio)
                </h2>
            }
        >
            <Head title="Video Inicio - Admin" />

            <div className="py-12">
                <div className="mx-auto max-w-4xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-gray-200">
                        <div className="p-10">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Título de la Sección</label>
                                    <input
                                        type="text"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        className="w-full rounded-xl border-gray-200 focus:ring-gray-800 focus:border-gray-800"
                                        placeholder="Ej. Conoce Más Sobre Nosotros"
                                    />
                                    {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Descripción</label>
                                    <textarea
                                        rows="5"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        className="w-full rounded-xl border-gray-200 focus:ring-gray-800 focus:border-gray-800"
                                        placeholder="Escribe la descripción para acompañar el video..."
                                    ></textarea>
                                    {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">URL del Video de YouTube</label>
                                    <input
                                        type="url"
                                        value={data.youtube_url}
                                        onChange={(e) => setData('youtube_url', e.target.value)}
                                        className="w-full rounded-xl border-gray-200 focus:ring-gray-800 focus:border-gray-800"
                                        placeholder="Ej. https://www.youtube.com/watch?v=..."
                                    />
                                    <p className="mt-2 text-sm text-gray-500">Pega el link completo de YouTube. El sistema extraerá automáticamente el video para mostrarlo de forma embebida.</p>
                                    {errors.youtube_url && <p className="mt-1 text-xs text-red-500">{errors.youtube_url}</p>}
                                </div>

                                <div className="flex items-center justify-between pt-6">
                                    {recentlySuccessful && (
                                        <p className="text-sm font-bold text-black">¡Guardado correctamente!</p>
                                    )}
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="rounded-full bg-gray-900 px-12 py-3 text-sm font-bold text-white transition-all hover:bg-black shadow-lg shadow-gray-900/10 disabled:opacity-50 ml-auto"
                                    >
                                        {processing ? 'Guardando...' : 'Actualizar Información'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
