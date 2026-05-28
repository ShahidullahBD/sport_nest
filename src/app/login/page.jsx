'use client'

import { authClient } from '@/lib/auth-client';
import { Check } from '@gravity-ui/icons';
import { Button, Description, FieldError, Form, Input, Label, TextField } from '@heroui/react';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';
import { FaGoogle } from 'react-icons/fa';


const LoginPage = () => {

    const handleLogin = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const user = Object.fromEntries(formData.entries());
        const { email, password } = user;

        // console.log(email, password);

        const { data, error } = await authClient.signIn.email({
            email,
            password,
            callbackURL: '/all-facilities'
        })

        if (data) {
            toast.success('Login Successfully done!')
            redirect('/all-facilities')
        }
 
        if (error) {
            toast.error('Login Unsuccessfull!')
            redirect('/')
        }

        // console.log(data);
    };

    const handleGoogleLogin = async ()=>{
        const data = await authClient.signIn.social({
            provider: 'google',
        });
        
    };

    return (
        <div className='w-[90%] mx-auto my-15'>
            <h2 className='text-3xl font-bold text-center mb-5 text-[#335fff]'>Login Now!</h2>
            <Form onSubmit={handleLogin}
            className="flex w-96 mx-auto flex-col gap-4 shadow shadow-blue-700 p-8 rounded-2xl">
                <TextField
                    isRequired
                    name="email"
                    type="email"
                    validate={(value) => {
                        if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                            return "Please enter a valid email address";
                        }
                        return null;
                    }}
                >
                    <Label>Email</Label>
                    <Input placeholder="john@example.com" />
                    <FieldError />
                </TextField>
                <TextField
                    isRequired
                    minLength={8}
                    name="password"
                    type="password"
                    validate={(value) => {
                        if (value.length < 8) {
                            return "Password must be at least 8 characters";
                        }
                        if (!/[A-Z]/.test(value)) {
                            return "Password must contain at least one uppercase letter";
                        }
                        if (!/[0-9]/.test(value)) {
                            return "Password must contain at least one number";
                        }
                        return null;
                    }}
                >
                    <Label>Password</Label>
                    <Input placeholder="Enter your password" />
                    <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description>
                    <FieldError />
                </TextField>
                <div className="flex gap-2">
                    <Button type="submit">
                        <Check />
                        Submit
                    </Button>
                    <Button type="reset" variant="secondary">
                        Reset
                    </Button>
                </div>
            </Form>
            <div className='w-96 mx-auto mt-10 flex text-[#335fff] justify-center'>
                <Button onClick={handleGoogleLogin}
                variant="secondary" className={'border-2 p-5 bg-white border-[#335fff]'}>
                    Login with <FaGoogle /> Google
                </Button>
            </div>
        </div>
    );
};

export default LoginPage;