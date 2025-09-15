
import CustomTooltip from './toltip';
import { PiHouseBold,PiEnvelope,PiWhatsappLogo  } from "react-icons/pi";
import { CgProfile } from "react-icons/cg";
import { FaLaptopCode } from "react-icons/fa";
import { IoSchoolOutline } from "react-icons/io5";
import Image from 'next/image';



export const Navbar = () => {
  return (
      <nav className=" flex flex-col min-h-full w-24 bg-gray-800 justify-between gap-4  items-center text-white p-8 mb-8">
        {/* <div className='min-h-32 w-32 rounded-full overflow-hidden items-center justify-center flex'>
          <Image src={"/profile.jpg"} alt="Foto de Perfil" width={70} height={150} className="rounded-full" />
        </div> */}
        <div className='flex flex-col p-8 gap-8 items-center justify-center'>
          <CustomTooltip content="inicio">
            <a href="#" className="block p-4 ">
              <PiHouseBold size={30}/>            </a>
          </CustomTooltip>

          <CustomTooltip content="perfil">
            <a href="#" className="block p-4 "> <CgProfile size={30} />
            </a>
          </CustomTooltip>

          <CustomTooltip content="projetos">
            <a href="#" className="block p-4 "> <FaLaptopCode size={30}  />
            </a>
          </CustomTooltip>


          <CustomTooltip content="formação"> 
            <a href="#" className="block p-4 "> <IoSchoolOutline size={30} />
            </a>
          </CustomTooltip>

        </div>
        <div>
          <CustomTooltip content="email"> 
            <a href="#" className="block p-4 "> <PiEnvelope  size={30} />
            </a>
          </CustomTooltip>

                <CustomTooltip content="whatsapp"> 
            <a href="#" className="block p-4 "> <PiWhatsappLogo   size={30} />
            </a>
          </CustomTooltip>
        </div>
      </nav>

  
  );
};
