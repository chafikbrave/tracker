'use client';

import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { Flight } from '@/app/types';
import FlightCard from './FlightCard';

export default function FlightSearch() {
    const [flightNumber, setFlightNumber] = useState('');
    const [flight, setFlight] = useState<Flight | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!flightNumber.trim()) return;

        setLoading(true);
        setError('');
        setFlight(null);

        try {
            const response = await fetch(`/api/flights?flightNumber=${flightNumber}`);
            const data = await response.json();

            if (response.ok && data.length > 0) {
                setFlight(data[0]);
            } else {
                setError('Flight not found. Please try another flight number (e.g., AA123).');
            }
        } catch (err) {
            setError('An error occurred while fetching flight details.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md mx-auto">
            <form onSubmit={handleSearch} className="relative">
                <input
                    type="text"
                    placeholder="Enter Flight Number (e.g., AA123)"
                    value={flightNumber}
                    onChange={(e) => setFlightNumber(e.target.value)}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white/10 transition-all backdrop-blur-sm"
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-blue-600 hover:bg-blue-700 rounded-full text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
                </button>
            </form>

            {error && (
                <div className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-center backdrop-blur-sm">
                    {error}
                </div>
            )}

            {flight && <FlightCard flight={flight} />}
        </div>
    );
}
