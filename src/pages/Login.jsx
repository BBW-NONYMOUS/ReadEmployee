import { useState } from 'react';
import axios from 'axios';

function Login() {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [country, setCountry] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async () => {
        if (!name || !age || !country) {
            alert('Please fill in all the fields');
            return;
        }

        setIsSubmitting(true);

        try {
            await axios.post('http://localhost:8000/create', {
                name,
                age: Number(age),
                country,
            });
            alert('Data inserted successfully');
            setName('');
            setAge('');
            setCountry('');
        } catch (error) {
            console.error('Error inserting data:', error);
            alert('Error inserting data');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-slate-50 min-h-screen py-10 px-4">
        <div className="mx-auto w-full max-w-2xl rounded-2xl bg-white/90 p-6 shadow-xl backdrop-blur">
                <h2 className="text-2xl font-semibold text-slate-800">Personal Details</h2>

                <div className="mt-5 space-y-4">
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-slate-600" htmlFor="name">Name</label>
                            <input
                                id="name"
                                type="text"
                                className="w-full rounded-lg border border-slate-200 px-4 py-2 text-slate-900 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(event) => {
                                    setName(event.target.value);
                                }}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-slate-600" htmlFor="age">Age</label>
                            <input
                                id="age"
                                type="number"
                                className="w-full rounded-lg border border-slate-200 px-4 py-2 text-slate-900 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
                                placeholder="Enter your age"
                                value={age}
                                onChange={(event) => {
                                    setAge(event.target.value);
                                }}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-slate-600" htmlFor="country">Country</label>
                            <input
                                id="country"
                                type="text"
                                className="w-full rounded-lg border border-slate-200 px-4 py-2 text-slate-900 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
                                placeholder="Enter your country"
                                value={country}
                                onChange={(event) => {
                                    setCountry(event.target.value);
                                }}
                            />
                        </div>

                        <button
                            className="w-full rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300 disabled:cursor-not-allowed disabled:opacity-70"
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                        >
                        {isSubmitting ? 'Saving...' : 'Add Information'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Login;
