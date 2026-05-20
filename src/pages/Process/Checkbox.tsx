/* eslint-disable @typescript-eslint/ban-types */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react'


const Checkbox = ({ id, label }) => {
    return (
        <div className="flex items-center mb-4">
            <input
                id={id}
                type="checkbox"
                className="w-4 h-4 text-blue-600 bg-white border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-300 focus:ring-2 dark:bg-gray-300 dark:border-gray-300"
            />
            <label htmlFor={id} className="ms-2 text-sm font-medium text-black ">
                {label}
            </label>
        </div>
    );
}

export default Checkbox