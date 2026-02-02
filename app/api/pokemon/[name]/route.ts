import { NextResponse } from "next/server";
import { fetchPokemon } from "@/lib/pokemon";
import type { PokemonData } from "@/lib/types/pokemon";
import type { ApiResponse } from "@/lib/types/api";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ name: string }> }
) {
  const { name } = await params;
  const result: ApiResponse<PokemonData> = await fetchPokemon(name);

  if (result.error) {
    const status = result.error.type === "NOT_FOUND" ? 404 : 500;
    return NextResponse.json(result, { status });
  }

  return NextResponse.json(result, { status: 200 });
}
