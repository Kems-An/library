import hero from "../../assets/images/hero1.jpg";
import Homebutton from "../../components/button";
import ChairButton from "../../components/button";
import chair from "../../assets/images/chair.jpg";
import Card from "../../container/navbar/cards";
import { useState, useEffect } from "react";
import Loading from "../loading";
import Subscribe from "../../container/navbar/subscribe";


const Homepage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 4000);// Simulating loading for 4 seconds
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) return <Loading />;

  return (
    <div>
      <div
        className="bg-cover bg-center h-150"
        style={{ backgroundImage: `url(${hero})` }}
      >
        <div className="p-30">
          <h1 className="text-6xl text-white ml-60">FURNITURE DESIGN</h1>

          <Homebutton
            title="Show More"
            className=" py-3 px-10 border-none text-black rounded-3xl bg-white ml-90 mt-10 max:md ml-10"
          />
        </div>
      </div>
      {/* section  */}
      <div className="flex p-15 max:md-flex-col">
        <div>
          <img className="w-200" src={chair} alt="" />
        </div>
        <div>
          <h1 className="text-4xl text-cyan-800">Drop Chair</h1>
          <br />
          <br />
          <p className="text-3xl font-mono">the Blue leader edition</p>
          <br />
          <br />

          <p>djn6cdlen6cf;en6dv;gn6defgvmdgmr</p>
          <br />
          <p>rn6fedfpejmtgoewjmtgowejpg4</p>
          <br />
          <p>edfjejfgoejgtporjtot4gpoergtkw</p>
          <br />
          <p>dfedfjedjfpiedjpgifejpigjtupertgujp</p>
          <br />

          <ChairButton
            title="Learn More"
            className=" py-3 px-8 border-1 text-cyan-800 bg-white"
          />
        </div>
      </div>
      <div>
        {/* cards */}
        <Card />
      </div>
      <div>
        {/* subsribe */}
        <Subscribe />
      </div>
    </div>
    
  );
};

export default Homepage;
