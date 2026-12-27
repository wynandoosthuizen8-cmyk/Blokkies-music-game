
/* BAKGAT VIBES — 80s VIDEO QUESTION BANK
   37 songs = 37 question clips + 37 answer clips.
   Question variations are selected by the main game engine.
*/

function make80sVideo(title, artist, questionVideo, answerVideo,
                      wrongTitles, wrongArtists, movie=null){

 return {
  title,
  artist,
  questionVideo,
  answerVideo,
  wrongTitles,
  wrongArtists,
  movie
 };
}

var questions80sVideos = [

 make80sVideo("What's Up","4 Non Blondes",
 "4 Non Blondes - What's Up (question).mp4",
 "4 Non Blondes - What's Up (answer).mp4",
 ["Stay","Maria","Forever Young"],
 ["The Cranberries","Shakespears Sister","Texas"]),

 make80sVideo("The Winner Takes It All","ABBA",
 "ABBA - The Winner Takes It All (question).mp4",
 "ABBA - The Winner Takes It All (answer).mp4",
 ["Knowing Me, Knowing You","Fernando","One of Us"],
 ["Boney M.","Blondie","The Bee Gees"]),

 make80sVideo("All Out Of Love","Air Supply",
 "Air Supply - All Out Of Love (question).mp4",
 "Air Supply - All Out Of Love (answer).mp4",
 ["Making Love Out of Nothing at All","Lost in Love","Even the Nights Are Better"],
 ["Chicago","Foreigner","REO Speedwagon"]),

 make80sVideo("Big In Japan","Alphaville",
 "Alphaville - Big In Japan (question).mp4",
 "Alphaville - Big In Japan (answer).mp4",
 ["Forever Young","Sounds Like a Melody","Dance with Me"],
 ["A-ha","Modern Talking","Depeche Mode"]),

 make80sVideo("Forever Young","Alphaville",
 "Alphaville - Forever Young (question).mp4",
 "Alphaville - Forever Young (answer).mp4",
 ["Big In Japan","Take On Me","The Promise"],
 ["A-ha","Simple Minds","Tears for Fears"]),

 make80sVideo("You Win Again","Bee Gees",
 "Bee Gees - You Win Again (question).mp4",
 "Bee Gees - You Win Again (answer).mp4",
 ["One","Alone","Words"],
 ["ABBA","Air Supply","The Hollies"]),

 make80sVideo("Heaven Is A Place On Earth","Belinda Carlisle",
 "Belinda Carlisle - Heaven Is A Place On Earth (question).mp4",
 "Belinda Carlisle - Heaven Is A Place On Earth (answer).mp4",
 ["Circle in the Sand","Leave a Light On","Mad About You"],
 ["Cyndi Lauper","Bonnie Tyler","Kim Wilde"]),

 make80sVideo("Take My Breath Away","Berlin",
 "Berlin - Take My Breath Away (question).mp4",
 "Berlin - Take My Breath Away (answer).mp4",
 ["Danger Zone","Separate Lives","Against All Odds"],
 ["Starship","Heart","The Motels"],
 ["Top Gun","Flashdance","St. Elmo's Fire"]),

 make80sVideo("Mony Mony","Billy Idol",
 "Billy Idol - Mony Mony (question).mp4",
 "Billy Idol - Mony Mony (answer).mp4",
 ["Rebel Yell","White Wedding","Dancing with Myself"],
 ["Robert Palmer","Bryan Adams","Bruce Springsteen"]),

 make80sVideo("We Didn't Start The Fire","Billy Joel",
 "Billy Joel - We Didn't Start The Fire (question).mp4",
 "Billy Joel - We Didn't Start The Fire (answer).mp4",
 ["Uptown Girl","Tell Her About It","The Longest Time"],
 ["Elton John","Bruce Springsteen","Phil Collins"]),

 make80sVideo("Maria","Blondie",
 "Blondie - Maria (question).mp4",
 "Blondie - Maria (answer).mp4",
 ["Call Me","The Tide Is High","Heart of Glass"],
 ["The Bangles","The Pretenders","The Go-Go's"]),

 make80sVideo("Livin' On A Prayer","Bon Jovi",
 "Bon Jovi - Livin' On A Prayer (question).mp4",
 "Bon Jovi - Livin' On A Prayer (answer).mp4",
 ["You Give Love a Bad Name","Wanted Dead or Alive","Bad Medicine"],
 ["Def Leppard","Europe","Poison"]),

 make80sVideo("Going Back West","Boney M.",
 "Boney M. - Going Back West (question).mp4",
 "Boney M. - Going Back West (answer).mp4",
 ["Rivers of Babylon","Daddy Cool","Ma Baker"],
 ["ABBA","Ottawan","Eruption"]),

 make80sVideo("Bitterblue","Bonnie Tyler",
 "Bonnie Tyler - Bitterblue (question).mp4",
 "Bonnie Tyler - Bitterblue (answer).mp4",
 ["Total Eclipse of the Heart","Holding Out for a Hero","It's a Heartache"],
 ["Kim Wilde","Tina Turner","Pat Benatar"]),

 make80sVideo("Holding Out For A Hero","Bonnie Tyler",
 "Bonnie Tyler - Holding Out For A Hero (question).mp4",
 "Bonnie Tyler - Holding Out For A Hero (answer).mp4",
 ["Total Eclipse of the Heart","Bitterblue","It's a Heartache"],
 ["Pat Benatar","Belinda Carlisle","Laura Branigan"]),

 make80sVideo("Total Eclipse of the Heart","Bonnie Tyler",
 "Bonnie Tyler - Total Eclipse of the Heart (question).mp4",
 "Bonnie Tyler - Total Eclipse of the Heart (answer).mp4",
 ["Holding Out for a Hero","Bitterblue","It's a Heartache"],
 ["Tina Turner","Kim Wilde","Cyndi Lauper"]),

 make80sVideo("Dancing In the Dark","Bruce Springsteen",
 "Bruce Springsteen - Dancing In the Dark (question).mp4",
 "Bruce Springsteen - Dancing In the Dark (answer).mp4",
 ["I'm On Fire","Born in the U.S.A.","Glory Days"],
 ["Billy Joel","John Mellencamp","Tom Petty"]),

 make80sVideo("I'm On Fire","Bruce Springsteen",
 "Bruce Springsteen - I'm On Fire (question).mp4",
 "Bruce Springsteen - I'm On Fire (answer).mp4",
 ["Dancing in the Dark","Glory Days","Hungry Heart"],
 ["Billy Joel","Bob Seger","John Mellencamp"]),

 make80sVideo("(Everything I Do) I Do It For You","Bryan Adams",
 "Bryan Adams - (Everything I Do) I Do It For You (question).mp4",
 "Bryan Adams - (Everything I Do) I Do It For You (answer).mp4",
 ["Heaven","Summer of '69","Please Forgive Me"],
 ["Richard Marx","Roxette","Rod Stewart"],
 ["Robin Hood: Prince of Thieves","Top Gun","Flashdance"]),

 make80sVideo("Died in Your Arms","Cutting Crew",
 "Cutting Crew - Died in Your Arms (question).mp4",
 "Cutting Crew - Died in Your Arms (answer).mp4",
 ["I Just Died in Your Arms","Don't You Forget About Me","The Flame"],
 ["Mr. Mister","The Outfield","Survivor"]),

 make80sVideo("Pour Some Sugar On Me","DEF LEPPARD",
 "DEF LEPPARD - 'Pour Some Sugar On Me' (question).mp4",
 "DEF LEPPARD - 'Pour Some Sugar On Me' (answer).mp4",
 ["Love Bites","Photograph","Hysteria"],
 ["Bon Jovi","Whitesnake","Mötley Crüe"]),

 make80sVideo("Just Can't Get Enough","Depeche Mode",
 "Depeche Mode - Just Can't Get Enough (question).mp4",
 "Depeche Mode - Just Can't Get Enough (answer).mp4",
 ["Enjoy the Silence","People Are People","Everything Counts"],
 ["Pet Shop Boys","Erasure","New Order"]),

 make80sVideo("Walk Of Life","Dire Straits",
 "Dire Straits - Walk Of Life (question).mp4",
 "Dire Straits - Walk Of Life (answer).mp4",
 ["Money for Nothing","Sultans of Swing","Romeo and Juliet"],
 ["The Police","The Eagles","Supertramp"]),

 make80sVideo("A Little Respect","Erasure",
 "Erasure - A Little Respect (question).mp4",
 "Erasure - A Little Respect (answer).mp4",
 ["Sometimes","Chains of Love","Blue Savannah"],
 ["Pet Shop Boys","Yazoo","Bronski Beat"]),

make80sVideo("What A Feeling","Irene Cara",
 "Flashdance - What A Feeling (question).mp4",
 "Flashdance - What A Feeling (answer).mp4",
 ["Maniac","Gloria","Let's Hear It for the Boy"],
["Laura Branigan","Sheena Easton","Belinda Carlisle"],
 ["Flashdance","Top Gun","St. Elmo's Fire"]),

 make80sVideo("St. Elmo's Fire","John Parr",
 "John Parr - St. Elmo's Fire (question).mp4",
 "John Parr - St. Elmo's Fire (answer).mp4",
 ["Man in Motion","Danger Zone","The Heat Is On"],
 ["Kenny Loggins","Don Henley","Bryan Adams"],
 ["St. Elmo's Fire","Top Gun","Flashdance"]),

 make80sVideo("Crazy In The Night","Kim Carnes",
 "Kim Carnes - Crazy In The Night (question).mp4",
 "Kim Carnes - Crazy In The Night (answer).mp4",
 ["Bette Davis Eyes","More Love","Draw of the Cards"],
 ["Bonnie Tyler","Pat Benatar","Laura Branigan"]),

 make80sVideo("Cambodia","Kim Wilde",
 "Kim Wilde - Cambodia (question).mp4",
 "Kim Wilde - Cambodia (answer).mp4",
 ["Kids in America","You Keep Me Hangin' On","Chequered Love"],
 ["Cyndi Lauper","Belinda Carlisle","Samantha Fox"]),

 make80sVideo("I'd Do Anything For Love","Meat Loaf",
 "Meat Loaf - I'd Do Anything For Love (question).mp4",
 "Meat Loaf - I'd Do Anything For Love (answer).mp4",
 ["Bat Out of Hell","Two Out of Three Ain't Bad","Paradise by the Dashboard Light"],
 ["Bon Jovi","Bryan Adams","Alice Cooper"]),

 make80sVideo("Never Gonna Give You Up","Rick Astley",
 "Rick Astley - Never Gonna Give You Up (question).mp4",
 "Rick Astley - Never Gonna Give You Up (answer).mp4",
 ["Together Forever","Whenever You Need Somebody","It Would Take a Strong Strong Man"],
 ["Jason Donovan","Jason Orange","George Michael"]),

 make80sVideo("You Got It","Roy Orbison",
 "Roy Orbison - You Got It (question).mp4",
 "Roy Orbison - You Got It (answer).mp4",
 ["Oh, Pretty Woman","Crying","In Dreams"],
 ["Elvis Presley","Buddy Holly","Chris Isaak"]),

 make80sVideo("Stay","Shakespears Sister",
 "Shakespears Sister - Stay (question).mp4",
 "Shakespears Sister - Stay (answer).mp4",
 ["Hello","Goodbye","You're History"],
 ["Texas","The Cranberries","All About Eve"]),

 make80sVideo("I Don't Want A Lover","Texas",
 "Texas - I Don't Want A Lover (question).mp4",
 "Texas - I Don't Want A Lover (answer).mp4",
 ["Say What You Want","Summer Son","Black Eyed Boy"],
 ["The Cranberries","The Sundays","Shakespears Sister"]),

 make80sVideo("Because it´s love","The Kelly Family",
 "The Kelly Family - Because it´s love (question).mp4",
 "The Kelly Family - Because it´s love (answer).mp4",
 ["An Angel","I Can't Help Myself","Fell in Love with an Alien"],
 ["The Corrs","The Mamas & the Papas","The Osmonds"]),

 make80sVideo("I Still Haven't Found What I'm Looking For","U2",
 "U2 - 'I Still Haven't Found What I'm Looking For' (question).mp4",
 "U2 - 'I Still Haven't Found What I'm Looking For' (answer).mp4",
 ["With or Without You","One","Where the Streets Have No Name"],
 ["Simple Minds","INXS","The Cure"]),

 make80sVideo("Heading For A Fall","Vaya Con Dios",
 "Vaya Con Dios - Heading For A Fall (question).mp4",
 "Vaya Con Dios - Heading For A Fall (answer).mp4",
 ["What's a Woman","Nah Neh Nah","Don't Cry for Louie"],
 ["Texas","The Beautiful South","The Cranberries"]),

 make80sVideo("Nobody's Diary","Yazoo",
 "Yazoo - Nobody's Diary (question).mp4",
 "Yazoo - Nobody's Diary (answer).mp4",
 ["Only You","Situation","Don't Go"],
 ["Erasure","Depeche Mode","Pet Shop Boys"])

];
