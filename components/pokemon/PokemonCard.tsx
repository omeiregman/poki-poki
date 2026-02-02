import Link from "next/link";
import ShimmerImage from "@/components/ui/ShimmerImage";
import Card from "@/components/ui/Card";

interface PokemonCardProps {
  name: string;
  imageUrl: string;
}

export default function PokemonCard({ name, imageUrl }: PokemonCardProps) {
  return (
    <Link href={`/pokemon/${name}`}>
      <Card>
        <div className="flex flex-col items-center p-6">
          <ShimmerImage src={imageUrl} alt={name} width={120} height={120} />
          <p className="mt-2 capitalize font-semibold text-text-primary">
            {name}
          </p>
        </div>
      </Card>
    </Link>
  );
}
