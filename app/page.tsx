import FlightSearch from './components/FlightSearch';
import Image from 'next/image';

export default function Home() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center p-8 md:p-24 relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
            </div>

            <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex flex-col gap-12">
                <div className="text-center space-y-4">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="p-3 bg-blue-600/20 rounded-2xl backdrop-blur-xl border border-blue-500/30">
                            <Image
                                src="/logo.png"
                                alt="Flight Tracker Logo"
                                width={64}
                                height={64}
                                className="w-12 h-12 object-contain"
                            />
                        </div>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-blue-400 to-purple-400 pb-2">
                        Flight Tracker
                    </h1>
                    <p className="text-blue-200/60 text-lg max-w-lg mx-auto">
                        Real-time flight status and details at your fingertips.
                    </p>
                </div>

                <FlightSearch />
            </div>
        </main>
    );
}
