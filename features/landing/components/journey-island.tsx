/* eslint-disable @next/next/no-img-element -- Native image layers preserve the supplied Figma artwork. */
export function JourneyIsland({ offset }: { offset: number }) {
  return (
    <div data-journey-layer="island" style={{ transform: `translate3d(var(--journey-island-x, ${offset}px), 0, 0)`, willChange: "transform" }} className="absolute bottom-[177.85px] h-[288px] right-[-57.68px] w-[576px]">
      <div className="absolute inset-[15.33%_0_-56.67%_5.33%]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/landing/df133a5139410184.svg" />
      </div>
      <div className="absolute inset-[15.33%_0_-10%_10%]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/landing/98a69957cb83275d.svg" />
      </div>
      <div className="absolute inset-[32.33%_0_-16.67%_10%]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/landing/ffc6595de23ec65d.svg" />
      </div>
      <div className="absolute contents inset-[-25.01%_30.03%_17.91%_21.06%]" style={{ containerType: "size" }}>
        <div className="absolute flex inset-[-25.01%_30.03%_17.91%_21.06%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="flex-none h-[hypot(-7.20216cqw,94.0731cqh)] rotate-4 w-[hypot(92.7978cqw,5.92691cqh)]">
            <div className="relative size-full">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/landing/5373711d15a38bd4.svg" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute contents inset-[-7.4%_9.23%_24.68%_52.22%]" style={{ containerType: "size" }}>
        <div className="absolute flex inset-[-7.4%_9.23%_24.68%_52.22%] items-center justify-center" style={{ containerType: "size" }}>
          <div className="-scale-x-100 flex-none h-[hypot(-17.7455cqw,85.0965cqh)] rotate-11 w-[hypot(-82.2545cqw,-14.9035cqh)]">
            <div className="relative size-full">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/landing/aee7bc047c9c3a10.svg" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-[56.71%_0_0_21.67%]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/landing/3196ae3131008504.svg" />
      </div>
      <div className="absolute inset-[57.14%_0_-76.81%_-2%]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/landing/5d3b245f50fa787d.svg" />
      </div>
      <div className="absolute inset-[74.67%_10.83%_-20%_-2.67%]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/landing/971099cd68365776.svg" />
      </div>
      <div className="absolute inset-[73.67%_0_-63.33%_7.5%]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/landing/f3f1ee29f01a6bee.svg" />
      </div>
      <div className="absolute inset-[77.06%_0_-70.06%_-7.11%]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/landing/ef7e02e9641c39f1.svg" />
      </div>
      <div className="absolute inset-[75.21%_10.67%_-3.54%_30.83%]">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/landing/318b1bb1d10becea.svg" />
      </div>
    </div>
  );
}
