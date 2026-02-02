import { render, screen } from "@testing-library/react";
import PokemonPage from "@/app/pokemon/[name]/page";
import { fetchPokemon } from "@/lib/pokemon";
import { ApiErrorType } from "@/lib/types/api";
import { ERROR_MESSAGES } from "@/lib/constants";
import type { ApiResponse } from "@/lib/types/api";
import type { PokemonData } from "@/lib/types/pokemon";

jest.mock("@/lib/pokemon");

const mockedFetchPokemon = fetchPokemon as jest.MockedFunction<typeof fetchPokemon>;

describe("PokemonPage", () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it("renders Pokemon name and images for a valid Pokemon", async () => {
    const successResponse: ApiResponse<PokemonData> = {
      data: {
        name: "pikachu",
        sprites: {
          default: "https://example.com/pikachu.png",
          other: [
            "https://example.com/dw.png",
            "https://example.com/oa.png",
          ],
        },
      },
      error: null,
    };
    mockedFetchPokemon.mockResolvedValue(successResponse);

    const page = await PokemonPage({ params: Promise.resolve({ name: "pikachu" }) });
    render(page);

    expect(screen.getByText("pikachu")).toBeInTheDocument();
    expect(screen.getByAltText("pikachu")).toBeInTheDocument();
    expect(screen.getByText("Gallery")).toBeInTheDocument();

    const spriteImages = screen.getAllByAltText("pikachu sprite");
    expect(spriteImages).toHaveLength(2);
  });

  it("renders error message for an invalid Pokemon", async () => {
    const errorResponse: ApiResponse<PokemonData> = {
      data: null,
      error: {
        type: ApiErrorType.NOT_FOUND,
        message: ERROR_MESSAGES.POKEMON_NOT_FOUND,
      },
    };
    mockedFetchPokemon.mockResolvedValue(errorResponse);

    const page = await PokemonPage({ params: Promise.resolve({ name: "notapokemon" }) });
    render(page);

    expect(screen.getByText(ERROR_MESSAGES.POKEMON_NOT_FOUND)).toBeInTheDocument();
    expect(screen.getByText("Back to the Poki Poki Home")).toBeInTheDocument();
  });
});
