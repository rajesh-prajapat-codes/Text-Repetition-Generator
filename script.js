const textInput = document.getElementById("textInput");
const repeatCount = document.getElementById("repeatCount");
const output = document.getElementById("output");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

generateBtn.addEventListener("click", () => {

  const text = textInput.value.trim();
  const count = Number(repeatCount.value);

  // VALIDATION

  if(text === "" || count <= 0){

    alert("Please enter valid data");

    return;
  }

  // LIMIT CHECK

  if(count > 100000){

    alert("Please enter under 100000");

    return;
  }

  

  const result = new Array(count)
    .fill(text)
    .join("\n");

  // OUTPUT

  output.value = result;

});



// COPY BUTTON

copyBtn.addEventListener("click", () => {

  navigator.clipboard.writeText(output.value);

  alert("Copied Successfully ✅");

});