import { BookingPage } from '@/app/components/BookingPage';
import { auth } from '@/lib/auth';
import { facilityDetails } from '@/lib/data';
import { headers } from 'next/headers';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const FacilityDetails = async ({ params }) => {
    const { id } = await params;
    // console.log(id);

    const {token} = await auth.api.getToken({
        headers: await headers()
    })
    // console.log('token', token);

    const facility = await facilityDetails(id, token);
    // console.log(facility, 'facility');

    const { name, facility_type, image_url, location, price_per_hour, capacity, available_slots, description, owner_email, booking_count } = facility;

    return (
        <div className="card min-w-4xl mx-auto shadow-sm bg-blue-100 my-5">
            <figure>
                <Image
                    src={image_url}
                    width={300}
                    height={300}
                    className='w-full'
                    alt={name} />
            </figure>
            <div className="card-body">
                <h2 className="card-title text-4xl font-bold mb-5">{name}</h2>
                <p className='text-lg font-bold underline'>Facility Detials:</p>
                <p>{description}</p>
                <p className='text-lg font-bold underline'>Location</p>
                <p>{location}</p>
                <p>{facility_type}</p>
                <p className='text-lg font-bold underline'>Capacity: {capacity}</p>
                <div className='my-5'>
                    <p className='font-bold underline text-lg'>Available slots:</p>
                    <div>
                        <p>{available_slots[0]}</p>
                        <p>{available_slots[1]}</p>
                        <p>{available_slots[2]}</p>
                    </div>
                </div>
                <p><span className='font-bold'>Booking count:</span> <span className='underline'>{booking_count}</span></p>
                <p><span className='font-bold'>Owner:</span> {owner_email}</p>
                <p className='text-2xl font-bold '>Cost per hour: tk. <span className='text-[#335fff]'>{price_per_hour}</span></p>

                <div className="card-actions justify-between mt-5 flex items-center">
                    <Link href={'/all-facilities'}>
                        <button className="btn btn-primary px-8">Back</button>
                    </Link>
                    <BookingPage facility={facility} />
                </div>
            </div>
        </div>
    );
};

export default FacilityDetails;