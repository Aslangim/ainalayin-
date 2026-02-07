import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';

interface Master {
    id: number;
    name: string;
    specialty: string;
}

const MastersList: React.FC = () => {
    const [masters, setMasters] = useState<Master[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchMasters = async () => {
            try {
                setLoading(true);
                const { data, error } = await supabase
                    .from('masters')
                    .select('*');

                console.log('Supabase response:', { data, error });

                if (error) {
                    console.error('Error details:', error);
                    throw error;
                }

                if (data) {
                    console.log(`Successfully fetched ${data.length} masters`);
                }

                setMasters(data || []);
            } catch (err: any) {
                console.error('Error fetching masters:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchMasters();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-10 px-4">
                <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 inline-block">
                    <p className="text-red-500 font-medium">Ошибка загрузки мастеров: {error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col items-center mb-12">
                <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400 mb-2">
                    Наши Мастера
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full"></div>
            </div>

            {masters.length === 0 ? (
                <p className="text-center text-gray-400 text-lg">Мастера пока не добавлены.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {masters.map((master, index) => (
                        <div
                            key={master.id}
                            className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02] hover:bg-white/10 hover:border-white/20 animate-slide-up"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            {/* Decorative gradient blob */}
                            <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all"></div>

                            <div className="flex items-center space-x-4 mb-4">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-teal-500 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-blue-500/20">
                                    {master.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                                        {master.name}
                                    </h3>
                                    <p className="text-teal-400 font-medium text-sm uppercase tracking-wider">
                                        {master.specialty}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    Профессиональный специалист в области {master.specialty.toLowerCase()}, готовый помочь вам достичь желаемого результата.
                                </p>

                                <button className="w-full py-2.5 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white font-medium transition-all active:scale-95 flex items-center justify-center gap-2">
                                    Записаться
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MastersList;
