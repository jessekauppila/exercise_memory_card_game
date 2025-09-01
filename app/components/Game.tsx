import { Card } from './card';
import { getRandomCardIndexes } from '../utilities/getRandomCardIndexes';
import { useState, useEffect } from 'react';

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

export function Game() {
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
    <div>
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
          const randomIndexes = getRandomCardIndexes(1, tarotCards); // Show 1 random cards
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
    </div>
  );
}
