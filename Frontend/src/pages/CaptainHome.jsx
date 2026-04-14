import { Link } from 'react-router-dom';

function CaptainHome() {
    return (
        <div className="min-h-dvh bg-linear-to-b from-neutral-100 to-neutral-200 px-4 py-4">
            <div className="mx-auto w-full max-w-md">
                <div className="mb-4 rounded-3xl border border-white/70 bg-white/90 p-5 shadow-xl shadow-neutral-400/20 backdrop-blur-sm">
                    <p className="text-[0.72rem] font-semibold uppercase tracking-widest text-neutral-500">Captain Mode</p>
                    <h1 className="mt-1 text-3xl font-semibold tracking-tight text-neutral-900">You are online</h1>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">Stay active to receive nearby ride requests with the best fares.</p>
                    <button className="mt-4 h-12 w-full rounded-2xl bg-[#2f7251] text-base font-semibold text-white shadow-lg shadow-emerald-900/20 transition hover:bg-[#285f44] active:scale-[0.99]">
                        Go Offline
                    </button>
                </div>

                <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-md shadow-neutral-300/20">
                        <p className="text-[0.64rem] font-semibold uppercase tracking-wider text-neutral-500">Trips</p>
                        <p className="mt-1 text-xl font-semibold text-neutral-900">8</p>
                    </div>
                    <div className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-md shadow-neutral-300/20">
                        <p className="text-[0.64rem] font-semibold uppercase tracking-wider text-neutral-500">Hours</p>
                        <p className="mt-1 text-xl font-semibold text-neutral-900">5.4</p>
                    </div>
                    <div className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-md shadow-neutral-300/20">
                        <p className="text-[0.64rem] font-semibold uppercase tracking-wider text-neutral-500">Earned</p>
                        <p className="mt-1 text-xl font-semibold text-neutral-900">$124</p>
                    </div>
                </div>

                <div className="mt-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-md shadow-neutral-300/20">
                    <p className="text-sm font-semibold text-neutral-900">Next Request</p>
                    <div className="mt-3 rounded-xl bg-neutral-100 p-3">
                        <p className="text-sm font-medium text-neutral-900">2.1 km away</p>
                        <p className="mt-1 text-xs text-neutral-600">Pickup: MG Road Metro</p>
                        <p className="text-xs text-neutral-600">Drop: Indiranagar 100ft Road</p>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                        <button className="h-10 rounded-xl bg-neutral-900 text-sm font-medium text-white transition hover:bg-black">Accept</button>
                        <button className="h-10 rounded-xl bg-neutral-200 text-sm font-medium text-neutral-700 transition hover:bg-neutral-300">Skip</button>
                    </div>
                </div>

                <Link to="/captain-login" className="mt-4 flex h-11 w-full items-center justify-center rounded-xl border border-neutral-300 bg-white text-sm font-medium text-neutral-700 transition hover:bg-neutral-100">
                    Switch Account
                </Link>
            </div>
        </div>
    );
}

export default CaptainHome;