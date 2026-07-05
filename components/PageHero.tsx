import Image from 'next/image';
import { ReactNode } from 'react';

type PageHeroProps = {
  label: string;
  title: string;
  description: string;
  image: string;
  imageOpacity?: string;
  children?: ReactNode;
};

export default function PageHero({
  label,
  title,
  description,
  image,
  imageOpacity = 'opacity-35',
  children
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[#0b2344] text-white">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className={`-z-20 object-cover ${imageOpacity}`}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06162c] via-[#0b2344]/90 to-[#0b2344]/35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07182e]/55 via-transparent to-transparent" />

      <div className="container-shell relative flex min-h-[320px] items-center py-16 sm:min-h-[360px] sm:py-20 lg:min-h-[380px]">
        <div className="max-w-3xl">
          <span className="section-label !text-sky-300">{label}</span>
          <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            {description}
          </p>
          {children}
        </div>
      </div>
    </section>
  );
}
