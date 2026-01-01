import React, { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';

export default function Bookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchBookings = () => {
        setLoading(true);
        fetch('http://localhost:8080/api/bookings')
            .then(res => res.json())
            .then(data => {
                setBookings(data || []);
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const updateStatus = async (id, newStatus) => {
        try {
            const res = await fetch('http://localhost:8080/api/bookings', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id, status: newStatus })
            });
            if (res.ok) {
                setBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus } : b));
            } else {
                alert("Failed to update status");
            }
        } catch (err) {
            alert("Error updating status");
        }
    };

    if (loading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin text-cyan-400 h-10 w-10" /></div>;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Manage Bookings</h1>

            <div className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-900 border-b border-slate-700">
                        <tr>
                            <th className="p-4 text-slate-400 font-medium">ID</th>
                            <th className="p-4 text-slate-400 font-medium">Customer</th>
                            <th className="p-4 text-slate-400 font-medium">Route</th>
                            <th className="p-4 text-slate-400 font-medium">Date</th>
                            <th className="p-4 text-slate-400 font-medium">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                        {bookings.map(b => (
                            <tr key={b.id} className="hover:bg-slate-700/30 transition-colors">
                                <td className="p-4 font-mono text-sm">{b.id}</td>
                                <td className="p-4">{b.customer}</td>
                                <td className="p-4 text-sm text-slate-300">{b.origin} &rarr; {b.destination}</td>
                                <td className="p-4 text-sm text-slate-400">{new Date(b.created_at).toLocaleDateString()}</td>
                                <td className="p-4">
                                    <select
                                        value={b.status}
                                        onChange={(e) => updateStatus(b.id, e.target.value)}
                                        className="bg-slate-900 border border-slate-600 rounded px-2 py-1 text-sm focus:border-cyan-500 focus:outline-none"
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="transit">In Transit</option>
                                        <option value="delivered">Delivered</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {bookings.length === 0 && (
                    <div className="p-8 text-center text-slate-500">No bookings found.</div>
                )}
            </div>
        </div>
    );
}
