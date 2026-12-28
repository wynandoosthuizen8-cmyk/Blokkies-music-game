// BAKGAT VIBES — 80s PICTURE QUESTION BANK
// 40 artists and groups
// 4 question variations per artist
// 5 picture questions selected per battle

const commonsImage = file =>
  "https://commons.wikimedia.org/wiki/Special:FilePath/" +
  encodeURIComponent(file) + "?width=640";

function makePicture(file, credit, source, variants){
 const first=variants[0];

 return {
  q:first.q,
  o:first.o,
  a:first.a,
  image:commonsImage(file),
  imageCredit:credit,
  imageSource:source,
  variants
 };
}

const questions80sPictures = [

 // =========================================
 // ORIGINAL 20 ARTISTS
 // =========================================

 // 1. MICHAEL JACKSON
 makePicture(
  "Michael Jackson 1984 (cropped).jpg",
  "Michael Jackson, 1984 — White House Photo Office, public domain.",
  "https://commons.wikimedia.org/wiki/File:Michael_Jackson_1984_(cropped).jpg",
  [
   {q:"WHO IS THE KING OF POP?",o:["Prince","Michael Jackson","Lionel Richie","Stevie Wonder"],a:1},
   {q:"WHO RELEASED THE ALBUM THRILLER?",o:["Prince","Michael Jackson","George Michael","Lionel Richie"],a:1},
   {q:"WHO SANG BILLIE JEAN?",o:["Stevie Wonder","Michael Jackson","Rick Astley","Billy Ocean"],a:1},
   {q:"WHO WAS FAMOUS FOR THE MOONWALK?",o:["Freddie Mercury","Michael Jackson","David Bowie","Elton John"],a:1}
  ]
 ),

 // 2. MADONNA
 makePicture(
  "MadonnaVirginTour.jpg",
  "Madonna, Virgin Tour, 1985 — Wikimedia Commons file page.",
  "https://commons.wikimedia.org/wiki/File:MadonnaVirginTour.jpg",
  [
   {q:"WHO IS KNOWN AS THE QUEEN OF POP?",o:["Cyndi Lauper","Tina Turner","Madonna","Whitney Houston"],a:2},
   {q:"WHO SANG LIKE A VIRGIN?",o:["Madonna","Belinda Carlisle","Kim Wilde","Cyndi Lauper"],a:0},
   {q:"WHO RELEASED THE HIT MATERIAL GIRL?",o:["Whitney Houston","Madonna","Tina Turner","Janet Jackson"],a:1},
   {q:"WHO STARRED IN DESPERATELY SEEKING SUSAN?",o:["Debbie Harry","Madonna","Pat Benatar","Annie Lennox"],a:1}
  ]
 ),

 // 3. FREDDIE MERCURY
 makePicture(
  "Freddie Mercury at Live Aid (1985).jpg",
  "Freddie Mercury, Live Aid, 1985 — see Commons source for licensing.",
  "https://commons.wikimedia.org/wiki/File:Freddie_Mercury_at_Live_Aid_(1985).jpg",
  [
   {q:"WHO WAS THE LEAD SINGER OF QUEEN?",o:["David Bowie","Freddie Mercury","Elton John","Rod Stewart"],a:1},
   {q:"WHO SANG RADIO GA GA WITH QUEEN?",o:["Freddie Mercury","Bono","Sting","Phil Collins"],a:0},
   {q:"WHO WAS QUEEN'S FAMOUS FRONTMAN?",o:["Brian May","Freddie Mercury","Roger Taylor","John Deacon"],a:1},
   {q:"WHO PERFORMED WITH QUEEN AT LIVE AID?",o:["David Bowie","Freddie Mercury","Mick Jagger","Elton John"],a:1}
  ]
 ),

 // 4. TINA TURNER
 makePicture(
  "TinaTurner PrivateDancer (cropped).png",
  "Tina Turner, 1984 — TimDuncan, CC BY-SA 3.0.",
  "https://commons.wikimedia.org/wiki/File:TinaTurner_PrivateDancer_(cropped).png",
  [
   {q:"WHO IS THE QUEEN OF ROCK 'N' ROLL?",o:["Tina Turner","Diana Ross","Anita Baker","Gloria Gaynor"],a:0},
   {q:"WHO SANG WHAT'S LOVE GOT TO DO WITH IT?",o:["Cher","Tina Turner","Madonna","Sade"],a:1},
   {q:"WHO RELEASED THE ALBUM PRIVATE DANCER?",o:["Whitney Houston","Tina Turner","Cyndi Lauper","Janet Jackson"],a:1},
   {q:"WHO SANG THE HIT SIMPLY THE BEST?",o:["Tina Turner","Bonnie Tyler","Pat Benatar","Stevie Nicks"],a:0}
  ]
 ),

 // 5. CYNDI LAUPER
 makePicture(
  "Cyndi Lauper 1985.jpg",
  "Cyndi Lauper, 1985 — Toglenn / Glenn Francis, CC BY-SA 3.0.",
  "https://commons.wikimedia.org/wiki/File:Cyndi_Lauper_1985.jpg",
  [
   {q:"WHO SANG GIRLS JUST WANT TO HAVE FUN?",o:["Belinda Carlisle","Pat Benatar","Cyndi Lauper","Kim Wilde"],a:2},
   {q:"WHO RELEASED THE ALBUM SHE'S SO UNUSUAL?",o:["Madonna","Cyndi Lauper","Tina Turner","Debbie Harry"],a:1},
   {q:"WHO HAD A HIT WITH TIME AFTER TIME?",o:["Cyndi Lauper","Whitney Houston","Sade","Annie Lennox"],a:0},
   {q:"WHO WAS KNOWN FOR COLOURFUL HAIR AND A DISTINCTIVE VOICE?",o:["Kim Wilde","Cyndi Lauper","Belinda Carlisle","Pat Benatar"],a:1}
  ]
 ),

 // 6. LIONEL RICHIE
 makePicture(
  "Lionel Richie 1984 (cropped).jpg",
  "Lionel Richie, 1984 — Los Angeles Times / Penni Gladstone; see Commons licensing.",
  "https://commons.wikimedia.org/wiki/File:Lionel_Richie_1984_(cropped).jpg",
  [
   {q:"WHO SANG ALL NIGHT LONG?",o:["Lionel Richie","Billy Ocean","George Michael","Rick Astley"],a:0},
   {q:"WHO RELEASED THE ALBUM CAN'T SLOW DOWN?",o:["Phil Collins","Lionel Richie","Stevie Wonder","Rod Stewart"],a:1},
   {q:"WHO SANG HELLO?",o:["Lionel Richie","Elton John","Bryan Adams","Peter Gabriel"],a:0},
   {q:"WHO WAS A MEMBER OF THE COMMODORES?",o:["Lionel Richie","Bono","Sting","David Bowie"],a:0}
  ]
 ),

 // 7. GEORGE MICHAEL
 makePicture(
  "George Michael in the mid 1980s.jpg",
  "George Michael, mid-1980s — Louise Palanker, CC BY-SA 2.0.",
  "https://commons.wikimedia.org/wiki/File:George_Michael_in_the_mid_1980s.jpg",
  [
   {q:"WHO SANG FAITH?",o:["Phil Collins","George Michael","Sting","Bryan Adams"],a:1},
   {q:"WHO WAS ONE HALF OF WHAM!?",o:["George Michael","Bono","Simon Le Bon","Boy George"],a:0},
   {q:"WHO SANG CARELESS WHISPER?",o:["Rick Astley","George Michael","Billy Ocean","Lionel Richie"],a:1},
   {q:"WHO RELEASED THE ALBUM FAITH?",o:["Prince","George Michael","Elton John","David Bowie"],a:1}
  ]
 ),

 // 8. BON JOVI
 makePicture(
  "Bon Jovi 1986.jpg",
  "Bon Jovi, 1986 — Mercury Records publicity photo; see Commons licensing.",
  "https://commons.wikimedia.org/wiki/File:Bon_Jovi_1986.jpg",
  [
   {q:"WHICH ROCK BAND SANG LIVIN' ON A PRAYER?",o:["Bon Jovi","Def Leppard","Europe","Poison"],a:0},
   {q:"WHO WAS THE LEAD SINGER OF BON JOVI?",o:["Jon Bon Jovi","Bret Michaels","Joey Tempest","Joe Elliott"],a:0},
   {q:"WHICH BAND RELEASED SLIPPERY WHEN WET?",o:["Europe","Bon Jovi","Whitesnake","Def Leppard"],a:1},
   {q:"WHO SANG YOU GIVE LOVE A BAD NAME?",o:["Bon Jovi","Aerosmith","Guns N' Roses","Journey"],a:0}
  ]
 ),

 // 9. DAVID BOWIE
 makePicture(
  "Bowie 1983 serious moonlight.jpg",
  "David Bowie, Serious Moonlight Tour, 1983 — Jeffchat1, public domain.",
  "https://commons.wikimedia.org/wiki/File:Bowie_1983_serious_moonlight.jpg",
  [
   {q:"WHO IS THIS STARMAN?",o:["Elton John","David Bowie","Bryan Ferry","Freddie Mercury"],a:1},
   {q:"WHO SANG LET'S DANCE?",o:["David Bowie","Rod Stewart","Phil Collins","Sting"],a:0},
   {q:"WHO CREATED THE ZIGGY STARDUST PERSONA?",o:["Freddie Mercury","David Bowie","Elton John","Mick Jagger"],a:1},
   {q:"WHO RECORDED CHINA GIRL?",o:["David Bowie","Prince","George Michael","Bryan Adams"],a:0}
  ]
 ),

 // 10. ANNIE LENNOX
 makePicture(
  "Annie Lennox Rock am Ring 1987.jpg",
  "Annie Lennox, Rock am Ring, 1987 — Elmar J. Lordemann, CC BY-SA 2.0.",
  "https://commons.wikimedia.org/wiki/File:Annie_Lennox_Rock_am_Ring_1987.jpg",
  [
   {q:"WHO IS THE EURYTHMICS SINGER?",o:["Debbie Harry","Annie Lennox","Kim Wilde","Alison Moyet"],a:1},
   {q:"WHO SANG SWEET DREAMS (ARE MADE OF THIS)?",o:["Annie Lennox","Madonna","Sade","Cyndi Lauper"],a:0},
   {q:"WHO WAS THE FEMALE HALF OF EURYTHMICS?",o:["Stevie Nicks","Annie Lennox","Tina Turner","Pat Benatar"],a:1},
   {q:"WHO RELEASED THE SONG HERE COMES THE RAIN AGAIN?",o:["Annie Lennox","Whitney Houston","Belinda Carlisle","Bonnie Tyler"],a:0}
  ]
 ),

 // 11. BONO / U2
 makePicture(
  "U2 on Unforgettable Fire Tour 09-09-1984.jpg",
  "U2, Unforgettable Fire Tour, 1984 — Michael Richardson, CC BY-SA 4.0.",
  "https://commons.wikimedia.org/wiki/File:U2_on_Unforgettable_Fire_Tour_09-09-1984.jpg",
  [
   {q:"WHICH BAND FEATURES THE FRONTMAN BONO?",o:["Simple Minds","U2","The Police","INXS"],a:1},
   {q:"WHO SANG WITH OR WITHOUT YOU?",o:["Bono","Sting","Morrissey","Phil Collins"],a:0},
   {q:"WHICH BAND RELEASED THE JOSHUA TREE?",o:["The Cure","U2","Duran Duran","The Police"],a:1},
   {q:"WHO IS THE LEAD SINGER OF U2?",o:["The Edge","Bono","Adam Clayton","Larry Mullen Jr."],a:1}
  ]
 ),

 // 12. WHITNEY HOUSTON
 makePicture(
  "Whitney Houston - The Star-Ledger (1987).jpg",
  "Whitney Houston, 1987 — Noah K. Murray / The Star-Ledger; see Commons licensing.",
  "https://commons.wikimedia.org/wiki/File:Whitney_Houston_-_The_Star-Ledger_(1987).jpg",
  [
   {q:"WHO IS THIS POWERHOUSE VOCALIST?",o:["Diana Ross","Gloria Estefan","Whitney Houston","Janet Jackson"],a:2},
   {q:"WHO SANG HOW WILL I KNOW?",o:["Whitney Houston","Madonna","Tina Turner","Sade"],a:0},
   {q:"WHO RELEASED THE HIT GREATEST LOVE OF ALL?",o:["Cyndi Lauper","Whitney Houston","Annie Lennox","Belinda Carlisle"],a:1},
   {q:"WHO SANG I WANNA DANCE WITH SOMEBODY?",o:["Whitney Houston","Janet Jackson","Madonna","Paula Abdul"],a:0}
  ]
 ),

 // 13. STEVIE NICKS
 makePicture(
  "Stevie Nicks (1980 Warner publicity photo).jpg",
  "Stevie Nicks, 1980 — Warner Bros. Records publicity photo; see Commons licensing.",
  "https://commons.wikimedia.org/wiki/File:Stevie_Nicks_(1980_Warner_publicity_photo).jpg",
  [
   {q:"WHO IS THIS FLEETWOOD MAC LEGEND?",o:["Stevie Nicks","Pat Benatar","Belinda Carlisle","Tina Turner"],a:0},
   {q:"WHO SANG EDGE OF SEVENTEEN?",o:["Stevie Nicks","Debbie Harry","Sade","Kim Wilde"],a:0},
   {q:"WHO WAS A MEMBER OF FLEETWOOD MAC?",o:["Annie Lennox","Stevie Nicks","Madonna","Cyndi Lauper"],a:1},
   {q:"WHO RELEASED THE SOLO HIT STAND BACK?",o:["Stevie Nicks","Whitney Houston","Bonnie Tyler","Pat Benatar"],a:0}
  ]
 ),

 // 14. PHIL COLLINS
 makePicture(
  "Phil Collins 1981.jpg",
  "Phil Collins, 1981 — Philippe Roos, CC BY-SA 2.0.",
  "https://commons.wikimedia.org/wiki/File:Phil_Collins_1981.jpg",
  [
   {q:"WHO IS THE GENESIS DRUMMER AND SOLO STAR?",o:["Peter Gabriel","Phil Collins","Sting","Paul Young"],a:1},
   {q:"WHO SANG AGAINST ALL ODDS?",o:["Phil Collins","Peter Gabriel","Lionel Richie","Rod Stewart"],a:0},
   {q:"WHO RELEASED THE ALBUM NO JACKET REQUIRED?",o:["George Michael","Phil Collins","Bryan Adams","Elton John"],a:1},
   {q:"WHO SANG IN THE AIR TONIGHT?",o:["Phil Collins","David Bowie","Bono","Sting"],a:0}
  ]
 ),

 // 15. ROD STEWART
 makePicture(
  "Rod Stewart (1984 Warner publicity photo).jpg",
  "Rod Stewart, 1984 — Warner Bros. Records publicity photo; see Commons licensing.",
  "https://commons.wikimedia.org/wiki/File:Rod_Stewart_(1984_Warner_publicity_photo).jpg",
  [
   {q:"WHO IS THIS 80s ROCK LEGEND?",o:["Rod Stewart","Bryan Adams","Mick Jagger","David Bowie"],a:0},
   {q:"WHO SANG YOUNG TURKS?",o:["Rod Stewart","Phil Collins","Elton John","Billy Ocean"],a:0},
   {q:"WHO HAD A HIT WITH BABY JANE?",o:["Rod Stewart","Lionel Richie","George Michael","Sting"],a:0},
   {q:"WHO RECORDED EVERY BEAT OF MY HEART?",o:["Rod Stewart","Bryan Adams","Peter Gabriel","Bono"],a:0}
  ]
 ),

 // 16. BRYAN ADAMS
 makePicture(
  "Bryan Adams Reckless (1984 A&M publicity photo).jpg",
  "Bryan Adams, Reckless era, 1984 — A&M Records publicity photo; see Commons licensing.",
  "https://commons.wikimedia.org/wiki/File:Bryan_Adams_%22Reckless%22_(1984_A%26M_publicity_photo).jpg",
  [
   {q:"WHO SANG SUMMER OF '69?",o:["Bruce Springsteen","Bryan Adams","John Mellencamp","Don Henley"],a:1},
   {q:"WHO RELEASED THE ALBUM RECKLESS?",o:["Bryan Adams","Rod Stewart","Phil Collins","Bruce Springsteen"],a:0},
   {q:"WHO SANG HEAVEN?",o:["Bryan Adams","Lionel Richie","George Michael","Elton John"],a:0},
   {q:"WHO RECORDED RUN TO YOU?",o:["Bryan Adams","Bon Jovi","Rick Astley","Billy Ocean"],a:0}
  ]
 ),

 // 17. BOB MARLEY
 makePicture(
  "Bob Marley in 1980.jpg",
  "Bob Marley, 1980 — Eddie Mallin, CC BY 2.0.",
  "https://commons.wikimedia.org/wiki/File:Bob_Marley_in_1980.jpg",
  [
   {q:"WHO IS THIS REGGAE LEGEND?",o:["Jimmy Cliff","Bob Marley","Eddy Grant","Billy Ocean"],a:1},
   {q:"WHO SANG COULD YOU BE LOVED?",o:["Bob Marley","Jimmy Cliff","Eddy Grant","Peter Tosh"],a:0},
   {q:"WHICH ARTIST WAS FAMOUS FOR NO WOMAN NO CRY?",o:["Bob Marley","Lionel Richie","Sting","Bono"],a:0},
   {q:"WHO FRONTED THE WAILERS?",o:["Bob Marley","Mick Jagger","Phil Collins","David Bowie"],a:0}
  ]
 ),

 // 18. BRUCE SPRINGSTEEN
 makePicture(
  "Bruce Springsteen at Giants Stadium.jpg",
  "Bruce Springsteen, 1985 — JazzyJoeyD, CC BY-SA 4.0.",
  "https://commons.wikimedia.org/wiki/File:Bruce_Springsteen_at_Giants_Stadium.jpg",
  [
   {q:"WHO IS THE BORN IN THE U.S.A. ROCK LEGEND?",o:["Bruce Springsteen","Tom Petty","Bryan Adams","John Mellencamp"],a:0},
   {q:"WHO SANG DANCING IN THE DARK?",o:["Bruce Springsteen","Billy Joel","Rod Stewart","Bob Dylan"],a:0},
   {q:"WHO WAS KNOWN AS THE BOSS?",o:["Bruce Springsteen","Elton John","David Bowie","Mick Jagger"],a:0},
   {q:"WHO RELEASED THE ALBUM BORN IN THE U.S.A.?",o:["Bruce Springsteen","Bryan Adams","Bon Jovi","Phil Collins"],a:0}
  ]
 ),

 // 19. SADE
 makePicture(
  "Sade 1986.jpg",
  "Sade, 1986 publicity photo — see Commons source page for licensing.",
  "https://commons.wikimedia.org/wiki/File:Sade_1986.jpg",
  [
   {q:"WHO IS THIS SMOOTH OPERATOR?",o:["Anita Baker","Sade","Whitney Houston","Tina Turner"],a:1},
   {q:"WHO SANG THE HIT SMOOTH OPERATOR?",o:["Sade","Madonna","Janet Jackson","Annie Lennox"],a:0},
   {q:"WHO RELEASED THE ALBUM PROMISE?",o:["Sade","Whitney Houston","Tina Turner","Cyndi Lauper"],a:0},
   {q:"WHICH BAND WAS FRONTED BY SADE ADU?",o:["Sade","The Bangles","The Go-Go's","Eurythmics"],a:0}
  ]
 ),

 // 20. JANET JACKSON
 makePicture(
  "Janet Jackson 1986 (A&M Publicity photo).jpg",
  "Janet Jackson, 1986 — A&M Records publicity photo; see Commons licensing.",
  "https://commons.wikimedia.org/wiki/File:Janet_Jackson_1986_(A%26M_Publicity_photo).jpg",
  [
   {q:"WHO IS THIS RHYTHM NATION SUPERSTAR?",o:["Madonna","Paula Abdul","Janet Jackson","Whitney Houston"],a:2},
   {q:"WHO SANG WHEN I THINK OF YOU?",o:["Janet Jackson","Madonna","Sade","Tina Turner"],a:0},
   {q:"WHO RELEASED THE ALBUM CONTROL?",o:["Whitney Houston","Janet Jackson","Cyndi Lauper","Belinda Carlisle"],a:1},
   {q:"WHO SANG NASTY?",o:["Janet Jackson","Paula Abdul","Madonna","Kim Wilde"],a:0}
  ]
 ),

 // =========================================
 // 20 NEW ARTISTS AND GROUPS
 // =========================================

 // 21. QUEEN
 makePicture(
  "Queen (1985 Live Aid publicity photo).png",
  "Queen, 1985 Live Aid publicity photo — David Bailey / Capitol Records; see Commons licensing.",
  "https://commons.wikimedia.org/wiki/File:Queen_(1985_Live_Aid_publicity_photo).png",
  [
   {q:"WHICH BAND RECORDED RADIO GA GA?",o:["Queen","The Police","U2","Duran Duran"],a:0},
   {q:"WHO SANG I WANT TO BREAK FREE?",o:["Queen","ABBA","Toto","The Cars"],a:0},
   {q:"WHICH BAND RELEASED THE ALBUM THE WORKS?",o:["Queen","Bon Jovi","Europe","The Cure"],a:0},
   {q:"WHO RECORDED A KIND OF MAGIC?",o:["Queen","U2","Duran Duran","The Police"],a:0}
  ]
 ),

 // 22. ABBA
 makePicture(
  "ABBA Rotterdam 1979.jpg",
  "ABBA, Rotterdam, 1979 — Fernando Pereira / Anefo, Dutch National Archives; see Commons licensing.",
  "https://commons.wikimedia.org/wiki/File:ABBA_Rotterdam_1979.jpg",
  [
   {q:"WHICH GROUP SANG SUPER TROUPER?",o:["ABBA","Boney M.","The Bee Gees","Blondie"],a:0},
   {q:"WHO RECORDED THE WINNER TAKES IT ALL?",o:["ABBA","Fleetwood Mac","The Carpenters","Blondie"],a:0},
   {q:"WHICH SWEDISH GROUP HAD A HIT WITH DANCING QUEEN?",o:["ABBA","Roxette","Ace of Base","Europe"],a:0},
   {q:"WHO RELEASED THE ALBUM VOYAGE?",o:["ABBA","Queen","Toto","The Police"],a:0}
  ]
 ),

 // 23. A-HA
 makePicture(
  "A-ha 1985 Press Photo.jpg",
  "a-ha, 1985 press photo — Robert Erdmann / Warner Bros. Records; see Commons licensing.",
  "https://commons.wikimedia.org/wiki/File:A-ha_1985_Press_Photo.jpg",
  [
   {q:"WHICH GROUP SANG TAKE ON ME?",o:["a-ha","Duran Duran","Tears for Fears","The Human League"],a:0},
   {q:"WHO RECORDED THE SUN ALWAYS SHINES ON T.V.?",o:["a-ha","Pet Shop Boys","Simple Minds","Spandau Ballet"],a:0},
   {q:"WHICH NORWEGIAN BAND RELEASED HUNTING HIGH AND LOW?",o:["a-ha","ABBA","Roxette","Modern Talking"],a:0},
   {q:"WHO SANG THE SONG THE LIVING DAYLIGHTS?",o:["a-ha","Queen","The Police","Toto"],a:0}
  ]
 ),

 // 24. TOTO
 makePicture(
  "Toto1988.jpg",
  "Toto, 1988 — Michael Erik, CC BY 4.0.",
  "https://commons.wikimedia.org/wiki/File:Toto1988.jpg",
  [
   {q:"WHICH BAND SANG AFRICA?",o:["Toto","The Police","Queen","Journey"],a:0},
   {q:"WHO RECORDED ROSANNA?",o:["Toto","Chicago","Foreigner","REO Speedwagon"],a:0},
   {q:"WHICH BAND RELEASED THE ALBUM TOTO IV?",o:["Toto","ABBA","Queen","Duran Duran"],a:0},
   {q:"WHO SANG HOLD THE LINE?",o:["Toto","The Cars","The Police","Dire Straits"],a:0}
  ]
 ),

 // 25. THE POLICE
 makePicture(
  "The Police 1983.jpg",
  "The Police — Commons image file; check the linked file page for attribution and licensing.",
  "https://commons.wikimedia.org/wiki/File:The_Police_1983.jpg",
  [
   {q:"WHICH BAND SANG EVERY BREATH YOU TAKE?",o:["The Police","U2","Queen","Duran Duran"],a:0},
   {q:"WHO RECORDED EVERY LITTLE THING SHE DOES IS MAGIC?",o:["The Police","Toto","ABBA","a-ha"],a:0},
   {q:"WHICH BAND RELEASED THE ALBUM SYNCHRONICITY?",o:["The Police","Queen","The Cure","Bon Jovi"],a:0},
   {q:"WHO SANG ROXANNE?",o:["The Police","Duran Duran","U2","Tears for Fears"],a:0}
  ]
 ),

 // 26. DURAN DURAN
 makePicture(
  "Duran Duran 1983.jpg",
  "Duran Duran, circa 1983 — Brian Aris / Capitol Records; see Commons licensing.",
  "https://commons.wikimedia.org/wiki/File:Duran_Duran_1983.jpg",
  [
   {q:"WHICH BAND SANG HUNGRY LIKE THE WOLF?",o:["Duran Duran","Spandau Ballet","The Police","a-ha"],a:0},
   {q:"WHO RECORDED THE REFLEX?",o:["Duran Duran","Queen","Toto","U2"],a:0},
   {q:"WHICH BAND RELEASED RIO?",o:["Duran Duran","The Cure","ABBA","Bon Jovi"],a:0},
   {q:"WHO SANG ORDINARY WORLD?",o:["Duran Duran","The Police","a-ha","Modern Talking"],a:0}
  ]
 ),

 // 27. BONNIE TYLER
 makePicture(
  "Bonnie Tyler.jpg",
  "Bonnie Tyler — Wikimedia Commons; see source page for licensing.",
  "https://commons.wikimedia.org/wiki/File:Bonnie_Tyler.jpg",
  [
   {q:"WHO SANG TOTAL ECLIPSE OF THE HEART?",o:["Bonnie Tyler","Pat Benatar","Tina Turner","Belinda Carlisle"],a:0},
   {q:"WHO RECORDED HOLDING OUT FOR A HERO?",o:["Bonnie Tyler","Cyndi Lauper","Madonna","Kim Wilde"],a:0},
   {q:"WHICH SINGER RELEASED THE ALBUM FASTER THAN THE SPEED OF NIGHT?",o:["Bonnie Tyler","Stevie Nicks","Sade","Whitney Houston"],a:0},
   {q:"WHO HAD A DISTINCTIVE RASPY VOICE AND A HIT WITH IT'S A HEARTACHE?",o:["Bonnie Tyler","Tina Turner","Annie Lennox","Debbie Harry"],a:0}
  ]
 ),

 // 28. MODERN TALKING
 makePicture(
  "Modern Talking (1985-87 RCA Records press photo).jpg",
  "Modern Talking, 1985–1987 — RCA Records publicity photo; see Commons licensing.",
  "https://commons.wikimedia.org/wiki/File:Modern_Talking_(1985-87_RCA_Records_press_photo).jpg",
  [
   {q:"WHICH DUO SANG YOU'RE MY HEART, YOU'RE MY SOUL?",o:["Modern Talking","Wham!","Pet Shop Boys","Erasure"],a:0},
   {q:"WHO RECORDED CHERI CHERI LADY?",o:["Modern Talking","a-ha","Duran Duran","Tears for Fears"],a:0},
   {q:"WHICH GERMAN DUO FEATURED THOMAS ANDERS AND DIETER BOHLEN?",o:["Modern Talking","Milli Vanilli","Kraftwerk","Bad Boys Blue"],a:0},
   {q:"WHO SANG BROTHER LOUIE?",o:["Modern Talking","Wham!","Erasure","Pet Shop Boys"],a:0}
  ]
 ),

 // 29. PRINCE
 makePicture(
  "Prince (1984 Purple Rain promotional photo).jpg",
  "Prince, 1984 Purple Rain promotional photo — Warner Bros. Pictures; see Commons licensing.",
  "https://commons.wikimedia.org/wiki/File:Prince_(1984_Purple_Rain_promotional_photo).jpg",
  [
   {q:"WHO SANG PURPLE RAIN?",o:["Prince","Michael Jackson","Lionel Richie","George Michael"],a:0},
   {q:"WHO RELEASED THE ALBUM 1999?",o:["Prince","Madonna","David Bowie","Elton John"],a:0},
   {q:"WHO HAD A HIT WITH WHEN DOVES CRY?",o:["Prince","Rick Astley","Billy Ocean","Phil Collins"],a:0},
   {q:"WHO STARRED IN THE FILM PURPLE RAIN?",o:["Prince","Freddie Mercury","Bruce Springsteen","Bono"],a:0}
  ]
 ),

 // 30. ELTON JOHN
 makePicture(
  "Elton-John-1982-cropped.jpg",
  "Elton John, 1982 — Reagan White House Photographs, public domain.",
  "https://commons.wikimedia.org/wiki/File:Elton-John-1982-cropped.jpg",
  [
   {q:"WHO SANG I'M STILL STANDING?",o:["Elton John","Billy Joel","Rod Stewart","Phil Collins"],a:0},
   {q:"WHO RECORDED I GUESS THAT'S WHY THEY CALL IT THE BLUES?",o:["Elton John","George Michael","Lionel Richie","Bryan Adams"],a:0},
   {q:"WHO IS FAMOUS FOR THE SONG NIKITA?",o:["Elton John","David Bowie","Freddie Mercury","Sting"],a:0},
   {q:"WHO RELEASED THE ALBUM TOO LOW FOR ZERO?",o:["Elton John","Prince","Rod Stewart","Bruce Springsteen"],a:0}
  ]
 ),

 // 31. BOY GEORGE
 makePicture(
  "Culture Club 1983.jpg",
  "Culture Club, circa 1983 — Mark Lebon / Epic Records; see Commons licensing.",
  "https://commons.wikimedia.org/wiki/File:Culture_Club_1983.jpg",
  [
   {q:"WHO WAS THE LEAD SINGER OF CULTURE CLUB?",o:["Boy George","George Michael","Simon Le Bon","Bono"],a:0},
   {q:"WHO SANG KARMA CHAMELEON?",o:["Boy George","Prince","Rick Astley","Sting"],a:0},
   {q:"WHICH SINGER FRONTED CULTURE CLUB?",o:["Boy George","Morrissey","Robert Smith","Phil Collins"],a:0},
   {q:"WHO RECORDED DO YOU REALLY WANT TO HURT ME?",o:["Boy George","David Bowie","Elton John","George Michael"],a:0}
  ]
 ),

 // 32. DEBBIE HARRY
 makePicture(
  "Debbie Harry.png",
  "Debbie Harry, 1982 — Chrysalis Records publicity photo; see Commons licensing.",
  "https://commons.wikimedia.org/wiki/File:Debbie_Harry.png",
  [
   {q:"WHO WAS THE LEAD SINGER OF BLONDIE?",o:["Debbie Harry","Annie Lennox","Cyndi Lauper","Stevie Nicks"],a:0},
   {q:"WHO SANG CALL ME?",o:["Debbie Harry / Blondie","Madonna","Kim Wilde","Pat Benatar"],a:0},
   {q:"WHO RECORDED THE TIDE IS HIGH WITH BLONDIE?",o:["Debbie Harry","Tina Turner","Whitney Houston","Sade"],a:0},
   {q:"WHICH SINGER WAS THE FRONTWOMAN OF BLONDIE?",o:["Debbie Harry","Belinda Carlisle","Bonnie Tyler","Janet Jackson"],a:0}
  ]
 ),

 // 33. PAT BENATAR
 makePicture(
  "Pat Benatar.png",
  "Pat Benatar, 1981 — Chrysalis Records; see Commons licensing.",
  "https://commons.wikimedia.org/wiki/File:Pat_Benatar.png",
  [
   {q:"WHO SANG LOVE IS A BATTLEFIELD?",o:["Pat Benatar","Bonnie Tyler","Tina Turner","Cyndi Lauper"],a:0},
   {q:"WHO RECORDED HIT ME WITH YOUR BEST SHOT?",o:["Pat Benatar","Madonna","Kim Wilde","Belinda Carlisle"],a:0},
   {q:"WHICH SINGER RELEASED THE ALBUM CRIMES OF PASSION?",o:["Pat Benatar","Stevie Nicks","Sade","Whitney Houston"],a:0},
   {q:"WHO SANG WE BELONG?",o:["Pat Benatar","Annie Lennox","Debbie Harry","Janet Jackson"],a:0}
  ]
 ),

 // 34. KIM WILDE
 makePicture(
  "Kim Wilde - 2026220 183820 2026-08-08 Die 80er live - Sven - 5DS R - 0160 - 5DSR7119.jpg",
  "Kim Wilde — Sven Mandel, Wikimedia Commons; see source page for CC BY-SA 4.0 details.",
  "https://commons.wikimedia.org/wiki/File:Kim_Wilde_-_2026220_183820_2026-08-08_Die_80er_live_-_Sven_-_5DS_R_-_0160_-_5DSR7119.jpg",
  [
   {q:"WHO SANG KIDS IN AMERICA?",o:["Kim Wilde","Cyndi Lauper","Belinda Carlisle","Pat Benatar"],a:0},
   {q:"WHO RECORDED YOU KEEP ME HANGIN' ON?",o:["Kim Wilde","Madonna","Tina Turner","Bonnie Tyler"],a:0},
   {q:"WHICH SINGER HAD A HIT WITH CAMBODIA?",o:["Kim Wilde","Sade","Annie Lennox","Whitney Houston"],a:0},
   {q:"WHO RELEASED THE SONG CHEQUERED LOVE?",o:["Kim Wilde","Debbie Harry","Janet Jackson","Belinda Carlisle"],a:0}
  ]
 ),

 // 35. BELINDA CARLISLE
 makePicture(
  "Belinda Carlisle 1987 photo.jpg",
  "Belinda Carlisle, 1987 — MCA Records publicity photo; see Commons licensing.",
  "https://commons.wikimedia.org/wiki/File:Belinda_Carlisle_1987_photo.jpg",
  [
   {q:"WHO SANG HEAVEN IS A PLACE ON EARTH?",o:["Belinda Carlisle","Madonna","Cyndi Lauper","Kim Wilde"],a:0},
   {q:"WHO WAS THE LEAD SINGER OF THE GO-GO'S?",o:["Belinda Carlisle","Stevie Nicks","Debbie Harry","Pat Benatar"],a:0},
   {q:"WHO RECORDED CIRCLE IN THE SAND?",o:["Belinda Carlisle","Whitney Houston","Bonnie Tyler","Sade"],a:0},
   {q:"WHO RELEASED THE ALBUM HEAVEN ON EARTH?",o:["Belinda Carlisle","Tina Turner","Janet Jackson","Annie Lennox"],a:0}
  ]
 ),

 // 36. RICK ASTLEY
 makePicture(
  "Rick Astley.jpg",
  "Rick Astley — Wikimedia Commons; see source page for CC BY-SA 2.0 details.",
  "https://commons.wikimedia.org/wiki/File:Rick_Astley.jpg",
  [
   {q:"WHO SANG NEVER GONNA GIVE YOU UP?",o:["Rick Astley","Jason Donovan","George Michael","Billy Ocean"],a:0},
   {q:"WHO HAD A HIT WITH TOGETHER FOREVER?",o:["Rick Astley","Phil Collins","Lionel Richie","Bryan Adams"],a:0},
   {q:"WHO RELEASED THE ALBUM WHENEVER YOU NEED SOMEBODY?",o:["Rick Astley","Boy George","Elton John","Prince"],a:0},
   {q:"WHICH SINGER BECAME FAMOUS FOR NEVER GONNA GIVE YOU UP?",o:["Rick Astley","Sting","Bono","David Bowie"],a:0}
  ]
 ),

 // 37. BILLY OCEAN
 makePicture(
  "BillyOcean.jpg",
  "Billy Ocean, 1988 — Ronzoni; see Commons source page for licensing.",
  "https://commons.wikimedia.org/wiki/File:BillyOcean.jpg",
  [
   {q:"WHO SANG CARIBBEAN QUEEN?",o:["Billy Ocean","Lionel Richie","Eddy Grant","Phil Collins"],a:0},
   {q:"WHO RECORDED GET OUTTA MY DREAMS, GET INTO MY CAR?",o:["Billy Ocean","Rick Astley","George Michael","Rod Stewart"],a:0},
   {q:"WHICH SINGER HAD A HIT WITH LOVERBOY?",o:["Billy Ocean","Prince","Elton John","Bryan Adams"],a:0},
   {q:"WHO RELEASED THE ALBUM SUDDENLY?",o:["Billy Ocean","Toto","Queen","Modern Talking"],a:0}
  ]
 ),

 // 38. PETER GABRIEL
 makePicture(
  "Peter Gabriel 19800906.jpg",
  "Peter Gabriel, 1980 — Wikimedia Commons; see source page for licensing.",
  "https://commons.wikimedia.org/wiki/File:Peter_Gabriel_19800906.jpg",
  [
   {q:"WHO SANG SLEDGEHAMMER?",o:["Peter Gabriel","Phil Collins","Sting","Bono"],a:0},
   {q:"WHO RELEASED THE ALBUM SO?",o:["Peter Gabriel","David Bowie","Elton John","Rod Stewart"],a:0},
   {q:"WHO RECORDED THE SONG IN YOUR EYES?",o:["Peter Gabriel","George Michael","Lionel Richie","Bryan Adams"],a:0},
   {q:"WHO WAS THE ORIGINAL LEAD SINGER OF GENESIS?",o:["Peter Gabriel","Phil Collins","Sting","Freddie Mercury"],a:0}
  ]
 ),

 // 39. ROBERT SMITH
 makePicture(
  "Robertsmith.jpg",
  "Robert Smith of The Cure — Wikimedia Commons; see source page for licensing.",
  "https://commons.wikimedia.org/wiki/File:Robertsmith.jpg",
  [
   {q:"WHO WAS THE LEAD SINGER OF THE CURE?",o:["Robert Smith","Bono","Sting","Morrissey"],a:0},
   {q:"WHO SANG JUST LIKE HEAVEN?",o:["Robert Smith / The Cure","Duran Duran","U2","The Police"],a:0},
   {q:"WHO RECORDED FRIDAY I'M IN LOVE?",o:["The Cure","a-ha","Queen","Toto"],a:0},
   {q:"WHICH SINGER WAS FAMOUS FOR HIS DARK HAIR AND RED LIPSTICK?",o:["Robert Smith","Boy George","David Bowie","Freddie Mercury"],a:0}
  ]
 ),

 // 40. AXL ROSE
 makePicture(
  "AxlRose.jpg",
  "Axl Rose — BertieBasset, Wikimedia Commons; see source page for public-domain details.",
  "https://commons.wikimedia.org/wiki/File:AxlRose.jpg",
  [
   {q:"WHO WAS THE LEAD SINGER OF GUNS N' ROSES?",o:["Axl Rose","Jon Bon Jovi","Bret Michaels","Joey Tempest"],a:0},
   {q:"WHO SANG SWEET CHILD O' MINE?",o:["Axl Rose / Guns N' Roses","Bon Jovi","Def Leppard","Poison"],a:0},
   {q:"WHO RELEASED THE ALBUM APPETITE FOR DESTRUCTION WITH GUNS N' ROSES?",o:["Axl Rose","Bruce Springsteen","Bryan Adams","David Bowie"],a:0},
   {q:"WHICH ROCK FRONTMAN WAS KNOWN FOR THE SONG WELCOME TO THE JUNGLE?",o:["Axl Rose","Freddie Mercury","Bono","Sting"],a:0}
  ]
 )

];

window.__BAKGAT_PICTURES = questions80sPictures;
