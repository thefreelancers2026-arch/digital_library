export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  year: number;
  publisher: string;
  coverUrl: string;
  isbn: string;
  synopsis: string;
  authorBio: string;
  availability: "available" | "checked_out" | "reserved";
  relatedBookIds: string[];
}

// 65 books across 12 genres, 25+ authors, 18+ publishers, years 1813–2024
export const mockBooks: Book[] = [
  // ── Sci-Fi ──────────────────────────────────────────────────
  {
    id: "b_001",
    title: "Dune",
    author: "Frank Herbert",
    genre: "Sci-Fi",
    year: 1965,
    publisher: "Chilton Books",
    coverUrl: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400&q=80",
    isbn: "978-0441013593",
    synopsis:
      "Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the spice melange.",
    authorBio:
      "Frank Herbert (1920–1986) was an American science fiction writer best known for the novel Dune and its five sequels.",
    availability: "available",
    relatedBookIds: ["b_002", "b_003"],
  },
  {
    id: "b_002",
    title: "Dune Messiah",
    author: "Frank Herbert",
    genre: "Sci-Fi",
    year: 1969,
    publisher: "Putnam",
    coverUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80",
    isbn: "978-0593098233",
    synopsis:
      "Dune Messiah continues the story of Paul Atreides, better known and feared as the man christened Muad Dib.",
    authorBio:
      "Frank Herbert (1920–1986) was an American science fiction writer best known for the novel Dune and its five sequels.",
    availability: "available",
    relatedBookIds: ["b_001", "b_003"],
  },
  {
    id: "b_003",
    title: "Children of Dune",
    author: "Frank Herbert",
    genre: "Sci-Fi",
    year: 1976,
    publisher: "Putnam",
    coverUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80",
    isbn: "978-0593098240",
    synopsis:
      "The children of Paul Atreides, the twins Leto and Ghanima, have come of age and face new threats on Arrakis.",
    authorBio:
      "Frank Herbert (1920–1986) was an American science fiction writer best known for the novel Dune and its five sequels.",
    availability: "checked_out",
    relatedBookIds: ["b_001", "b_002"],
  },
  {
    id: "b_004",
    title: "Foundation",
    author: "Isaac Asimov",
    genre: "Sci-Fi",
    year: 1951,
    publisher: "Gnome Press",
    coverUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80",
    isbn: "978-0553293357",
    synopsis:
      "For twelve thousand years the Galactic Empire has ruled supreme. Now it is dying. Hari Seldon has created a plan to save knowledge.",
    authorBio:
      "Isaac Asimov (1920–1992) was an American writer and professor of biochemistry at Boston University.",
    availability: "available",
    relatedBookIds: ["b_005", "b_006"],
  },
  {
    id: "b_005",
    title: "Foundation and Empire",
    author: "Isaac Asimov",
    genre: "Sci-Fi",
    year: 1952,
    publisher: "Gnome Press",
    coverUrl: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&q=80",
    isbn: "978-0553293371",
    synopsis:
      "The Foundation finds itself facing the mutant mind of the Mule, a being whose psychic powers can bend entire populations to his will.",
    authorBio:
      "Isaac Asimov (1920–1992) was an American writer and professor of biochemistry at Boston University.",
    availability: "available",
    relatedBookIds: ["b_004", "b_006"],
  },
  {
    id: "b_006",
    title: "Second Foundation",
    author: "Isaac Asimov",
    genre: "Sci-Fi",
    year: 1953,
    publisher: "Gnome Press",
    coverUrl: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&q=80",
    isbn: "978-0553293364",
    synopsis:
      "After the Mule has been stopped, the Second Foundation emerges from hiding to guide humanity back onto the Seldon Plan.",
    authorBio:
      "Isaac Asimov (1920–1992) was an American writer and professor of biochemistry at Boston University.",
    availability: "reserved",
    relatedBookIds: ["b_004", "b_005"],
  },
  {
    id: "b_007",
    title: "Neuromancer",
    author: "William Gibson",
    genre: "Sci-Fi",
    year: 1984,
    publisher: "Ace Books",
    coverUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&q=80",
    isbn: "978-0441569595",
    synopsis:
      "Case was the sharpest data-thief in the matrix until he crossed the wrong people and they crippled his nervous system. Now a mysterious employer offers a cure.",
    authorBio:
      "William Gibson (born 1948) is an American-Canadian speculative fiction writer, widely credited with pioneering the cyberpunk genre.",
    availability: "available",
    relatedBookIds: ["b_008"],
  },
  {
    id: "b_008",
    title: "Snow Crash",
    author: "Neal Stephenson",
    genre: "Sci-Fi",
    year: 1992,
    publisher: "Bantam Books",
    coverUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80",
    isbn: "978-0553380958",
    synopsis:
      "In reality, Hiro Protagonist delivers pizza for Uncle Enzo. In the Metaverse, he is a warrior prince hunting down a new computer virus that strikes through the fiber-optic network.",
    authorBio:
      "Neal Stephenson (born 1959) is an American writer known for speculative fiction exploring mathematics, cryptography, and philosophy.",
    availability: "available",
    relatedBookIds: ["b_007"],
  },
  {
    id: "b_009",
    title: "The Left Hand of Darkness",
    author: "Ursula K. Le Guin",
    genre: "Sci-Fi",
    year: 1969,
    publisher: "Ace Books",
    coverUrl: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=400&q=80",
    isbn: "978-0441478125",
    synopsis:
      "A lone human emissary is sent to the planet Winter, a world without sexual prejudice, where the inhabitants can choose and change their gender.",
    authorBio:
      "Ursula K. Le Guin (1929–2018) was an American author best known for her works of speculative fiction including the Hainish series.",
    availability: "available",
    relatedBookIds: ["b_010"],
  },
  {
    id: "b_010",
    title: "The Dispossessed",
    author: "Ursula K. Le Guin",
    genre: "Sci-Fi",
    year: 1974,
    publisher: "Harper & Row",
    coverUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    isbn: "978-0061054884",
    synopsis:
      "A brilliant physicist leaves his anarchist utopia on the moon Anarres to travel to the mother planet Urras, where he encounters a society based on profit and inequality.",
    authorBio:
      "Ursula K. Le Guin (1929–2018) was an American author best known for her works of speculative fiction including the Hainish series.",
    availability: "checked_out",
    relatedBookIds: ["b_009"],
  },

  // ── Fantasy ─────────────────────────────────────────────────
  {
    id: "b_011",
    title: "The Fellowship of the Ring",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    year: 1954,
    publisher: "Allen & Unwin",
    coverUrl: "https://images.unsplash.com/photo-1629196914225-eb43fb32b50f?w=400&q=80",
    isbn: "978-0544003415",
    synopsis:
      "In a sleepy village in the Shire, a young hobbit is entrusted with an immense task. He must make a perilous journey across Middle-earth to the Cracks of Doom, there to destroy the Ruling Ring of Power.",
    authorBio:
      "J.R.R. Tolkien (1892–1973) was an English writer, poet, philologist, and academic, best known as the author of The Hobbit and The Lord of the Rings.",
    availability: "available",
    relatedBookIds: ["b_012", "b_013"],
  },
  {
    id: "b_012",
    title: "The Two Towers",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    year: 1954,
    publisher: "Allen & Unwin",
    coverUrl: "https://images.unsplash.com/photo-1608889175123-8ee362201f81?w=400&q=80",
    isbn: "978-0544003416",
    synopsis:
      "Frodo and Sam press on alone toward Mordor while the rest of the Fellowship fights a desperate battle against Saruman.",
    authorBio:
      "J.R.R. Tolkien (1892–1973) was an English writer, poet, philologist, and academic, best known as the author of The Hobbit and The Lord of the Rings.",
    availability: "available",
    relatedBookIds: ["b_011", "b_013"],
  },
  {
    id: "b_013",
    title: "The Return of the King",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    year: 1955,
    publisher: "Allen & Unwin",
    coverUrl: "https://images.unsplash.com/photo-1599839619722-39751411ea63?w=400&q=80",
    isbn: "978-0544003417",
    synopsis:
      "The forces of darkness march on Minas Tirith as Frodo and Sam edge closer to Mount Doom to destroy the One Ring.",
    authorBio:
      "J.R.R. Tolkien (1892–1973) was an English writer, poet, philologist, and academic, best known as the author of The Hobbit and The Lord of the Rings.",
    availability: "checked_out",
    relatedBookIds: ["b_011", "b_012"],
  },
  {
    id: "b_014",
    title: "A Game of Thrones",
    author: "George R.R. Martin",
    genre: "Fantasy",
    year: 1996,
    publisher: "Bantam Books",
    coverUrl: "https://images.unsplash.com/photo-1535666669445-e8ace5681c3e?w=400&q=80",
    isbn: "978-0553573404",
    synopsis:
      "In a land where summers span decades and winters can last a lifetime, the struggle for the Iron Throne has begun.",
    authorBio:
      "George R.R. Martin (born 1948) is an American novelist and short story writer, screenwriter, and television producer.",
    availability: "available",
    relatedBookIds: ["b_015"],
  },
  {
    id: "b_015",
    title: "A Clash of Kings",
    author: "George R.R. Martin",
    genre: "Fantasy",
    year: 1998,
    publisher: "Bantam Books",
    coverUrl: "https://images.unsplash.com/photo-1495640452828-3df6795cf69b?w=400&q=80",
    isbn: "978-0553579901",
    synopsis:
      "A comet the color of blood and flame cuts across the sky. Five kings vie for dominion in the war-torn Seven Kingdoms.",
    authorBio:
      "George R.R. Martin (born 1948) is an American novelist and short story writer, screenwriter, and television producer.",
    availability: "reserved",
    relatedBookIds: ["b_014"],
  },
  {
    id: "b_016",
    title: "The Name of the Wind",
    author: "Patrick Rothfuss",
    genre: "Fantasy",
    year: 2007,
    publisher: "DAW Books",
    coverUrl: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&q=80",
    isbn: "978-0756404741",
    synopsis:
      "Told in Kvothe's own voice, this is the tale of the magically gifted young man who grows to be the most notorious wizard his world has ever seen.",
    authorBio:
      "Patrick Rothfuss (born 1973) is an American writer of epic fantasy. His debut novel, The Name of the Wind, won several awards.",
    availability: "available",
    relatedBookIds: ["b_011"],
  },
  {
    id: "b_017",
    title: "Mistborn: The Final Empire",
    author: "Brandon Sanderson",
    genre: "Fantasy",
    year: 2006,
    publisher: "Tor Books",
    coverUrl: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&q=80",
    isbn: "978-0765311788",
    synopsis:
      "In a world where ash falls from the sky and mists dominate the night, an evil Lord Ruler has held power for a thousand years. A ragtag crew plans the ultimate heist.",
    authorBio:
      "Brandon Sanderson (born 1975) is an American author of epic fantasy and science fiction known for his intricate magic systems.",
    availability: "available",
    relatedBookIds: ["b_016", "b_014"],
  },

  // ── Dystopian ───────────────────────────────────────────────
  {
    id: "b_018",
    title: "1984",
    author: "George Orwell",
    genre: "Dystopian",
    year: 1949,
    publisher: "Secker & Warburg",
    coverUrl: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=400&q=80",
    isbn: "978-0451524935",
    synopsis:
      "Among the seminal texts of the 20th century, Nineteen Eighty-Four is a rare work that grows more haunting as its futuristic purgatory becomes more real.",
    authorBio:
      "George Orwell (1903–1950), pen name of Eric Arthur Blair, was an English novelist, essayist, journalist, and critic.",
    availability: "available",
    relatedBookIds: ["b_019", "b_020"],
  },
  {
    id: "b_019",
    title: "Animal Farm",
    author: "George Orwell",
    genre: "Political Satire",
    year: 1945,
    publisher: "Secker & Warburg",
    coverUrl: "https://images.unsplash.com/photo-1610481239841-db1d563e46c7?w=400&q=80",
    isbn: "978-0451526342",
    synopsis:
      "A farm is taken over by its overworked, mistreated animals. With flaming idealism they set out to create a paradise of progress, justice, and equality.",
    authorBio:
      "George Orwell (1903–1950), pen name of Eric Arthur Blair, was an English novelist, essayist, journalist, and critic.",
    availability: "reserved",
    relatedBookIds: ["b_018"],
  },
  {
    id: "b_020",
    title: "Brave New World",
    author: "Aldous Huxley",
    genre: "Dystopian",
    year: 1932,
    publisher: "Chatto & Windus",
    coverUrl: "https://images.unsplash.com/photo-1518382404551-789a44fcbe1b?w=400&q=80",
    isbn: "978-0060850524",
    synopsis:
      "Largely set in a futuristic World State, the novel anticipates developments in reproductive technology, sleep-learning, and psychological manipulation.",
    authorBio:
      "Aldous Huxley (1894–1963) was an English writer and philosopher, author of nearly fifty books.",
    availability: "available",
    relatedBookIds: ["b_018", "b_021"],
  },
  {
    id: "b_021",
    title: "Fahrenheit 451",
    author: "Ray Bradbury",
    genre: "Dystopian",
    year: 1953,
    publisher: "Ballantine Books",
    coverUrl: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400&q=80",
    isbn: "978-1451673319",
    synopsis:
      "Guy Montag is a fireman. In his world, firemen start fires rather than put them out. Books are outlawed and burned on sight.",
    authorBio:
      "Ray Bradbury (1920–2012) was an American author and screenwriter who worked in a variety of genres including fantasy and horror.",
    availability: "available",
    relatedBookIds: ["b_018", "b_020"],
  },
  {
    id: "b_022",
    title: "The Handmaid's Tale",
    author: "Margaret Atwood",
    genre: "Dystopian",
    year: 1985,
    publisher: "McClelland & Stewart",
    coverUrl: "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=400&q=80",
    isbn: "978-0385490818",
    synopsis:
      "In the Republic of Gilead, a woman known as Offred navigates a theocratic society that has stripped away all freedoms.",
    authorBio:
      "Margaret Atwood (born 1939) is a Canadian poet, novelist, literary critic, and inventor.",
    availability: "available",
    relatedBookIds: ["b_018", "b_020"],
  },

  // ── Romance ─────────────────────────────────────────────────
  {
    id: "b_023",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Romance",
    year: 1813,
    publisher: "T. Egerton",
    coverUrl: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=400&q=80",
    isbn: "978-0141439518",
    synopsis:
      "The turbulent relationship between Elizabeth Bennet and Fitzwilliam Darcy unfolds amid the rigid social expectations of Regency-era England.",
    authorBio:
      "Jane Austen (1775–1817) was an English novelist known primarily for her six major novels interpreting the British landed gentry.",
    availability: "available",
    relatedBookIds: ["b_024", "b_025"],
  },
  {
    id: "b_024",
    title: "Sense and Sensibility",
    author: "Jane Austen",
    genre: "Romance",
    year: 1811,
    publisher: "T. Egerton",
    coverUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80",
    isbn: "978-0141439662",
    synopsis:
      "The story of the Dashwood sisters, Elinor and Marianne, as they navigate love and heartbreak after their father dies.",
    authorBio:
      "Jane Austen (1775–1817) was an English novelist known primarily for her six major novels interpreting the British landed gentry.",
    availability: "available",
    relatedBookIds: ["b_023", "b_025"],
  },
  {
    id: "b_025",
    title: "Emma",
    author: "Jane Austen",
    genre: "Romance",
    year: 1815,
    publisher: "John Murray",
    coverUrl: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&q=80",
    isbn: "978-0141439587",
    synopsis:
      "Beautiful, clever, and rich, Emma Woodhouse fancies herself a matchmaker but her well-meaning meddling leads to misunderstandings and romantic entanglements.",
    authorBio:
      "Jane Austen (1775–1817) was an English novelist known primarily for her six major novels interpreting the British landed gentry.",
    availability: "checked_out",
    relatedBookIds: ["b_023", "b_024"],
  },
  {
    id: "b_026",
    title: "Jane Eyre",
    author: "Charlotte Bronte",
    genre: "Romance",
    year: 1847,
    publisher: "Smith, Elder & Co.",
    coverUrl: "https://images.unsplash.com/photo-1550399105-c4db5fb85c18?w=400&q=80",
    isbn: "978-0141441146",
    synopsis:
      "Orphaned Jane Eyre endures a harsh childhood before becoming governess at Thornfield Hall, where she falls for the brooding Mr. Rochester.",
    authorBio:
      "Charlotte Bronte (1816–1855) was an English novelist and poet, the eldest of the three Bronte sisters who survived into adulthood.",
    availability: "available",
    relatedBookIds: ["b_027"],
  },
  {
    id: "b_027",
    title: "Wuthering Heights",
    author: "Emily Bronte",
    genre: "Romance",
    year: 1847,
    publisher: "Thomas Cautley Newby",
    coverUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&q=80",
    isbn: "978-0141439556",
    synopsis:
      "The intense, almost demonic love between Catherine Earnshaw and Heathcliff unfolds on the wild Yorkshire moors.",
    authorBio:
      "Emily Bronte (1818–1848) was an English novelist and poet who is best known for her only novel, Wuthering Heights.",
    availability: "available",
    relatedBookIds: ["b_026"],
  },

  // ── Fiction / Literary Fiction ──────────────────────────────
  {
    id: "b_028",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Fiction",
    year: 1925,
    publisher: "Charles Scribner's Sons",
    coverUrl: "https://images.unsplash.com/photo-1628102491629-77874653202e?w=400&q=80",
    isbn: "978-0743273565",
    synopsis:
      "The story of the mysteriously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan amid the decadence of the Jazz Age.",
    authorBio:
      "F. Scott Fitzgerald (1896–1940) was an American novelist, essayist, and short story writer.",
    availability: "checked_out",
    relatedBookIds: ["b_029"],
  },
  {
    id: "b_029",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Fiction",
    year: 1960,
    publisher: "J. B. Lippincott & Co.",
    coverUrl: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&q=80",
    isbn: "978-0060935467",
    synopsis:
      "The unforgettable novel of a childhood in a sleepy Southern town and the crisis of conscience that rocked it.",
    authorBio:
      "Harper Lee (1926–2016) was an American novelist best known for her 1960 novel To Kill a Mockingbird.",
    availability: "available",
    relatedBookIds: ["b_028"],
  },
  {
    id: "b_030",
    title: "One Hundred Years of Solitude",
    author: "Gabriel Garcia Marquez",
    genre: "Fiction",
    year: 1967,
    publisher: "Harper & Row",
    coverUrl: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400&q=80",
    isbn: "978-0060883287",
    synopsis:
      "The Buendia family over seven generations in the mythical town of Macondo, blending the fantastic and the mundane in an epic narrative.",
    authorBio:
      "Gabriel Garcia Marquez (1927–2014) was a Colombian novelist, Nobel Prize laureate, and a pioneer of magical realism.",
    availability: "available",
    relatedBookIds: ["b_031"],
  },
  {
    id: "b_031",
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    genre: "Fiction",
    year: 1951,
    publisher: "Little, Brown and Company",
    coverUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80",
    isbn: "978-0316769488",
    synopsis:
      "Holden Caulfield recounts his days wandering around New York City after being expelled from prep school.",
    authorBio:
      "J.D. Salinger (1919–2010) was an American writer known for his widely-read novel, The Catcher in the Rye.",
    availability: "available",
    relatedBookIds: ["b_028"],
  },
  {
    id: "b_032",
    title: "Beloved",
    author: "Toni Morrison",
    genre: "Fiction",
    year: 1987,
    publisher: "Alfred A. Knopf",
    coverUrl: "https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=400&q=80",
    isbn: "978-1400033416",
    synopsis:
      "Sethe, a former slave living in post-Civil War Ohio, is haunted by the ghost of her dead baby, known only as Beloved.",
    authorBio:
      "Toni Morrison (1931–2019) was an American novelist and Nobel Prize laureate, celebrated for her exploration of Black identity.",
    availability: "available",
    relatedBookIds: ["b_029"],
  },
  {
    id: "b_033",
    title: "The Road",
    author: "Cormac McCarthy",
    genre: "Fiction",
    year: 2006,
    publisher: "Alfred A. Knopf",
    coverUrl: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=400&q=80",
    isbn: "978-0307387899",
    synopsis:
      "A father and his young son walk alone through burned America, heading through the ravaged landscape to the coast.",
    authorBio:
      "Cormac McCarthy (1933–2023) was an American novelist, playwright, and screenwriter, author of twelve novels.",
    availability: "reserved",
    relatedBookIds: ["b_032"],
  },

  // ── Mystery / Thriller ──────────────────────────────────────
  {
    id: "b_034",
    title: "Murder on the Orient Express",
    author: "Agatha Christie",
    genre: "Mystery",
    year: 1934,
    publisher: "Collins Crime Club",
    coverUrl: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400&q=80",
    isbn: "978-0062693662",
    synopsis:
      "Just after midnight, a snowdrift stops the Orient Express. By morning, an American tycoon lies dead. Detective Hercule Poirot must solve the case.",
    authorBio:
      "Agatha Christie (1890–1976) was an English writer known for her sixty-six detective novels.",
    availability: "available",
    relatedBookIds: ["b_035", "b_036"],
  },
  {
    id: "b_035",
    title: "And Then There Were None",
    author: "Agatha Christie",
    genre: "Mystery",
    year: 1939,
    publisher: "Collins Crime Club",
    coverUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80",
    isbn: "978-0062073488",
    synopsis:
      "Ten strangers are lured to an isolated island mansion where they are accused of crimes and begin to die one by one.",
    authorBio:
      "Agatha Christie (1890–1976) was an English writer known for her sixty-six detective novels.",
    availability: "available",
    relatedBookIds: ["b_034", "b_036"],
  },
  {
    id: "b_036",
    title: "The Hound of the Baskervilles",
    author: "Arthur Conan Doyle",
    genre: "Mystery",
    year: 1902,
    publisher: "George Newnes",
    coverUrl: "https://images.unsplash.com/photo-1629196914225-eb43fb32b50f?w=400&q=80",
    isbn: "978-0451528018",
    synopsis:
      "Sherlock Holmes and Dr. Watson investigate the legend of a supernatural hound on the fog-shrouded moors of Devonshire.",
    authorBio:
      "Arthur Conan Doyle (1859–1930) was a British writer and physician, creator of Sherlock Holmes.",
    availability: "available",
    relatedBookIds: ["b_034", "b_035"],
  },
  {
    id: "b_037",
    title: "Gone Girl",
    author: "Gillian Flynn",
    genre: "Thriller",
    year: 2012,
    publisher: "Crown Publishing",
    coverUrl: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400&q=80",
    isbn: "978-0307588371",
    synopsis:
      "On a warm summer morning in North Carthage, Missouri, Nick Dunne returns home on his fifth wedding anniversary to find his wife Amy has disappeared.",
    authorBio:
      "Gillian Flynn (born 1971) is an American author and screenwriter known for her sharp, dark, and suspenseful novels.",
    availability: "available",
    relatedBookIds: ["b_034"],
  },
  {
    id: "b_038",
    title: "The Girl with the Dragon Tattoo",
    author: "Stieg Larsson",
    genre: "Thriller",
    year: 2005,
    publisher: "Norstedts Forlag",
    coverUrl: "https://images.unsplash.com/photo-1518382404551-789a44fcbe1b?w=400&q=80",
    isbn: "978-0307454546",
    synopsis:
      "Journalist Mikael Blomkvist and brilliant misfit hacker Lisbeth Salander team up to investigate a wealthy family and a string of unsolved murders.",
    authorBio:
      "Stieg Larsson (1954–2004) was a Swedish journalist and writer who published the Millennium series posthumously.",
    availability: "checked_out",
    relatedBookIds: ["b_037"],
  },

  // ── Horror ──────────────────────────────────────────────────
  {
    id: "b_039",
    title: "The Shining",
    author: "Stephen King",
    genre: "Horror",
    year: 1977,
    publisher: "Doubleday",
    coverUrl: "https://images.unsplash.com/photo-1610481239841-db1d563e46c7?w=400&q=80",
    isbn: "978-0307743657",
    synopsis:
      "Jack Torrance takes a position as the off-season caretaker of the Overlook Hotel, where supernatural forces drive him to violence.",
    authorBio:
      "Stephen King (born 1947) is an American author of horror, supernatural fiction, suspense, and fantasy novels.",
    availability: "available",
    relatedBookIds: ["b_040", "b_041"],
  },
  {
    id: "b_040",
    title: "It",
    author: "Stephen King",
    genre: "Horror",
    year: 1986,
    publisher: "Viking Press",
    coverUrl: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=400&q=80",
    isbn: "978-1501142970",
    synopsis:
      "In the small town of Derry, Maine, seven friends confront an ancient, shape-shifting evil that emerges from the sewers every twenty-seven years.",
    authorBio:
      "Stephen King (born 1947) is an American author of horror, supernatural fiction, suspense, and fantasy novels.",
    availability: "available",
    relatedBookIds: ["b_039", "b_041"],
  },
  {
    id: "b_041",
    title: "Frankenstein",
    author: "Mary Shelley",
    genre: "Horror",
    year: 1818,
    publisher: "Lackington, Hughes",
    coverUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&q=80",
    isbn: "978-0141439471",
    synopsis:
      "Victor Frankenstein creates a sapient creature in an unorthodox scientific experiment, with disastrous consequences.",
    authorBio:
      "Mary Shelley (1797–1851) was an English novelist who wrote the Gothic novel Frankenstein at age 18.",
    availability: "available",
    relatedBookIds: ["b_039"],
  },
  {
    id: "b_042",
    title: "Dracula",
    author: "Bram Stoker",
    genre: "Horror",
    year: 1897,
    publisher: "Archibald Constable",
    coverUrl: "https://images.unsplash.com/photo-1550399105-c4db5fb85c18?w=400&q=80",
    isbn: "978-0141439846",
    synopsis:
      "The tale of the vampire Count Dracula's attempt to move from Transylvania to England to spread the undead curse.",
    authorBio:
      "Bram Stoker (1847–1912) was an Irish author best known for his 1897 Gothic horror novel Dracula.",
    availability: "reserved",
    relatedBookIds: ["b_041"],
  },

  // ── Historical Fiction ──────────────────────────────────────
  {
    id: "b_043",
    title: "All the Light We Cannot See",
    author: "Anthony Doerr",
    genre: "Historical Fiction",
    year: 2014,
    publisher: "Scribner",
    coverUrl: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&q=80",
    isbn: "978-1501173219",
    synopsis:
      "A blind French girl and a German boy whose paths collide in occupied France as both try to survive the devastation of World War II.",
    authorBio:
      "Anthony Doerr (born 1973) is an American novelist and short story writer, winner of the Pulitzer Prize for Fiction.",
    availability: "available",
    relatedBookIds: ["b_044"],
  },
  {
    id: "b_044",
    title: "The Book Thief",
    author: "Markus Zusak",
    genre: "Historical Fiction",
    year: 2005,
    publisher: "Picador",
    coverUrl: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=400&q=80",
    isbn: "978-0375842207",
    synopsis:
      "Narrated by Death, the story follows Liesel Meminger, a foster girl living outside Munich during World War II, who steals books.",
    authorBio:
      "Markus Zusak (born 1975) is an Australian writer, author of The Book Thief, one of the best-selling novels of the 21st century.",
    availability: "available",
    relatedBookIds: ["b_043", "b_045"],
  },
  {
    id: "b_045",
    title: "Wolf Hall",
    author: "Hilary Mantel",
    genre: "Historical Fiction",
    year: 2009,
    publisher: "Fourth Estate",
    coverUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80",
    isbn: "978-0312429980",
    synopsis:
      "England in the 1520s is a heartbeat from disaster. Thomas Cromwell rises from nowhere to become Henry VIII's chief advisor.",
    authorBio:
      "Hilary Mantel (1952–2022) was an English writer whose work included personal memoirs, historical fiction, and short stories.",
    availability: "checked_out",
    relatedBookIds: ["b_043", "b_044"],
  },

  // ── Non-Fiction / Philosophy ────────────────────────────────
  {
    id: "b_046",
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    genre: "Non-Fiction",
    year: 2011,
    publisher: "Dvir Publishing",
    coverUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80",
    isbn: "978-0062316097",
    synopsis:
      "From the emergence of Homo sapiens in Africa to the present, Harari surveys the entire length of human history.",
    authorBio:
      "Yuval Noah Harari (born 1976) is an Israeli public intellectual, historian, and professor at the Hebrew University of Jerusalem.",
    availability: "available",
    relatedBookIds: ["b_047"],
  },
  {
    id: "b_047",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    genre: "Non-Fiction",
    year: 2011,
    publisher: "Farrar, Straus and Giroux",
    coverUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    isbn: "978-0374533557",
    synopsis:
      "Kahneman reveals the two systems that drive the way we think: System 1 is fast, intuitive; System 2 is slow, deliberate, and logical.",
    authorBio:
      "Daniel Kahneman (1934–2024) was an Israeli-American psychologist and Nobel Memorial Prize laureate in Economic Sciences.",
    availability: "available",
    relatedBookIds: ["b_046", "b_048"],
  },
  {
    id: "b_048",
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    genre: "Non-Fiction",
    year: 1988,
    publisher: "Bantam Books",
    coverUrl: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&q=80",
    isbn: "978-0553380163",
    synopsis:
      "A landmark volume in science writing exploring the origins and fate of the universe, from the Big Bang to black holes.",
    authorBio:
      "Stephen Hawking (1942–2018) was an English theoretical physicist, cosmologist, and author.",
    availability: "available",
    relatedBookIds: ["b_046", "b_047"],
  },
  {
    id: "b_049",
    title: "The Selfish Gene",
    author: "Richard Dawkins",
    genre: "Non-Fiction",
    year: 1976,
    publisher: "Oxford University Press",
    coverUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&q=80",
    isbn: "978-0199291151",
    synopsis:
      "Dawkins proposes the idea that genes, not organisms or species, are the true units of natural selection.",
    authorBio:
      "Richard Dawkins (born 1941) is a British evolutionary biologist, author, and emeritus fellow of New College, Oxford.",
    availability: "checked_out",
    relatedBookIds: ["b_048"],
  },

  // ── Classics ────────────────────────────────────────────────
  {
    id: "b_050",
    title: "Moby-Dick",
    author: "Herman Melville",
    genre: "Classics",
    year: 1851,
    publisher: "Harper & Brothers",
    coverUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80",
    isbn: "978-0142437247",
    synopsis:
      "Captain Ahab drives his crew aboard the Pequod in a relentless, self-destructive pursuit of the great white whale.",
    authorBio:
      "Herman Melville (1819–1891) was an American novelist, short story writer, and poet of the American Renaissance.",
    availability: "available",
    relatedBookIds: ["b_051"],
  },
  {
    id: "b_051",
    title: "War and Peace",
    author: "Leo Tolstoy",
    genre: "Classics",
    year: 1869,
    publisher: "The Russian Messenger",
    coverUrl: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&q=80",
    isbn: "978-0140447934",
    synopsis:
      "Tolstoy interweaves the lives of five aristocratic families against the backdrop of Napoleon's invasion of Russia.",
    authorBio:
      "Leo Tolstoy (1828–1910) was a Russian writer regarded as one of the greatest authors of all time.",
    availability: "available",
    relatedBookIds: ["b_050", "b_052"],
  },
  {
    id: "b_052",
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    genre: "Classics",
    year: 1866,
    publisher: "The Russian Messenger",
    coverUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&q=80",
    isbn: "978-0140449136",
    synopsis:
      "Raskolnikov, a former student living in poverty, plans and executes the murder of an unscrupulous pawnbroker.",
    authorBio:
      "Fyodor Dostoevsky (1821–1881) was a Russian novelist, short story writer, essayist, and philosopher.",
    availability: "available",
    relatedBookIds: ["b_051"],
  },
  {
    id: "b_053",
    title: "Great Expectations",
    author: "Charles Dickens",
    genre: "Classics",
    year: 1861,
    publisher: "Chapman & Hall",
    coverUrl: "https://images.unsplash.com/photo-1550399105-c4db5fb85c18?w=400&q=80",
    isbn: "978-0141439563",
    synopsis:
      "The story of the orphan Pip, writing his life from his early days of poverty to his days as a gentleman in London.",
    authorBio:
      "Charles Dickens (1812–1870) was an English writer and social critic, creator of some of the world's best-known fictional characters.",
    availability: "available",
    relatedBookIds: ["b_054"],
  },
  {
    id: "b_054",
    title: "A Tale of Two Cities",
    author: "Charles Dickens",
    genre: "Classics",
    year: 1859,
    publisher: "Chapman & Hall",
    coverUrl: "https://images.unsplash.com/photo-1628102491629-77874653202e?w=400&q=80",
    isbn: "978-0141439600",
    synopsis:
      "Set against the backdrop of the French Revolution, two men in love with the same woman navigate revolution, sacrifice, and redemption.",
    authorBio:
      "Charles Dickens (1812–1870) was an English writer and social critic, creator of some of the world's best-known fictional characters.",
    availability: "reserved",
    relatedBookIds: ["b_053"],
  },

  // ── Science Fiction (modern) ────────────────────────────────
  {
    id: "b_055",
    title: "The Martian",
    author: "Andy Weir",
    genre: "Sci-Fi",
    year: 2011,
    publisher: "Crown Publishing",
    coverUrl: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&q=80",
    isbn: "978-0553418026",
    synopsis:
      "Astronaut Mark Watney is stranded alone on Mars after his crew evacuates, and must use his ingenuity and wit to survive.",
    authorBio:
      "Andy Weir (born 1972) is an American novelist whose debut novel, The Martian, was adapted into a film.",
    availability: "available",
    relatedBookIds: ["b_056"],
  },
  {
    id: "b_056",
    title: "Project Hail Mary",
    author: "Andy Weir",
    genre: "Sci-Fi",
    year: 2021,
    publisher: "Ballantine Books",
    coverUrl: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=400&q=80",
    isbn: "978-0593135204",
    synopsis:
      "Ryland Grace is the sole survivor on a desperate, last-chance mission to save Earth from an extinction-level threat.",
    authorBio:
      "Andy Weir (born 1972) is an American novelist whose debut novel, The Martian, was adapted into a film.",
    availability: "available",
    relatedBookIds: ["b_055"],
  },
  {
    id: "b_057",
    title: "Exhalation",
    author: "Ted Chiang",
    genre: "Sci-Fi",
    year: 2019,
    publisher: "Alfred A. Knopf",
    coverUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80",
    isbn: "978-1101947883",
    synopsis:
      "Nine stories that explore free will, determinism, and the very nature of the universe with philosophical depth.",
    authorBio:
      "Ted Chiang (born 1967) is an American science fiction writer whose work has won multiple Hugo and Nebula Awards.",
    availability: "available",
    relatedBookIds: ["b_055", "b_056"],
  },

  // ── Contemporary / Literary ─────────────────────────────────
  {
    id: "b_058",
    title: "Normal People",
    author: "Sally Rooney",
    genre: "Contemporary",
    year: 2018,
    publisher: "Faber & Faber",
    coverUrl: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&q=80",
    isbn: "978-1984822178",
    synopsis:
      "Connell and Marianne grow up in the same small town in rural Ireland but their connection goes deeper than either of them can acknowledge.",
    authorBio:
      "Sally Rooney (born 1991) is an Irish author and screenwriter, known for her novels about millennial relationships.",
    availability: "available",
    relatedBookIds: ["b_059"],
  },
  {
    id: "b_059",
    title: "A Little Life",
    author: "Hanya Yanagihara",
    genre: "Contemporary",
    year: 2015,
    publisher: "Doubleday",
    coverUrl: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&q=80",
    isbn: "978-0385539258",
    synopsis:
      "Four classmates from a small Massachusetts college move to New York to build their futures. At the center of their friendship is Jude, haunted by trauma.",
    authorBio:
      "Hanya Yanagihara (born 1974) is an American novelist, editor, and travel writer.",
    availability: "checked_out",
    relatedBookIds: ["b_058"],
  },
  {
    id: "b_060",
    title: "The Midnight Library",
    author: "Matt Haig",
    genre: "Contemporary",
    year: 2020,
    publisher: "Canongate Books",
    coverUrl: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=400&q=80",
    isbn: "978-0525559474",
    synopsis:
      "Between life and death there is a library where each book lets Nora Seed live an alternate life she could have had.",
    authorBio:
      "Matt Haig (born 1975) is a British author of fiction and non-fiction for children and adults.",
    availability: "available",
    relatedBookIds: ["b_058"],
  },

  // ── Adventure ───────────────────────────────────────────────
  {
    id: "b_061",
    title: "Treasure Island",
    author: "Robert Louis Stevenson",
    genre: "Adventure",
    year: 1883,
    publisher: "Cassell and Company",
    coverUrl: "https://images.unsplash.com/photo-1495640452828-3df6795cf69b?w=400&q=80",
    isbn: "978-0141321004",
    synopsis:
      "Young Jim Hawkins finds a treasure map and sets sail on a dangerous voyage alongside pirates, including the cunning Long John Silver.",
    authorBio:
      "Robert Louis Stevenson (1850–1894) was a Scottish novelist, poet, and travel writer.",
    availability: "available",
    relatedBookIds: ["b_062"],
  },
  {
    id: "b_062",
    title: "The Count of Monte Cristo",
    author: "Alexandre Dumas",
    genre: "Adventure",
    year: 1844,
    publisher: "Chapman & Hall",
    coverUrl: "https://images.unsplash.com/photo-1535666669445-e8ace5681c3e?w=400&q=80",
    isbn: "978-0140449266",
    synopsis:
      "Wrongly imprisoned, Edmond Dantes escapes and transforms himself into the wealthy Count of Monte Cristo to exact revenge on those who betrayed him.",
    authorBio:
      "Alexandre Dumas (1802–1870) was a French writer whose works have been translated into many languages.",
    availability: "available",
    relatedBookIds: ["b_061"],
  },

  // ── Magical Realism ─────────────────────────────────────────
  {
    id: "b_063",
    title: "The House of the Spirits",
    author: "Isabel Allende",
    genre: "Magical Realism",
    year: 1982,
    publisher: "Plaza & Janes",
    coverUrl: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&q=80",
    isbn: "978-1501117015",
    synopsis:
      "The Trueba family saga spanning four generations in an unnamed Latin American country, weaving together magic, love, and political upheaval.",
    authorBio:
      "Isabel Allende (born 1942) is a Chilean writer considered one of the first successful female novelists in Latin America.",
    availability: "available",
    relatedBookIds: ["b_030"],
  },

  // ── More Sci-Fi to round out pagination ─────────────────────
  {
    id: "b_064",
    title: "Ender's Game",
    author: "Orson Scott Card",
    genre: "Sci-Fi",
    year: 1985,
    publisher: "Tor Books",
    coverUrl: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&q=80",
    isbn: "978-0812550702",
    synopsis:
      "Andrew 'Ender' Wiggin, a child genius, is recruited to Battle School to prepare for an alien invasion that threatens the survival of humanity.",
    authorBio:
      "Orson Scott Card (born 1951) is an American novelist, critic, and public speaker, best known for his science fiction novel Ender's Game.",
    availability: "available",
    relatedBookIds: ["b_004", "b_007"],
  },
  {
    id: "b_065",
    title: "The Three-Body Problem",
    author: "Liu Cixin",
    genre: "Sci-Fi",
    year: 2008,
    publisher: "Chongqing Press",
    coverUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80",
    isbn: "978-0765382030",
    synopsis:
      "Set against the backdrop of China's Cultural Revolution, a secret military project sends signals into space, making first contact with an alien civilization on the brink of destruction.",
    authorBio:
      "Liu Cixin (born 1963) is a Chinese science fiction writer, nine-time winner of the Galaxy Award and winner of the Hugo Award.",
    availability: "available",
    relatedBookIds: ["b_064", "b_055"],
  },
];

export const getFilters = () => {
  const genres = Array.from(new Set(mockBooks.map((b) => b.genre))).sort();
  const authors = Array.from(new Set(mockBooks.map((b) => b.author))).sort();
  const publishers = Array.from(
    new Set(mockBooks.map((b) => b.publisher))
  ).sort();
  const years = mockBooks.map((b) => b.year);

  return {
    genres,
    authors,
    publishers,
    yearRange: {
      min: Math.min(...years),
      max: Math.max(...years),
    },
  };
};
