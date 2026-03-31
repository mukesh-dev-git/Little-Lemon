import React, { useState } from 'react';

const BookingForm = ({ availableTimes, dispatch, submitForm }) => {
    const [formData, setFormData] = useState({
        date: '',
        time: '17:00',
        guests: 1,
        occasion: 'Birthday'
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        
        if (name === 'date') {
            dispatch({ type: 'UPDATE_TIMES', date: new Date(value) });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        submitForm(formData);
    };

    return (
        <form 
            style={{ display: 'grid', maxWidth: '200px', gap: '20px' }} 
            onSubmit={handleSubmit}
            aria-label="Onboarding Form"
        >
            <label htmlFor="res-date">Choose date</label>
            <input 
                type="date" 
                id="res-date" 
                name="date"
                required 
                value={formData.date} 
                onChange={handleChange} 
            />

            <label htmlFor="res-time">Choose time</label>
            <select id="res-time" name="time" value={formData.time} onChange={handleChange} required>
                {availableTimes.map(time => <option key={time}>{time}</option>)}
            </select>

            <label htmlFor="guests">Number of guests</label>
            <input 
                type="number" 
                placeholder="1" 
                min="1" 
                max="10" 
                id="guests" 
                name="guests"
                value={formData.guests} 
                onChange={handleChange} 
                required
            />

            <label htmlFor="occasion">Occasion</label>
            <select id="occasion" name="occasion" value={formData.occasion} onChange={handleChange}>
                <option>Birthday</option>
                <option>Anniversary</option>
            </select>

            <input 
                type="submit" 
                value="Make Your reservation" 
                aria-label="On Click"
                disabled={!formData.date}
            />
        </form>
    );
};

export default BookingForm;