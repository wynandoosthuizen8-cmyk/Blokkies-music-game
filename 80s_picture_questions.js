
// BAKGAT VIBES — 80s picture question bank
// 20 picture questions. The game randomly selects 5 per battle.

const commonsImage = file =>
  "https://commons.wikimedia.org/wiki/Special:FilePath/" +
  encodeURIComponent(file) + "?width=640";

const questions80sPictures = [

  // ORIGINAL FIVE

  {
    q: "WHO IS THIS KING OF POP?",
    o: ["Prince","Michael Jackson","Lionel Richie","Stevie Wonder"],
    a: 1,
    image: commonsImage("Michael Jackson 1984 (cropped).jpg"),
    imageCredit: "Michael Jackson, 1984 — White House Photo Office, public domain.",
    imageSource: "https://commons.wikimedia.org/wiki/File:Michael_Jackson_1984_(cropped).jpg"
  },
  {
    q: "WHICH QUEEN OF POP IS IN THIS PICTURE?",
    o: ["Cyndi Lauper","Tina Turner","Madonna","Whitney Houston"],
    a: 2,
    image: commonsImage("MadonnaVirginTour.jpg"),
    imageCredit: "Madonna, Virgin Tour, 1985 — Wikimedia Commons file page and licensing information.",
    imageSource: "https://commons.wikimedia.org/wiki/File:MadonnaVirginTour.jpg"
  },
  {
    q: "WHO IS THE LEGENDARY SINGER IN THIS PHOTO?",
    o: ["David Bowie","Freddie Mercury","Elton John","Rod Stewart"],
    a: 1,
    image: commonsImage("Freddie Mercury at Live Aid (1985).jpg"),
    imageCredit: "Freddie Mercury, Live Aid, 1985 — see source page for licensing information.",
    imageSource: "https://commons.wikimedia.org/wiki/File:Freddie_Mercury_at_Live_Aid_(1985).jpg"
  },
  {
    q: "CAN YOU IDENTIFY THIS ROCK AND SOUL LEGEND?",
    o: ["Tina Turner","Diana Ross","Anita Baker","Gloria Gaynor"],
    a: 0,
    image: commonsImage("TinaTurner PrivateDancer (cropped).png"),
    imageCredit: "Tina Turner, 1984 — TimDuncan, CC BY-SA 3.0.",
    imageSource: "https://commons.wikimedia.org/wiki/File:TinaTurner_PrivateDancer_(cropped).png"
  },
  {
    q: "WHO SANG GIRLS JUST WANT TO HAVE FUN?",
    o: ["Belinda Carlisle","Pat Benatar","Cyndi Lauper","Kim Wilde"],
    a: 2,
    image: commonsImage("Cyndi Lauper 1985.jpg"),
    imageCredit: "Cyndi Lauper, 1985 — Toglenn / Glenn Francis, CC BY-SA 3.0.",
    imageSource: "https://commons.wikimedia.org/wiki/File:Cyndi_Lauper_1985.jpg"
  },

  // 15 NEW ARTISTS AND GROUPS

  {
    q: "WHO IS THIS ALL NIGHT LONG SUPERSTAR?",
    o: ["Lionel Richie","Billy Ocean","George Michael","Rick Astley"],
    a: 0,
    image: commonsImage("Lionel Richie 1984 (cropped).jpg"),
    imageCredit: "Lionel Richie, 1984 — Penni Gladstone / Los Angeles Times, CC BY 4.0.",
    imageSource: "https://commons.wikimedia.org/wiki/File:Lionel_Richie_1984_(cropped).jpg"
  },
  {
    q: "WHO IS THIS FAITH SINGER?",
    o: ["Phil Collins","George Michael","Sting","Bryan Adams"],
    a: 1,
    image: commonsImage("George Michael in the mid 1980s.jpg"),
    imageCredit: "George Michael, mid-1980s — Louise Palanker, CC BY-SA 2.0.",
    imageSource: "https://commons.wikimedia.org/wiki/File:George_Michael_in_the_mid_1980s.jpg"
  },
  {
    q: "WHICH ROCK BAND IS THIS?",
    o: ["Bon Jovi","Def Leppard","Europe","Poison"],
    a: 0,
    image: commonsImage("Bon Jovi 1986.jpg"),
    imageCredit: "Bon Jovi, 1986 — Mercury Records publicity photo; see Commons licensing page.",
    imageSource: "https://commons.wikimedia.org/wiki/File:Bon_Jovi_1986.jpg"
  },
  {
    q: "WHO IS THIS STARMAN?",
    o: ["Elton John","David Bowie","Bryan Ferry","Freddie Mercury"],
    a: 1,
    image: commonsImage("Bowie 1983 serious moonlight.jpg"),
    imageCredit: "David Bowie, Serious Moonlight Tour, 1983 — Jeffchat1, released into the public domain.",
    imageSource: "https://commons.wikimedia.org/wiki/File:Bowie_1983_serious_moonlight.jpg"
  },
  {
    q: "WHO IS THE EURYTHMICS SINGER?",
    o: ["Debbie Harry","Annie Lennox","Kim Wilde","Alison Moyet"],
    a: 1,
    image: commonsImage("Annie Lennox Rock am Ring 1987.jpg"),
    imageCredit: "Annie Lennox, Rock am Ring, 1987 — Elmar J. Lordemann, CC BY-SA 2.0.",
    imageSource: "https://commons.wikimedia.org/wiki/File:Annie_Lennox_Rock_am_Ring_1987.jpg"
  },
  {
    q: "WHICH BAND FEATURES THIS FAMOUS FRONTMAN, BONO?",
    o: ["Simple Minds","U2","The Police","INXS"],
    a: 1,
    image: commonsImage("U2 on Unforgettable Fire Tour 09-09-1984.jpg"),
    imageCredit: "U2, Unforgettable Fire Tour, 1984 — Michael Richardson, CC BY-SA 4.0.",
    imageSource: "https://commons.wikimedia.org/wiki/File:U2_on_Unforgettable_Fire_Tour_09-09-1984.jpg"
  },
  {
    q: "WHO IS THIS POWERHOUSE VOCALIST?",
    o: ["Diana Ross","Gloria Estefan","Whitney Houston","Janet Jackson"],
    a: 2,
    image: commonsImage("Whitney Houston - The Star-Ledger (1987).jpg"),
    imageCredit: "Whitney Houston performing in 1987 — Noah K. Murray / The Star-Ledger; see Commons licensing page.",
    imageSource: "https://commons.wikimedia.org/wiki/File:Whitney_Houston_-_The_Star-Ledger_(1987).jpg"
  },
  {
    q: "WHO IS THIS FLEETWOOD MAC LEGEND?",
    o: ["Stevie Nicks","Pat Benatar","Belinda Carlisle","Tina Turner"],
    a: 0,
    image: commonsImage("Stevie Nicks (1980 Warner publicity photo).jpg"),
    imageCredit: "Stevie Nicks, 1980 — Warner Bros. Records publicity photo; see Commons licensing page.",
    imageSource: "https://commons.wikimedia.org/wiki/File:Stevie_Nicks_(1980_Warner_publicity_photo).jpg"
  },
  {
    q: "WHO IS THIS GENESIS DRUMMER AND SOLO STAR?",
    o: ["Peter Gabriel","Phil Collins","Sting","Paul Young"],
    a: 1,
    image: commonsImage("Phil Collins 1981.jpg"),
    imageCredit: "Phil Collins, 1981 — Philippe Roos, CC BY-SA 2.0.",
    imageSource: "https://commons.wikimedia.org/wiki/File:Phil_Collins_1981.jpg"
  },
  {
    q: "WHO IS THIS 80s ROCK LEGEND?",
    o: ["Rod Stewart","Bryan Adams","Mick Jagger","David Bowie"],
    a: 0,
    image: commonsImage("Rod Stewart (1984 Warner publicity photo).jpg"),
    imageCredit: "Rod Stewart, 1984 — Warner Bros. Records publicity photo; see Commons licensing page.",
    imageSource: "https://commons.wikimedia.org/wiki/File:Rod_Stewart_(1984_Warner_publicity_photo).jpg"
  },
  {
    q: "WHO SANG SUMMER OF '69?",
    o: ["Bruce Springsteen","Bryan Adams","John Mellencamp","Don Henley"],
    a: 1,
    image: commonsImage("Bryan Adams Reckless (1984 A&M publicity photo).jpg"),
    imageCredit: "Bryan Adams, Reckless era, 1984 — A&M Records publicity photo; see Commons licensing page.",
    imageSource: "https://commons.wikimedia.org/wiki/File:Bryan_Adams_%22Reckless%22_(1984_A%26M_publicity_photo).jpg"
  },
  {
    q: "WHO IS THIS REGGAE LEGEND?",
    o: ["Jimmy Cliff","Bob Marley","Eddy Grant","Billy Ocean"],
    a: 1,
    image: commonsImage("Bob Marley in 1980.jpg"),
    imageCredit: "Bob Marley, 1980 — Eddie Mallin, CC BY 2.0.",
    imageSource: "https://commons.wikimedia.org/wiki/File:Bob_Marley_in_1980.jpg"
  },
  {
    q: "WHO IS THE BORN IN THE U.S.A. ROCK LEGEND?",
    o: ["Bruce Springsteen","Tom Petty","Bryan Adams","John Mellencamp"],
    a: 0,
    image: commonsImage("Bruce Springsteen at Giants Stadium.jpg"),
    imageCredit: "Bruce Springsteen, 1985 — JazzyJoeyD, CC BY-SA 4.0.",
    imageSource: "https://commons.wikimedia.org/wiki/File:Bruce_Springsteen_at_Giants_Stadium.jpg"
  },
  {
    q: "WHO IS THIS SMOOTH OPERATOR?",
    o: ["Anita Baker","Sade","Whitney Houston","Tina Turner"],
    a: 1,
    image: commonsImage("Sade 1986.jpg"),
    imageCredit: "Sade, 1986 publicity photo — photographer unknown; see Commons licensing page.",
    imageSource: "https://commons.wikimedia.org/wiki/File:Sade_1986.jpg"
  },
  {
    q: "WHO IS THIS RHYTHM NATION SUPERSTAR?",
    o: ["Madonna","Paula Abdul","Janet Jackson","Whitney Houston"],
    a: 2,
    image: commonsImage("Janet Jackson 1986 (A&M Publicity photo).jpg"),
    imageCredit: "Janet Jackson, 1986 — A&M Records publicity photo; see Commons licensing page.",
    imageSource: "https://commons.wikimedia.org/wiki/File:Janet_Jackson_1986_(A%26M_Publicity_photo).jpg"
  }

];
