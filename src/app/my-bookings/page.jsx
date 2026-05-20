'use client'

import { myBookingsData } from "@/lib/data";
import { Button, Table } from "@heroui/react";
import Link from "next/link";
import { useEffect, useState } from "react";


const MyBookingsPage = () => {

    const [myBooking, setMyBooking] = useState([]);

    useEffect(() => {
        const loadBooking = async () => {
            const data = await myBookingsData();
            setMyBooking(data);
        }
        loadBooking();
    }, [])

    const handleDelete = async (id) => {
        const res = await fetch(`http://localhost:5000/my-bookings/${id}`, {
            method: 'DELETE',
        })
        const data = await res.json();
        // console.log('data', data);

        if (data.deleteCount > 0) {
            const remainingBookings = myBooking.filter(
                booking => booking._id !== id
            )
            setMyBooking(remainingBookings);
        }
        window.location.reload();
    }


    return (
        <div className='w-[90%] mx-auto my-5 shadow rounded-2xl'>
            <Table>
                <Table.ScrollContainer>
                    <Table.Content aria-label="Team members" className="min-w-150">
                        <Table.Header>
                            <Table.Column isRowHeader>Facility Name</Table.Column>
                            <Table.Column>Booking Date</Table.Column>
                            <Table.Column>Time Slot</Table.Column>
                            <Table.Column>Hours</Table.Column>
                            <Table.Column>Total Price</Table.Column>
                            <Table.Column>Action</Table.Column>
                        </Table.Header>
                        <Table.Body>
                            {
                                myBooking.map(booking => (<Table.Row key={booking._id}>
                                    <Table.Cell>{booking.name}</Table.Cell>
                                    <Table.Cell>{booking.date}</Table.Cell>
                                    <Table.Cell>{booking.time}</Table.Cell>
                                    <Table.Cell>{booking.hours}</Table.Cell>
                                    <Table.Cell>{booking.price}</Table.Cell>
                                    <Table.Cell>
                                        <Button onClick={() => handleDelete(booking._id)}
                                            className={'bg-[#335fff] rounded-xl'}>Cancel</Button>
                                    </Table.Cell>
                                </Table.Row>))
                            }
                        </Table.Body>
                    </Table.Content>
                </Table.ScrollContainer>
            </Table>
            <div className="flex justify-center my-5">
                <Link href={'/all-facilities'}>
                    <Button className={'rounded-xl bg-[#335fff] px-8'}>Back</Button>
                </Link>
            </div>
        </div>
    );
};

export default MyBookingsPage;