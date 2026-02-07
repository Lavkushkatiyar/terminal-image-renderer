import { getTerminalFormatImage } from "./src/imageProcessor.js";

const main = async (imageUrl) => {
  const terminalImage = await getTerminalFormatImage(imageUrl);

  console.log(terminalImage);
};

const pokemonImageUrl =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/1.png";
main(pokemonImageUrl);
