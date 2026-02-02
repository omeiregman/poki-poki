export interface PokemonSprites {
  default: string;
  other: string[];
}

export interface PokemonData {
  name: string;
  sprites: PokemonSprites;
}
