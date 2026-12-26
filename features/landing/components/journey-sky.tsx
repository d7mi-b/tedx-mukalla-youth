/* eslint-disable @next/next/no-img-element -- Decorative Figma SVGs. */
export function JourneySky({ edgeOffset, skyOffset }: { edgeOffset: number; skyOffset: number }) {
  return (
    <div aria-hidden="true" className="absolute inset-0" style={{ transform: `translateY(${skyOffset}px)` }}>
      <div style={{ transform: `translateX(${-edgeOffset * 0.75}px)` }} className="absolute bottom-[698.93px] right-[1130.72px] size-[161.6px]">
        <div className="absolute bg-[#f79031] inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[161.602px_161.6px] rounded-[161.6px]" style={{ maskImage: 'url("/assets/landing/1ccfeb63d0398335.svg")' }} />
      </div>
      <div style={{ transform: `translateX(${-edgeOffset * 0.48}px)` }} className="absolute bottom-[802px] h-[147px] overflow-clip right-[884.32px] w-[203px]">
        <div className="absolute inset-[-30.48%_-443.75%_24.68%_24.47%]">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/landing/a307f0cb3cc2466c.svg" />
        </div>
      </div>
      <div style={{ transform: `translateX(${edgeOffset * 0.75}px)` }} className="absolute bottom-[632.89px] h-[227.637px] overflow-clip right-[125.32px] w-[275px]">
        <div className="absolute inset-[25.94%_7.34%_14%_-290.66%]">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/landing/4b91a5ce6ceb393d.svg" />
        </div>
      </div>
    </div>
  );
}
