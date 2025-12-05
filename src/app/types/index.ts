export interface Flight {
    flightNumber: string;
    startTime: string;
    endTime: string;
    startLocation: string;
    endLocation: string;
    timeZoneStart: string;
    timeZoneEnd: string;
    status: 'On Time' | 'Delayed' | 'Cancelled' | 'Arrived';
}
