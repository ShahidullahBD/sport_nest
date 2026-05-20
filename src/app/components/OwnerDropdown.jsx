import { Button, Dropdown, Label } from '@heroui/react';
import Link from 'next/link';


const OwnerDropdown = () => {
    return (
        <div>
            <Dropdown className='text-white'>
                <Button aria-label="Menu" variant="secondary" className={'bg-transparent text-white rounded-none px-0 text-base font-bold'}>
                    Owner Profile
                </Button>
                <Dropdown.Popover className={'rounded-none'}>
                    <Dropdown.Menu>
                        <Dropdown.Item className='rounded-none'
                            id="new-file">
                            <Link href={'/profile'}>
                                <Label className=''>Profile</Label>
                            </Link>
                        </Dropdown.Item>
                        <Dropdown.Item className='rounded-none'>
                            <Link href={'/my-facility'}>
                                <Label>Add Facility</Label>
                            </Link>
                        </Dropdown.Item>
                        <Dropdown.Item className='rounded-none'>
                            <Link href={'/manage-my-facilities'}>
                                <Label>Manage My Facilities</Label>
                            </Link>
                        </Dropdown.Item>
                        <Dropdown.Item className='rounded-none'>
                            <Link href={'/manage-profile'}>
                                <Label>Manage Profile</Label>
                            </Link>
                        </Dropdown.Item>                        
                    </Dropdown.Menu>
                </Dropdown.Popover>
            </Dropdown>
        </div>
    );
};

export default OwnerDropdown;