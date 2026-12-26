// Classic 8 categories from IBM's 1984 3-K Trivia + Las Vegas Trivia!
const CATEGORIES = [
  "Science",
  "History",
  "Geography",
  "Nature",
  "Sports",
  "Show Business",
  "True Trivia",
  "General",
  "Las Vegas Trivia"
];

const DEFAULT_QUESTIONS = [
  // === SCIENCE (10) ===
  { id: "sci-1", category: "Science", question: "What is the chemical symbol for gold?", answer: "Au", aliases: [] },
  { id: "sci-2", category: "Science", question: "Which planet is closest to the Sun?", answer: "Mercury", aliases: [] },
  { id: "sci-3", category: "Science", question: "What is the largest organ of the human body?", answer: "Skin", aliases: ["Human skin"] },
  { id: "sci-4", category: "Science", question: "Which physicist proposed the theory of general relativity?", answer: "Albert Einstein", aliases: ["Einstein"] },
  { id: "sci-5", category: "Science", question: "What is the hardest naturally occurring mineral on Earth?", answer: "Diamond", aliases: ["Diamonds"] },
  { id: "sci-6", category: "Science", question: "Which gas makes up roughly 78% of Earth's atmosphere?", answer: "Nitrogen", aliases: [] },
  { id: "sci-7", category: "Science", question: "What cell organelle is famously called the 'powerhouse of the cell'?", answer: "Mitochondria", aliases: ["Mitochondrion"] },
  { id: "sci-8", category: "Science", question: "Which planet is famous for its massive storm called the Great Red Spot?", answer: "Jupiter", aliases: [] },
  { id: "sci-9", category: "Science", question: "Which chemical element has atomic number 1?", answer: "Hydrogen", aliases: [] },
  { id: "sci-10", category: "Science", question: "What unit is used to measure electrical resistance?", answer: "Ohm", aliases: ["Ohms"] },

  // === HISTORY (10) ===
  { id: "his-1", category: "History", question: "In what year did IBM introduce the AS/400 (later iSeries / IBM i)?", answer: "1988", aliases: [] },
  { id: "his-2", category: "History", question: "In what year did the Berlin Wall fall?", answer: "1989", aliases: [] },
  { id: "his-3", category: "History", question: "Who was the first woman to fly solo nonstop across the Atlantic Ocean?", answer: "Amelia Earhart", aliases: ["Earhart"] },
  { id: "his-4", category: "History", question: "Which ancient civilization built Machu Picchu in the Andes Mountains?", answer: "Inca", aliases: ["Incas", "Inca Empire", "Incan"] },
  { id: "his-5", category: "History", question: "Which luxury ocean liner sank on its maiden voyage in April 1912?", answer: "Titanic", aliases: ["RMS Titanic"] },
  { id: "his-6", category: "History", question: "In what year did Apollo 11 land the first humans on the Moon?", answer: "1969", aliases: [] },
  { id: "his-7", category: "History", question: "What famous charter was sealed by King John of England in 1215?", answer: "Magna Carta", aliases: [] },
  { id: "his-8", category: "History", question: "Who introduced movable-type mechanical printing to Europe around 1440?", answer: "Johannes Gutenberg", aliases: ["Gutenberg"] },
  { id: "his-9", category: "History", question: "Who was the first U.S. President to live in the White House?", answer: "John Adams", aliases: ["Adams"] },
  { id: "his-10", category: "History", question: "Which ancient Egyptian queen was the last active ruler of the Ptolemaic Kingdom?", answer: "Cleopatra", aliases: ["Cleopatra VII"] },

  // === GEOGRAPHY (10) ===
  { id: "geo-1", category: "Geography", question: "What is the capital city of Australia?", answer: "Canberra", aliases: [] },
  { id: "geo-2", category: "Geography", question: "What is the longest river in South America?", answer: "Amazon", aliases: ["Amazon River"] },
  { id: "geo-3", category: "Geography", question: "What is the smallest independent country in the world by land area?", answer: "Vatican City", aliases: ["Vatican", "Holy See"] },
  { id: "geo-4", category: "Geography", question: "Which mountain range forms a traditional boundary between Europe and Asia?", answer: "Ural Mountains", aliases: ["Urals", "Ural"] },
  { id: "geo-5", category: "Geography", question: "What vast desert covers much of northern Africa?", answer: "Sahara", aliases: ["Sahara Desert"] },
  { id: "geo-6", category: "Geography", question: "Which country has more natural lakes than the rest of the world combined?", answer: "Canada", aliases: [] },
  { id: "geo-7", category: "Geography", question: "What is the capital city of Japan?", answer: "Tokyo", aliases: [] },
  { id: "geo-8", category: "Geography", question: "What narrow strait separates southern Spain from Morocco?", answer: "Gibraltar", aliases: ["Strait of Gibraltar"] },
  { id: "geo-9", category: "Geography", question: "Which U.S. state has the longest coastline?", answer: "Alaska", aliases: [] },
  { id: "geo-10", category: "Geography", question: "Which continent has no permanent human population?", answer: "Antarctica", aliases: [] },

  // === NATURE (10) ===
  { id: "nat-1", category: "Nature", question: "What is the fastest land animal in the world?", answer: "Cheetah", aliases: [] },
  { id: "nat-2", category: "Nature", question: "What is the tallest and heaviest living species of penguin?", answer: "Emperor Penguin", aliases: ["Emperor"] },
  { id: "nat-3", category: "Nature", question: "What is the only mammal capable of true sustained flight?", answer: "Bat", aliases: ["Bats"] },
  { id: "nat-4", category: "Nature", question: "By what process do green plants turn sunlight into chemical energy?", answer: "Photosynthesis", aliases: [] },
  { id: "nat-5", category: "Nature", question: "What is the largest animal ever known to have lived on Earth?", answer: "Blue Whale", aliases: [] },
  { id: "nat-6", category: "Nature", question: "What type of tree produces acorns?", answer: "Oak", aliases: ["Oak tree"] },
  { id: "nat-7", category: "Nature", question: "How many hearts does an octopus have?", answer: "Three", aliases: ["3"] },
  { id: "nat-8", category: "Nature", question: "Which Australian bird is famous for mimicking chainsaws and camera shutters?", answer: "Lyrebird", aliases: ["Superb lyrebird"] },
  { id: "nat-9", category: "Nature", question: "What is the tallest living tree species on Earth?", answer: "Coast Redwood", aliases: ["Redwood", "Sequoia"] },
  { id: "nat-10", category: "Nature", question: "What natural light display illuminates skies near the North Pole?", answer: "Aurora Borealis", aliases: ["Northern Lights", "Aurora"] },

  // === SPORTS (10) ===
  { id: "spo-1", category: "Sports", question: "In which racket sport do players hit a shuttlecock over a net?", answer: "Badminton", aliases: [] },
  { id: "spo-2", category: "Sports", question: "How many players from one team are on the field in a standard soccer match?", answer: "Eleven", aliases: ["11"] },
  { id: "spo-3", category: "Sports", question: "Which famous horse race is nicknamed 'The Run for the Roses'?", answer: "Kentucky Derby", aliases: [] },
  { id: "spo-4", category: "Sports", question: "Which tennis Grand Slam tournament is played on red clay courts?", answer: "French Open", aliases: ["Roland Garros"] },
  { id: "spo-5", category: "Sports", question: "Which NFL team achieved the only undefeated season including a Super Bowl win in 1972?", answer: "Miami Dolphins", aliases: ["Dolphins"] },
  { id: "spo-6", category: "Sports", question: "Which country hosted the 2024 Summer Olympics?", answer: "France", aliases: ["Paris"] },
  { id: "spo-7", category: "Sports", question: "In bowling, what word describes three consecutive strikes?", answer: "Turkey", aliases: [] },
  { id: "spo-8", category: "Sports", question: "In golf, what term describes a score of three under par on a single hole?", answer: "Albatross", aliases: ["Double eagle"] },
  { id: "spo-9", category: "Sports", question: "What famous silver trophy is awarded each year to the NHL champion?", answer: "Stanley Cup", aliases: [] },
  { id: "spo-10", category: "Sports", question: "Which NBA legend won six championships with the Chicago Bulls?", answer: "Michael Jordan", aliases: ["Jordan"] },

  // === SHOW BUSINESS (10) ===
  { id: "sho-1", category: "Show Business", question: "What 1993 Steven Spielberg blockbuster features a theme park of cloned dinosaurs?", answer: "Jurassic Park", aliases: [] },
  { id: "sho-2", category: "Show Business", question: "Which British rock band released the iconic 1969 album 'Abbey Road'?", answer: "Beatles", aliases: ["The Beatles"] },
  { id: "sho-3", category: "Show Business", question: "Which Pixar animated film stars a rat who dreams of becoming a Parisian chef?", answer: "Ratatouille", aliases: [] },
  { id: "sho-4", category: "Show Business", question: "What is the name of the fictional coffeehouse in the TV sitcom 'Friends'?", answer: "Central Perk", aliases: [] },
  { id: "sho-5", category: "Show Business", question: "Which actor starred as both Han Solo and Indiana Jones?", answer: "Harrison Ford", aliases: ["Ford"] },
  { id: "sho-6", category: "Show Business", question: "What 1982 Michael Jackson release became the best-selling album of all time?", answer: "Thriller", aliases: [] },
  { id: "sho-7", category: "Show Business", question: "What four-letter acronym refers to winning an Emmy, Grammy, Oscar, and Tony?", answer: "EGOT", aliases: [] },
  { id: "sho-8", category: "Show Business", question: "Which 1985 sci-fi movie turns a DeLorean car into a time machine?", answer: "Back to the Future", aliases: [] },
  { id: "sho-9", category: "Show Business", question: "Which hit Broadway musical by Lin-Manuel Miranda tells the story of an American Founding Father?", answer: "Hamilton", aliases: [] },
  { id: "sho-10", category: "Show Business", question: "Who directed 'Inception', 'Interstellar', and 'Oppenheimer'?", answer: "Christopher Nolan", aliases: ["Nolan"] },

  // === TRUE TRIVIA (10) ===
  { id: "tru-1", category: "True Trivia", question: "Which sweet food found in ancient Egyptian tombs is famous for practically never spoiling?", answer: "Honey", aliases: [] },
  { id: "tru-2", category: "True Trivia", question: "What is the traditional collective noun for a group of crows?", answer: "Murder", aliases: [] },
  { id: "tru-3", category: "True Trivia", question: "What color is a polar bear's skin underneath its white-looking fur?", answer: "Black", aliases: [] },
  { id: "tru-4", category: "True Trivia", question: "Which common red fruit carries its seeds on the outside instead of the inside?", answer: "Strawberry", aliases: ["Strawberries"] },
  { id: "tru-5", category: "True Trivia", question: "What is the tiny dot above a lowercase letter 'i' or 'j' officially called?", answer: "Tittle", aliases: [] },
  { id: "tru-6", category: "True Trivia", question: "In which country did the game of chess originate as 'Chaturanga'?", answer: "India", aliases: [] },
  { id: "tru-7", category: "True Trivia", question: "What was the original nickname of the Google search engine before it was renamed in 1997?", answer: "BackRub", aliases: ["Back Rub"] },
  { id: "tru-8", category: "True Trivia", question: "Which planet in our solar system rotates backward (clockwise) compared to most other planets?", answer: "Venus", aliases: [] },
  { id: "tru-9", category: "True Trivia", question: "What mythical creature is the official national animal of Scotland?", answer: "Unicorn", aliases: [] },
  { id: "tru-10", category: "True Trivia", question: "What unusual geometric shape is a wombat's droppings?", answer: "Cube", aliases: ["Square", "Cubes", "Cubic"] },

  // === GENERAL (10) ===
  { id: "gen-1", category: "General", question: "What green fruit is the main ingredient in traditional guacamole?", answer: "Avocado", aliases: ["Avocados"] },
  { id: "gen-2", category: "General", question: "What is the official currency of Japan?", answer: "Yen", aliases: ["Japanese Yen"] },
  { id: "gen-3", category: "General", question: "Which musical instrument has 88 black and white keys?", answer: "Piano", aliases: ["Grand piano"] },
  { id: "gen-4", category: "General", question: "How many degrees are in a right angle?", answer: "90", aliases: ["Ninety", "90 degrees"] },
  { id: "gen-5", category: "General", question: "Who is the Greek goddess of wisdom and strategic warfare?", answer: "Athena", aliases: [] },
  { id: "gen-6", category: "General", question: "Which language has the most native speakers in the world?", answer: "Mandarin", aliases: ["Mandarin Chinese", "Chinese"] },
  { id: "gen-7", category: "General", question: "Who wrote the dystopian novel '1984'?", answer: "George Orwell", aliases: ["Orwell"] },
  { id: "gen-8", category: "General", question: "Which classic board game features properties named Boardwalk and Park Place?", answer: "Monopoly", aliases: [] },
  { id: "gen-9", category: "General", question: "What two-word Italian phrase describes pasta cooked firm to the bite?", answer: "Al Dente", aliases: [] },
  { id: "gen-10", category: "General", question: "What three-letter Morse code distress signal consists of three dots, three dashes, and three dots?", answer: "SOS", aliases: [] },

  // === LAS VEGAS TRIVIA (15) ===
  { id: "veg-1", category: "Las Vegas Trivia", question: "Which famous 1946 Las Vegas Strip resort was backed by Bugsy Siegel and named after his girlfriend's nickname?", answer: "Flamingo", aliases: ["The Flamingo", "Flamingo Hotel", "Flamingo Las Vegas"] },
  { id: "veg-2", category: "Las Vegas Trivia", question: "Which historic downtown Las Vegas casino is home to the neon cowboy sign nicknamed 'Vegas Vic'?", answer: "Pioneer Club", aliases: ["The Pioneer Club", "Pioneer"] },
  { id: "veg-3", category: "Las Vegas Trivia", question: "Who designed the iconic 'Welcome to Fabulous Las Vegas' neon sign erected in 1959?", answer: "Betty Willis", aliases: ["Willis"] },
  { id: "veg-4", category: "Las Vegas Trivia", question: "Which classic Strip hotel hosted Frank Sinatra and the Rat Pack in its famous Copa Room during the 1960s?", answer: "Sands", aliases: ["The Sands", "Sands Hotel", "Sands Casino"] },
  { id: "veg-5", category: "Las Vegas Trivia", question: "Which reclusive billionaire bought the Desert Inn in 1967 and went on to acquire several major Las Vegas casinos?", answer: "Howard Hughes", aliases: ["Hughes"] },
  { id: "veg-6", category: "Las Vegas Trivia", question: "Which 1989 Steve Wynn resort launched the modern megaresort era on the Strip with an erupting sidewalk volcano?", answer: "Mirage", aliases: ["The Mirage"] },
  { id: "veg-7", category: "Las Vegas Trivia", question: "Which famous illusionist duo headlined at The Mirage for over a decade with their white tigers?", answer: "Siegfried and Roy", aliases: ["Siegfried & Roy", "Siegfried Roy"] },
  { id: "veg-8", category: "Las Vegas Trivia", question: "Which legendary Strip resort, opened in 1966 by Jay Sarno, was themed around ancient Rome?", answer: "Caesars Palace", aliases: ["Caesars", "Caesar's Palace"] },
  { id: "veg-9", category: "Las Vegas Trivia", question: "What was the name of the very first hotel-casino built on what is now the Las Vegas Strip, opening in 1941?", answer: "El Rancho Vegas", aliases: ["El Rancho"] },
  { id: "veg-10", category: "Las Vegas Trivia", question: "Which historic downtown Las Vegas street is covered by a giant LED video canopy known as the 'Experience'?", answer: "Fremont Street", aliases: ["Fremont"] },
  { id: "veg-11", category: "Las Vegas Trivia", question: "Which flamboyant pianist known as 'Mr. Showmanship' became a Las Vegas legend and opened his own museum there in 1979?", answer: "Liberace", aliases: ["Wladziu Valentino Liberace"] },
  { id: "veg-12", category: "Las Vegas Trivia", question: "Which Strip resort opened in 1998 on the former Dunes site and is famous for its choreographed musical fountains?", answer: "Bellagio", aliases: ["The Bellagio"] },
  { id: "veg-13", category: "Las Vegas Trivia", question: "Which pyramid-shaped Las Vegas resort projects the world's strongest beam of light straight into the night sky?", answer: "Luxor", aliases: ["The Luxor", "Luxor Hotel", "Luxor Las Vegas"] },
  { id: "veg-14", category: "Las Vegas Trivia", question: "Which downtown casino at 1 Fremont Street, opened in 1906, is the oldest continuously operating hotel-casino in Las Vegas?", answer: "Golden Gate", aliases: ["Golden Gate Hotel", "Golden Gate Casino", "Hotel Nevada"] },
  { id: "veg-15", category: "Las Vegas Trivia", question: "Which legendary singer performed over 600 consecutive sold-out shows at the International Hotel (later Las Vegas Hilton) starting in 1969?", answer: "Elvis Presley", aliases: ["Elvis", "Presley"] }
];
