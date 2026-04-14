import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="min-h-dvh bg-linear-to-b from-neutral-100 to-neutral-200 px-4 py-4">
            <div className="mx-auto w-full max-w-md">
                <div className="mb-4 rounded-3xl border border-white/70 bg-white/90 p-5 shadow-xl shadow-neutral-400/20 backdrop-blur-sm">
                    <p className="text-[0.72rem] font-semibold uppercase tracking-widest text-neutral-500">Welcome</p>
                    <h1 className="mt-1 text-3xl font-semibold tracking-tight text-neutral-900">Ready for your next ride?</h1>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">Book a trip in seconds, track your driver live, and get to your destination smoothly.</p>
                    <button className="mt-4 h-12 w-full rounded-2xl bg-neutral-900 text-base font-semibold text-white shadow-lg shadow-neutral-900/20 transition hover:bg-black active:scale-[0.99]">
                        Book a Ride
                    </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-md shadow-neutral-300/20">
                        <p className="text-[0.72rem] font-semibold uppercase tracking-wider text-neutral-500">Trips</p>
                        <p className="mt-2 text-2xl font-semibold text-neutral-900">12</p>
                        <p className="mt-1 text-xs text-neutral-500">This month</p>
                    </div>
                    <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-md shadow-neutral-300/20">
                        <p className="text-[0.72rem] font-semibold uppercase tracking-wider text-neutral-500">Saved</p>
                        <p className="mt-2 text-2xl font-semibold text-neutral-900">$86</p>
                        <p className="mt-1 text-xs text-neutral-500">With UberX</p>
                    </div>
                </div>

                <div className="mt-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-md shadow-neutral-300/20">
                    <p className="text-sm font-semibold text-neutral-900">Quick Actions</p>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                        <button className="h-10 rounded-xl bg-neutral-100 text-sm font-medium text-neutral-700 transition hover:bg-neutral-200">Home Pickup</button>
                        <button className="h-10 rounded-xl bg-neutral-100 text-sm font-medium text-neutral-700 transition hover:bg-neutral-200">Airport</button>
                        <button className="h-10 rounded-xl bg-neutral-100 text-sm font-medium text-neutral-700 transition hover:bg-neutral-200">Work</button>
                        <Link to="/user/logout" className="flex h-10 items-center justify-center rounded-xl bg-neutral-900 text-sm font-medium text-white transition hover:bg-black">
                            Logout
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;