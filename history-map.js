function showHistory(place){

const box=document.getElementById("historyBox");

const history={

makkah: {
  title: "🕋 Makkah",
  text: `
<h3>The Story of Makkah</h3>

<p>Makkah, also known as Mecca, is the holiest city in Islam and the birthplace of Prophet Muhammad ﷺ. Every year, millions of Muslims from around the world travel to Makkah to perform Hajj and Umrah. At the center of this blessed city stands the Holy Kaaba inside Masjid al-Haram, the direction (Qiblah) toward which Muslims face during every prayer.</p>

<p>Many thousands of years ago, Makkah was a dry and empty valley surrounded by mountains. There were no houses, no farms, and no people living there. It seemed impossible that such a place would one day become the spiritual center of millions of believers. Allah had a great plan for this valley.</p>

<p>Allah commanded Prophet Ibrahim (A.S.) to take his wife Hajar (A.S.) and their young son Ismail (A.S.) to the empty valley of Makkah. Although it was difficult, Prophet Ibrahim (A.S.) obeyed Allah without hesitation because he trusted Allah completely.</p>

<p>After leaving them with a small amount of food and water, Prophet Ibrahim (A.S.) prepared to return. Hajar (A.S.) asked, "Has Allah commanded you to do this?" He replied, "Yes." She then said, "Then Allah will never abandon us."</p>

<p>Soon, the food and water ran out. Baby Ismail (A.S.) became thirsty. Hajar (A.S.) ran seven times between the hills of Safa and Marwah searching for water.</p>

<p>By the mercy of Allah, Angel Jibreel (A.S.) caused water to spring from the ground near Ismail (A.S.). This blessed water became known as the Well of Zamzam, and it continues to provide water to this day.</p>

<p>Years later, Allah commanded Prophet Ibrahim (A.S.) and Prophet Ismail (A.S.) to build the Holy Kaaba. As they built it together, they prayed:</p>

<p><b>"Our Lord, accept this from us. Indeed, You are the All-Hearing, the All-Knowing."</b></p>

<p>The Kaaba became the first house built for the worship of Allah alone. Allah then commanded Prophet Ibrahim (A.S.) to invite people for Hajj. Today, millions of Muslims answer that call every year by saying:</p>

<p><b>"Labbayk Allahumma Labbayk."</b></p>

<p>Many centuries later, Prophet Muhammad ﷺ was born in Makkah. He was known as Al-Amin (The Trustworthy). At the age of forty, Allah chose him as the final Messenger and revealed the Holy Quran through Angel Jibreel (A.S.).</p>

<p>The people of Makkah opposed the Prophet ﷺ and the early Muslims, but they remained patient and steadfast. Eventually, Prophet Muhammad ﷺ returned to Makkah peacefully and cleansed the Kaaba of idols, restoring it as a place dedicated to the worship of Allah alone.</p>

<p>Today, Makkah is the spiritual heart of Islam. Millions of Muslims visit every year to perform Hajj and Umrah, pray in Masjid al-Haram, and drink from the blessed Zamzam Well.</p>

<h3>Lessons from Makkah</h3>

<ul>
<li>Trust Allah in every situation.</li>
<li>Be patient during difficulties.</li>
<li>Obey Allah sincerely.</li>
<li>Show gratitude for Allah's blessings.</li>
<li>Always choose forgiveness and mercy.</li>
<li>Worship Allah alone.</li>
</ul>

<p><b>May Allah grant us the opportunity to visit Makkah, perform Hajj and Umrah, and strengthen our faith. Ameen.</b></p>
`
},

madinah: {
  title: "🕌 Madinah",
  text: `
<h3>The History of Madinah</h3>

<p>Madinah, formerly known as Yathrib, is the second holiest city in Islam after Makkah. It is the blessed city where Prophet Muhammad ﷺ migrated during the Hijrah and where Islam flourished as a complete way of life.</p>

<p>Before Islam, Madinah was called Yathrib and was home to several Arab tribes, including Aws and Khazraj, as well as Jewish communities. The people often experienced conflicts and longed for peace and unity.</p>

<p>During the pilgrimage season in Makkah, a group of people from Yathrib met Prophet Muhammad ﷺ. They accepted Islam and promised to support him. This agreement became known as the Pledge of Aqabah.</p>

<p>In 622 CE, Allah commanded Prophet Muhammad ﷺ to migrate from Makkah to Madinah. This historic journey is called the Hijrah and marks the beginning of the Islamic calendar (Hijri Calendar).</p>

<p>When the Prophet ﷺ arrived in Madinah, the people warmly welcomed him with joy and gratitude. They were known as the Ansar (Helpers), while the Muslims who migrated from Makkah were called the Muhajirun (Migrants).</p>

<p>One of the first actions of Prophet Muhammad ﷺ in Madinah was to build Masjid an-Nabawi. It became a place of worship, learning, community meetings, and guidance for Muslims.</p>

<p>The Prophet ﷺ established brotherhood between the Muhajirun and the Ansar, creating a strong and united Muslim community based on faith, kindness, and mutual support.</p>

<p>In Madinah, many verses of the Holy Quran were revealed. Islamic teachings regarding prayer, fasting, charity (Zakah), family life, justice, and social responsibilities were established.</p>

<p>From Madinah, the Prophet ﷺ led the Muslim community with wisdom, mercy, and justice. Important events such as the Battles of Badr, Uhud, and the Trench took place during this period.</p>

<p>After completing his mission, Prophet Muhammad ﷺ passed away in Madinah in 632 CE. He was buried in the room of his wife Aisha (R.A.), which is now part of Masjid an-Nabawi.</p>

<p>Today, millions of Muslims visit Madinah every year to pray in Masjid an-Nabawi and send blessings upon Prophet Muhammad ﷺ. Madinah remains a city of peace, knowledge, and love for Muslims around the world.</p>

<h3>Lessons from Madinah</h3>

<ul>
<li>Welcome and help those in need.</li>
<li>Live with kindness, unity, and brotherhood.</li>
<li>Seek knowledge and practice good character.</li>
<li>Be patient and trust Allah.</li>
<li>Follow the Sunnah of Prophet Muhammad ﷺ.</li>
<li>Work together to build a peaceful community.</li>
</ul>

<p><b>May Allah grant us the opportunity to visit Madinah, pray in Masjid an-Nabawi, and follow the beautiful example of Prophet Muhammad ﷺ. Ameen.</b></p>
`
},

badr: {
  title: "⚔️ Battle of Badr",
  text: `
<h3>The Battle of Badr</h3>

<p>The Battle of Badr was the first major battle in Islamic history. It took place on the 17th of Ramadan in the 2nd year after Hijrah (624 CE), near the wells of Badr, between the Muslims of Madinah and the Quraysh of Makkah.</p>

<p>The Muslim army was led by Prophet Muhammad ﷺ. There were about 313 Muslims, while the Quraysh army had around 1,000 soldiers. The Muslims had very few horses, camels, and weapons, but they had complete trust in Allah.</p>

<p>Before the battle, Prophet Muhammad ﷺ spent the night making sincere dua, asking Allah for help and victory. The Muslims also prayed and prepared themselves with patience and courage.</p>

<p>Allah promised His help to the believers. During the battle, Allah strengthened the Muslims and granted them victory despite their small numbers.</p>

<p>Many of the leaders of Quraysh were defeated, while the Muslims won a historic victory. This victory showed that success comes from Allah, not from numbers or wealth.</p>

<p>The Battle of Badr became a turning point in Islamic history. It increased the strength and confidence of the Muslim community and proved that faith, patience, and obedience to Allah bring success.</p>

<h3>Lessons from the Battle of Badr</h3>

<ul>
<li>Always trust Allah in every situation.</li>
<li>Victory comes from Allah, not from large numbers.</li>
<li>Patience and courage lead to success.</li>
<li>Prayer and sincere dua are powerful.</li>
<li>Unity and obedience bring strength.</li>
<li>Faith is greater than fear.</li>
</ul>

<p><b>May Allah help us follow the example of the believers who remained patient, trusted Allah, and stood firmly for the truth. Ameen.</b></p>
`
},

uhud: {
  title: "⛰️ Mount Uhud",
  text: `
<h3>The History of Mount Uhud</h3>

<p>Mount Uhud is a famous mountain located near Madinah, Saudi Arabia. It is one of the most important historical places in Islam because it was the site of the Battle of Uhud, which took place in the 3rd year after Hijrah (625 CE).</p>

<p>After the Muslims won the Battle of Badr, the Quraysh of Makkah gathered a large army of about 3,000 soldiers to attack Madinah. Prophet Muhammad ﷺ prepared an army of around 700 Muslims to defend the city.</p>

<p>Before the battle began, Prophet Muhammad ﷺ placed about 50 skilled archers on a small hill near Mount Uhud. He gave them a very clear instruction:</p>

<p><b>"Do not leave your position under any circumstances until I command you, whether we are winning or losing."</b></p>

<p>At the beginning of the battle, the Muslims gained the upper hand and the enemy began to retreat. Seeing this, many of the archers believed the battle was over and left their positions to collect the spoils of war, even though they had been instructed to remain where they were.</p>

<p>Taking advantage of the unprotected hill, the enemy cavalry attacked the Muslims from behind. The situation changed quickly, and many brave companions were martyred during the battle.</p>

<p>Prophet Muhammad ﷺ himself was injured. His blessed helmet was damaged, and he was wounded, but he remained patient and continued to guide the Muslims.</p>

<p>Among the martyrs was the beloved uncle of the Prophet ﷺ, Hamza ibn Abdul Muttalib (RA), who is honored with the title <b>"Sayyid al-Shuhada" (Leader of the Martyrs).</b></p>

<p>The Battle of Uhud teaches Muslims the importance of obeying Allah and His Messenger ﷺ, remaining disciplined, and trusting Allah in every situation.</p>

<h3>Lessons from Uhud</h3>

<ul>
<li>Always obey Allah and His Messenger ﷺ.</li>
<li>Follow instructions carefully.</li>
<li>Patience is essential during hardship.</li>
<li>Success comes through obedience to Allah.</li>
<li>Never become overconfident after success.</li>
<li>Trust Allah in every situation.</li>
</ul>

<p><b>May Allah help us learn the lessons of Uhud and make us among those who obey Him sincerely. Ameen.</b></p>
`
},

jerusalem: {
  title: "🌙 Jerusalem (Al-Quds)",
  text: `
<h3>The History of Jerusalem (Al-Quds)</h3>

<p>Jerusalem, known in Arabic as <b>Al-Quds</b>, is one of the holiest cities in Islam. It is home to <b>Masjid Al-Aqsa</b>, the third holiest mosque after Masjid al-Haram in Makkah and Masjid an-Nabawi in Madinah.</p>

<p>Masjid Al-Aqsa was the <b>first Qiblah</b> of the Muslims. In the early years of Islam, Muslims faced toward Jerusalem while offering their prayers before Allah commanded that the Qiblah be changed to the Holy Kaaba in Makkah.</p>

<p>Jerusalem is also the blessed city connected to the miraculous journey of <b>Al-Isra wal-Mi'raj</b>. By the will of Allah, Prophet Muhammad ﷺ was taken by night from Masjid al-Haram in Makkah to Masjid Al-Aqsa. From there, he ascended through the heavens during the event known as Mi'raj.</p>

<p>At Masjid Al-Aqsa, Prophet Muhammad ﷺ led many of the previous Prophets (peace be upon them all) in prayer. This showed the unity of Allah's messengers and the importance of this blessed place.</p>

<p>Many Prophets lived in or visited the land of Jerusalem, including Prophet Ibrahim (A.S.), Prophet Dawud (A.S.), Prophet Sulayman (A.S.), Prophet Zakariyya (A.S.), Prophet Yahya (A.S.), and Prophet Isa (Jesus) (A.S.). Their lives made this land one of great historical and spiritual importance.</p>

<p>During the time of Caliph Umar ibn Al-Khattab (R.A.), Jerusalem came under Muslim rule peacefully. He entered the city with humility and ensured safety and protection for its people and their places of worship.</p>

<p>Today, Masjid Al-Aqsa remains a place of great love and respect for Muslims around the world. Millions pray for peace in Jerusalem and hope to visit this blessed mosque.</p>

<h3>Lessons from Jerusalem</h3>

<ul>
<li>Respect all the Prophets of Allah.</li>
<li>Remember the importance of Masjid Al-Aqsa.</li>
<li>Value peace, justice, and mercy.</li>
<li>Protect and respect places of worship.</li>
<li>Strengthen your faith through prayer and good deeds.</li>
</ul>

<p><b>May Allah bless Masjid Al-Aqsa and grant us the opportunity to visit this blessed place. Ameen.</b></p>
`
},

taif: {
  title: "🌴 Taif",
  text: `
<h3>The History of Taif</h3>

<p>Taif is one of the most historic and beautiful cities in Saudi Arabia. It is located in the mountains southeast of Makkah and is known for its pleasant climate, fertile land, and beautiful gardens. In Islamic history, Taif holds a special place because of an important event in the life of Prophet Muhammad ﷺ.</p>

<p>About ten years after the beginning of Prophethood, Prophet Muhammad ﷺ experienced a year of great sadness. His beloved wife Khadijah (R.A.) passed away, and shortly afterward his uncle Abu Talib, who had protected him for many years, also passed away. This difficult period is known as the "Year of Sorrow."</p>

<p>Hoping to invite more people to Islam, Prophet Muhammad ﷺ traveled to Taif and called its leaders to worship Allah alone. However, the leaders rejected his message and encouraged people to mock and drive him out of the city.</p>

<p>Despite the painful rejection, Prophet Muhammad ﷺ remained patient and placed his trust in Allah. He sought shelter in an orchard and turned to Allah in sincere supplication.</p>

<p>Allah sent Angel Jibreel (A.S.), who offered that the mountains could be brought together upon the people of Taif. However, Prophet Muhammad ﷺ chose mercy instead of punishment. He said that he hoped their future generations would worship Allah alone.</p>

<p>This event became one of the greatest examples of patience, forgiveness, mercy, and trust in Allah. Instead of seeking revenge, the Prophet ﷺ prayed for the guidance of the people of Taif.</p>

<p>Years later, many people of Taif accepted Islam, showing that kindness, patience, and good character can change hearts.</p>

<h3>Lessons from Taif</h3>

<ul>
<li>Remain patient during hardships.</li>
<li>Never lose hope in Allah's mercy.</li>
<li>Respond to hatred with kindness.</li>
<li>Forgive those who hurt you.</li>
<li>Pray for the guidance of others.</li>
<li>Trust Allah in every situation.</li>
</ul>

<p><b>May Allah help us follow the patience, mercy, and beautiful character of Prophet Muhammad ﷺ. Ameen.</b></p>
`
},

hira: {
  title: "🏔️ Cave of Hira",
  text: `
<h3>The History of Cave of Hira</h3>

<p>Cave of Hira is a small cave located on Jabal al-Nour (Mountain of Light), near the city of Makkah. It is one of the most important places in Islamic history because this is where Prophet Muhammad ﷺ received the first revelation of the Holy Quran.</p>

<p>Before Prophethood, Prophet Muhammad ﷺ often spent time in the Cave of Hira worshipping Allah, reflecting on creation, and staying away from the practices of idol worship that were common in Makkah.</p>

<p>At the age of forty, during the month of Ramadan, Angel Jibreel (A.S.) came to the cave with Allah's first revelation. He commanded the Prophet ﷺ:</p>

<p><b>"Read in the name of your Lord who created."</b></p>

<p>These were the first revealed verses of Surah Al-'Alaq. This moment marked the beginning of the revelation of the Holy Quran and the start of Prophet Muhammad's ﷺ mission as the final Messenger of Allah.</p>

<p>After this extraordinary event, Prophet Muhammad ﷺ returned home, where his wife Khadijah (R.A.) comforted and supported him. She became the first person to believe in his message.</p>

<p>The Cave of Hira reminds Muslims of the importance of seeking knowledge, reflecting upon Allah's creation, and remaining devoted to worship.</p>

<h3>Lessons from Cave of Hira</h3>

<ul>
<li>Seek beneficial knowledge.</li>
<li>Spend time remembering Allah.</li>
<li>Reflect on the signs of Allah.</li>
<li>Trust Allah during difficult moments.</li>
<li>The Holy Quran is Allah's final revelation.</li>
</ul>

<p><b>May Allah increase us in beneficial knowledge and guide us through the Holy Quran. Ameen.</b></p>
`
}

};

box.innerHTML=`
<h2>${history[place].title}</h2>
<p>${history[place].text}</p>
`;

}