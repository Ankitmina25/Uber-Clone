import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import uberImage from '../assets/uber.png';
import axios from 'axios';
import { UserDataContext } from '../context/UserDataContext';
function UserSignup() {
    const [firstname, setFirstName] = useState('');
    const [lastname, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    // const [_userData, setUserData] = useState({});
    const { setUser } = useContext(UserDataContext);
    const navigate=useNavigate();

    const submitHandler = async (e) => {
        e.preventDefault();
        const newUser = {
            fullname: {
                firstname,
                lastname
            }
            ,
            email,
            password,
        };
            const response= await axios.post(`${import.meta.env.VITE_BASE_URL}/users/register`,newUser);
            if(response.status===201){
                    const data=response.data;
                    setUser(data.user);
                    localStorage.setItem('token',data.token);
                    navigate('/home');
            }
        

        setFirstName('');
        setLastName('');
        setEmail('');
        setPassword('');
    };

    return <>
        <div className='relative h-dvh overflow-hidden bg-linear-to-b from-neutral-200 to-neutral-100 px-4 pt-[calc(env(safe-area-inset-top)+0.75rem)] pb-4 flex flex-col justify-between'>
            <div className='pointer-events-none absolute -top-12 -right-10 h-36 w-36 rounded-full bg-neutral-300/30 blur-2xl' />
            <div className='pointer-events-none absolute -bottom-12 -left-10 h-36 w-36 rounded-full bg-neutral-400/20 blur-2xl' />
            <div className='relative z-10 w-full max-w-sm mx-auto flex-1'>
                <img src={uberImage} alt="Uber" className="w-16 mt-1 mb-4 drop-shadow-sm" />
                <div className='bg-white/90 border border-white/80 rounded-3xl p-4 shadow-2xl shadow-neutral-400/20 ring-1 ring-neutral-200/70 font-sans antialiased backdrop-blur-sm'>
                    <h1 className='text-4xl leading-[1.05] font-semibold tracking-[-0.02em] text-neutral-900 mb-2'>Create account</h1>
                    <p className='text-[0.98rem] leading-relaxed font-normal text-neutral-600 mb-4'>Sign up to continue your ride experience.</p>
                    <form
                        onSubmit={(e) => {
                            submitHandler(e)
                        }}>
                        <div className='grid grid-cols-2 gap-2.5 mb-3'>
                            <div>
                                <h3 className='text-[0.74rem] font-semibold uppercase tracking-widest text-neutral-600 mb-2'>First name</h3>
                                <input
                                    required
                                    value={firstname}
                                    onChange={(e) => {
                                        setFirstName(e.target.value);
                                    }}
                                    className='bg-white/95 rounded-2xl px-4 border border-neutral-300 focus:border-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900/10 w-full h-12 text-base placeholder:text-neutral-400 transition-shadow'
                                    type="text"
                                    placeholder='Firstname'
                                />
                            </div>

                            <div>
                                <h3 className='text-[0.74rem] font-semibold uppercase tracking-widest text-neutral-600 mb-2'>Last name</h3>
                                <input
                                    required
                                    value={lastname}
                                    onChange={(e) => {
                                        setLastName(e.target.value);
                                    }}
                                    className='bg-white/95 rounded-2xl px-4 border border-neutral-300 focus:border-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900/10 w-full h-12 text-base placeholder:text-neutral-400 transition-shadow'
                                    type="text"
                                    placeholder='Lastname'
                                />
                            </div>
                        </div>

                        <h3 className='text-[0.74rem] font-semibold uppercase tracking-widest text-neutral-600 mb-2'>Email address</h3>
                        <input
                            required
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                            }}
                            className='bg-white/95 mb-3 rounded-2xl px-4 border border-neutral-300 focus:border-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900/10 w-full h-12 text-base placeholder:text-neutral-400 transition-shadow'
                            type="email"
                            placeholder='example@gmail.com'
                        />

                        <h3 className='text-[0.74rem] font-semibold uppercase tracking-widest text-neutral-600 mb-2'>Password</h3>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                            }}
                            className='bg-white/95 mb-4 rounded-2xl px-4 border border-neutral-300 focus:border-neutral-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900/10 w-full h-12 text-base placeholder:text-neutral-400 transition-shadow'
                            placeholder='Password'
                        />

                        <button
                            className='bg-neutral-900 hover:bg-black active:scale-[0.99] text-white font-semibold tracking-[0.01em] mb-1 rounded-2xl px-4 w-full h-12 text-[1rem] transition shadow-lg shadow-neutral-900/20'
                        >Sign Up</button>
                    </form>
                    <p className='text-center text-[0.95rem] font-normal text-neutral-600 mt-1'>
                        Already have account{' '}
                        <Link to='/user-login' className='text-blue-600 hover:text-blue-700 font-semibold tracking-[0.01em]'>Login here</Link>
                    </p>
                </div>
            </div>
            <div className='relative z-10 w-full max-w-sm mx-auto pt-3 pb-[env(safe-area-inset-bottom)]'>
                <div className='bg-white/80 border border-white/80 ring-1 ring-neutral-200/70 rounded-2xl px-4 py-3 text-center shadow-md shadow-neutral-300/20'>
                    <p className='text-[0.83rem] leading-relaxed text-neutral-600'>
                        By creating an account, you agree to our Terms of Service and Privacy Policy.
                    </p>
                </div>
            </div>
        </div>
    </>
}

export default UserSignup;