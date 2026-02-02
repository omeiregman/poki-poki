import Link from "next/link";
import { ChevronLeft, HelpCircle } from "lucide-react";
import { fetchPokemon } from "@/lib/pokemon";
import Card from "@/components/ui/Card";
import ShimmerImage from "@/components/ui/ShimmerImage";

interface PokemonPageProps {
  params: Promise<{ name: string }>;
}

export default async function PokemonPage({ params }: PokemonPageProps) {
  const { name } = await params;
  const result = await fetchPokemon(name);

  if (result.error) {
    return (
      <div className="animate-fadeIn flex flex-col items-center gap-4 py-16 max-w-4xl mx-auto px-6">
        <div className="relative mb-2">
          <span className="text-7xl leading-none select-none" aria-hidden>?</span>
          <HelpCircle
            size={28}
            className="absolute -top-1 -right-4 text-accent animate-pulse-glow rounded-full"
          />
        </div>
        <h2 className="text-2xl font-bold text-text-primary">
          &ldquo;{name}&rdquo; fled the tall grass!
        </h2>
        <p className="text-text-secondary text-center max-w-xs">
          {result.error.message}
        </p>
        <Link
          href="/"
          className="mt-4 inline-flex items-center gap-1 text-accent hover:underline font-semibold"
        >
          <ChevronLeft size={18} />
          Back to the Poki Poki Home
        </Link>
      </div>
    );
  }

  const { data } = result;

  return (
    <div className="animate-fadeIn flex flex-col items-center gap-8 py-8 max-w-4xl mx-auto px-6">
      <Link
        href="/"
        className="self-start flex items-center gap-1 text-accent hover:underline"
      >
        <ChevronLeft size={18} />
        Back to Home
      </Link>

      <div className="animate-slideUp flex flex-col items-center gap-4">
        <h1 className="text-4xl font-bold capitalize">{data.name}</h1>

        {data.sprites.default && (
          <ShimmerImage
            src={data.sprites.default}
            alt={data.name}
            width={280}
            height={280}
            priority
          />
        )}
      </div>

      {data.sprites.other.length > 0 && (
        <div className="animate-slideUp w-full">
          <h2 className="text-2xl font-semibold mb-4">Gallery</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {data.sprites.other.map((sprite) => (
              <Card key={sprite} className="p-2 flex items-center justify-center">
                <ShimmerImage
                  src={sprite}
                  alt={`${data.name} sprite`}
                  width={96}
                  height={96}
                />
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
