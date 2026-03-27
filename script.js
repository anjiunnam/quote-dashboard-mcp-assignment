let quotes = [];
let currentQuote = null;
let favorites = [];

const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const quoteCategory = document.getElementById("quoteCategory");
const categorySelect = document.getElementById("category");
const newQuoteBtn = document.getElementById("newQuoteBtn");
const favoriteBtn = document.getElementById("favoriteBtn");
const favoritesList = document.getElementById("favoritesList");

async function loadQuotes() {
  try {
    const response = await fetch("quotes.json");
    quotes = await response.json();
    showRandomQuote();
  } catch (error) {
    quoteText.textContent = "Failed to load quotes.";
    quoteAuthor.textContent = "";
    quoteCategory.textContent = "";
    console.error("Error loading quotes:", error);
  }
}

function getFilteredQuotes() {
  const selectedCategory = categorySelect.value;
  if (selectedCategory === "all") {
    return quotes;
  }
  return quotes.filter((quote) => quote.category === selectedCategory);
}

function showRandomQuote() {
  const filteredQuotes = getFilteredQuotes();

  if (filteredQuotes.length === 0) {
    quoteText.textContent = "No quotes found for this category.";
    quoteAuthor.textContent = "";
    quoteCategory.textContent = "";
    currentQuote = null;
    return;
  }

  const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
  currentQuote = filteredQuotes[randomIndex];

  quoteText.textContent = `"${currentQuote.text}"`;
  quoteAuthor.textContent = `— ${currentQuote.author}`;
  quoteCategory.textContent = currentQuote.category;
}

function addToFavorites() {
  if (!currentQuote) return;

  const alreadyExists = favorites.some(
    (quote) =>
      quote.text === currentQuote.text &&
      quote.author === currentQuote.author
  );

  if (!alreadyExists) {
    favorites.push(currentQuote);
    renderFavorites();
  }
}

function renderFavorites() {
  favoritesList.innerHTML = "";

  favorites.forEach((quote) => {
    const li = document.createElement("li");
    li.textContent = `"${quote.text}" — ${quote.author} [${quote.category}]`;
    favoritesList.appendChild(li);
  });
}

newQuoteBtn.addEventListener("click", showRandomQuote);
favoriteBtn.addEventListener("click", addToFavorites);
categorySelect.addEventListener("change", showRandomQuote);

loadQuotes();