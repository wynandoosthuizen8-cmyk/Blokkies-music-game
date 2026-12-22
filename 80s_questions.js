// BAKGAT VIBES — 1980s music trivia question bank
// Schema: { q: question, o: [four options], a: zero-based correct answer index }
// 200 unique question prompts. Review the bank before publishing it to the live game.
const questions80s = [
  {
    "q": "Which artist released the 1980s song ‘Billie Jean’?",
    "o": ["Genesis", "U2", "Lionel Richie", "Michael Jackson"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘Beat It’?",
    "o": ["Michael Jackson", "The Police", "Heart", "Queen and David Bowie"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Thriller’?",
    "o": ["Janet Jackson", "Roxette", "Michael Jackson", "Foreigner"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Like a Virgin’?",
    "o": ["Duran Duran", "Joy Division", "Madonna", "Iron Maiden"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Material Girl’?",
    "o": ["Jennifer Rush", "Madonna", "Pet Shop Boys", "Bon Jovi"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘Into the Groove’?",
    "o": ["Dexys Midnight Runners", "Prince and the Revolution", "Jennifer Rush", "Madonna"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘Papa Don't Preach’?",
    "o": ["Madonna", "AC/DC", "John Farnham", "Journey"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Livin' on a Prayer’?",
    "o": ["Bon Jovi", "Hall & Oates", "Depeche Mode", "Pink Floyd"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘You Give Love a Bad Name’?",
    "o": ["Mr. Mister", "Pat Benatar", "Bon Jovi", "The Specials"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Wanted Dead or Alive’?",
    "o": ["The Human League", "Janet Jackson", "Bon Jovi", "John Farnham"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Every Breath You Take’?",
    "o": ["The Police", "Def Leppard", "Jennifer Rush", "The Cure"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Don't Stand So Close to Me’?",
    "o": ["The Police", "Madness", "Mötley Crüe", "Dexys Midnight Runners"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Africa’?",
    "o": ["Mr. Mister", "Van Halen", "Donald Fagen", "Toto"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘Rosanna’?",
    "o": ["The J. Geils Band", "Toto", "Yes", "The Clash"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘I Wanna Know What Love Is’?",
    "o": ["George Michael", "Yes", "Pet Shop Boys", "Foreigner"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘Waiting for a Girl Like You’?",
    "o": ["Hall & Oates", "Michael Jackson", "Mötley Crüe", "Foreigner"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘Take On Me’?",
    "o": ["John Farnham", "a-ha", "The Smiths", "A Flock of Seagulls"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘The Sun Always Shines on T.V.’?",
    "o": ["a-ha", "Queen", "Phil Collins", "Men at Work"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Sweet Dreams (Are Made of This)’?",
    "o": ["Cyndi Lauper", "Heart", "Eurythmics", "Scritti Politti"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Here Comes the Rain Again’?",
    "o": ["Duran Duran", "Hall & Oates", "Kim Carnes", "Eurythmics"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘Girls Just Want to Have Fun’?",
    "o": ["a-ha", "Olivia Newton-John and Electric Light Orchestra", "Cyndi Lauper", "Guns N' Roses"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Time After Time’?",
    "o": ["Cyndi Lauper", "Soft Cell", "Eurythmics", "Split Enz"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘True Colors’?",
    "o": ["Cyndi Lauper", "Donald Fagen", "Lionel Richie", "Whitney Houston"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Wake Me Up Before You Go-Go’?",
    "o": ["Jennifer Rush", "Journey", "Wham!", "Bronski Beat"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Careless Whisper’?",
    "o": ["George Michael", "Michael Jackson", "Midnight Oil", "Pet Shop Boys"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Faith’?",
    "o": ["Ratt", "George Michael", "Guns N' Roses", "Roxette"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘The Final Countdown’?",
    "o": ["Europe", "The Specials", "George Michael", "U2"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Carrie’?",
    "o": ["Poison", "George Michael", "Europe", "Midnight Oil"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Jump’?",
    "o": ["Van Halen", "Dire Straits", "Iron Maiden", "ABC"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Panama’?",
    "o": ["Heaven 17", "Depeche Mode", "Van Halen", "Bryan Adams"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Another One Bites the Dust’?",
    "o": ["Quiet Riot", "Soft Cell", "Queen", "Toto"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Under Pressure’?",
    "o": ["Queen and David Bowie", "Heaven 17", "Eurythmics", "Scritti Politti"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Radio Ga Ga’?",
    "o": ["Queen", "Madness", "Olivia Newton-John and Electric Light Orchestra", "George Michael"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘I Want to Break Free’?",
    "o": ["Queen", "Dead or Alive", "Paul Simon", "The Police"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Don't You (Forget About Me)’?",
    "o": ["Pat Benatar", "Simple Minds", "The Clash", "Talking Heads"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘Alive and Kicking’?",
    "o": ["Pet Shop Boys", "Simple Minds", "Bronski Beat", "Eurythmics"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘With or Without You’?",
    "o": ["Culture Club", "U2", "Crowded House", "Quiet Riot"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘I Still Haven't Found What I'm Looking For’?",
    "o": ["The Specials", "The Police", "U2", "Guns N' Roses"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Where the Streets Have No Name’?",
    "o": ["George Michael", "Don Henley", "U2", "Olivia Newton-John and Electric Light Orchestra"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Every Little Thing She Does Is Magic’?",
    "o": ["Fleetwood Mac", "U2", "The Police", "Pet Shop Boys"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘The Power of Love’?",
    "o": ["Wham!", "Jennifer Rush", "a-ha", "Don Henley"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘You're the Voice’?",
    "o": ["Soft Cell", "Donna Summer", "Pat Benatar", "John Farnham"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘Broken Wings’?",
    "o": ["Mr. Mister", "Whitney Houston", "Donna Summer", "Bruce Springsteen"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Kyrie’?",
    "o": ["Mr. Mister", "Queen and David Bowie", "Kim Carnes", "Cyndi Lauper"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Don't Dream It's Over’?",
    "o": ["Cyndi Lauper", "Crowded House", "Split Enz", "Iron Maiden"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘Something So Strong’?",
    "o": ["Crowded House", "Cyndi Lauper", "Blondie", "Whitney Houston"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Down Under’?",
    "o": ["John Farnham", "Rick Astley", "Men at Work", "Yes"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Who Can It Be Now?’?",
    "o": ["Heart", "The Police", "Poison", "Men at Work"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘Jessie's Girl’?",
    "o": ["Jennifer Rush", "Rick Springfield", "Donna Summer", "The J. Geils Band"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘Bette Davis Eyes’?",
    "o": ["Phil Collins", "Crowded House", "Kim Carnes", "Cyndi Lauper"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Physical’?",
    "o": ["Van Halen", "The Human League", "Soft Cell", "Olivia Newton-John"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘Xanadu’?",
    "o": ["Rick Astley", "Olivia Newton-John and Electric Light Orchestra", "Talking Heads", "Queen and David Bowie"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘I'm Still Standing’?",
    "o": ["Elton John", "Roxette", "Whitney Houston", "Talking Heads"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘I Guess That's Why They Call It the Blues’?",
    "o": ["Peter Gabriel", "Ratt", "Simple Minds", "Elton John"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘Never Gonna Give You Up’?",
    "o": ["Soft Cell", "Rick Astley", "Kim Carnes", "a-ha"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘Together Forever’?",
    "o": ["Rick Astley", "Dead or Alive", "Talking Heads", "Eurythmics"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘The Look’?",
    "o": ["Roxette", "Paul Simon", "John Farnham", "INXS"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Listen to Your Heart’?",
    "o": ["a-ha", "Van Halen", "U2", "Roxette"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘It Must Have Been Love’?",
    "o": ["Mr. Mister", "Iron Maiden", "Roxette", "Simple Minds"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘The Best’?",
    "o": ["Bonnie Tyler", "Roxette", "Pink Floyd", "Michael Jackson"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Total Eclipse of the Heart’?",
    "o": ["Madness", "Sting", "Ratt", "Bonnie Tyler"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘Holding Out for a Hero’?",
    "o": ["The Smiths", "Chaka Khan", "The Specials", "Bonnie Tyler"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘What's Love Got to Do with It’?",
    "o": ["Tina Turner", "The Specials", "Depeche Mode", "Fleetwood Mac"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Private Dancer’?",
    "o": ["Tina Turner", "Frankie Goes to Hollywood", "Pet Shop Boys", "Metallica"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘We Don't Need Another Hero’?",
    "o": ["Tina Turner", "Diana Ross and Lionel Richie", "Blondie", "Peter Gabriel"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Karma Chameleon’?",
    "o": ["Men at Work", "Culture Club", "Dexys Midnight Runners", "Elton John"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘Do You Really Want to Hurt Me’?",
    "o": ["Mötley Crüe", "Iron Maiden", "Blondie", "Culture Club"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘It's a Miracle’?",
    "o": ["Split Enz", "Scritti Politti", "Culture Club", "Diana Ross and Lionel Richie"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Tainted Love’?",
    "o": ["Men at Work", "Echo & the Bunnymen", "Metallica", "Soft Cell"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘Don't You Want Me’?",
    "o": ["The Human League", "Olivia Newton-John and Electric Light Orchestra", "Queen", "Genesis"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Fascination’?",
    "o": ["Mr. Mister", "Foreigner", "Bryan Adams", "The Human League"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘West End Girls’?",
    "o": ["Pet Shop Boys", "Yes", "Don Henley", "Peter Gabriel"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘It's a Sin’?",
    "o": ["Jennifer Rush", "Pet Shop Boys", "Queen and David Bowie", "A Flock of Seagulls"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘Always on My Mind’?",
    "o": ["Pet Shop Boys", "Tears for Fears", "U2", "Donna Summer"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Relax’?",
    "o": ["Huey Lewis and the News", "Mötley Crüe", "Frankie Goes to Hollywood", "Quiet Riot"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Two Tribes’?",
    "o": ["Huey Lewis and the News", "Frankie Goes to Hollywood", "Queen", "Talking Heads"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘Blue Monday’?",
    "o": ["Kim Carnes", "New Order", "Olivia Newton-John", "Elton John"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘Bizarre Love Triangle’?",
    "o": ["Bon Jovi", "Olivia Newton-John and Electric Light Orchestra", "New Order", "Bonnie Tyler"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Love Will Tear Us Apart’?",
    "o": ["The Specials", "Joy Division", "New Order", "Janet Jackson"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘Our House’?",
    "o": ["Madness", "Van Halen", "Depeche Mode", "New Order"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘House of Fun’?",
    "o": ["Madness", "Midnight Oil", "Don Henley", "Jennifer Rush"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Baggy Trousers’?",
    "o": ["Madness", "Donna Summer", "ABC", "Poison"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Ghost Town’?",
    "o": ["The Clash", "The Specials", "Huey Lewis and the News", "Heaven 17"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘The Tide Is High’?",
    "o": ["Blondie", "Paul Simon", "Rick Springfield", "U2"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Call Me’?",
    "o": ["Kim Carnes", "Rick Springfield", "Split Enz", "Blondie"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘Rapture’?",
    "o": ["Talking Heads", "Blondie", "Janet Jackson", "Peter Gabriel"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘You Spin Me Round (Like a Record)’?",
    "o": ["Dead or Alive", "Rick Astley", "George Michael", "Quiet Riot"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘I Ran (So Far Away)’?",
    "o": ["Fleetwood Mac", "Queen and David Bowie", "A Flock of Seagulls", "Dire Straits"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Come On Eileen’?",
    "o": ["Dexys Midnight Runners", "Mr. Mister", "INXS", "Paul Simon"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Centerfold’?",
    "o": ["Blondie", "Pat Benatar", "Queen and David Bowie", "The J. Geils Band"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘Maneater’?",
    "o": ["Peter Gabriel", "Poison", "Def Leppard", "Hall & Oates"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘Private Eyes’?",
    "o": ["Bronski Beat", "Hall & Oates", "Pink Floyd", "Split Enz"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘Kiss on My List’?",
    "o": ["Simple Minds", "Hall & Oates", "Eurythmics", "The Specials"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘The Boys of Summer’?",
    "o": ["Echo & the Bunnymen", "Don Henley", "Diana Ross and Lionel Richie", "Kim Carnes"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s song ‘All Night Long (All Night)’?",
    "o": ["Tina Turner", "ABC", "Lionel Richie", "Journey"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Hello’?",
    "o": ["Lionel Richie", "Whitney Houston", "Tina Turner", "Mr. Mister"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Dancing on the Ceiling’?",
    "o": ["Iron Maiden", "Pat Benatar", "Lionel Richie", "Mr. Mister"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Endless Love’?",
    "o": ["Diana Ross and Lionel Richie", "Peter Gabriel", "Echo & the Bunnymen", "Whitney Houston"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s song ‘Love Is a Battlefield’?",
    "o": ["Cyndi Lauper", "Queen and David Bowie", "Donna Summer", "Pat Benatar"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s song ‘She Works Hard for the Money’?",
    "o": ["Blondie", "Lionel Richie", "Donna Summer", "Tina Turner"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘I Feel for You’?",
    "o": ["Pink Floyd", "Kim Carnes", "Chaka Khan", "Bryan Adams"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s song ‘Ain't Nobody’?",
    "o": ["Bon Jovi", "Chaka Khan", "The Cure", "Don Henley"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Thriller’?",
    "o": ["Bruce Springsteen", "Michael Jackson", "John Farnham", "Iron Maiden"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Bad’?",
    "o": ["Frankie Goes to Hollywood", "Dexys Midnight Runners", "Pink Floyd", "Michael Jackson"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘Scary Monsters (and Super Creeps)’?",
    "o": ["David Bowie", "A Flock of Seagulls", "Michael Jackson", "Whitney Houston"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s album ‘Like a Virgin’?",
    "o": ["Madonna", "The J. Geils Band", "Olivia Newton-John and Electric Light Orchestra", "Wham!"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s album ‘True Blue’?",
    "o": ["Fleetwood Mac", "Madonna", "Europe", "Michael Jackson"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Who's That Girl’?",
    "o": ["Rick Astley", "Madonna", "The J. Geils Band", "Dexys Midnight Runners"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Purple Rain’?",
    "o": ["Donna Summer", "Echo & the Bunnymen", "Don Henley", "Prince and the Revolution"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘1999’?",
    "o": ["Foreigner", "Kim Carnes", "Tears for Fears", "Prince"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘Sign o' the Times’?",
    "o": ["Pink Floyd", "Prince", "Yes", "Cyndi Lauper"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Parade’?",
    "o": ["U2", "Ratt", "Europe", "Prince and the Revolution"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘Born in the U.S.A.’?",
    "o": ["Bruce Springsteen", "Simple Minds", "The Police", "U2"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s album ‘The River’?",
    "o": ["Phil Collins", "Bruce Springsteen", "Mötley Crüe", "Michael Jackson"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Tunnel of Love’?",
    "o": ["ABC", "Bruce Springsteen", "Mötley Crüe", "Prince"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Brothers in Arms’?",
    "o": ["Pat Benatar", "Pink Floyd", "Europe", "Dire Straits"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘Making Movies’?",
    "o": ["Diana Ross and Lionel Richie", "Prince and the Revolution", "Europe", "Dire Straits"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘Love over Gold’?",
    "o": ["Rick Astley", "Donna Summer", "Dire Straits", "Bruce Springsteen"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Synchronicity’?",
    "o": ["Pet Shop Boys", "The Police", "Yes", "Hall & Oates"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Ghost in the Machine’?",
    "o": ["Tina Turner", "Olivia Newton-John and Electric Light Orchestra", "The Police", "Pink Floyd"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Zenyatta Mondatta’?",
    "o": ["Blondie", "Dire Straits", "The Police", "Eurythmics"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Toto IV’?",
    "o": ["Toto", "Poison", "Duran Duran", "The J. Geils Band"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s album ‘Isolation’?",
    "o": ["Toto", "Chaka Khan", "Heart", "A Flock of Seagulls"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s album ‘90125’?",
    "o": ["John Farnham", "Yes", "Sting", "Dead or Alive"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Big Generator’?",
    "o": ["Whitney Houston", "Yes", "Eurythmics", "Phil Collins"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Hysteria’?",
    "o": ["Def Leppard", "Heart", "Prince and the Revolution", "Wham!"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s album ‘Pyromania’?",
    "o": ["Def Leppard", "Olivia Newton-John", "New Order", "U2"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s album ‘Slippery When Wet’?",
    "o": ["Chaka Khan", "Jennifer Rush", "Midnight Oil", "Bon Jovi"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘New Jersey’?",
    "o": ["Yes", "Bon Jovi", "Rick Springfield", "Cyndi Lauper"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘7800° Fahrenheit’?",
    "o": ["Pat Benatar", "Paul Simon", "Quiet Riot", "Bon Jovi"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘The Joshua Tree’?",
    "o": ["Iron Maiden", "U2", "Kim Carnes", "Scritti Politti"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘War’?",
    "o": ["Cyndi Lauper", "Jennifer Rush", "U2", "The Human League"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘The Unforgettable Fire’?",
    "o": ["Madonna", "INXS", "U2", "Simple Minds"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Rattle and Hum’?",
    "o": ["U2", "Michael Jackson", "Chaka Khan", "Peter Gabriel"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s album ‘Appetite for Destruction’?",
    "o": ["Diana Ross and Lionel Richie", "George Michael", "Guns N' Roses", "U2"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘G N' R Lies’?",
    "o": ["Rick Springfield", "Simple Minds", "Donna Summer", "Guns N' Roses"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘Master of Puppets’?",
    "o": ["Bryan Adams", "Donna Summer", "Metallica", "George Michael"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘...And Justice for All’?",
    "o": ["Genesis", "Metallica", "Mötley Crüe", "Donna Summer"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Ride the Lightning’?",
    "o": ["Metallica", "Don Henley", "Eurythmics", "The Clash"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s album ‘Back in Black’?",
    "o": ["Soft Cell", "U2", "Men at Work", "AC/DC"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘For Those About to Rock We Salute You’?",
    "o": ["Cyndi Lauper", "Iron Maiden", "Heart", "AC/DC"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘Tug of War’?",
    "o": ["Heaven 17", "Paul McCartney", "Hall & Oates", "Genesis"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘The Number of the Beast’?",
    "o": ["Dexys Midnight Runners", "Midnight Oil", "Iron Maiden", "Bonnie Tyler"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Powerslave’?",
    "o": ["Tears for Fears", "Scritti Politti", "Iron Maiden", "The J. Geils Band"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Seventh Son of a Seventh Son’?",
    "o": ["Journey", "The Clash", "Iron Maiden", "Genesis"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘1984’?",
    "o": ["Van Halen", "Bruce Springsteen", "Madness", "Don Henley"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s album ‘5150’?",
    "o": ["Sting", "Van Halen", "Quiet Riot", "Madness"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Fair Warning’?",
    "o": ["Dire Straits", "Olivia Newton-John and Electric Light Orchestra", "Heart", "Van Halen"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘The Game’?",
    "o": ["Madonna", "Queen", "Paul Simon", "Olivia Newton-John and Electric Light Orchestra"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Hot Space’?",
    "o": ["Duran Duran", "Queen", "Peter Gabriel", "AC/DC"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘A Kind of Magic’?",
    "o": ["Queen", "Midnight Oil", "Poison", "Bruce Springsteen"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s album ‘The Works’?",
    "o": ["Bryan Adams", "Men at Work", "Queen", "George Michael"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘The Visitors’?",
    "o": ["ABBA", "Europe", "Bonnie Tyler", "INXS"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s album ‘A Momentary Lapse of Reason’?",
    "o": ["Echo & the Bunnymen", "Pink Floyd", "Scritti Politti", "Simple Minds"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Speaking in Tongues’?",
    "o": ["Donna Summer", "Roxette", "Joy Division", "Talking Heads"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘Remain in Light’?",
    "o": ["Don Henley", "a-ha", "Talking Heads", "Scritti Politti"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Little Creatures’?",
    "o": ["Bryan Adams", "a-ha", "Talking Heads", "Crowded House"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Rio’?",
    "o": ["Eurythmics", "Duran Duran", "Soft Cell", "Dexys Midnight Runners"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Seven and the Ragged Tiger’?",
    "o": ["Bruce Springsteen", "Duran Duran", "Mötley Crüe", "Frankie Goes to Hollywood"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Notorious’?",
    "o": ["Dexys Midnight Runners", "Iron Maiden", "Duran Duran", "Sting"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Arena’?",
    "o": ["Duran Duran", "Queen and David Bowie", "INXS", "Madness"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s album ‘The Lexicon of Love’?",
    "o": ["Midnight Oil", "Phil Collins", "Journey", "ABC"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘Dare’?",
    "o": ["Fleetwood Mac", "Madonna", "Madness", "The Human League"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘Penthouse and Pavement’?",
    "o": ["Madness", "Janet Jackson", "Heaven 17", "The Police"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Cupid & Psyche 85’?",
    "o": ["Poison", "Van Halen", "Heart", "Scritti Politti"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘Please’?",
    "o": ["Toto", "Mr. Mister", "Pet Shop Boys", "Donald Fagen"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Actually’?",
    "o": ["Bronski Beat", "Donald Fagen", "Tina Turner", "Pet Shop Boys"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘Introspective’?",
    "o": ["Mr. Mister", "Eurythmics", "Ratt", "Pet Shop Boys"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘The Hurting’?",
    "o": ["Tears for Fears", "Elton John", "Toto", "Prince and the Revolution"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s album ‘Songs from the Big Chair’?",
    "o": ["Tears for Fears", "Eurythmics", "The Clash", "Heart"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s album ‘The Seeds of Love’?",
    "o": ["Dire Straits", "Peter Gabriel", "Bruce Springsteen", "Tears for Fears"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘Combat Rock’?",
    "o": ["Prince and the Revolution", "Quiet Riot", "The Clash", "Toto"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Avalon’?",
    "o": ["Yes", "Roxy Music", "The Clash", "The Human League"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Sandinista!’?",
    "o": ["Guns N' Roses", "Dire Straits", "The Clash", "John Farnham"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘The Queen Is Dead’?",
    "o": ["Huey Lewis and the News", "Paul Simon", "The Smiths", "Madness"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Meat Is Murder’?",
    "o": ["Diana Ross and Lionel Richie", "The Smiths", "Dire Straits", "Jennifer Rush"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Strangeways, Here We Come’?",
    "o": ["Yes", "Pet Shop Boys", "Elton John", "The Smiths"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘Disintegration’?",
    "o": ["Journey", "Don Henley", "The Cure", "Simple Minds"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Kiss Me, Kiss Me, Kiss Me’?",
    "o": ["Men at Work", "Poison", "Pat Benatar", "The Cure"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘The Head on the Door’?",
    "o": ["Poison", "The Cure", "Frankie Goes to Hollywood", "Soft Cell"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Black Celebration’?",
    "o": ["Fleetwood Mac", "The Police", "Echo & the Bunnymen", "Depeche Mode"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘Music for the Masses’?",
    "o": ["Poison", "Mr. Mister", "Depeche Mode", "Bronski Beat"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Some Great Reward’?",
    "o": ["Europe", "Crowded House", "Depeche Mode", "Kim Carnes"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Tattoo You’?",
    "o": ["The Rolling Stones", "Quiet Riot", "Journey", "Phil Collins"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s album ‘A Broken Frame’?",
    "o": ["Bon Jovi", "Janet Jackson", "Depeche Mode", "The Smiths"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘The Age of Consent’?",
    "o": ["Journey", "Bronski Beat", "Scritti Politti", "Bruce Springsteen"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Power, Corruption & Lies’?",
    "o": ["New Order", "Journey", "Elton John", "Van Halen"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s album ‘Low-Life’?",
    "o": ["Fleetwood Mac", "INXS", "New Order", "Rick Springfield"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Technique’?",
    "o": ["Foreigner", "New Order", "The Cure", "Bonnie Tyler"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Ocean Rain’?",
    "o": ["Split Enz", "Rick Astley", "Echo & the Bunnymen", "Michael Jackson"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Porcupine’?",
    "o": ["Soft Cell", "Phil Collins", "Echo & the Bunnymen", "Guns N' Roses"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Scoundrel Days’?",
    "o": ["Pink Floyd", "Talking Heads", "a-ha", "Roxette"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Hunting High and Low’?",
    "o": ["Whitney Houston", "Joy Division", "The Smiths", "a-ha"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘Stay on These Roads’?",
    "o": ["Europe", "a-ha", "Olivia Newton-John", "ABC"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Listen Like Thieves’?",
    "o": ["Culture Club", "Queen and David Bowie", "INXS", "Iron Maiden"],
    "a": 2
  },
  {
    "q": "Which artist released the 1980s album ‘Kick’?",
    "o": ["The Police", "Journey", "Wham!", "INXS"],
    "a": 3
  },
  {
    "q": "Which artist released the 1980s album ‘Shabooh Shoobah’?",
    "o": ["Dead or Alive", "INXS", "Foreigner", "The Smiths"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘Diesel and Dust’?",
    "o": ["Peter Gabriel", "Midnight Oil", "Queen and David Bowie", "John Farnham"],
    "a": 1
  },
  {
    "q": "Which artist released the 1980s album ‘The Swing’?",
    "o": ["INXS", "Sting", "Talking Heads", "Rick Springfield"],
    "a": 0
  },
  {
    "q": "Which artist released the 1980s album ‘True Colours’?",
    "o": ["Kim Carnes", "Bon Jovi", "Split Enz", "Queen and David Bowie"],
    "a": 2
  }
];

if (typeof module !== "undefined") module.exports = questions80s;
