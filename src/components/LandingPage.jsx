import { motion } from "framer-motion";
import React from "react";
import { FaArrowUpLong } from "react-icons/fa6";


function LandingPage() {
  return (
    <div data-scroll data-scroll-section data-scroll-speed="-.2" className="w-full h-screen bg-zinc-900 pt-1">
      <div className="textstructure mt-35 px-20">
        {["we create", "eye-opening", "presentations"].map((item, index) => {
          return (
            <div key={index} className="masker">
              <div className="w-fit flex items-end overflow-hidden">
              {index === 1 && (
                <motion.div initial={{width:0}} animate={{width:"7vw"}} transition={{ease:[0.76,0,0.24,1], duration:0.8}}  className="overflow-hidden mr-[1vw] w-[7vw] h-[5vw] mb-1 relative rounded-md bg-red-500 ">
                  <img src="https://ochi.design/wp-content/uploads/2022/04/content-image01.jpg" className="w-full h-full "/>
                </motion.div>
              )}
                <h1 className="text-[6.8vw] font-['Founders Grotesk'] uppercase leading-none tracking-tighter font-bold ">
                {item}
              </h1>
              </div>
            </div>
          );
        })}
      </div>
      <div className="border-t-[1px] border-zinc-800 mt-20 flex justify-between items-center py-5 px-20 ">
        {[
          "Presentation and storytelling agency",
          "For innovation teams and global brands",
        ].map((item, index) => (
          <p key={index} className="hover:text-[#d0ff2e] text-md leading-none tracking-tight">
            {item}
          </p>
        ))}

        <div className="start rounded-full overflow-hidden hover:bg-white hover:text-black">
          <div className=" px-5 py-2 border-[1px] text-md gap-3 rounded-full border-zinc-500 uppercase flex items-center justify-center ">
            <span>Start the Project</span>
            <span className="rotate-[45deg]">
                <FaArrowUpLong />
            </span>
           {/* <div className="w-9.5 h-9.5 rounded-full  border-[1px] rounded-full border-zinc-500 flex items-center justify-center">
            
          </div>*/}
          
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
