/* eslint-disable @next/next/no-img-element -- Native image layers preserve the supplied Figma artwork. */
export function JourneyCity({ offset }: { offset: number }) {
  return (
    <div data-journey-layer="city" style={{ transform: `translate3d(var(--journey-city-x, ${offset}px), 0, 0)`, willChange: "transform" }} className="absolute bottom-[211px] h-[329px] left-[2px] w-[752px]">
      <div className="absolute inset-[0_-11.17%_-63.33%_-6.43%]">
        <img alt="" className="block max-w-none size-full" src="/assets/landing/dc662d126acafaa3.svg" />
      </div>
    </div>
  );
}
