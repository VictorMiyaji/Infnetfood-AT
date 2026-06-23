export async function buscarItemCardapio() {
  try {
    const response = await fetch(
      'https://free-food-menus-api-two.vercel.app/burgers'
    );

    const data = await response.json();

    return data[0];
  } catch (error) {
    console.log(error);
    return null;
  }
}