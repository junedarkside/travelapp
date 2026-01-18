'use client'
import React, { useState } from 'react'

const AirLineCheckedBox = () => {
    const [state, setState] = useState({
        gilad: true,
        jason: false,
        antoine: false,
    });

    const handleChange = (event) => {
        setState({
            ...state,
            [event.target.name]: event.target.checked,
        });
    };

    const { gilad, jason, antoine } = state;
    const error = [gilad, jason, antoine].filter((v) => v).length !== 2;

    return (

        <div className="flex flex-col">
            <div>
                <fieldset>
                    <legend className="sr-only">Select Months</legend>
                    <div className="space-y-2">
                        <div className="flex items-center">
                            <input
                                id="gilad"
                                name="gilad"
                                type="checkbox"
                                className="h-4 w-4 text-orange-500 border-gray-300 rounded focus:ring-orange-400"
                            />
                            <label className="ml-2 block text-sm text-gray-800">
                                การบินไทย
                            </label>
                        </div>
                        <div className="flex items-center">
                            <input
                                id="jason"
                                name="jason"
                                type="checkbox"
                                className="h-4 w-4 text-orange-500 border-gray-300 rounded focus:ring-orange-400"
                            />
                            <label className="ml-2 block text-sm text-gray-800">
                                กาตาร์ แอร์เวย์
                            </label>
                        </div>
                        <div className="flex items-center">
                            <input
                                id="antoine"
                                name="antoine"
                                type="checkbox"
                                className="h-4 w-4 text-orange-500 border-gray-300 rounded focus:ring-orange-400"
                            />
                            <label  className="ml-2 block text-sm text-gray-800">
                                ฟินแอร์
                            </label>
                        </div>
                    </div>
                </fieldset>
            </div>
        </div>

    );
}

export default AirLineCheckedBox