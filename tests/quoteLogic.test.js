function filterQuotesByCategory(quotes, category) {
  if (category === "all") return quotes;
  return quotes.filter((quote) => quote.category === category);
}

function addFavorite(favorites, currentQuote) {
  const alreadyExists = favorites.some(
    (quote) =>
      quote.text === currentQuote.text &&
      quote.author === currentQuote.author
  );

  if (!alreadyExists) {
    favorites.push(currentQuote);
  }

  return favorites;
}

const sampleQuotes = [
  { text: "A", author: "Author1", category: "motivation" },
  { text: "B", author: "Author2", category: "success" },
  { text: "C", author: "Author3", category: "motivation" }
];

console.log("Test 1: Filter motivation quotes");
console.log(filterQuotesByCategory(sampleQuotes, "motivation").length === 2 ? "Passed" : "Failed");

console.log("Test 2: Filter all quotes");
console.log(filterQuotesByCategory(sampleQuotes, "all").length === 3 ? "Passed" : "Failed");

console.log("Test 3: Prevent duplicate favorites");
let favorites = [];
favorites = addFavorite(favorites, sampleQuotes[0]);
favorites = addFavorite(favorites, sampleQuotes[0]);
console.log(favorites.length === 1 ? "Passed" : "Failed");