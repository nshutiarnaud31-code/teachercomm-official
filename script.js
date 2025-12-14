const quotes = [
  { quote: "The only way to do great work is to love what you do.", author: "Steve Jobs", img: "images/steve_jobs.jpg" },
  { quote: "Be yourself; everyone else is already taken.", author: "Oscar Wilde", img: "images/oscar_wilde.jpg" },
  { quote: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill", img: "images/winston_churchill.jpg" },
  { quote: "You miss 100% of the shots you don’t take.", author: "Wayne Gretzky", img: "images/wayne_gretzky.jpg" },
  { quote: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas Edison", img: "images/thomas_edison.jpg" },
  { quote: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein", img: "images/einstein.jpg" },
  // Add more quotes/photos for a full year (365 entries) if you want
];

// Function to show quote based on the day of the year
function showDailyQuote() {
  const today = new Date();
  const start = new Date(today.getFullYear(), 0, 0);
  const diff = today - start;
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);

  const index = dayOfYear % quotes.length;
  const todayQuote = quotes[index];

  document.getElementById('quote').textContent = `"${todayQuote.quote}"`;
  document.getElementById('author').textContent = `- ${todayQuote.author}`;
  document.getElementById('author-img').src = todayQuote.img;
}

// Show a random quote
function showRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];

  document.getElementById('quote').textContent = `"${randomQuote.quote}"`;
  document.getElementById('author').textContent = `- ${randomQuote.author}`;
  document.getElementById('author-img').src = randomQuote.img;
}

// Initialize
showDailyQuote();
document.getElementById('new-quote').addEventListener('click', showRandomQuote);