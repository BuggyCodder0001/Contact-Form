import React, { useState } from 'react'

const Contact = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState({});
    const [successMessage, setSuccessMessage] = useState();

    const validEmail = (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    const handelSubmit = (e) => {
        e.preventDefault();
        let tempError = {};

        if (!name.trim()) {
            tempError.name = 'Name is required';
        }
        if (!email.trim()) {
            tempError.email = "Email is required";
        } else if (!validEmail(email)) {
            tempError.email = "Invalid email format";
        }

        if (!message.trim()) {
            tempError.message = "Message is required";
        }

        setError(tempError);

        if (Object.keys(tempError).length === 0) {
            setSuccessMessage(`Thank you, ${name}`);
            setName('');
            setEmail('');
            setMessage('');

        }
        else {
            setSuccessMessage("");
        }
    }

    return (
        <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
            {
                successMessage ? (
                    <div className='p-4 bg-green-200 text-green-800 rounded-xl text-center text-lg font-medium'>
                        {successMessage}
                    </div>
                ) : (
                    <>
                        <form onSubmit={handelSubmit}>
                            {/* Name */}
                            <div className="mb-4">
                                <label className="block mb-1 font-semibold">Name:</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Enter your name"
                                    className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                                />
                                {error.name && <p className='text-red-500 text-sm'>{error.name}</p>}
                            </div>

                            {/* Email */}
                            <div className="mb-4">
                                <label className="block mb-1 font-semibold">Email:</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                                />
                                {error.email && <p className='text-red-500 text-sm'>{error.email}</p>}
                            </div>

                            {/* Message */}
                            <div className="mb-4">
                                <label className="block mb-1 font-semibold">Message:</label>
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Enter your message"
                                    className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                                    rows="4"
                                ></textarea>
                                {error.message && <p className='text-red-500 text-sm'>{error.message}</p>}
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                            >
                                Submit
                            </button>
                        </form>
                    </>
                )
            }
        </div>
    );
}

export default Contact

