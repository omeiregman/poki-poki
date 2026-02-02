import { fetchPokemon } from "@/lib/pokemon";
import { FEATURED_POKEMON } from "@/lib/constants";
import PokemonCard from "@/components/pokemon/PokemonCard";
import SearchForm from "@/components/pokemon/SearchForm";

export default async function Home() {
  const results = await Promise.allSettled(
    FEATURED_POKEMON.map((name) => fetchPokemon(name))
  );

  const pokemon = results
    .filter(
      (result): result is PromiseFulfilledResult<Awaited<ReturnType<typeof fetchPokemon>>> =>
        result.status === "fulfilled"
    )
    .map((result) => result.value)
    .filter((response) => response.data !== null);

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="text-center py-12">
        <h1 className="text-5xl font-bold text-accent">Poki Poki</h1>
        <p className="text-text-secondary text-lg mt-4">
          Search and explore your favorite Pokemon
        </p>
        <div className="max-w-lg mx-auto mt-6">
          <SearchForm buttonText="Search" />
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-6">
        {pokemon.map((response, index) => (
          <div
            key={response.data!.name}
            className="animate-fadeIn"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <PokemonCard
              name={response.data!.name}
              imageUrl={response.data!.sprites.default}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
