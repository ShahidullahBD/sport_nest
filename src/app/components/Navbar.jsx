'use client'

import Image from 'next/image';
import logo from '../../../public/sport_nest.png'
import Link from 'next/link';
import UserDropdown from './UserDropdown';
import OwnerDropdown from './OwnerDropdown';
import { authClient } from '@/lib/auth-client';



const Navbar = () => {

    const { data } = authClient.useSession();
    const user = data?.user;
    // console.log(user);

    const handleLogout = async () => {
        await authClient.signOut();
    }

    return (
        <div className="w-[90%] mx-auto p-2 bg-[#335fff] flex justify-between text-white font-bold">
            <div className='flex items-center gap-2'>
                <Image src={logo} alt='logo' height={30} width={30} className='w-10' />
                <h2 className='text-2xl font-bold text-white'>SportNest</h2>
            </div>
            <div>
                <ul className='flex gap-3 items-center'>
                    <Link href={'/'}><li key={1}>Home</li></Link>
                    <Link href={'/all-facilities'}><li key={2}>All-Facilities</li></Link>
                    <UserDropdown />
                    <OwnerDropdown />
                </ul>
            </div>
            <div className='flex items-center gap-2'>
                <ul className='flex items-center gap-3'>
                    {
                        user ? <>
                            <div className='flex gap-3 items-center'>
                                <h3>{user.name}</h3>
                                <Image src={user.image} alt={user.name} height={30} width={30} className='rounded-full h-6'/>
                            </div>
                            <Link href={'/'}><li onClick={handleLogout} key={1} className='px-3'>Logout</li></Link>
                        </> : <>
                            <Link href={'/login'}><li key={2}>Login</li></Link>
                            <Link href={'/register'}><li key={3}>Register</li></Link>
                        </>
                    }
                </ul>
            </div>
        </div>
    );
};

export default Navbar;