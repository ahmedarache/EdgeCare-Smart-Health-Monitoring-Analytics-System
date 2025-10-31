const paragraph = "the smart shower project is the best project";
const words = paragraph.split(" ");
const freq = {};

words.forEach(word => {
  freq[word] = (freq[word] || 0) + 1;
});

console.log(freq);
// ➜ { the: 2, smart: 1, shower: 1, project: 2, is: 1, best: 1 }
