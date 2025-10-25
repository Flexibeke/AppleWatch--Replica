const imagePreview = document.querySelector("#visualizacao img");
const productTitle = document.querySelector("h1");
const selectColorName = document.querySelector("#nome-cor-selecionada");
const imageThumbnail0 = document.querySelector('[for="0-imagem"] img');
const imageThumbnail1 = document.querySelector('[for="1-imagem"] img');
const imageThumbnail2 = document.querySelector('[for="2-imagem"] img');

const sizeOption = ["41 mm", "45 mm"];
const colorOption = ["azul-claro", "azul-escuro", "preto", "branco", "rosa"];

let imageSelectNumber = 1;
let sizeSelectNumber = 1;
let colorSelectNumber = 1;

function updateColorSelect() {
  const selectedColorOption = document
    .querySelector('[name="opcao-cor"]:checked')
    .id.charAt(0);

  colorSelectNumber = selectedColorOption;

  const colorName = colorOption[colorSelectNumber];

  productTitle.innerText = `Pulseira loop esportiva ${colorName} para caixa de ${sizeOption[sizeSelectNumber]}`;

  selectColorName.innerText = `Cor ${colorName}`;

  imagePreview.src = `./images/imagens-${colorName}/imagem-${imageSelectNumber}.jpeg`;

  imageThumbnail0.src = `./images/imagens-${colorName}/imagem-0.jpeg`;
  imageThumbnail1.src = `./images/imagens-${colorName}/imagem-1.jpeg`;
  imageThumbnail2.src = `./images/imagens-${colorName}/imagem-2.jpeg`;
}

function updateSelectImage() {
  const selectedImageOption = document
    .querySelector('[name="opcao-imagem"]:checked')
    .id.charAt(0);

  imageSelectNumber = selectedImageOption;

  imagePreview.src = `./images/imagens-${colorOption[colorSelectNumber]}/imagem-${imageSelectNumber}.jpeg`;
}

function updateSize() {
  const selectedSizeOption = document
    .querySelector('[name="opcao-tamanho"]:checked')
    .id.charAt(0);

  sizeSelectNumber = selectedSizeOption;

  const sizeBox = sizeOption[sizeSelectNumber];

  productTitle.innerText = `Pulseira loop esportiva ${colorOption[colorSelectNumber]} para caixa de ${sizeBox}`;

  sizeBox === "41 mm"
    ? imagePreview.classList.add("caixa-pequena")
    : imagePreview.classList.remove("caixa-pequena");
}
