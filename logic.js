// button aur textarea ko select karo
let button = document.querySelector("button");
let textArea = document.querySelector("textarea");
let result = document.querySelector(".result");
// jab button click ho ya function chale
button.addEventListener("click", () => {
  //  textarea se text lene
  let text = textArea.value;
  // text ko trim karna (extra space hatana)
  text = text.trim();
  //  ager text ki value khali ho to result 0 show karna
  if (text === "") {
    // result.innerText = "Total Work 0 ";
    alert("Please Enter The Text");
    return;
  }
  // text k space k basis per thrna
    let word = text.split(/\s+/);
  // regular expression: multiple space bhi handle karega
  let wordcount = word.length;
  // result  ko html m show karna okey
  result.innerText = "Total Word " + wordcount;
});
