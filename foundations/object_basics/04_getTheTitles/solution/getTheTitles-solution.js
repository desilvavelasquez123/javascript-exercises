const getTheTitles = function (array) {
  return array.map((book) => book.title); // the book is the object itself
  // the title is the property name
};

module.exports = getTheTitles;
