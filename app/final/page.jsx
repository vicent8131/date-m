'use client';

import { useEffect } from 'react';

export default function FinalPage() {
  useEffect(() => {
    confettiBurst();
  }, []);

  function confettiBurst() {
    const colors = ['#ff6f9c', '#ffd166', '#5fc9f8', '#ff3d77', '#a0e7a0'];
    for (let i = 0; i < 60; i++) {
      const piece = document.createElement('div');
      piece.style.position = 'fixed';
      piece.style.top = '-10px';
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.width = '10px';
      piece.style.height = '14px';
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      piece.style.opacity = '0.9';
      piece.style.transition = 'transform 3s linear, opacity 3s linear';
      document.body.appendChild(piece);

      requestAnimationFrame(() => {
        piece.style.transform = `translateY(110vh) rotate(600deg)`;
        piece.style.opacity = '0';
      });

      setTimeout(() => piece.remove(), 3000);
    }
  }

  return (
    <div className="card">
      <h>It's a date </h>
      <p>BUT AM JOKING ABOUT GIVING KO ME...OK I WANT TO GIVE KO ME ..JUST THAT IT WAS A JOKE 😂😂😂😂</p>
    </div>
  );
}