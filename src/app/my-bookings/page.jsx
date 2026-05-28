'use client'

import { authClient } from "@/lib/auth-client";
import { Button, Table } from "@heroui/react";
import Link from "next/link";
import { useEffect, useState } from "react";

const MyBookingsPage = () => {

    const [token, setToken] = useState(null);
    const [myBooking, setMyBooking] = useState([]);

    // get token
    useEffect(() => {

        const getToken = async () => {

            const session = await authClient.getSession();
            console.log(session, 'session');

            const accessToken = session?.data;

            console.log(accessToken, 'accesToken');

            setToken(accessToken);
        };

        getToken();

    }, []);

    // load bookings after token exists
    useEffect(() => {

        if (!token) return;

        const loadBooking = async () => {

            const res = await fetch(
                'http://localhost:5000/my-bookings',
                {
                    method: 'GET',
                    credentials: 'include',                   
                }
            );

            const data = await res.json();

            // check array
            if (Array.isArray(data)) {
                setMyBooking(data);
            } else {
                setMyBooking([]);
            }
        };

        loadBooking();

    }, [token]);

    const handleDelete = async (id) => {

        const res = await fetch(
            `http://localhost:5000/my-bookings/${id}`,
            {
                method: 'DELETE',
                credentials: 'include'               
            }
        );

        const data = await res.json();

        console.log(data);

        if (data.deletedCount > 0) {

            const remainingBookings = myBooking.filter(
                booking => booking._id !== id
            );

            setMyBooking(remainingBookings);
        }
    };
    console.log(myBooking, 'mybooking');

    return (
        <div className='w-[90%] mx-auto my-5 shadow rounded-2xl'>

            <Table>
                <Table.ScrollContainer>
                    <Table.Content
                        aria-label="Team members"
                        className="min-w-150"
                    >

                        <Table.Header>
                            <Table.Column isRowHeader>
                                Facility Name
                            </Table.Column>

                            <Table.Column>
                                Booking Date
                            </Table.Column>

                            <Table.Column>
                                Time Slot
                            </Table.Column>

                            <Table.Column>
                                Hours
                            </Table.Column>

                            <Table.Column>
                                Total Price
                            </Table.Column>

                            <Table.Column>
                                Status
                            </Table.Column>

                            <Table.Column>
                                Action
                            </Table.Column>
                        </Table.Header>

                        <Table.Body>

                            {
                                Array.isArray(myBooking) &&
                                myBooking.map(booking => (

                                    <Table.Row key={booking._id}>

                                        <Table.Cell>
                                            {booking.f_Name}
                                        </Table.Cell>

                                        <Table.Cell>
                                            {booking.f_Date}
                                        </Table.Cell>

                                        <Table.Cell>
                                            {booking.f_Time}
                                        </Table.Cell>

                                        <Table.Cell>
                                            {booking.f_Hours}
                                        </Table.Cell>

                                        <Table.Cell>
                                            Tk.{booking.f_Price}
                                        </Table.Cell>

                                        <Table.Cell>
                                            {booking.status}
                                        </Table.Cell>

                                        <Table.Cell>

                                            <Button
                                                onClick={() =>
                                                    handleDelete(booking._id)
                                                }
                                                className='bg-[#335fff] rounded-xl'
                                            >
                                                Cancel
                                            </Button>

                                        </Table.Cell>

                                    </Table.Row>
                                ))
                            }

                        </Table.Body>

                    </Table.Content>
                </Table.ScrollContainer>
            </Table>

            <div className="flex justify-center my-5">

                <Link href={'/all-facilities'}>

                    <Button className='rounded-xl bg-[#335fff] px-8'>
                        Back
                    </Button>

                </Link>

            </div>

        </div>
    );
};

export default MyBookingsPage;