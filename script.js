
const btnMeme = document.getElementById("showMeme");
const btnJoke = document.getElementById("showJoke");
const btnQuote = document.getElementById("showQuote");
const btnRiddle = document.getElementById("showRiddle");
const btnRiddleAnsR = document.getElementById("revealAnswers");

const sharedriddleAns = {};
const sharedriddleQuest = {};
const revealAnsr = {};
const htmlCol = document.getElementsByClassName("content")[0].children;

function showMeme() {
  const relevantVars = riddleVariables();
  if (!(relevantVars.riddlesTag.nextElementSibling instanceof HTMLParagraphElement) || (relevantVars.ridQuestCondition && relevantVars.ridrevealAnsrition)) {
    clearOutput();
    const randomIndex = Math.floor(Math.random() * memes.length);
    const memeURL = memes[randomIndex];
    const memeIndexStr = "Show a Meme";
    const imgElem = document.createElement("img");
    imgElem.setAttribute("src", memeURL);
    imgElem.setAttribute("alt", memeIndexStr);
    const hIndex = headerIndex(memeIndexStr);
    const memeTag = htmlCol.item(hIndex);
    memeTag.after(imgElem);
  } else {
      alert("Not so fast! You have to reveal the answer to the riddle");
  }
}

function showJoke() {
  const relevantVars = riddleVariables();
  if (!(relevantVars.riddlesTag.nextElementSibling instanceof HTMLParagraphElement) || (relevantVars.ridQuestCondition && relevantVars.ridrevealAnsrition)) {
    clearOutput();
    const randomIndex = Math.floor(Math.random() * jokes.length);
    const jokeStr = jokes[randomIndex];
    const jokeIndexStr = "Tell Me a Joke";
    const jokeElem = document.createElement("p");
    jokeElem.textContent = jokeStr;
    const hIndex = headerIndex(jokeIndexStr)
    const jokeTag = htmlCol.item(hIndex);
    jokeTag.after(jokeElem);
  } else {
    alert("Not so fast! You have to reveal the answer to the riddle");
  }
}

function showQuote() {
  const relevantVars = riddleVariables();
  if (!(relevantVars.riddlesTag.nextElementSibling instanceof HTMLParagraphElement) || (relevantVars.ridQuestCondition && relevantVars.ridrevealAnsrition)) {
    clearOutput();
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quotesObj = quotes[randomIndex];
    const quote = quotesObj.quote;
    const author = '- ' + quotesObj.author;
    const quoteIndexStr = "Give me some wisdom..."
    const quotesQuote = document.createElement("p");
    const quotesAuthor = document.createElement("p");
    quotesQuote.textContent = quote;
    quotesAuthor.textContent = author;
    const hIndex = headerIndex(quoteIndexStr);
    const quotesTag = htmlCol.item(hIndex);
    quotesTag.after(quotesQuote, quotesAuthor);
  } else {
    alert("Not so fast! You have to reveal the answer to the riddle");
  }
}

function showRiddle() {
  const relevantVars = riddleVariables();
  if (!(relevantVars.riddlesTag.nextElementSibling instanceof HTMLParagraphElement) || (relevantVars.ridQuestCondition && relevantVars.ridrevealAnsrition)) {
    clearOutput();
    const randomIndex = Math.floor(Math.random() * riddles.length);
    const riddlesObj = riddles[randomIndex];
    sharedriddleQuest.ridQuest = riddlesObj.question;
    sharedriddleAns.ridAnsR = riddlesObj.answer;
    const ridQuestion = document.createElement("p");
    ridQuestion.textContent = sharedriddleQuest.ridQuest;
    relevantVars.riddlesTag.after(ridQuestion);
  } else {
    alert("You have not revealed the answer to the current riddle!");
  }
}

function revealAnswers() {
  const riddleIndexStr = "Riddle me";
  const hIndex = headerIndex(riddleIndexStr);
  const riddlesTag = htmlCol.item(hIndex);
  const ridAnsrIndexStr = "Reveal Riddle Answer";
  const ridAnsrTagIndex = headerIndex(ridAnsrIndexStr);
  revealAnsr.ansrTag = htmlCol.item(ridAnsrTagIndex);
  if (riddlesTag.nextElementSibling instanceof HTMLParagraphElement) {
    if (revealAnsr.ansrTag.nextElementSibling instanceof HTMLParagraphElement) {
      alert("The answer is already revealed!");
    } else {
      const ridAnswer = document.createElement("p");
      ridAnswer.textContent = sharedriddleAns.ridAnsR;
      revealAnsr.ansrTag.after(ridAnswer);
    }
  } else {
    alert("There is no riddle to provide an answer to!");
  }
}

function clearOutput() {
  const sectParent = document.getElementsByClassName("content").item(0);
  const pImgTags = sectParent.querySelectorAll("p, img");
  pImgTags.forEach(htmlElem => htmlElem.remove());
}

function headerIndex(valIndex) {
  for (let numVal = 0; numVal < htmlCol.length; numVal++) {
    if (htmlCol.item(numVal).textContent === valIndex) {
      return numVal;
    }}
}

function riddleVariables() {
  const riddleIndexStr = "Riddle me";
  const ridAnsrIndexStr = "Reveal Riddle Answer";
  const headIndex = headerIndex(riddleIndexStr);
  const ridTag = htmlCol.item(headIndex);
  const ansrIndex = headerIndex(ridAnsrIndexStr);
  const ridQuestCond = ridTag.nextElementSibling instanceof HTMLParagraphElement ? true : false;
  const ridrevealAnsr = htmlCol.item(ansrIndex).nextElementSibling instanceof HTMLParagraphElement ? true : false;
  return {riddlesTag: ridTag, ridQuestCondition: ridQuestCond, ridrevealAnsrition: ridrevealAnsr};
}



// ----------------------------------------------------

// Source: https://www.thecoderpedia.com/blog/programming-memes/, Reddit
const memes = ["https://i.postimg.cc/CxTKGn4P/iij16swxjie61.jpg", "https://i.postimg.cc/7PSBXp1x/Internet-Explorer-Joke-915x1024.jpg", "https://i.postimg.cc/D0cPF35L/Coding-Meme-Code-Comments-be-Like-925x1024.jpg", "https://i.postimg.cc/sDDpS8wH/Programming-Memes-Error-in-Code-896x1024.jpg", "https://i.postimg.cc/7hPT3GMJ/Programming-Memes-Evolution-of-Memory-Storage-1024x996.jpg", "https://i.postimg.cc/MHGvMkqy/Programming-Memes-Programmer-while-sleeping.jpg", "https://i.postimg.cc/7hbZPgn9/download.jpg", "https://i.postimg.cc/jSydjqPp/EKk-Pag-PXk-AA-Qo.jpg", "https://i.postimg.cc/Fs4hB52G/q29egav34ee61.jpg", "https://i.postimg.cc/rp06pQBK/a0v87gwzoge61.jpg"];

// Sourced from: http://www.devtopics.com/best-programming-jokes/
const jokes = ['This statement', 'Eight bytes walk into a bar.  The bartender asks, “Can I get you anything?” “Yeah,” reply the bytes.  “Make us a double.”', 'There are only 10 kinds of people in this world: those who know binary and those who don’t.', 'All programmers are playwrights, and all computers are lousy actors.', 'Have you heard about the new Cray super computer?  It’s so fast, it executes an infinite loop in 6 seconds.', 'The generation of random numbers is too important to be left to chance.', 'Debugging: Removing the needles from the haystack.', '“Debugging” is like being the detective in a crime drama where you are also the murderer.', 'There are two ways to write error-free programs; only the third one works.', 'The best thing about a Boolean is even if you are wrong, you are only off by a bit.'];

// source: https://www.goodreads.com/quotes/tag/programming
const quotes = [
  { quote: 'Programs must be written for people to read, and only incidentally for machines to execute.', author: 'Harold Abelson'},
  { quote: 'Programming today is a race between software engineers striving to build bigger and better idiot-proof programs, and the Universe trying to produce bigger and better idiots. So far, the Universe is winning.', author: 'Rick Cook' },
  { quote: 'Always code as if the guy who ends up maintaining your code will be a violent psychopath who knows where you live', author: 'John Woods' },
  { quote: 'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.', author: 'Martin Fowler' },
  { quote: 'Truth can only be found in one place: the code.', author: 'Robert C. Martin' },
  { quote: 'That\'s the thing about people who think they hate computers. What they really hate is lousy programmers.', author: 'Larry Niven' },
  { quote: 'You\'ve baked a really lovely cake, but then you\'ve used dog shit for frosting.', author: 'Steve Jobs' },
  { quote: 'A language that doesn\'t affect the way you think about programming is not worth knowing.', author: 'Alan J. Perlis' },
  { quote: 'The most disastrous thing that you can ever learn is your first programming language.', author: 'Alan Kay' },
  { quote: 'The computer programmer is a creator of universes for which he alone is the lawgiver. No playwright, no stage director, no emperor, however powerful, has ever exercised such absolute authority to arrange a stage or field of battle and to command such unswervingly dutiful actors or troops.', author: 'Joseph Weizenbaum' },
  { quote: 'Everyone knows that debugging is twice as hard as writing a program in the first place. So if you\'re as clever as you can be when you write it, how will you ever debug it?', author: 'Brian Kernighan' },
  { quote: 'No matter which field of work you want to go in, it is of great importance to learn at least one programming language.', author: 'Ram Ray' },
];

// Source: https://www.rd.com/list/challenging-riddles/
const riddles = [
  { question: 'I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?', answer: 'An echo' },
  { question: 'You measure my life in hours and I serve you by expiring. I’m quick when I’m thin and slow when I’m fat. The wind is my enemy. ', answer: 'A Candle' },
  { question: 'I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I? ', answer: 'A Map' },
  { question: 'What is seen in the middle of March and April that can’t be seen at the beginning or end of either month?', answer: 'The letter "R"' },
  { question: 'You see a boat filled with people. It has not sunk, but when you look again you don’t see a single person on the boat. Why?', answer: 'All the people were married' },
  { question: 'What word in the English language does the following: the first two letters signify a male, the first three letters signify a female, the first four letters signify a great, while the entire world signifies a great woman. What is the word?', answer: 'Heroine' }
];

btnMeme.addEventListener("click", showMeme);
btnJoke.addEventListener("click", showJoke);
btnQuote.addEventListener("click", showQuote);
btnRiddle.addEventListener("click", showRiddle);
btnRiddleAnsR.addEventListener("click", revealAnswers);





