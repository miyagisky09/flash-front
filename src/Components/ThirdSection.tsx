import React from "react";

const ThirdSection = () => {
  return (
    <div className="relative overflow-hidden">
      {/* BG */}
      <div className="third-bg"></div>
      <div className="third-square1"></div>
      <div className="third-square2"></div>
      <div className="flex justify-center px-[20px] md:py-[100px] py-[50px] text-[16px] md:text-[22px] font-extralight text-white">
        <div className="flex flex-col w-fit gap-[20px] ">
          <p className="text-center font-bold md:text-[30px] text-[24px] mb-[10px]">
            Why choose Flash Checker?
          </p>
          <p className="">
            • Accurate and reliable: Developed by blockchain experts, Flash
            Checker delivers real-time results.
          </p>
          <p className="">
            • Privacy-focused: We don't store any of your wallet or personal
            information.
          </p>
          <p className="">
            • Peace of mind: Validating your USDT tokens before sending or
            receiving funds helps you stay protected.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ThirdSection;
