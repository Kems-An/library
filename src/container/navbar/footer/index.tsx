import facebook from "../../../assets/images/facebook.png"
import instagram from "../../../assets/images/instagram.png"
import twitter from "../../../assets/images/twitter.png"
import google from "../../../assets/images/google.png"
import youtube from "../../../assets/images/youtube.png"

function Footer() {
  return (
    <div className="bg-gray-900 p-10">
        <h1 className="text-white text-4xl">HOME<span className="text-gray-800">Art</span></h1>
        
    <div className="justify-center items-center flex flex-col gap-10">
      <div className="flex gap-10">
        <img className="w-10" src={facebook} alt="" />
        <img className="w-10" src={instagram} alt="" />
        <img className="w-10" src={twitter} alt="" />
        <img className="w-10" src={google} alt="" />
        <img className="w-10" src={youtube} alt="" />

      </div>
      <div className="flex gap-10 text-white">
        <p>Home</p>
        <p>News</p>
        <p>About</p>
        <p>Contact us</p>
        <p>Our Team</p>
      </div>
      <hr className="border-t border-white mb-4 w-full"/>
      <div>
        
        <p className="text-white">&copy;@2022 Design by Gk. All right reserved</p>
      </div>
      </div>
    </div>
  )
}

export default Footer
