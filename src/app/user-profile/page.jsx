import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import Image from 'next/image';
import Link from 'next/link';


const UserProfile = async () => {

    const session = await auth.api.getSession({
        headers: await headers(),
    });
    // console.log(session, 'session');
    const { name, email, image } = session?.user;

    return (
        <div className='w-[90%] mx-auto my-5'>
            <div className='w-150 mx-auto p-5 shadow shadow-blue-500 bg-blue-100 flex gap-10'>
                <div>
                    <Image className='h-40 w-fit rounded-2xl'
                    src={image} alt={name} height={300} width={300} />
                </div>
                <div className='space-y-5'>
                    <div className=''>
                        <h2 className='text-lg font-bold'>User Name:</h2>
                        <h2 className='text-2xl font-bold'>{name}</h2>
                    </div>
                    <p><span className='font-bold'>Email: </span>{email}</p>
                    <div className='flex justify-between'>
                        <Link href={'/all-facilities'}>
                            <button className='btn btn-primary px-8'>Back</button>
                        </Link>
                        <Link href={'/'}>
                            <button className='btn btn-primary'>Edit Profile</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;