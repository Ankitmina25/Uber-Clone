import { useState, useContext } from 'react';
import uberDriver from "../assets/uber-driver.svg"
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CaptainDataContext } from '../context/CaptainDataContext';
function CaptainLogin(){
    const[email,setEmail]=useState('');
        const[password,setPassword]=useState('');

        const { setCaptain } = useContext(CaptainDataContext);
        const navigate= useNavigate();
        const submitHandler= async (e)=>{
            e.preventDefault();
            const captainData = {
                email:email,
                password:password
            };
            try {
                const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captain/login`, captainData);

                if(response.status===200){
                    const data=response.data;
                    setCaptain(data.captain);
                    localStorage.setItem('token',data.token);
                    navigate('/captain-home');
                }
            } catch (error) {
                console.error('Captain login failed:', error?.response?.data || error.message);
            }
            
            setEmail('');
            setPassword('');
        }
    return <>
    <div className='relative h-dvh overflow-hidden bg-linear-to-b from-neutral-200 to-neutral-100 px-5 py-4 flex flex-col justify-between'>
                <div className='pointer-events-none absolute -top-12 -right-10 h-36 w-36 rounded-full bg-neutral-300/30 blur-2xl' />
                    <div className='pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-neutral-400/20 blur-2xl' />
                    <div className='relative z-10 w-full max-w-sm mx-auto'>
                            <img src={uberDriver} alt="Uber" className="w-16 mb-5 drop-shadow-sm"/>
                            <div className='bg-white/90 border border-white/80 rounded-3xl p-5 shadow-2xl shadow-neutral-400/20 ring-1 ring-neutral-200/70 font-sans antialiased backdrop-blur-sm'>
                                <h1 className='text-4xl leading-[1.05] font-semibold tracking-[-0.02em] text-neutral-900 mb-2'>Welcome back</h1>
                                <p className='text-[1rem] leading-relaxed font-normal text-neutral-600 mb-5'>Log in to continue your ride experience.</p>
                <form
                onSubmit={(e)=>{
                    submitHandler(e)
                }}>
                    <h3 className='text-[0.74rem] font-semibold uppercase tracking-widest text-neutral-600 mb-2'>Email address</h3>
                    <input 
                    required 
                    value={email}
                    onChange={(e)=>{
                        setEmail(e.target.value);
                    }}
                    className='bg-white/95 mb-4 rounded-2xl px-4 border border-neutral-300 focus:border-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900/10 w-full h-12 text-base placeholder:text-neutral-400 transition-shadow' 
                    type="email" 
                    placeholder='example@gmail.com' 
                    />
                    <h3 className='text-[0.74rem] font-semibold uppercase tracking-widest text-neutral-600 mb-2'>Password</h3>
                    <input
                    type="password" 
                    required 
                    value={password}
                    onChange={(e)=>{
                        setPassword(e.target.value);
                    }}
                    className='bg-white/95 mb-5 rounded-2xl px-4 border border-neutral-300 focus:border-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900/10 w-full h-12 text-base placeholder:text-neutral-400 transition-shadow'
                    placeholder='Password'
                    />
                    <button
                                        className='bg-neutral-900 hover:bg-black active:scale-[0.99] text-white font-semibold tracking-[0.01em] mb-2 rounded-2xl px-4 w-full h-12 text-[1rem] transition shadow-lg shadow-neutral-900/20'
                    >Login</button>
                </form>
                <p className='text-center text-[0.95rem] font-normal text-neutral-600 mt-1'>
                    join a fleet?{' '}
                                        <Link to='/captain-signup' className='text-blue-600 hover:text-blue-700 font-semibold tracking-[0.01em]'>Register as a Captain</Link>
                </p>
              </div>
          </div>
                                        <div className='relative z-10 w-full max-w-sm mx-auto pt-3'>
            <Link to='/user-login'
                        className='bg-neutral-700 hover:bg-neutral-800 flex items-center justify-center active:scale-[0.99] text-white font-semibold rounded-2xl px-4 w-full h-12 text-base transition shadow-md shadow-neutral-900/20'
            >Sign in as User</Link>
          </div>
        </div>
    </>
}

export default CaptainLogin;