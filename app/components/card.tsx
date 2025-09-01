import { TarotCard } from '../page';
import Image from 'next/image';

export function Card({
  deckOfCards,
  cardNum,
}: {
  deckOfCards: TarotCard[];
  cardNum: number;
}) {
  if (!deckOfCards || deckOfCards.length === 0) {
    return <div>No cards available</div>;
  }

  return (
    <div className="bg-gray-100 p-4 rounded-lg text-left max-w-md">
      <p>
        <strong>Name:</strong> {deckOfCards[cardNum].name}
      </p>
      <Image
        src={deckOfCards[cardNum].img}
        alt={deckOfCards[cardNum].name}
        width={175}
        height={300}
        className="mx-auto"
      />
    </div>
  );
}
