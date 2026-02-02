import axios from "axios";
import { POKEAPI_BASE_URL, MAX_OTHER_SPRITES, ERROR_MESSAGES } from "@/lib/constants";
import { ApiErrorType } from "@/lib/types/api";
import type { ApiResponse } from "@/lib/types/api";
import type { PokemonData } from "@/lib/types/pokemon";

interface PokeApiSprites {
  front_default: string | null;
  other: Record<string, Record<string, string | null>>;
}

interface PokeApiResponse {
  name: string;
  sprites: PokeApiSprites;
}

function collectSpriteUrls(obj: Record<string, Record<string, string | null>>): string[] {
  const urls: string[] = [];
  for (const category of Object.values(obj)) {
    for (const value of Object.values(category)) {
      if (typeof value === "string") {
        urls.push(value);
      }
    }
  }
  return urls;
}

export async function fetchPokemon(name: string): Promise<ApiResponse<PokemonData>> {
  try {
    const { data } = await axios.get<PokeApiResponse>(
      `${POKEAPI_BASE_URL}/pokemon/${name}`
    );

    const otherSprites = collectSpriteUrls(data.sprites.other).slice(
      0,
      MAX_OTHER_SPRITES
    );

    return {
      data: {
        name: data.name,
        sprites: {
          default: data.sprites.front_default ?? "",
          other: otherSprites,
        },
      },
      error: null,
    };
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return {
        data: null,
        error: {
          type: ApiErrorType.NOT_FOUND,
          message: ERROR_MESSAGES.POKEMON_NOT_FOUND,
        },
      };
    }

    return {
      data: null,
      error: {
        type: ApiErrorType.SERVER_ERROR,
        message: ERROR_MESSAGES.SERVER_ERROR,
      },
    };
  }
}
