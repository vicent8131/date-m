'use client';
import { useRouter } from "next/navigation"; 
import { useState } from "react";

export default function AskPage(){
  const router = useRouter();
  const[noCount, setNoCount] = useState(0);
  const[position, setPosition] = useState({x: 0, y: 0});

  function handleYes(){
    router.push('/yes');
  }

  function handleNoHover(){
    setNoCount(noCount + 1);

    const randomX = Math.random() * 250 - 125;
    const randomY = Math.random() * 100 - 50;

    setPosition({x: randomX, y: randomY});

  }

  return(
    <div className = "card">
      <h1>Mariam ... WILL U GO OUT FOR A MOVIE WITH ME? JUS US</h1>
      <div className = "btn-row">
        <button onClick = {handleYes}>YES</button>
        <button
         onMouseEnter = {handleNoHover}
         style={{
           transform: `translate(${position.x}px, ${position.y}px)`,
           position: 'relative' 
         }}

        >
          NO
        </button>
      </div>
    </div>
  );
}  