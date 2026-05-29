export const allFacility = async ()=>{
    const res = await fetch('http://localhost:5000/all-facilities');
    const facilities = await res.json();
    return facilities;
}

export const facilityDetails = async (id, token)=>{    
    const res = await fetch(`http://localhost:5000/all-facilities/${id}`, {
        headers: {
            authorization: `Bearer ${token}` || ''
        }
    });
    const facility = await res.json();
    return facility || {};
}

export const myBookingsData = async ()=>{
    const res = await fetch('http://localhost:5000/my-bookings', {
         headers: {
            authorization: `Bearer ${token}` || ''
        }
    });
    const bookingsData = await res.json();
    return bookingsData || {};
}