export const allFacility = async ()=>{
    const res = await fetch('http://localhost:5000/all-facilities');
    const facilities = await res.json();
    return facilities;
}

export const facilityDetails = async (id)=>{    
    const res = await fetch(`http://localhost:5000/all-facilities/${id}`);
    const facility = await res.json();
    return facility;
}