import { facilityDetails } from '@/lib/data';
import Image from 'next/image';
import React from 'react';

const FacilityDetails = async ({ params }) => {
    const { id } = await params;
    // console.log(id);

    const facility = await facilityDetails(id);
    // console.log(facility, 'facility');

    const {_id, name, facility_type, image_url, location, price_per_hour, capacity, available_slots, description, owner_email, booking_count } = facility;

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
                <p><span className='font-bold'>Available slots:</span> {available_slots}</p>
                <p><span className='font-bold'>Booking count:</span> {booking_count}</p>
                <p><span className='font-bold'>Owner:</span> {owner_email}</p>
                <p className='text-2xl font-bold '>Cost per hour: tk. <span className='text-[#335fff]'>{price_per_hour}</span></p>

                <div className="card-actions justify-end">
                    <button className="btn btn-primary">Book Now</button>
                </div>
            </div>
        </div>
    );
};

export default FacilityDetails;