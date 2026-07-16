'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function YesPage() {
  const router = useRouter();

  const [selectedDate, setSelectedDate] = useState('');
  const today = new Date();
  const nextMonth = today.getMonth() + 1;
  const year = today.getFullYear() + (nextMonth > 11 ? 1 : 0);
  const month = nextMonth % 12;

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const dateOptions = [];
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    dateOptions.push(date);
  }

  function handleNext() {
    router.push('/movie');
  }

  return (
    <div className="card">
      <p>She said YES 🌚, Best decesion uve made all year</p>
      <p>WHEN ARE YOU FREE NEXT MONTH?</p>

      <select
        value={selectedDate}
        onChange={(e) => setSelectedDate(e.target.value)}
      >
        <option value="">Choose a date</option>
        {dateOptions.map((date) => (
          <option key={date.toDateString()} value={date.toDateString()}>
            {date.toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'long',
              day: 'numeric',
            })}
          </option>
        ))}
      </select>

      {selectedDate && (
        <>
          <p>Great, {selectedDate} it's a date</p>
          <button onClick={handleNext} className="continue-btn" >Continue</button>
        </>
      )}
    </div>
  );
}
