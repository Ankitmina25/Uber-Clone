import { useState } from 'react';
import { Link } from 'react-router-dom';
import uberDriver from '../assets/uber-driver.svg';
import { CaptainDataContext } from '../context/CaptainDataContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function CaptainSignup() {
    const navigate=useNavigate();
    const [firstname, setFirstName] = useState('');
    const [lastname, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [vehicleColor, setVehicleColor] = useState('');
    const [vehiclePlate, setVehiclePlate] = useState('');
    const [vehicleCapacity, setVehicleCapacity] = useState('');
    const [vehicleType, setVehicleType] = useState('');
    const [_captain, setCaptain] = useState({});


    const submitHandler = async (e) => {
        e.preventDefault();
        const captainData = {
            fullname:{
                    firstname,
                lastname
            },
            email,
            password,
            vehicle: {
                color: vehicleColor,
                plate: vehiclePlate,
                capacity: vehicleCapacity,
                vehicleType: vehicleType
            }
        };
        try {
            const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captain/register`, captainData);

            if (response.status === 200 || response.status === 201) {
                const data = response.data;
                setCaptain(data.captain);
                localStorage.setItem('token', data.token);
                navigate('/captain-home');
            }
        } catch (error) {
            console.error('Captain signup failed:', error?.response?.data || error.message);
        }

        

        setFirstName('');
        setLastName('');
        setEmail('');
        setPassword('');
        setVehicleColor('');
        setVehiclePlate('');
        setVehicleCapacity('');
        setVehicleType('');
    };

    return <>
        <div className='relative h-dvh overflow-hidden bg-linear-to-b from-neutral-200 to-neutral-100 px-3 py-2'>
            <div className='pointer-events-none absolute -top-10 -right-8 h-32 w-32 rounded-full bg-neutral-300/30 blur-2xl' />
            <div className='pointer-events-none absolute -bottom-8 -left-10 h-32 w-32 rounded-full bg-neutral-400/20 blur-2xl' />
            <div className='relative z-10 w-full max-w-sm mx-auto'>
                <img src={uberDriver} alt="Uber" className="w-12 mb-2 drop-shadow-sm"/>
                <div className='bg-white/90 border border-white/80 rounded-2xl p-3 shadow-2xl shadow-neutral-400/20 ring-1 ring-neutral-200/70 font-sans antialiased backdrop-blur-sm'>
                    <h1 className='text-[2rem] leading-[1.05] font-semibold tracking-[-0.02em] text-neutral-900 mb-1'>Create captain account</h1>
                    <p className='text-[0.82rem] leading-relaxed font-normal text-neutral-600 mb-2'>Sign up to start driving and earning.</p>
                    <form
                    onSubmit={(e) => {
                        submitHandler(e)
                    }}>
                        <div className='grid grid-cols-2 gap-2 mb-2'>
                            <div>
                                <h3 className='text-[0.63rem] font-semibold uppercase tracking-[0.11em] text-neutral-600 mb-1'>First name</h3>
                                <input
                                required
                                value={firstname}
                                onChange={(e) => {
                                    setFirstName(e.target.value);
                                }}
                                className='bg-white/95 rounded-xl px-3 border border-neutral-300 focus:border-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900/10 w-full h-9 text-[0.84rem] placeholder:text-neutral-400 transition-shadow'
                                type="text"
                                placeholder='Firstname'
                                />
                            </div>

                            <div>
                                <h3 className='text-[0.63rem] font-semibold uppercase tracking-[0.11em] text-neutral-600 mb-1'>Last name</h3>
                                <input
                                required
                                value={lastname}
                                onChange={(e) => {
                                    setLastName(e.target.value);
                                }}
                                className='bg-white/95 rounded-xl px-3 border border-neutral-300 focus:border-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900/10 w-full h-9 text-[0.84rem] placeholder:text-neutral-400 transition-shadow'
                                type="text"
                                placeholder='Lastname'
                                />
                            </div>
                        </div>

                        <h3 className='text-[0.63rem] font-semibold uppercase tracking-[0.11em] text-neutral-600 mb-1'>Email address</h3>
                        <input
                        required
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value);
                        }}
                        className='bg-white/95 mb-2 rounded-xl px-3 border border-neutral-300 focus:border-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900/10 w-full h-9 text-[0.84rem] placeholder:text-neutral-400 transition-shadow'
                        type="email"
                        placeholder='example@gmail.com'
                        />

                        <h3 className='text-[0.63rem] font-semibold uppercase tracking-[0.11em] text-neutral-600 mb-1'>Password</h3>
                        <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value);
                        }}
                        className='bg-white/95 mb-2 rounded-xl px-3 border border-neutral-300 focus:border-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900/10 w-full h-9 text-[0.84rem] placeholder:text-neutral-400 transition-shadow'
                        placeholder='Password'
                        />

                            <div className='grid grid-cols-2 gap-2 mb-2'>
                                <div>
                                    <h3 className='text-[0.63rem] font-semibold uppercase tracking-[0.11em] text-neutral-600 mb-1'>Vehicle Type</h3>
                                    <select
                                    required
                                    value={vehicleType}
                                    onChange={(e) => {
                                        setVehicleType(e.target.value);
                                    }}
                                    className='bg-white/95 rounded-xl px-3 border border-neutral-300 focus:border-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900/10 w-full h-9 text-[0.84rem] transition-shadow appearance-none cursor-pointer'
                                    >
                                        <option value="">Select type</option>
                                        <option value="car">Car</option>
                                        <option value="auto">Auto</option>
                                        <option value="motorcycle">Motorcycle</option>
                                    </select>
                                </div>

                                <div>
                                    <h3 className='text-[0.63rem] font-semibold uppercase tracking-[0.11em] text-neutral-600 mb-1'>Vehicle Color</h3>
                                    <input
                                    required
                                    value={vehicleColor}
                                    onChange={(e) => {
                                        setVehicleColor(e.target.value);
                                    }}
                                    className='bg-white/95 rounded-xl px-3 border border-neutral-300 focus:border-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900/10 w-full h-9 text-[0.84rem] placeholder:text-neutral-400 transition-shadow'
                                    type="text"
                                    placeholder='Black, White, Red'
                                    />
                                </div>
                            </div>

                            <div className='grid grid-cols-2 gap-2 mb-2'>
                                <div>
                                    <h3 className='text-[0.63rem] font-semibold uppercase tracking-[0.11em] text-neutral-600 mb-1'>Vehicle Plate</h3>
                                    <input
                                    required
                                    value={vehiclePlate}
                                    onChange={(e) => {
                                        setVehiclePlate(e.target.value);
                                    }}
                                    className='bg-white/95 rounded-xl px-3 border border-neutral-300 focus:border-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900/10 w-full h-9 text-[0.84rem] placeholder:text-neutral-400 transition-shadow'
                                    type="text"
                                    placeholder='License plate'
                                    />
                                </div>

                                <div>
                                    <h3 className='text-[0.63rem] font-semibold uppercase tracking-[0.11em] text-neutral-600 mb-1'>Vehicle Capacity</h3>
                                    <input
                                    required
                                    value={vehicleCapacity}
                                    onChange={(e) => {
                                        setVehicleCapacity(e.target.value);
                                    }}
                                    className='bg-white/95 rounded-xl px-3 border border-neutral-300 focus:border-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900/10 w-full h-9 text-[0.84rem] placeholder:text-neutral-400 transition-shadow'
                                    type="number"
                                    placeholder='Number of seats'
                                    min="1"
                                    />
                                </div>
                            </div>

                        <button
                        className='bg-neutral-900 hover:bg-black active:scale-[0.99] text-white font-semibold tracking-[0.01em] rounded-xl px-4 w-full h-10 text-[0.92rem] transition shadow-lg shadow-neutral-900/20'
                        >Sign Up</button>
                    </form>
                    <p className='text-center text-[0.8rem] font-normal text-neutral-600 mt-1'>
                        Already have account{' '}
                        <Link to='/captain-login' className='text-blue-600 hover:text-blue-700 font-semibold tracking-[0.01em]'>Login here</Link>
                    </p>
                    <p className='text-center text-[0.7rem] leading-snug text-neutral-500 mt-1'>
                        By creating an account, you agree to our Terms of Service and Privacy Policy.
                    </p>
                </div>
            </div>
        </div>
    </>
}

export default CaptainSignup;