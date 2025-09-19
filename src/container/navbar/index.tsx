
import {Link} from "react-router-dom"
import Button from "../../components/button";
import { useState } from "react";
import image from "../../image";

interface NavProp{
  items:Navitems[];

}
export interface Navitems{
  title:string;
  path:string;
}

function navbar({items}:NavProp) {

  const [isOpenMenu, setOpenMenu] = useState(false);

  return (
    <div className="flex justify-between shadow-md p-8">
      <div>
      <h1 className="text-4xl">Home<span className="text-gray-800">Art</span></h1>

      </div>
      <div className="hidden md:flex gap-20 align-center">
      <div>
        <ul className="flex gap-20">{
          
          items.map((item) =>(
            <li key={item.path}>
                <Link to={item.path}>{item.title}</Link>
              </li>
          ))
          
          }</ul>

      </div>

      <div className="flex gap-10">
        <Link to="/login">
          <Button 
            title="Login"
            className=" border-black py-1 px-5 border-1 text-black rounded-sm"
          />
          </Link>
          <Link to="/signup">
          <Button
            title="SignUp"
            className=" border-black py-1 px-5 border-1 text-white rounded-sm bg-black"
          />
          </Link>
        </div>
        </div>

        <img
        onClick={() => {
          setOpenMenu(!isOpenMenu);
        }}
        className="w-10 md:hidden "
        src={image.menu}
        alt=""
      />

      <div
        className={`absolute xl:hidden top-18 left-50
            w-50 bg-black flex flex-col items-center gap-3 p-4 font-semibold text-sm text-white
            transform transition-transform ${
              isOpenMenu ? "opacity-100 " : "opacity-0"
            }`}
        style={{ transition: "transform 0.6 ease, opacity 0.6s ease" }}
      >
        {
          //dynamic links
          items.map((item) => (
            <li
              key={item.path}
              className="list-none  text-center py-1 hover:text-gray-800 transition-all cursor-pointer"
            >
              <Link to={item.path}>{item.title}</Link>


            </li>

          ))
          
        }
        <Link to="/login">
          <Button 
            title="Login"
            className=" bg-white py-1 px-5 border-1 text-black rounded-sm"
          />
          </Link>
          <Link to="/signup">
          <Button
            title="SignUp"
            className=" bg-white py-1 px-5 border-1 text-black rounded-sm bg-black"
          />
          </Link>
      </div>

      
    </div>
  )
}

export default navbar
