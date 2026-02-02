export const POKEAPI_BASE_URL = "https://pokeapi.co/api/v2";

export const FEATURED_POKEMON = [
  "pikachu",
  "charizard",
  "bulbasaur",
  "gengar",
  "eevee",
  "snorlax",
] as const;

export const MAX_OTHER_SPRITES = 10;

export const ERROR_MESSAGES = {
  POKEMON_NOT_FOUND: "We couldn't find that Pokemon. Check the name and try again.",
  SERVER_ERROR: "Something went wrong while fetching Pokemon data. Please try again later.",
  SEARCH_REQUIRED: "Please enter a Pokemon name.",
} as const;
