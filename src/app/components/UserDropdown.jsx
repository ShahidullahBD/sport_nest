import { Button, Dropdown, Label } from '@heroui/react';
import Link from 'next/link';


const UserDropdown = () => {
    return (
        <div>
            <Dropdown className='text-white'>
                <Button aria-label="Menu" variant="secondary" className={'bg-transparent text-white rounded-none px-0 text-base font-bold'}>
                    User Profile
                </Button>
                <Dropdown.Popover className={'rounded-none'}>
                    <Dropdown.Menu>
                        <Dropdown.Item className='rounded-none'
                            id="new-file">
                            <Link href={'/user-profile'}>
                                <Label className=''>My Profile</Label>
                            </Link>
                        </Dropdown.Item>
                        <Dropdown.Item className='rounded-none'>
                            <Link href={'/my-bookings'}>
                                <Label>My Bookings</Label>
                            </Link>
                        </Dropdown.Item>
                        <Dropdown.Item className='rounded-none'>
                            <Link href={'/edit-profile'}>
                                <Label>Edit Profile</Label>
                            </Link>
                        </Dropdown.Item>
                    </Dropdown.Menu>
                </Dropdown.Popover>
            </Dropdown>
        </div>
    );
};

export default UserDropdown;