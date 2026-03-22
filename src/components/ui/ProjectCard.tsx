import Image from 'next/image';
import Link from 'next/link';
import { RevealWrapper } from './RevealWrapper';

interface ProjectCardProps {
  name: string;
  location: string;
  badge: string;
  imageSrc: string;
  href: string;
  delay?: 0 | 1 | 2 | 3;
  noReveal?: boolean;
}

export function ProjectCard({ name, location, badge, imageSrc, href, delay = 0, noReveal = false }: ProjectCardProps) {
  const inner = (
    <Link href={href} className="block group">
      <div className="relative overflow-hidden">
        <div className="relative w-full" style={{ aspectRatio: '3/4' }}>
          <Image
            src={imageSrc}
            alt={name}
            fill
            className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          {/* Gradient overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(to top, rgba(26,26,26,0.72) 0%, rgba(26,26,26,0) 55%)' }}
          />
          {/* Caption */}
          <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-1.5">
            <span
              className="font-[family-name:var(--font-body)] text-[0.6rem] tracking-[0.2em] uppercase font-medium"
              style={{ color: '#2ECC8A' }}
            >
              {badge}
            </span>
            <h3
              className="font-[family-name:var(--font-display)] font-normal tracking-[-0.02em] leading-tight text-white"
              style={{ fontSize: 'clamp(1.3rem, 1.8vw, 1.75rem)' }}
            >
              {name}
            </h3>
            <p className="font-[family-name:var(--font-body)] text-xs tracking-wide text-white/50">
              {location}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );

  if (noReveal) return inner;

  return <RevealWrapper delay={delay}>{inner}</RevealWrapper>;
}
