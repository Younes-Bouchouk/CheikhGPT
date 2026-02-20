import Image from "next/image";

export default function Home() {
  return (
    <div className="hero min-h-screen bg-base-100">
      <div className="hero-content text-center">
        <div className="max-w-md flex flex-col items-center">
          <div className="mb-8 flex items-start gap-2">
            <span className="text-8xl font-semibold  ">byz</span>
            <div className="relative w-32 h-32 animate-spin-slow" style={{
              maskImage: 'url(/logo.png)',
              maskSize: 'contain',
              maskRepeat: 'no-repeat',
              maskPosition: 'center',
              WebkitMaskImage: 'url(/logo.png)',
              WebkitMaskSize: 'contain',
              WebkitMaskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center'
            }}>
              <div className="absolute inset-0 animate-spin-reverse" style={{ background: 'linear-gradient(160deg, #2200BA 0%, #22D3EE 75%)' }}></div>
            </div>
            <span className="text-8xl font-semibold ">ne</span>
          </div>
          <p className="py-6 text-xl">
            Notre site est actuellement en construction.
            <br />
            Nous revenons très bientôt !
          </p>
          <div className="flex gap-4">
            <span className="loading loading-dots loading-lg text-primary"></span>
          </div>
        </div>
      </div>
    </div>
  );
}
