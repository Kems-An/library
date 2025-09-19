import { useState,useEffect } from "react";
import Loading from "../loading";

const ContactPage:React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  if(isLoading) return <Loading />;
  return (
    <div>
      <p>this is the contact</p>
      
    </div>
  )
}

export default ContactPage
