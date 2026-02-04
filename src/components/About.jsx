import React from "react";

function About() {
  return (
    <div className="w-full p-20 bg-[#CDEA68] rounded-t-4xl text-black">
      <h1 className="font['Neue_Montreal']  text-[4vw] leading-[4.5vw] tracking-tight">
        We craft category-defining presentations, brand identities, and digital
        experiences that drive funding, sales, and market leadership.
      </h1>
      <div className="w-full border-t-[1px] pt-10 mt-20 border-zinc-500 flex gap-5">
      <div className="w-1/2">
        <h1 className="text-6xl">How we can help:</h1>
        <button className="flex uppercase gap-8 items-center px-10 py-6 bg-zinc-900 mt-8 rounded-full text-white">Read More
        <div className="w-2 h-2 bg-zinc-100 rounded-full"></div>
        </button>
      </div>
      <div className="w-1/2 h-[70vh] overflow-hidden rounded-3xl bg-[#b0c859]">
        <img className="w-full h-full bg-contain" src="https://ochi.design/wp-content/uploads/2022/05/Homepage-Photo-1326x939.jpg"/>
      </div>
    </div>
    </div>
  );
}

export default About;
