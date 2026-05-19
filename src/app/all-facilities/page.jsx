import { allFacility } from "@/lib/data";
import FacilityCard from "../components/FacilityCard";


const AllFacilities = async () => {

    const facilities = await allFacility();

    // console.log(facilities, 'facilities');

    return (
        <div className="w-[90%] mx-auto my-5">
            <div className="mb-3 space-y-2">
                <h2 className="text-5xl font-bold p-2">All Facilities</h2>
                <p className="text-lg px-2">Book your Facility Online in one TOUCH</p>
            </div>
            <hr className="text-[#335fff]" />
            <div className="grid grid-cols-3 gap-5 space-y-5 my-5">
                {
                    facilities.map(facility => <FacilityCard key={facility._id} facility={facility} />)
                }
            </div>
        </div>
    );
};

export default AllFacilities;