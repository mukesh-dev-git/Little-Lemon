import React, { useReducer } from 'react';
import BookingForm from './BookingForm';

// Mock API function as required by some versions of this course
export const fetchAPI = (date) => {
    return ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];
};

export const updateTimes = (state, action) => {
    switch (action.type) {
        case 'UPDATE_TIMES':
            return fetchAPI(action.date);
        default:
            return state;
    }
};

export const initializeTimes = () => fetchAPI(new Date());

const Main = () => {
    const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);

    const submitForm = (formData) => {
        console.log("Form Submitted:", formData);
        alert("Reservation Successful!");
    };

    return (
        <main>
            <h1>Reserve a Table</h1>
            <BookingForm 
                availableTimes={availableTimes} 
                dispatch={dispatch} 
                submitForm={submitForm} 
            />
        </main>
    );
};

export default Main;