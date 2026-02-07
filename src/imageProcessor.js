const ESC = "\x1b";
const ST = "\x1b\\";

const fetchImageBytes = async (imageUrl) => {
  const response = await fetch(imageUrl);
  const arrayBuffer = await response.arrayBuffer();
  return new Uint8Array(arrayBuffer);
};

const convertToBase64 = (bytes) => {
  const binaryString = bytes.reduce(
    (accumulator, byte) => accumulator + String.fromCharCode(byte),
    "",
  );
  return btoa(binaryString);
};

const getTerminalImageFormat = (base64String) =>
  `${ESC}_Gf=100,a=T;${base64String}${ST}`;

export const getTerminalFormatImage = async (imageUrl) => {
  const imageBytes = await fetchImageBytes(imageUrl);
  const base64String = convertToBase64(imageBytes);
  return getTerminalImageFormat(base64String);
};
