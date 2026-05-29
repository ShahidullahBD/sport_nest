'use client'

import { authClient } from "@/lib/auth-client";
import { FloppyDisk } from "@gravity-ui/icons";
import {
    Button,
    Description,
    FieldError,
    Fieldset,
    Form,
    Input,
    Label,
    Surface,
    TextArea,
    TextField,
} from "@heroui/react";

const AddFacilityPage = () => {
    const { data } = authClient.useSession();
    // console.log(data, 'data');
    const userEmail = data?.user.email
    // console.log(userEmail);


    return (
        <div className="rounded-3xl bg-surface my-10 w-[90%] mx-auto">
            <div className="max-w-2xl mx-auto shadow-lg shadow-[#335fff] rounded-2xl p-6">
                <Surface className="w-full min-w-95">
                    <Form>
                        <Fieldset className="w-full">
                            <Fieldset.Legend className="text-3xl text-center font-bold uppercase bg-[#335fff] text-white p-2 w-full rounded-2xl">Add Your Facility</Fieldset.Legend>
                            <Description className="text-center text-sm mt-3">
                                Your can add your won facility to our SportNest
                            </Description>
                            <Fieldset.Group>
                                <div className="flex gap-3">
                                    <TextField name="name" type="text" className={'w-full'}>
                                        <Label>Facility Name</Label>
                                        <Input placeholder="Type your facility name" variant="secondary" />
                                        <FieldError />
                                    </TextField>
                                    <TextField name="type" type="text" className={'w-full'}>
                                        <Label>Facility Type</Label>
                                        <Input placeholder="Type your facility type" variant="secondary" />
                                        <FieldError />
                                    </TextField>
                                </div>
                                <TextField name="image" type="url">
                                    <Label>Image URL</Label>
                                    <Input placeholder="Image URL" variant="secondary" />
                                    <FieldError />
                                </TextField>
                                <div className="flex gap-3">
                                    <TextField name="location" type="text" className={'w-full'}>
                                        <Label>Location</Label>
                                        <Input placeholder="Type your facility location" variant="secondary" />
                                        <FieldError />
                                    </TextField>
                                    <TextField name="price" type="number" className={'w-full'}>
                                        <Label>Price Per Hour</Label>
                                        <Input placeholder="Price per hour here" variant="secondary" />
                                        <FieldError />
                                    </TextField>
                                </div>
                                <div className="flex gap-3">
                                    <TextField name="capacity" type="number" className={'w-full'}>
                                        <Label>Field Capacity</Label>
                                        <Input placeholder="Type your field capacity" variant="secondary" />
                                        <FieldError />
                                    </TextField>
                                    <TextField name="time" type="time" className={'w-full'}>
                                        <Label>Available Time Slots</Label>
                                        <Input placeholder="Time Slots" variant="secondary" />
                                        <FieldError />
                                    </TextField>
                                </div>
                                <TextField name="description" type="text">
                                    <Label>Faciltiy Description</Label>
                                    <Input placeholder="Type your facility description" variant="secondary" />
                                    <FieldError />
                                </TextField>
                                <TextField defaultValue={userEmail} name="email" type="email">
                                    <Label>Owner Email</Label>
                                    <Input placeholder="" variant="secondary" />
                                    <FieldError />
                                </TextField>
                            </Fieldset.Group>
                            <Fieldset.Actions>
                                <Button type="submit">
                                    <FloppyDisk />
                                    Add
                                </Button>
                                <Button type="reset" variant="tertiary">
                                    Cancel
                                </Button>
                            </Fieldset.Actions>
                        </Fieldset>
                    </Form>
                </Surface>
            </div>
        </div>
    );
};

export default AddFacilityPage;