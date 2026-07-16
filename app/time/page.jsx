'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function TimePage() {
  const router = useRouter();
  const [pickupTime, setPickupTime] = useState('');

  function handleNext() {
    router.push('/confirm');
  }

  return (
    <div className="card">
      <h1>WHAT TIME WILL I PICK YOU UP PEPI 🌚?</h1>

      <input
        type="time"
        value={pickupTime}
        onChange={(e) => setPickupTime(e.target.value)}
      />

      {pickupTime && (
        <>
          <p>alright, {pickupTime} it is </p>
          <button onClick={handleNext} className="continue-btn" >Continue</button>
        </>
      )}
    </div>
  );
}