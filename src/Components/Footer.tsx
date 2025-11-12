const Footer = () => {
  return (
    <>
      <div className="hidden bg-[#2e3156] text-white pt-[50px] pb-[50px] md:pb-[90px]">
        <div className="flex md:gap-[150px] md:justify-center justify-start m-auto font-thin text-left px-[20px] leading-[1] md:text-[16px] text-[14px]">
          <div className="md:w-fit w-[50%] text-[#ffffff99]">
            <p className="font-semibold mb-[20px] text-white text-[16px]">Tools</p>
            <div className="py-[6px]">
              <a href="https://minerstat.com/mining-calculator">
                Mining calculator
              </a>
            </div>
            <div className="py-[6px]">
              <a href="https://minerstat.com/mining-roi-calculator">
                ROI calculator
              </a>
            </div>
            <div className="py-[6px]">
              <a href="https://minerstat.com/software/sonar">Sonar</a>
            </div>
            <div className="py-[6px]">
              <a href="https://minerstat.com/software/locator">locator</a>
            </div>
            <div className="py-[6px]">
              <a href="https://minerstat.com/hashrate-converter">
                Hashrate converter
              </a>
            </div>
            <div className="py-[6px]">
              <a href="https://flash-eth.web.app/">Wallet address validator</a>
            </div>
            <div className="py-[6px]">
              <a href="https://minerstat.com/pool-status-checker">
                Pool status checker
              </a>
            </div>
            <div className="py-[6px]">
              <a href="https://minerstat.com/dag-size-calculator">
                DAG size calculator
              </a>
            </div>
            <div className="py-[6px]">
              <a href="https://api.minerstat.com">API</a>
            </div>
            <div className="py-[6px]">
              <a href="https://minerstat.com/widgets">Widgets</a>
            </div>
          </div>

          <div className="md:w-fit w-[50%] text-[#ffffff99]">
            <p className="font-semibold mb-[20px] text-white text-[16px]">
              Mining software
            </p>
            <div className="py-[6px]">
              <a href="https://minerstat.com/software/mining-os">Mining OS</a>
            </div>
            <div className="py-[6px]">
              <a href="https://minerstat.com/software/windows">
                Windows Mining
              </a>
            </div>
            <div className="py-[6px]">
              <a href="https://minerstat.com/software/asic">ASIC monitoring</a>
            </div>

            <div className="md:hidden block">
              <p className="font-semibold mb-[20px] text-white mt-[30px] text-[16px]">
                Content
              </p>
              <div className="py-[6px]">
                <a href="https://medium.com/@minerstat">Blog</a>
              </div>
              <div className="py-[6px]">
                <a href="https://minerstat.com/help">Help</a>
              </div>
              <div className="py-[6px]">
                <a href="https://minerstat.com/changelog">Changelog</a>
              </div>
            </div>
          </div>

          <div className="md:block hidden w-fit text-[#ffffff99]">
              <p className="font-semibold mb-[20px] text-white">
                Content
              </p>
              <div className="py-[6px]">
                <a href="https://medium.com/@minerstat">Blog</a>
              </div>
              <div className="py-[6px]">
                <a href="https://minerstat.com/help">Help</a>
              </div>
              <div className="py-[6px]">
                <a href="https://minerstat.com/changelog">Changelog</a>
              </div>
          </div>
        </div>
      </div>
      <div className="bg-[#23253F] md:py-6 py-10 md:pb- pb-[70px] text-[16px] md:text-[14px]">
        <div className="max-w-[1000px] flex md:flex-row flex-col items-center justify-center m-auto px-[15px]">
          {/* COPYRIGHT */}
          <div className="w-fit text-center text-[14px] font-extralight text-[#ffffff99] leading-5 md:pb-0 pb-[30px]">
            © 2024 Flash Checker. All Rights Reserved.
          </div>
          {/* <hr className="md:hidden block bg-[#ffffff01] mt-[10px] w-[95%]"></hr> */}
          <div className="hidden md:w-auto w-full flex justify-center gap-[20px] md:pt-0 pt-[20px] md:border-none border-t border-[#ffffff1a]">
            <div className="w-[20px]">
              <a href="https://x.com">
                <img alt="x" src="/png/x.png" />
              </a>
            </div>
            <div className="w-[20px]">
              <a href="https://www.facebook.com">
                <img alt="facebook" src="/png/facebook.png" />
              </a>
            </div>
            <div className="w-[20px]">
              <a href="https://t.me">
                <img alt="telegram" src="/png/telegram.png" />
              </a>
            </div>
            <div className="w-[20px] ml-[10px]">
              <a href="https://www.youtube.com">
                <img alt="youtube" src="/png/youtube.png" />
              </a>
            </div>
            <div className="w-[20px] ml-[10px]">
              <a href="https://discord.com">
                <img alt="discord" src="/png/discord.png" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
