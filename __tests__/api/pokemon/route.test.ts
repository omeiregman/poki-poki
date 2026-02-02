/**
 * @jest-environment node
 */

import axios from "axios";
import { GET } from "@/app/api/pokemon/[name]/route";
import { ApiErrorType } from "@/lib/types/api";
import { ERROR_MESSAGES, MAX_OTHER_SPRITES } from "@/lib/constants";
import type { ApiResponse } from "@/lib/types/api";
import type { PokemonData } from "@/lib/types/pokemon";

jest.mock("axios");

const mockedAxios = axios as jest.Mocked<typeof axios>;

function buildParams(name: string) {
  return { params: Promise.resolve({ name }) };
}

function buildRequest() {
  return new Request("http://localhost:3000/api/pokemon/pikachu");
}

describe("GET /api/pokemon/[name]", () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it("returns 200 with correct PokemonData shape for a valid Pokemon", async () => {
    mockedAxios.get.mockResolvedValue({
      data: {
        name: "pikachu",
        sprites: {
          front_default: "https://example.com/pikachu.png",
          other: {
            dream_world: {
              front_default: "https://example.com/dw.png",
              front_female: null,
            },
            "official-artwork": {
              front_default: "https://example.com/oa.png",
              front_shiny: "https://example.com/oa-shiny.png",
            },
          },
        },
      },
    });

    const response = await GET(buildRequest(), buildParams("pikachu"));
    const body: ApiResponse<PokemonData> = await response.json();

    expect(response.status).toBe(200);
    expect(body.error).toBeNull();
    expect(body.data).toEqual({
      name: "pikachu",
      sprites: {
        default: "https://example.com/pikachu.png",
        other: [
          "https://example.com/dw.png",
          "https://example.com/oa.png",
          "https://example.com/oa-shiny.png",
        ],
      },
    });
  });

  it("returns 404 with NOT_FOUND error for non-existent Pokemon", async () => {
    const axiosError = {
      response: { status: 404 },
      isAxiosError: true,
    };
    mockedAxios.get.mockRejectedValue(axiosError);
    mockedAxios.isAxiosError.mockReturnValue(true);

    const response = await GET(buildRequest(), buildParams("notapokemon"));
    const body: ApiResponse<PokemonData> = await response.json();

    expect(response.status).toBe(404);
    expect(body.data).toBeNull();
    expect(body.error).toEqual({
      type: ApiErrorType.NOT_FOUND,
      message: ERROR_MESSAGES.POKEMON_NOT_FOUND,
    });
  });

  it("limits sprites other array to MAX_OTHER_SPRITES entries", async () => {
    const manySprites: Record<string, string | null> = {};
    for (let i = 0; i < 15; i++) {
      manySprites[`sprite_${i}`] = `https://example.com/sprite_${i}.png`;
    }

    mockedAxios.get.mockResolvedValue({
      data: {
        name: "eevee",
        sprites: {
          front_default: "https://example.com/eevee.png",
          other: {
            category_a: manySprites,
          },
        },
      },
    });

    const response = await GET(buildRequest(), buildParams("eevee"));
    const body: ApiResponse<PokemonData> = await response.json();

    expect(response.status).toBe(200);
    expect(body.data).not.toBeNull();
    expect(body.data!.sprites.other.length).toBe(MAX_OTHER_SPRITES);
  });

  it("filters out null sprite values", async () => {
    mockedAxios.get.mockResolvedValue({
      data: {
        name: "bulbasaur",
        sprites: {
          front_default: "https://example.com/bulbasaur.png",
          other: {
            dream_world: {
              front_default: "https://example.com/dw.png",
              front_female: null,
            },
            home: {
              front_default: null,
              front_shiny: "https://example.com/home-shiny.png",
            },
          },
        },
      },
    });

    const response = await GET(buildRequest(), buildParams("bulbasaur"));
    const body: ApiResponse<PokemonData> = await response.json();

    expect(response.status).toBe(200);
    expect(body.data).not.toBeNull();
    expect(body.data!.sprites.other).toEqual([
      "https://example.com/dw.png",
      "https://example.com/home-shiny.png",
    ]);
    expect(body.data!.sprites.other).not.toContain(null);
  });
});
