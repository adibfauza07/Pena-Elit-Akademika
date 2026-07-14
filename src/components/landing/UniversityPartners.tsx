'use client';

const universities = [
  { abbr: 'UI', full: 'Universitas Indonesia' },
  { abbr: 'ITB', full: 'Institut Teknologi Bandung' },
  { abbr: 'UGM', full: 'Universitas Gadjah Mada' },
  { abbr: 'UNDIP', full: 'Universitas Diponegoro' },
  { abbr: 'ITS', full: 'Institut Teknologi Sepuluh Nopember' },
  { abbr: 'UB', full: 'Universitas Brawijaya' },
  { abbr: 'USU', full: 'Universitas Sumatera Utara' },
  { abbr: 'UNSRIT', full: 'Universitas Kristen Indonesia' },
  { abbr: 'BINUS', full: 'Universitas Bina Nusantara' },
  { abbr: 'UIN', full: 'Universitas Islam Negeri' },
  { abbr: 'IPB', full: 'Institut Pertanian Bogor' },
  { abbr: 'UDAYANA', full: 'Universitas Udayana' },
  { abbr: 'ANDALAS', full: 'Universitas Andalas' },
  { abbr: 'HASANUDDIN', full: 'Universitas Hasanuddin' },
  { abbr: 'Padjadjaran', full: 'Universitas Padjadjaran' },
];

const row1 = universities.slice(0, 8);
const row2 = universities.slice(8);

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: typeof universities;
  reverse?: boolean;
}) {
  const animationName = reverse ? 'marquee-reverse' : 'marquee';
  const animationDuration = reverse ? '40s' : '35s';

  return (
    <div className="relative group/marquee">
      {/* Gradient fade left */}
      <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 md:w-24 z-10 bg-gradient-to-r from-cream to-transparent pointer-events-none" />

      {/* Gradient fade right */}
      <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 md:w-24 z-10 bg-gradient-to-l from-cream to-transparent pointer-events-none" />

      {/* Scrolling container */}
      <div className="overflow-hidden">
        <div
          className="flex gap-4 w-max group-hover/marquee:[animation-play-state:paused]"
          style={{
            animation: `${animationName} ${animationDuration} linear infinite`,
          }}
        >
          {/* Original set */}
          {items.map((uni) => (
            <UniCard key={uni.abbr} abbr={uni.abbr} full={uni.full} />
          ))}
          {/* Duplicated set for seamless loop */}
          {items.map((uni) => (
            <UniCard key={`${uni.abbr}-dup`} abbr={uni.abbr} full={uni.full} />
          ))}
        </div>
      </div>
    </div>
  );
}

function UniCard({ abbr, full }: { abbr: string; full: string }) {
  return (
    <div className="flex-shrink-0 bg-white border border-border/40 rounded-xl px-4 sm:px-6 py-3 sm:py-4 text-center transition-all duration-300 hover:shadow-md hover:border-teal/30 hover:-translate-y-0.5 min-w-[120px] sm:min-w-[140px] md:min-w-[160px]">
      <span className="block text-base sm:text-lg font-bold text-teal tracking-wide font-serif">
        {abbr}
      </span>
      <span className="block text-[10px] sm:text-xs text-muted-foreground mt-1 leading-tight max-w-[140px]">
        {full}
      </span>
    </div>
  );
}

export function UniversityPartners() {
  return (
    <section className="relative py-16 lg:py-20 bg-cream overflow-hidden">
      {/* Subtle dot pattern background */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle, #2D3748 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-sm font-medium tracking-widest text-gold uppercase mb-2">
            Trusted Partners
          </p>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-charcoal">
            Dipercaya oleh Mahasiswa dari{' '}
            <span className="text-gold-gradient">50+ Universitas Terkemuka</span>
          </h2>
        </div>

        {/* Marquee rows */}
        <div className="space-y-4">
          <MarqueeRow items={row1} />
          <MarqueeRow items={row2} reverse />
        </div>
      </div>
    </section>
  );
}