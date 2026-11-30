(function () {
  // One hue (oklch hue angle, 0-360) for every book of the Bible. js/theme.js turns the hue into the page's colours
  // (--book, --book-deep, --book-tint), so adding a book's moments needs no extra styling: its colour is already here.
  // Hue guide: 15 red, 45 orange, 85 yellow, 130 green, 175 teal, 215 cyan, 255 blue, 295 violet, 335 magenta.
  // The picks follow each book's mood: fire and desert for Exodus, blood red for Leviticus, harvest green for Ruth,
  // royal violet for Isaiah, dawn red for Mark, and so on. Genesis (175) is the original teal.
  const bookHues = {
    // Law
    'Genesis': 175, 'Exodus': 45, 'Leviticus': 15, 'Numbers': 70, 'Deuteronomy': 100,
    // History
    'Joshua': 135, 'Judges': 30, 'Ruth': 120, '1 Samuel': 150, '2 Samuel': 195,
    '1 Kings': 85, '2 Kings': 55, '1 Chronicles': 205, '2 Chronicles': 215,
    'Ezra': 235, 'Nehemiah': 60, 'Esther': 330,
    // Poetry and wisdom
    'Job': 280, 'Psalms': 250, 'Proverbs': 110, 'Ecclesiastes': 225, 'Song of Solomon': 355,
    // Prophets
    'Isaiah': 265, 'Jeremiah': 300, 'Lamentations': 285, 'Ezekiel': 185, 'Daniel': 310,
    'Hosea': 345, 'Joel': 40, 'Amos': 95, 'Obadiah': 25, 'Jonah': 200, 'Micah': 140,
    'Nahum': 20, 'Habakkuk': 165, 'Zephaniah': 65, 'Haggai': 80, 'Zechariah': 320, 'Malachi': 240,
    // Gospels and Acts
    'Matthew': 260, 'Mark': 10, 'Luke': 155, 'John': 230, 'Acts': 50,
    // Letters
    'Romans': 350, '1 Corinthians': 125, '2 Corinthians': 132, 'Galatians': 90, 'Ephesians': 210,
    'Philippians': 145, 'Colossians': 190, '1 Thessalonians': 170, '2 Thessalonians': 180,
    '1 Timothy': 270, '2 Timothy': 275, 'Titus': 255, 'Philemon': 335, 'Hebrews': 295,
    'James': 115, '1 Peter': 220, '2 Peter': 245, '1 John': 35, '2 John': 38, '3 John': 42, 'Jude': 305,
    // Prophecy
    'Revelation': 325
  };
  const api = { bookHues };
  if (typeof module !== 'undefined') module.exports = api;
  else window.BT = Object.assign(window.BT || {}, api);
})();
