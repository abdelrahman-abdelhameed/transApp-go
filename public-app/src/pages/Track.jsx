import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Package, MapPin, Calendar } from 'lucide-react';

export default function Track() {
    const [searchParams] = useSearchParams();
    const [id, setId] = useState(searchParams.get('id') || '');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSearch = async (e) => {
        e?.preventDefault();
        if (!id) return;

        setLoading(true);
        setError('');
        setResult(null);

        try {
            // In a real app we would have a specific get by ID endpoint or filter the list
            // Since our main.go only has GET /api/bookings (list) and GET /api/bookings/{id} 
            // Wait, main.go has `mux.HandleFunc("/api/bookings", bookingHandler)` which only handles List and Create. 
            // It DOES NOT have a specific ID handler in the current code snippet provided earlier (it just had switch Method).
            // I need to update main.go to handle GET /api/bookings/{id} or just filter client side for now since it returns all?
            // Actually, let's fix main.go later. For now, I will assume I can fetch all and filter client side for this MVP.

            const res = await fetch('http://localhost:8080/api/bookings');
            if (!res.ok) throw new Error('Failed to fetch');
            const data = await res.json();

            const found = data?.find(b => b.id === id);

            if (found) {
                setResult(found);
            } else {
                setError('Booking not found.');
            }
        } catch (err) {
            setError('Could not track package. System might be down.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (searchParams.get('id')) {
            handleSearch();
        }
    }, []);

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center space-y-4">
                <h2 className="text-3xl font-bold">Track Your Shipment</h2>
                <p className="text-slate-400">Enter your booking ID to see the current status.</p>
            </div>

            <form onSubmit={handleSearch} className="relative">
                <input
                    type="text"
                    value={id}
                    onChange={e => setId(e.target.value)}
                    placeholder="Enter Booking ID (e.g., B1)"
                    className="w-full bg-slate-800 border border-slate-700 rounded-full px-6 py-4 pl-14 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all text-lg"
                />
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 h-6 w-6" />
                <button
                    type="submit"
                    className="absolute right-2 top-2 bottom-2 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold px-6 rounded-full transition-all"
                >
                    Track
                </button>
            </form>

            {loading && <div className="text-center text-cyan-400">Searching...</div>}

            {error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-xl text-center">
                    {error}
                </div>
            )}

            {result && (
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-3xl p-8 space-y-6">
                    <div className="flex items-center justify-between border-b border-slate-700 pb-6">
                        <div>
                            <p className="text-sm text-slate-400">Status</p>
                            <p className="text-2xl font-bold text-cyan-400 uppercase tracking-wider">{result.status}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-slate-400">Booking ID</p>
                            <p className="text-xl font-mono">{result.id}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <div className="flex items-start space-x-3">
                                <MapPin className="text-blue-500 mt-1" />
                                <div>
                                    <p className="text-sm text-slate-400">From</p>
                                    <p className="font-semibold">{result.origin}</p>
                                </div>
                            </div>
                            <div className="ml-3 border-l-2 border-dashed border-slate-700 h-8"></div>
                            <div className="flex items-start space-x-3">
                                <MapPin className="text-cyan-500 mt-1" />
                                <div>
                                    <p className="text-sm text-slate-400">To</p>
                                    <p className="font-semibold">{result.destination}</p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div className="bg-slate-900/50 p-4 rounded-xl space-y-3">
                                <div className="flex items-center space-x-3">
                                    <Package className="text-slate-500" />
                                    <div>
                                        <p className="text-xs text-slate-500">Customer</p>
                                        <p className="text-sm">{result.customer}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <Calendar className="text-slate-500" />
                                    <div>
                                        <p className="text-xs text-slate-500">Created At</p>
                                        <p className="text-sm">{new Date(result.created_at).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
