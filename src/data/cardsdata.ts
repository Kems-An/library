export interface CardType{
  id: number;
  title: string;
  description: string;
}

export const cardsData: CardType[] = [
  { id: 1, title: "Card One", description: "This is card one." },
  { id: 2, title: "Card Two", description: "This is card two." },
  { id: 3, title: "Card Three", description: "This is card three." },
];
