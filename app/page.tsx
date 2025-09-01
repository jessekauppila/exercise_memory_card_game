'use client';

import { useState, useEffect } from 'react';
import { Card } from './components/card';
import { getRandomCardIndexes } from './utilities/getRandomCardIndexes';
adsf;
import { Game } from './components/Game';

export default function Home() {
  // State to hold the tarot cards data

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="text-4xl font-bold text-center">
          Tarot Memory Card Game
        </h1>
        <Game></Game>
      </main>
    </div>
  );
}

// import {Canvas} from './Canvas'  // Commented out until Canvas component is created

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
