import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function getWhatsappNumbers(contact) {
    if (!contact) return [];

    const hasSecondField = Object.prototype.hasOwnProperty.call(contact, 'whatsapp_2');

    const rawEntries = hasSecondField
        ? [
              { whatsapp: contact.whatsapp, phone: contact.phone },
              { whatsapp: contact.whatsapp_2, phone: contact.phone_2 },
          ]
        : [
              { whatsapp: '524443222167', phone: '+524443222167' },
              { whatsapp: contact.whatsapp || '524443751823', phone: contact.phone || '+524443751823' },
          ];

    return rawEntries
        .filter((entry) => entry.whatsapp || entry.phone)
        .map((entry) => {
            const clean = (entry.whatsapp || entry.phone || '').replace(/\D/g, '');
            const display = entry.phone || (entry.whatsapp?.startsWith('+') ? entry.whatsapp : `+${clean}`);
            return { clean, display };
        })
        .filter((entry) => entry.clean.length > 0);
}

function WhatsAppSvg({ className = 'h-6 w-6' }) {
    return (
        <svg className={className} fill="currentColor" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
    );
}

export function WhatsAppQuoteButton({ contact, productName, size = 'md' }) {
    const [isOpen, setIsOpen] = useState(false);
    const numbers = getWhatsappNumbers(contact);

    if (numbers.length === 0) return null;

    const encodedMessage = encodeURIComponent(`Hola, me interesa el producto: ${productName}`);
    const isLarge = size === 'lg';
    const buttonClasses = isLarge
        ? 'inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-green-500 px-8 py-4 text-lg font-bold text-white transition-all hover:bg-green-600 active:scale-95 shadow-lg shadow-green-500/30'
        : 'inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-green-500 px-8 py-4 text-base font-bold text-white transition-all hover:bg-green-600 active:scale-95 shadow-lg shadow-green-500/30';
    const iconClasses = isLarge ? 'w-6 h-6 mr-3' : 'w-5 h-5 mr-2';

    if (numbers.length === 1) {
        return (
            <a
                href={`https://wa.me/${numbers[0].clean}?text=${encodedMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses}
            >
                <WhatsAppSvg className={iconClasses} />
                Solicitar Cotización por WhatsApp
            </a>
        );
    }

    return (
        <div className="w-full">
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className={buttonClasses}
            >
                <WhatsAppSvg className={iconClasses} />
                Solicitar Cotización por WhatsApp
                <svg
                    className={`ml-2 h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="mt-3 w-full sm:max-w-sm rounded-2xl border border-gray-200 bg-gray-50 p-3.5 space-y-2.5">
                            <p className="px-1 text-xs font-bold uppercase tracking-wider text-gray-500">
                                Selecciona un número para cotizar:
                            </p>
                            <div className="flex flex-col gap-2.5">
                                {numbers.map((item, idx) => (
                                    <a
                                        key={idx}
                                        href={`https://wa.me/${item.clean}?text=${encodedMessage}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => setIsOpen(false)}
                                        className="flex w-full items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-gray-800 shadow-sm transition-all hover:border-green-500 hover:bg-green-50 hover:text-green-700"
                                    >
                                        <span className="flex min-w-0 items-center gap-3">
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-500/15 text-green-600">
                                                <WhatsAppSvg className="h-4 w-4" />
                                            </span>
                                            <span className="truncate">{item.display}</span>
                                        </span>
                                        <svg className="h-4 w-4 shrink-0 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function WhatsAppFloatingButton({ contact }) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef(null);
    const numbers = getWhatsappNumbers(contact);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, []);

    if (numbers.length === 0) return null;

    if (numbers.length === 1) {
        return (
            <a
                href={`https://wa.me/${numbers[0].clean}`}
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-40 bg-gray-900 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 hover:bg-black active:scale-95 group"
            >
                <WhatsAppSvg className="h-8 w-8" />
                <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    ¡Contáctanos por WhatsApp!
                </span>
            </a>
        );
    }

    return (
        <div ref={containerRef} className="fixed bottom-6 right-6 z-40">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 12, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute bottom-full right-0 mb-4 w-80 sm:w-96 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10"
                    >
                        <div className="bg-gray-900 px-5 py-4 text-white">
                            <div className="flex items-center gap-2.5">
                                <WhatsAppSvg className="h-5 w-5 text-green-400 shrink-0" />
                                <h4 className="text-sm font-bold">Contáctanos por WhatsApp</h4>
                            </div>
                            <p className="mt-1 text-xs text-gray-300">
                                Selecciona el número al que deseas escribir:
                            </p>
                        </div>

                        <div className="p-4 space-y-2.5">
                            {numbers.map((item, idx) => (
                                <a
                                    key={idx}
                                    href={`https://wa.me/${item.clean}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setIsOpen(false)}
                                    className="flex w-full items-center justify-between gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 transition-all hover:border-green-500 hover:bg-green-50 group"
                                >
                                    <div className="flex min-w-0 items-center gap-3">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-500 text-white shadow-sm">
                                            <WhatsAppSvg className="h-5 w-5" />
                                        </span>
                                        <div className="min-w-0">
                                            <span className="block text-[11px] font-semibold uppercase tracking-wider text-gray-400 group-hover:text-green-600">
                                                Opción {idx + 1}
                                            </span>
                                            <span className="block truncate text-sm sm:text-base font-bold text-gray-900">
                                                {item.display}
                                            </span>
                                        </div>
                                    </div>
                                    <svg
                                        className="h-4 w-4 shrink-0 text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:text-green-600"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label="Abrir opciones de WhatsApp"
                className="relative bg-gray-900 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 hover:bg-black active:scale-95 group"
            >
                {isOpen ? (
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                ) : (
                    <WhatsAppSvg className="h-8 w-8" />
                )}

                {!isOpen && (
                    <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                        ¡Contáctanos por WhatsApp!
                    </span>
                )}
            </button>
        </div>
    );
}
