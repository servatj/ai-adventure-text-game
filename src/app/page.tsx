'use client';

import { useEffect } from 'react';


export default function Home() {
  useEffect(() => {
    const fetchStory = async () => {
      const response = await fetch('/api/generate-story', {
        method: 'POST',
        body: JSON.stringify({ userMessage: 'I want to go to the park', conversationHistory: [], isStart: true }),
      });

      const data = await response.json();
      console.log(data);
      return data;
    }

    fetchStory().then((data) => {
      console.log(data);
    }).catch((error) => {
      console.error(`Error fetching story: ${error}`);
    });
  }, []);

  return (
    <div>
      <h1>Zombie apocalypse game</h1>
    </div>
  )
}
