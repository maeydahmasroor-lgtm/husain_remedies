const imgDesign1 = "https://www.figma.com/api/mcp/asset/19bcea08-521c-491d-b60a-a03a8b1d1db8";
const imgEllipse66 = "https://www.figma.com/api/mcp/asset/d083b733-5555-4209-8943-720f7985bab0";
const imgEllipse68 = "https://www.figma.com/api/mcp/asset/9f655883-5d86-4eac-9100-5c42070ec33b";
const imgEllipse67 = "https://www.figma.com/api/mcp/asset/1c56a1d7-ec9b-4d23-86ac-da9514d95141";
const imgPlus = "https://www.figma.com/api/mcp/asset/ab05a75a-416b-41e5-9306-6fb875e1d5f9";
const imgVector9 = "https://www.figma.com/api/mcp/asset/03f7d311-81b3-4cb7-bb28-558ff6665d28";
const imgEllipse71 = "https://www.figma.com/api/mcp/asset/ddeda387-d6a5-49c7-88d3-9e6e37e94110";

export default function Hero() {
  return (
    <div className="bg-primary relative size-full mt-60" data-name="hero" data-node-id="1:3">
      <div className="absolute h-[611px] left-[calc(58.33%+21px)] top-[135px] w-[779px]" data-name="Design 1" data-node-id="1:5">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgDesign1} />
      </div>
      <div className="absolute flex items-center justify-center left-[-139px] size-[463.892px] top-[455px]">
        <div className="flex-none rotate-[124.142deg]">
          <div className="relative size-[334px]" data-node-id="1:6">
            <img alt="" className="block max-w-none size-full" src={imgEllipse66} />
          </div>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(33.33%+137px)] size-[306.638px] top-[462px]">
        <div className="flex-none rotate-[46.239deg]">
          <div className="relative size-[216.876px]" data-node-id="1:7">
            <img alt="" className="block max-w-none size-full" src={imgEllipse68} />
          </div>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(91.67%+-99px)] size-[306.638px] top-[-105px]">
        <div className="flex-none rotate-[46.239deg]">
          <div className="relative size-[216.876px]" data-node-id="1:8">
            <img alt="" className="block max-w-none size-full" src={imgEllipse68} />
          </div>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(25%+145.91px)] size-[456.523px] top-[-254.09px]">
        <div className="flex-none rotate-[329.873deg]">
          <div className="relative size-[334px]" data-node-id="1:9">
            <img alt="" className="block max-w-none size-full" src={imgEllipse67} />
          </div>
        </div>
      </div>
      <div className="absolute contents leading-[normal] left-[213px] top-[199px]" data-node-id="1:11">
        <p className="absolute font-montserrat font-medium left-[213px] text-secondary text-[67px] top-[199px] tracking-[15.41px] uppercase" data-node-id="1:12">
          one stop
        </p>
        <p className="absolute font-montserrat font-medium left-[213px] text-secondary text-[34px] top-[360px]" data-node-id="1:13">
          to all your medicine needs
        </p>
        <p className="absolute bg-clip-text bg-gradient-to-r font-montserrat font-black from-tertiary left-[213px] text-[74px] to-secondary to-[98.333%] top-[264px] tracking-[8.88px] uppercase" data-node-id="1:14" style={{ WebkitTextFillColor: "transparent" }}>
          solution
        </p>
      </div>
      <div className="absolute flex items-center justify-center left-[calc(41.67%+70px)] size-[200.681px] top-[254px]">
        <div className="flex-none rotate-[60.133deg]">
          <div className="relative size-[147px]" data-name="plus" data-node-id="1:15">
            <img alt="" className="block max-w-none size-full" src={imgPlus} />
          </div>
        </div>
      </div>
      <div className="absolute contents left-[213px] top-[506px]" data-node-id="1:17">
        <div className="absolute bg-tertiary h-[52px] left-[213px] rounded-[10px] top-[506px] w-[393px]" data-node-id="1:18" />
        <p className="absolute font-karla font-bold leading-[normal] left-[240px] text-[24px] text-white top-[518px] tracking-[2.4px] uppercase" data-node-id="1:19">
          get an Instant 20% off
        </p>
      </div>
      <p className="absolute font-montserrat font-normal leading-[32px] left-[215px] text-quaternary text-[26px] top-[462px] w-[524px] whitespace-pre-wrap" data-node-id="1:20">{"We're available 24/7, Order Now &"}</p>
      <div className="absolute flex h-[0.982px] items-center justify-center left-[213px] top-[431px] w-[224px]">
        <div className="flex-none rotate-[359.749deg]">
          <div className="h-0 relative w-[224.002px]" data-node-id="1:21">
            <div className="absolute inset-[-1.5px_-0.67%]">
              <img alt="" className="block max-w-none size-full" src={imgVector9} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex items-center justify-center left-0 size-[232.142px] top-[7.99px]">
        <div className="flex-none rotate-[323.799deg]">
          <div className="relative size-[166.104px]" data-node-id="1:22">
            <img alt="" className="block max-w-none size-full" src={imgEllipse71} />
          </div>
        </div>
      </div>
    </div>
  );

}
