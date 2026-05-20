"use client";

import {
    Button, Input, Label, Modal,
    Surface, TextField, Select,
    ListBox, Form
} from "@heroui/react";
import Link from "next/link";
import { redirect } from "next/navigation";

export function BookingPage({ facility }) {

    const { _id, name, facility_type, image_url, location, price_per_hour, capacity, available_slots, description, owner_email, booking_count } = facility;

    const handleBooking = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const booking = Object.fromEntries(formData.entries());
        // console.log(booking, 'booking');


        const res = await fetch('http://localhost:5000/my-bookings',{
            method: 'POST',
            headers: {
                'Content-type': 'application/json'
            },
            body: JSON.stringify(booking),
        })

        const bookingData =await res.json();

        console.log(bookingData, 'Booking Data');

        redirect('/my-bookings');
    }


    return (


        <Modal>
            <Button variant="primary" className={'bg-[#422ad5] rounded-sm px-5 py-5'}>Book Now</Button>
            <Modal.Backdrop>
                <Modal.Container placement="auto">
                    <Modal.Dialog className="sm:max-w-md max-h-[90vh] overflow-y-auto">
                        <Modal.CloseTrigger />
                        <form onSubmit={handleBooking} className="">
                            <Modal.Header>
                                <Modal.Heading>Book your facility</Modal.Heading>
                            </Modal.Header>
                            <Modal.Body className="p-6 overflow-y-auto">
                                <Surface variant="default" className="space-y-3">
                                    <TextField defaultValue={name}
                                        className="w-full" name="name" type="text">
                                        <Label>Facility Name</Label>
                                        <Input placeholder="Enter facility name" />
                                    </TextField>
                                    <TextField className="w-full" name="date" type="date">
                                        <Label>Booking Date</Label>
                                        <Input placeholder="Enter date" />
                                    </TextField>
                                    <TextField className="w-full" name="time" type="time">
                                        <Label>Time slot</Label>
                                        <Input placeholder="Enter time slot" />
                                    </TextField>
                                    <TextField className="w-full" name="hours">
                                        <Label>Hours</Label>
                                        <Input placeholder="Enter your Playing hours" />
                                    </TextField>
                                    <TextField className="w-full" name="price">
                                        <Label>Total Price</Label>
                                        <Input />
                                    </TextField>
                                </Surface>
                            </Modal.Body>
                            <Modal.Footer>                                
                                    <Button type="submit">Book Now</Button>                                
                            </Modal.Footer>
                        </form>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>


    );
}