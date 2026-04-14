import { useState } from "react"
import uberImage from "../assets/uber.png"
import landingBg from "../assets/landing-bg.svg"
import uberBg from "../assets/uber-bg.avif"
import { Link } from "react-router-dom"
function Start() {
    const [bgSrc, setBgSrc] = useState(landingBg);

    return <>
        <div className="min-h-screen bg-gray-100">
            <div className='relative h-screen w-full flex flex-col justify-between px-5 pt-7 pb-5'>
                <img
                    src={bgSrc}
                    alt="City mobility background"
                    className="absolute inset-0 h-full w-full object-cover"
                    onError={() => setBgSrc(uberBg)}
                />
                <div className="absolute inset-0 bg-linear-to-b from-black/25 via-black/10 to-black/45" />

                <img src={uberImage} alt="Uber" className="relative z-10 w-16 brightness-0 invert drop-shadow-sm"/>

                <div className="relative z-10 w-full max-w-md mx-auto bg-white/95 backdrop-blur-sm rounded-3xl border border-white/70 shadow-2xl p-5 sm:p-6">
                    <p className="text-xs font-semibold tracking-[0.12em] uppercase text-neutral-500 mb-2">Ready to ride</p>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">Get Started with Uber</h2>
                    <p className="text-neutral-600 text-sm mt-3">Book your first trip in seconds and move across the city with confidence.</p>
                    <Link to='/user-login' className="mt-6 bg-black hover:bg-neutral-800 active:scale-[0.99] transition text-white font-semibold rounded-xl h-12 flex items-center justify-center w-full">
                        Continue
                    </Link>
                </div>
            </div>
        </div>
    </>
}
export default Start;