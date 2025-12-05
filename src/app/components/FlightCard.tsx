import { Flight } from '@/app/types';
import { Plane, Clock, MapPin, Calendar } from 'lucide-react';

interface FlightCardProps {
    flight: Flight;
}

export default function FlightCard({ flight }: FlightCardProps) {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'On Time':
                return 'text-green-400';
            case 'Delayed':
                return 'text-red-400';
            case 'Cancelled':
                return 'text-gray-400';
            case 'Arrived':
                return 'text-blue-400';
            default:
                return 'text-white';
        }
    };

    return (
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 shadow-xl w-full max-w-md mx-auto mt-6 text-white transition-all hover:scale-105 duration-300">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                    <Plane className="w-6 h-6 text-blue-400" />
                    <h2 className="text-2xl font-bold">{flight.flightNumber}</h2>
                </div>
                <span className={`font-semibold ${getStatusColor(flight.status)}`}>
                    {flight.status}
                </span>
            </div>

            <div className="flex justify-between items-center mb-6">
                <div className="text-center">
                    <p className="text-3xl font-bold">{flight.startLocation.split(' ')[0]}</p>
                    <p className="text-sm text-gray-300">{flight.timeZoneStart}</p>
                    <p className="text-xl mt-1">{formatDate(flight.startTime)}</p>
                </div>

                <div className="flex flex-col items-center px-4 w-full">
                    <div className="w-full h-0.5 bg-gray-500 relative">
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gray-900 p-1 rounded-full">
                            <Plane className="w-4 h-4 text-gray-400 rotate-90" />
                        </div>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">Duration: 3h 00m</p> {/* Mock duration */}
                </div>

                <div className="text-center">
                    <p className="text-3xl font-bold">{flight.endLocation.split(' ')[0]}</p>
                    <p className="text-sm text-gray-300">{flight.timeZoneEnd}</p>
                    <p className="text-xl mt-1">{formatDate(flight.endTime)}</p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{flight.startLocation}</span>
                </div>
                <div className="flex items-center gap-2 justify-end">
                    <span>{flight.endLocation}</span>
                    <MapPin className="w-4 h-4" />
                </div>
            </div>
        </div>
    );
}
