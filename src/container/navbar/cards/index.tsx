import images from "../../../types/images";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { useState, useEffect } from "react";
import { cardsData, type CardType } from "../../../data/cardsdata";
import CardLoading from "../../../pages/CardLoading";

const cardData = [
  {
    id: 1,
    title: "Card Two",
    description: "This is the second card.",
    image: images.card1,
  },
  {
    id: 2,
    title: "Card One",
    description: "This is the first card.",
    image: images.card2,
  },
  {
    id: 3,
    title: "Card Two",
    description: "This is the second card.",
    image: images.card3,
  },

  {
    id: 4,
    title: "Card Two",
    description: "This is the second card.",
    image: images.card4,
  },

  {
    id: 5,
    title: "Card Two",
    description: "This is the second card.",
    image: images.card5,
  },

  {
    id: 6,
    title: "Card six",
    description: "This is the second card.",
    image: images.card6,
  },
];

const Card: React.FC = () => {
  const [, setCards] = useState<CardType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCards(cardsData);
      setIsLoading(false);
    }, 4000); // Simulating loading for 4 seconds

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) return <CardLoading />;

  return (
    <div className="bg-gray-200 p-5">
      <div className="flex flex-col justify-center items-center">
        <h1 className="text-4xl">Gallery</h1>
        <br />
        <br />
        <p className="text-2xl">What about getting some for your self?</p>
        <br />
        <p className="text-xl">design is an art</p>
        <br />
      </div>

      <div className="grid grid-cols-3 ml-10 gap-10 max-md:grid-cols-1 ">
        {/* card section */}
        {cardData.map((card) => (
          <div className="shadow-xl h-80">
            <img className="max-h-60 p-4 w-100" src={card.image} alt="" />
            <div>
              <p>{card.title}</p>
              <p>{card.description}</p>
              <div>
                <FontAwesomeIcon icon={faStar} size="1x" color="gold" />
                <FontAwesomeIcon icon={faStar} size="1x" color="gold" />
                <FontAwesomeIcon icon={faStar} size="1x" color="gold" />
                <FontAwesomeIcon icon={faStar} size="1x" color="white" />
                <FontAwesomeIcon icon={faStar} size="1x" color="white" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
