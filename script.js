const textInput = document.getElementById("textInput");
const repeatCount = document.getElementById("repeatCount");
const output = document.getElementById("output");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

generateBtn.addEventListener("click", () => {

  const text = textInput.value;
  const count = Number(repeatCount.value);

  if(text === "" || count <= 0){
    alert("Please enter valid data");
    return;
  }

  let result = "";

  for(let i = 0; i < count; i++){
    result += text + "\n";
  }

  output.value = result;

});

copyBtn.addEventListener("click", () => {

  output.select();

  navigator.clipboard.writeText(output.value);

  alert("Copied Successfully");

});