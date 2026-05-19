import Image from "next/image";
import Link from "next/link";
import { IoLocationOutline } from "react-icons/io5";


const FacilityCard = ({ facility }) => {
    // console.log(facility);
    const {_id, name, facility_type, image_url, location, price_per_hour } = facility;

    return (
        <div className="card shadow-sm bg-blue-100">
            <figure>
                <Image
                    className="h-80 w-fit content"
                    width={300}
                    height={300}
                    alt={name}
                    src={image_url} />
            </figure>
            <div className="card-body">
                <h2 className="card-title text-2xl font-bold">{name}</h2>
                <p className="text-base ">{facility_type}</p>
                <p className="flex gap-2 items-center font-bold"><IoLocationOutline /> {location}</p>
                <div className="flex justify-between items-center text-2xl font-bold text-[#335fff] my-2">
                    <p>Price per Hour: </p>
                    <p className="text-right">tk. {price_per_hour}</p>
                </div>
                <div className="card-actions justify-center w-full">
                    <button className="btn btn-primary w-full">
                        <Link href={`/all-facilities/${_id}`}>Book Now</Link>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FacilityCard;