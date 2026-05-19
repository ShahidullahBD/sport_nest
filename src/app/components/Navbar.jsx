import Image from 'next/image';
import logo from '../../../public/sport_nest.png'
import Link from 'next/link';
import UserDropdown from './UserDropdown';
import OwnerDropdown from './OwnerDropdown';



const Navbar = () => {
    return (
        <div className="w-[90%] mx-auto p-2 bg-[#335fff] flex justify-between text-white font-bold">
            <div className='flex items-center gap-2'>
                <Image src={logo} alt='logo' height={30} width={50} />
                <h2 className='text-2xl font-bold text-white'>SportNest</h2>
            </div>
            <div>
                <ul className='flex gap-3 items-center'>
                    <Link href={'/'}><li>Home</li></Link>
                    <Link href={'/all-facilities'}><li>All-Facilities</li></Link>
                    <UserDropdown/>
                    <OwnerDropdown/>                   
                </ul>
            </div>
            <div>
                <ul className='flex gap-3'>
                    <Link href={'/'}><li>Logout</li></Link>
                    <Link href={'/login'}><li>Login</li></Link>
                    <Link href={'/register'}><li>Register</li></Link>
                </ul>
            </div>
        </div>
    );
};

export default Navbar;