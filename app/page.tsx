'use client';

import { useState, useEffect } from 'react';
import { Card } from './components/card';
import { getRandomCardIndexes } from './utilities/getRandomCardIndexes';

// Define the type for a tarot card based on the dataset description

// What the Memory Card project usually is:

// A card-matching game where you click on cards/images
// The goal is to click each card only once
// If you click the same card twice, you lose and start over
// Cards shuffle after each click to make it challenging
// You track your current score and best score

//on load we'd need to use a useEffect to access an api with the graphics for the chosen card...
//let's use this: https://www.kaggle.com/datasets/lsind18/tarot-json for tarot cards...

//Let's start by making one card appear.

//this useEffect would need to take in all the tarot cards from the api.
//then it would load them as an array using useState into something like tarotCards array...

//Function Game
//This would choose from the
//Then things would happen when you click on each of the cards
//  - Display  three random tarot cards from the tarot Cards array
//    - uses mathRandom and multiplies that by the number of cards (tarotCards.length) to pic a random card
//    - basically does a map.tarotCards and a && function to make sure the map items map onto the chosen tartoCards
//  TAROT CARD component
//  -Track which card is are chosen...
//    - to do this we'd need to create a new array of the cards that are chosen
//  -Reload the cards for the next round
//  -Create a new round and track which round we're on

//Tarot Card Component
// Each Tarot Card Component

//function randomCard() {}

export interface TarotCard {
  name: string;
  number?: number;
  arcana: 'Major Arcana' | 'Minor Arcana';
  suit?: string;
  img: string;
  fortune_telling: string[];
  keywords: string[];
  meanings: {
    light: string;
    shadow: string;
  };
  Questions_to_Ask: string[];
}

export default function Home() {
  // State to hold the tarot cards data
  const [tarotCards, setTarotCards] = useState<TarotCard[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // useEffect to fetch the tarot cards JSON data
  useEffect(() => {
    const fetchTarotCards = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('/tarot-images.json');

        if (!response.ok) {
          throw new Error(
            `Failed to fetch tarot data: ${response.status}`
          );
        }

        console.log(`Loaded: ${response.status}`);

        const jsonData = await response.json();
        console.log('Raw JSON data:', jsonData);

        // The JSON has cards nested under a 'cards' property
        const data: TarotCard[] = jsonData.cards;

        if (!Array.isArray(data)) {
          throw new Error('Cards data is not an array');
        }

        // Create the full image paths by prepending '/cards/' to each img filename
        const cardsWithFullPaths = data.map((card) => ({
          ...card,
          img: `/cards/${card.img}`, // This creates the full path to the image
        }));

        setTarotCards(cardsWithFullPaths);
        console.log(
          'Loaded tarot cards:',
          cardsWithFullPaths.length,
          'cards'
        );
      } catch (err) {
        console.error('Error fetching tarot cards:', err);
        setError(
          err instanceof Error
            ? err.message
            : 'Failed to load tarot cards'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTarotCards();
  }, []);

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="text-4xl font-bold text-center">
          Tarot Memory Card Game
        </h1>

        {loading && (
          <div className="text-lg">Loading tarot cards...</div>
        )}

        {error && (
          <div className="text-red-500 text-lg">Error: {error}</div>
        )}

        {!loading &&
          !error &&
          tarotCards.length > 0 &&
          (() => {
            const randomIndexes = getRandomCardIndexes(1, tarotCards); // Show 3 random cards
            return (
              <div className="grid grid-cols-3 gap-4">
                {randomIndexes.map((cardIndex) => (
                  <Card
                    key={cardIndex}
                    deckOfCards={tarotCards}
                    cardNum={cardIndex}
                  />
                ))}
              </div>
            );
          })()}
      </main>
    </div>
  );
}
