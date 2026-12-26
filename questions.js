// 13 categories: the 8 classic 3-K Trivia topics + 5 Vegas-themed categories!
const CLASSIC_CATEGORIES = [
  "Science",
  "History",
  "Geography",
  "Nature",
  "Sports",
  "Show Business",
  "True Trivia",
  "General"
];

const VEGAS_CATEGORIES = [
  "Las Vegas Trivia",
  "Casino Games",
  "Vegas Movies",
  "Vegas Entertainment",
  "Vegas Legends & Lore"
];

const CATEGORIES = [...CLASSIC_CATEGORIES, ...VEGAS_CATEGORIES];

const DEFAULT_QUESTIONS = [
  // ==========================================================================
  // SCIENCE (15)
  // ==========================================================================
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
  { id: "sci-11", category: "Science", question: "Which planet in our solar system is nicknamed the Red Planet?", answer: "Mars", aliases: [] },
  { id: "sci-12", category: "Science", question: "What fundamental force keeps planets in orbit around the Sun?", answer: "Gravity", aliases: [] },
  { id: "sci-13", category: "Science", question: "What is the boiling point of water in degrees Fahrenheit at sea level?", answer: "212", aliases: ["212 degrees", "212 F"] },
  { id: "sci-14", category: "Science", question: "Which vitamin does human skin naturally produce when exposed to sunlight?", answer: "Vitamin D", aliases: ["D"] },
  { id: "sci-15", category: "Science", question: "Which subatomic particle carries a negative electrical charge?", answer: "Electron", aliases: ["Electrons"] },

  // ==========================================================================
  // HISTORY (15)
  // ==========================================================================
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
  { id: "his-11", category: "History", question: "What ancient trade network connected China with the Mediterranean world?", answer: "Silk Road", aliases: ["The Silk Road"] },
  { id: "his-12", category: "History", question: "Who was the primary author of the United States Declaration of Independence?", answer: "Thomas Jefferson", aliases: ["Jefferson"] },
  { id: "his-13", category: "History", question: "Which Renaissance master painted the ceiling of the Sistine Chapel?", answer: "Michelangelo", aliases: [] },
  { id: "his-14", category: "History", question: "In what year did World War II come to an end?", answer: "1945", aliases: [] },
  { id: "his-15", category: "History", question: "What ancient Roman city was buried by the eruption of Mount Vesuvius in 79 AD?", answer: "Pompeii", aliases: [] },

  // ==========================================================================
  // GEOGRAPHY (15)
  // ==========================================================================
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
  { id: "geo-11", category: "Geography", question: "What is the highest mountain above sea level on Earth?", answer: "Mount Everest", aliases: ["Everest", "Mt Everest"] },
  { id: "geo-12", category: "Geography", question: "Which major city straddles both Europe and Asia across the Bosphorus Strait?", answer: "Istanbul", aliases: [] },
  { id: "geo-13", category: "Geography", question: "What is the largest ocean on Earth?", answer: "Pacific", aliases: ["Pacific Ocean"] },
  { id: "geo-14", category: "Geography", question: "Which South American country is home to the Galapagos Islands?", answer: "Ecuador", aliases: [] },
  { id: "geo-15", category: "Geography", question: "Which U.S. state is nicknamed the 'Silver State'?", answer: "Nevada", aliases: [] },

  // ==========================================================================
  // NATURE (15)
  // ==========================================================================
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
  { id: "nat-11", category: "Nature", question: "What is the largest species of land mammal on Earth?", answer: "African Elephant", aliases: ["Elephant"] },
  { id: "nat-12", category: "Nature", question: "What colorful insect emerges after metamorphosis inside a chrysalis?", answer: "Butterfly", aliases: ["Monarch", "Monarch butterfly"] },
  { id: "nat-13", category: "Nature", question: "On which continent do wild kangaroos naturally live?", answer: "Australia", aliases: [] },
  { id: "nat-14", category: "Nature", question: "What spiky desert plant stores water in its thick green stems?", answer: "Cactus", aliases: ["Cacti", "Saguaro"] },
  { id: "nat-15", category: "Nature", question: "Which bird of prey is the fastest animal on Earth during a hunting dive?", answer: "Peregrine Falcon", aliases: ["Falcon"] },

  // ==========================================================================
  // SPORTS (15)
  // ==========================================================================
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
  { id: "spo-11", category: "Sports", question: "What is the maximum possible score in a single game of ten-pin bowling?", answer: "300", aliases: ["Three hundred"] },
  { id: "spo-12", category: "Sports", question: "Which NFL team relocated from Oakland to Las Vegas in 2020?", answer: "Raiders", aliases: ["Las Vegas Raiders"] },
  { id: "spo-13", category: "Sports", question: "Which annual golf major awards a famous Green Jacket to its winner?", answer: "The Masters", aliases: ["Masters", "Masters Tournament"] },
  { id: "spo-14", category: "Sports", question: "In baseball, what is a home run hit with all three bases loaded called?", answer: "Grand Slam", aliases: [] },
  { id: "spo-15", category: "Sports", question: "Which legendary boxer famously vowed to 'float like a butterfly, sting like a bee'?", answer: "Muhammad Ali", aliases: ["Ali", "Cassius Clay"] },

  // ==========================================================================
  // SHOW BUSINESS (15)
  // ==========================================================================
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
  { id: "sho-11", category: "Show Business", question: "Which 1975 Steven Spielberg thriller made moviegoers afraid to go into the ocean?", answer: "Jaws", aliases: [] },
  { id: "sho-12", category: "Show Business", question: "Which pop icon released the blockbuster 1984 album 'Like a Virgin'?", answer: "Madonna", aliases: [] },
  { id: "sho-13", category: "Show Business", question: "What fictional American town is home to 'The Simpsons'?", answer: "Springfield", aliases: [] },
  { id: "sho-14", category: "Show Business", question: "Which 1972 crime classic stars Marlon Brando as Mafia patriarch Vito Corleone?", answer: "The Godfather", aliases: ["Godfather"] },
  { id: "sho-15", category: "Show Business", question: "Which classic 1939 movie follows Dorothy down the Yellow Brick Road?", answer: "The Wizard of Oz", aliases: ["Wizard of Oz"] },

  // ==========================================================================
  // TRUE TRIVIA (15)
  // ==========================================================================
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
  { id: "tru-11", category: "True Trivia", question: "Which playing card in a standard deck is famously nicknamed the 'Suicide King'?", answer: "King of Hearts", aliases: [] },
  { id: "tru-12", category: "True Trivia", question: "On a standard six-sided casino die, what number do any two opposite faces always add up to?", answer: "Seven", aliases: ["7"] },
  { id: "tru-13", category: "True Trivia", question: "What is the only planet in our solar system not named after a Greek or Roman deity?", answer: "Earth", aliases: [] },
  { id: "tru-14", category: "True Trivia", question: "What bright color are airplane 'black box' flight recorders actually painted?", answer: "Orange", aliases: ["Bright orange", "International orange"] },
  { id: "tru-15", category: "True Trivia", question: "Which finger on the human hand grows its fingernail the fastest?", answer: "Middle", aliases: ["Middle finger"] },

  // ==========================================================================
  // GENERAL (15)
  // ==========================================================================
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
  { id: "gen-11", category: "General", question: "How many cards are in a standard deck of playing cards (excluding jokers)?", answer: "52", aliases: ["Fifty-two", "Fifty two"] },
  { id: "gen-12", category: "General", question: "What classic lounge cocktail blends bourbon, sugar, bitters, and an orange twist?", answer: "Old Fashioned", aliases: [] },
  { id: "gen-13", category: "General", question: "Which precious metal has the chemical symbol Ag?", answer: "Silver", aliases: [] },
  { id: "gen-14", category: "General", question: "What single letter represents the number 50 in Roman numerals?", answer: "L", aliases: [] },
  { id: "gen-15", category: "General", question: "What classic Italian baked dish layers flat pasta, sauce, and melted cheese?", answer: "Lasagna", aliases: ["Lasagne"] },

  // ==========================================================================
  // LAS VEGAS TRIVIA (25)
  // ==========================================================================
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
  { id: "veg-15", category: "Las Vegas Trivia", question: "Which legendary singer performed over 600 consecutive sold-out shows at the International Hotel (later Las Vegas Hilton) starting in 1969?", answer: "Elvis Presley", aliases: ["Elvis", "Presley"] },
  { id: "veg-16", category: "Las Vegas Trivia", question: "Which Las Vegas Strip resort features a half-scale replica of the Eiffel Tower out front?", answer: "Paris", aliases: ["Paris Las Vegas", "Paris Hotel"] },
  { id: "veg-17", category: "Las Vegas Trivia", question: "Which luxury Strip resort features indoor Italian canals complete with singing gondoliers?", answer: "Venetian", aliases: ["The Venetian"] },
  { id: "veg-18", category: "Las Vegas Trivia", question: "Which downtown Las Vegas casino displays the giant 'Hand of Faith' gold nugget?", answer: "Golden Nugget", aliases: ["The Golden Nugget"] },
  { id: "veg-19", category: "Las Vegas Trivia", question: "Which castle-themed Strip resort opened in 1990 featuring medieval jousting dinner shows?", answer: "Excalibur", aliases: ["Excalibur Hotel"] },
  { id: "veg-20", category: "Las Vegas Trivia", question: "Which massive emerald-green Strip resort greets visitors with a giant bronze lion statue?", answer: "MGM Grand", aliases: ["MGM"] },
  { id: "veg-21", category: "Las Vegas Trivia", question: "Which Strip resort showcases replicas of the Statue of Liberty, Brooklyn Bridge, and a roller coaster?", answer: "New York-New York", aliases: ["New York New York", "NYNY"] },
  { id: "veg-22", category: "Las Vegas Trivia", question: "What is the nickname of the iconic neon kicking showgirl sign on Fremont Street across from Vegas Vic?", answer: "Vegas Vickie", aliases: ["Sassy Sally", "Vickie"] },
  { id: "veg-23", category: "Las Vegas Trivia", question: "Which classic Strip resort originally called the Aladdin was rebranded in 2007 with a movie-memorabilia theme?", answer: "Planet Hollywood", aliases: [] },
  { id: "veg-24", category: "Las Vegas Trivia", question: "Which Las Vegas NHL hockey team debuted in 2017 and won the Stanley Cup in 2023?", answer: "Golden Knights", aliases: ["Vegas Golden Knights", "Knights"] },
  { id: "veg-25", category: "Las Vegas Trivia", question: "Which curved copper-glass Strip megaresort opened in 2005 bears developer Steve Wynn's last name?", answer: "Wynn", aliases: ["Wynn Las Vegas", "The Wynn"] },

  // ==========================================================================
  // CASINO GAMES (20)
  // ==========================================================================
  { id: "cg-1", category: "Casino Games", question: "In blackjack, what is the target hand total you try to reach without going over?", answer: "21", aliases: ["Twenty-one", "Twenty one"] },
  { id: "cg-2", category: "Casino Games", question: "In craps, what famous nickname is given to rolling a pair of ones (total of 2)?", answer: "Snake Eyes", aliases: [] },
  { id: "cg-3", category: "Casino Games", question: "What is the highest-ranking five-card hand in standard poker?", answer: "Royal Flush", aliases: [] },
  { id: "cg-4", category: "Casino Games", question: "How many numbered pockets (including 0 and 00) are on a standard American roulette wheel?", answer: "38", aliases: ["Thirty-eight", "Thirty eight"] },
  { id: "cg-5", category: "Casino Games", question: "In blackjack, what word describes going over 21 and automatically losing the hand?", answer: "Bust", aliases: ["Busting", "Busted"] },
  { id: "cg-6", category: "Casino Games", question: "In craps, what slang nickname is given to rolling two sixes (a total of 12)?", answer: "Boxcars", aliases: ["Midnight"] },
  { id: "cg-7", category: "Casino Games", question: "What high-roller card game famously played by James Bond features Player, Banker, and Tie bets?", answer: "Baccarat", aliases: ["Punto Banco"] },
  { id: "cg-8", category: "Casino Games", question: "In Texas Hold'em poker, what are the first three community cards dealt face up called?", answer: "Flop", aliases: ["The flop"] },
  { id: "cg-9", category: "Casino Games", question: "On an American roulette wheel, what color are the 0 and 00 pockets?", answer: "Green", aliases: [] },
  { id: "cg-10", category: "Casino Games", question: "In craps, what is the player currently rolling the dice called?", answer: "Shooter", aliases: ["The shooter"] },
  { id: "cg-11", category: "Casino Games", question: "What classic slang nickname for a slot machine refers to its side handle and knack for taking coins?", answer: "One-Armed Bandit", aliases: ["One armed bandit"] },
  { id: "cg-12", category: "Casino Games", question: "In poker, what five-card hand combines three of a kind with a pair?", answer: "Full House", aliases: ["Boat", "Full boat"] },
  { id: "cg-13", category: "Casino Games", question: "In blackjack, what word describes a hand containing an Ace counted as 11 instead of 1?", answer: "Soft", aliases: ["Soft hand"] },
  { id: "cg-14", category: "Casino Games", question: "What lottery-style casino game lets players pick numbers from 1 to 80 drawn from a bubble?", answer: "Keno", aliases: [] },
  { id: "cg-15", category: "Casino Games", question: "In Texas Hold'em, what is the fifth and final community card dealt called?", answer: "River", aliases: ["The river", "Fifth street"] },
  { id: "cg-16", category: "Casino Games", question: "What traditional French term describes the casino employee running a roulette or craps table?", answer: "Croupier", aliases: ["Dealer"] },
  { id: "cg-17", category: "Casino Games", question: "In blackjack, what move separates two identical cards into two independent hands?", answer: "Split", aliases: ["Splitting"] },
  { id: "cg-18", category: "Casino Games", question: "What marine nickname do casinos give to an ultra-high-rolling VIP gambler?", answer: "Whale", aliases: ["High roller"] },
  { id: "cg-19", category: "Casino Games", question: "In poker, what is the small mandatory bet placed by all players before the cards are dealt?", answer: "Ante", aliases: ["The ante"] },
  { id: "cg-20", category: "Casino Games", question: "In craps, what is the very first roll of a brand-new betting round called?", answer: "Come-Out Roll", aliases: ["Come out roll", "Come out", "Come-out"] },

  // ==========================================================================
  // VEGAS MOVIES (20)
  // ==========================================================================
  { id: "vm-1", category: "Vegas Movies", question: "Which 2001 heist movie stars George Clooney and Brad Pitt robbing three Las Vegas casinos?", answer: "Ocean's Eleven", aliases: ["Oceans Eleven", "Oceans 11", "Ocean's 11"] },
  { id: "vm-2", category: "Vegas Movies", question: "Which 1995 Martin Scorsese crime classic stars Robert De Niro as casino boss Sam 'Ace' Rothstein?", answer: "Casino", aliases: [] },
  { id: "vm-3", category: "Vegas Movies", question: "Which 2009 comedy follows a Las Vegas bachelor party that wakes up with a tiger in their suite?", answer: "The Hangover", aliases: ["Hangover"] },
  { id: "vm-4", category: "Vegas Movies", question: "In 'Rain Man' (1988), who plays Raymond Babbitt, the savant who counts cards at Caesars Palace?", answer: "Dustin Hoffman", aliases: ["Hoffman"] },
  { id: "vm-5", category: "Vegas Movies", question: "Which 1964 musical stars Elvis Presley racing to win the Las Vegas Grand Prix?", answer: "Viva Las Vegas", aliases: [] },
  { id: "vm-6", category: "Vegas Movies", question: "In 'The Hangover', which legendary heavyweight boxing champion comes looking for his missing tiger?", answer: "Mike Tyson", aliases: ["Tyson"] },
  { id: "vm-7", category: "Vegas Movies", question: "Which 1997 National Lampoon comedy stars Chevy Chase losing the Griswold family fortune in Vegas?", answer: "Vegas Vacation", aliases: [] },
  { id: "vm-8", category: "Vegas Movies", question: "Which 1995 film earned Nicolas Cage a Best Actor Oscar as a troubled screenwriter on the Strip?", answer: "Leaving Las Vegas", aliases: [] },
  { id: "vm-9", category: "Vegas Movies", question: "Which 2008 movie follows a team of MIT students who beat Las Vegas casinos at blackjack?", answer: "21", aliases: ["Twenty-one", "Twenty one"] },
  { id: "vm-10", category: "Vegas Movies", question: "Which actor played journalist Raoul Duke in the 1998 cult classic 'Fear and Loathing in Las Vegas'?", answer: "Johnny Depp", aliases: ["Depp"] },
  { id: "vm-11", category: "Vegas Movies", question: "Which 1971 James Bond film sends Sean Connery to infiltrate a Las Vegas casino empire?", answer: "Diamonds Are Forever", aliases: [] },
  { id: "vm-12", category: "Vegas Movies", question: "Which 1992 comedy features Nicolas Cage, Sarah Jessica Parker, and a skydiving troupe of 'Flying Elvises'?", answer: "Honeymoon in Vegas", aliases: [] },
  { id: "vm-13", category: "Vegas Movies", question: "In 'Ocean's Eleven' (2001), which real Strip casino's fountains frame the crew in the final scene?", answer: "Bellagio", aliases: ["The Bellagio"] },
  { id: "vm-14", category: "Vegas Movies", question: "Which 1996 indie comedy popularized the Vegas road-trip catchphrase 'You're so money'?", answer: "Swingers", aliases: [] },
  { id: "vm-15", category: "Vegas Movies", question: "In Martin Scorsese's 'Casino', what is the name of the fictional Strip resort run by Ace Rothstein?", answer: "Tangiers", aliases: ["The Tangiers"] },
  { id: "vm-16", category: "Vegas Movies", question: "Which 1997 Nicolas Cage action thriller ends with a plane crash-landing right down the Las Vegas Strip?", answer: "Con Air", aliases: [] },
  { id: "vm-17", category: "Vegas Movies", question: "Which 1991 biographical film stars Warren Beatty as the mobster behind The Flamingo?", answer: "Bugsy", aliases: [] },
  { id: "vm-18", category: "Vegas Movies", question: "Which 2013 comedy stars Michael Douglas, Robert De Niro, Morgan Freeman, and Kevin Kline at a senior bachelor party in Vegas?", answer: "Last Vegas", aliases: [] },
  { id: "vm-19", category: "Vegas Movies", question: "Which campy 1995 Paul Verhoeven cult film follows Nomi Malone chasing stardom on the Las Vegas Strip?", answer: "Showgirls", aliases: [] },
  { id: "vm-20", category: "Vegas Movies", question: "Which 2003 Vegas drama stars William H. Macy as a human jinx hired to chill winning gamblers?", answer: "The Cooler", aliases: ["Cooler"] },

  // ==========================================================================
  // VEGAS ENTERTAINMENT (15)
  // ==========================================================================
  { id: "ve-1", category: "Vegas Entertainment", question: "Which singer earned the longtime nickname 'Mr. Las Vegas' and famously sang 'Danke Schoen'?", answer: "Wayne Newton", aliases: ["Newton"] },
  { id: "ve-2", category: "Vegas Entertainment", question: "Which Canadian circus company produces hit Las Vegas Strip shows like 'O', 'Mystere', and 'KA'?", answer: "Cirque du Soleil", aliases: ["Cirque"] },
  { id: "ve-3", category: "Vegas Entertainment", question: "Which magic and comedy duo has headlined at the Rio Las Vegas for over two decades?", answer: "Penn and Teller", aliases: ["Penn & Teller", "Penn Teller"] },
  { id: "ve-4", category: "Vegas Entertainment", question: "Which Canadian pop diva revolutionized modern Strip residencies with 'A New Day...' at Caesars Palace in 2003?", answer: "Celine Dion", aliases: ["Dion", "Celine"] },
  { id: "ve-5", category: "Vegas Entertainment", question: "What 366-foot-tall LED-wrapped entertainment arena opened near The Venetian in 2023?", answer: "Sphere", aliases: ["The Sphere", "MSG Sphere"] },
  { id: "ve-6", category: "Vegas Entertainment", question: "Which Irish rock band became the very first act to headline a residency at the Las Vegas Sphere?", answer: "U2", aliases: [] },
  { id: "ve-7", category: "Vegas Entertainment", question: "Which world-famous illusionist has headlined his magic show at the MGM Grand for decades?", answer: "David Copperfield", aliases: ["Copperfield"] },
  { id: "ve-8", category: "Vegas Entertainment", question: "Which trio of silent, cobalt-painted percussionists became a long-running Vegas Strip favorite?", answer: "Blue Man Group", aliases: [] },
  { id: "ve-9", category: "Vegas Entertainment", question: "Which Rat Pack crooner was nicknamed 'The King of Cool' and sang 'That's Amore'?", answer: "Dean Martin", aliases: ["Martin"] },
  { id: "ve-10", category: "Vegas Entertainment", question: "Which multi-talented Rat Pack star sang 'The Candy Man' and 'Mr. Bojangles'?", answer: "Sammy Davis Jr", aliases: ["Sammy Davis Jr.", "Sammy Davis Junior", "Sammy Davis"] },
  { id: "ve-11", category: "Vegas Entertainment", question: "Which famous brother-and-sister duo headlined an 11-year residency at The Flamingo?", answer: "Donny and Marie", aliases: ["Donny & Marie", "Osmonds", "The Osmonds"] },
  { id: "ve-12", category: "Vegas Entertainment", question: "Which Las Vegas rock band broke through in 2004 with the anthem 'Mr. Brightside'?", answer: "The Killers", aliases: ["Killers"] },
  { id: "ve-13", category: "Vegas Entertainment", question: "Which Las Vegas Strip resort hosts Cirque du Soleil's aquatic show 'O'?", answer: "Bellagio", aliases: ["The Bellagio"] },
  { id: "ve-14", category: "Vegas Entertainment", question: "Which flamboyant British rock icon played 'The Red Piano' and 'Million Dollar Piano' residencies at Caesars Palace?", answer: "Elton John", aliases: ["Sir Elton John"] },
  { id: "ve-15", category: "Vegas Entertainment", question: "Which legendary Rat Pack leader was famously nicknamed 'Ol' Blue Eyes'?", answer: "Frank Sinatra", aliases: ["Sinatra"] },

  // ==========================================================================
  // VEGAS LEGENDS & LORE (15)
  // ==========================================================================
  { id: "vl-1", category: "Vegas Legends & Lore", question: "What massive Art Deco concrete dam built in the 1930s stands about 30 miles southeast of Las Vegas?", answer: "Hoover Dam", aliases: ["Boulder Dam"] },
  { id: "vl-2", category: "Vegas Legends & Lore", question: "What outdoor Las Vegas museum known as the 'Boneyard' preserves retired vintage casino signs?", answer: "Neon Museum", aliases: ["The Neon Museum", "Neon Boneyard"] },
  { id: "vl-3", category: "Vegas Legends & Lore", question: "What downtown Las Vegas museum opened inside a 1933 former courthouse to chronicle organized crime?", answer: "Mob Museum", aliases: ["The Mob Museum"] },
  { id: "vl-4", category: "Vegas Legends & Lore", question: "Which iconic 1958 Strip casino—famous for its atomic-age neon sign—was imploded in 2007?", answer: "Stardust", aliases: ["The Stardust", "Stardust Resort"] },
  { id: "vl-5", category: "Vegas Legends & Lore", question: "Which classic Strip resort nicknamed 'The Riv' closed in 2015 after 60 years?", answer: "Riviera", aliases: ["The Riviera"] },
  { id: "vl-6", category: "Vegas Legends & Lore", question: "Which historic 1957 Strip hotel-casino was imploded in October 2024 to clear space for an MLB ballpark?", answer: "Tropicana", aliases: ["The Tropicana", "Tropicana Las Vegas"] },
  { id: "vl-7", category: "Vegas Legends & Lore", question: "Which classic 1955 Strip casino was dramatically imploded with pirate cannons in 1993 to build Bellagio?", answer: "Dunes", aliases: ["The Dunes", "Dunes Hotel"] },
  { id: "vl-8", category: "Vegas Legends & Lore", question: "What famous Las Vegas wedding chapel is known for its drive-thru 'Tunnel of Love'?", answer: "Little White Chapel", aliases: ["A Little White Wedding Chapel", "Little White Wedding Chapel"] },
  { id: "vl-9", category: "Vegas Legends & Lore", question: "What giant reservoir created by Hoover Dam supplies most of Las Vegas's water?", answer: "Lake Mead", aliases: ["Mead"] },
  { id: "vl-10", category: "Vegas Legends & Lore", question: "In the 1950s, Vegas visitors could watch distant atomic mushroom clouds from what nearby federal site?", answer: "Nevada Test Site", aliases: ["Test Site", "Atomic Test Site", "Nevada Proving Ground"] },
  { id: "vl-11", category: "Vegas Legends & Lore", question: "What is the official street name of the 4.2-mile stretch commonly called the Las Vegas Strip?", answer: "Las Vegas Boulevard", aliases: ["Las Vegas Blvd"] },
  { id: "vl-12", category: "Vegas Legends & Lore", question: "Most of the Las Vegas Strip is technically not inside Las Vegas city limits, but in what unincorporated town?", answer: "Paradise", aliases: ["Paradise Nevada", "Paradise NV"] },
  { id: "vl-13", category: "Vegas Legends & Lore", question: "Which pink-and-white big-top casino opened in 1968 and still features free indoor trapeze acts?", answer: "Circus Circus", aliases: [] },
  { id: "vl-14", category: "Vegas Legends & Lore", question: "What 1,149-foot observation tower at the north end of the Strip features thrill rides on its roof?", answer: "Stratosphere", aliases: ["The Strat", "Strat", "The Stratosphere"] },
  { id: "vl-15", category: "Vegas Legends & Lore", question: "Which Strip resort famously staged free nightly pirate ship battles in a lagoon out front?", answer: "Treasure Island", aliases: ["TI"] }
];
