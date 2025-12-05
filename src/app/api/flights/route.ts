import { NextResponse } from 'next/server';
import { Flight } from '@/app/types';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const flightNumber = searchParams.get('flightNumber');
    const apiKey = process.env.AVIATIONSTACK_API_KEY;

    if (!apiKey) {
        console.error('AVIATIONSTACK_API_KEY is missing');
        return NextResponse.json(
            { error: 'Server configuration error: API key missing' },
            { status: 500 }
        );
    }

    if (!flightNumber) {
        return NextResponse.json(
            { error: 'Flight number is required' },
            { status: 400 }
        );
    }

    try {
        const response = await fetch(
            `http://api.aviationstack.com/v1/flights?access_key=${apiKey}&flight_iata=${flightNumber}`
        );
        const data = await response.json();

        if (data.error) {
            console.error('AviationStack API Error:', data.error);
            return NextResponse.json(
                { error: 'Failed to fetch flight data from provider' },
                { status: 500 }
            );
        }

        if (!data.data || !Array.isArray(data.data)) {
            return NextResponse.json([], { status: 404 });
        }

        const flights: Flight[] = data.data.map((flight: any) => {
            let status: Flight['status'] = 'On Time';
            const fs = flight.flight_status;

            if (fs === 'landed') status = 'Arrived';
            else if (fs === 'cancelled') status = 'Cancelled';
            else if (fs === 'incident' || fs === 'diverted' || fs === 'delayed') status = 'Delayed';

            return {
                flightNumber: flight.flight.iata,
                startTime: flight.departure.scheduled,
                endTime: flight.arrival.scheduled,
                startLocation: `${flight.departure.iata} (${flight.departure.airport})`,
                endLocation: `${flight.arrival.iata} (${flight.arrival.airport})`,
                timeZoneStart: flight.departure.timezone,
                timeZoneEnd: flight.arrival.timezone,
                status: status,
            };
        });

        if (flights.length > 0) {
            return NextResponse.json(flights);
        } else {
            return NextResponse.json([], { status: 404 });
        }

    } catch (error) {
        console.error('Error fetching flight data:', error);
        return NextResponse.json(
            { error: 'Failed to fetch flight data' },
            { status: 500 }
        );
    }
}
