/* eslint-disable @next/next/no-img-element -- The original masked ferry art. */
export function JourneyFerry({ offset, lift }: { offset: number; lift: number }) {
  return (
    <div data-journey-layer="ferry" className="absolute bottom-[91.15px] left-[599.66px] flex h-[341.445px] w-[297.396px] items-center justify-center" style={{ transform: `translate3d(var(--journey-ferry-x, ${offset}px), var(--journey-ferry-y, ${lift}px), 0)`, willChange: "transform" }}>
      <div className="relative h-[318.65px] w-[270.08px] shrink-0 rotate-[-5.11deg] overflow-hidden">
        <div className="absolute inset-[-6.01%_0.05%_0.15%_0] -scale-x-100" style={{ maskImage: 'url("/assets/landing/c284bfe9a0e38288.svg")', maskMode: "luminance", maskSize: "100% 100%", maskPosition: "center", maskRepeat: "no-repeat" }}>
          <img alt="" className="absolute inset-0 h-full w-full max-w-none" src="/assets/landing/a0910c15360777c7.png" />
        </div>
      </div>
    </div>
  );
}
