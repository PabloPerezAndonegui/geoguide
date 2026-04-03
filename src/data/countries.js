// ─── EUROPE ───────────────────────────────────────────────────────────────

export const EUROPE = {
  name: "Europe",
  sovereign: [
    { code: "al", name: "Albania", capital: "Tirana" },
    { code: "ad", name: "Andorra", capital: "Andorra la Vella" },
    { code: "at", name: "Austria", capital: "Vienna" },
    { code: "by", name: "Belarus", capital: "Minsk" },
    { code: "be", name: "Belgium", capital: "Brussels" },
    { code: "ba", name: "Bosnia and Herzegovina", capital: "Sarajevo" },
    { code: "bg", name: "Bulgaria", capital: "Sofia" },
    { code: "hr", name: "Croatia", capital: "Zagreb" },
    { code: "cy", name: "Cyprus", capital: "Nicosia" },
    { code: "cz", name: "Czech Republic", capital: "Prague" },
    { code: "dk", name: "Denmark", capital: "Copenhagen" },
    { code: "ee", name: "Estonia", capital: "Tallinn" },
    { code: "fi", name: "Finland", capital: "Helsinki" },
    { code: "fr", name: "France", capital: "Paris" },
    { code: "de", name: "Germany", capital: "Berlin" },
    { code: "gr", name: "Greece", capital: "Athens" },
    { code: "hu", name: "Hungary", capital: "Budapest" },
    { code: "is", name: "Iceland", capital: "Reykjavik" },
    { code: "ie", name: "Ireland", capital: "Dublin" },
    { code: "it", name: "Italy", capital: "Rome" },
    { code: "xk", name: "Kosovo", capital: "Pristina" },
    { code: "lv", name: "Latvia", capital: "Riga" },
    { code: "li", name: "Liechtenstein", capital: "Vaduz" },
    { code: "lt", name: "Lithuania", capital: "Vilnius" },
    { code: "lu", name: "Luxembourg", capital: "Luxembourg City" },
    { code: "mt", name: "Malta", capital: "Valletta" },
    { code: "md", name: "Moldova", capital: "Chișinău" },
    { code: "mc", name: "Monaco", capital: "Monaco" },
    { code: "me", name: "Montenegro", capital: "Podgorica" },
    { code: "nl", name: "Netherlands", capital: "Amsterdam" },
    { code: "mk", name: "North Macedonia", capital: "Skopje" },
    { code: "no", name: "Norway", capital: "Oslo" },
    { code: "pl", name: "Poland", capital: "Warsaw" },
    { code: "pt", name: "Portugal", capital: "Lisbon" },
    { code: "ro", name: "Romania", capital: "Bucharest" },
    { code: "ru", name: "Russia", capital: "Moscow" },
    { code: "sm", name: "San Marino", capital: "San Marino" },
    { code: "rs", name: "Serbia", capital: "Belgrade" },
    { code: "sk", name: "Slovakia", capital: "Bratislava" },
    { code: "si", name: "Slovenia", capital: "Ljubljana" },
    { code: "es", name: "Spain", capital: "Madrid" },
    { code: "se", name: "Sweden", capital: "Stockholm" },
    { code: "ch", name: "Switzerland", capital: "Bern" },
    { code: "ua", name: "Ukraine", capital: "Kyiv" },
    { code: "gb", name: "United Kingdom", capital: "London" },
    { code: "va", name: "Vatican City", capital: "Vatican City" },
  ],
  territories: [
    { code: "ax", name: "Åland Islands", capital: "Mariehamn", tag: "territory", administeredBy: "Finland", description: "Autonomous Swedish-speaking archipelago of Finland at the entrance to the Gulf of Bothnia." },
    { code: "fo", name: "Faroe Islands", capital: "Tórshavn", tag: "territory", administeredBy: "Denmark", description: "Autonomous territory of Denmark in the North Atlantic Ocean, between Norway and Iceland." },
    { code: "gg", name: "Guernsey", capital: "St. Peter Port", tag: "territory", administeredBy: "UK", description: "British Crown dependency in the English Channel, off the coast of Normandy, France." },
    { code: "im", name: "Isle of Man", capital: "Douglas", tag: "territory", administeredBy: "UK", description: "British Crown dependency in the Irish Sea, between Great Britain and Ireland." },
    { code: "je", name: "Jersey", capital: "Saint Helier", tag: "territory", administeredBy: "UK", description: "British Crown dependency, the largest of the Channel Islands, located near the coast of France." },
    { code: "gi", name: "Gibraltar", capital: "Gibraltar", tag: "territory", administeredBy: "UK", description: "British Overseas Territory on the southern tip of the Iberian Peninsula, bordering Spain." },
    { code: "sj", name: "Svalbard and Jan Mayen", capital: "Longyearbyen", tag: "territory", administeredBy: "Norway", description: "Norwegian archipelago in the Arctic Ocean, between mainland Norway and the North Pole." },
    { code: "gb", name: "Akrotiri and Dhekelia", capital: "Episkopi Cantonment", tag: "territory", administeredBy: "UK", description: "British Sovereign Base Areas on the island of Cyprus, retained when Cyprus gained independence in 1960." },
  ],
  disputed: [
    { flagUrl: "/flags/abkhazia.png", name: "Abkhazia", capital: "Sukhumi", tag: "de-facto", administeredBy: "De facto independent, claimed by Georgia", description: "Breakaway region on the eastern coast of the Black Sea. Declared independence from Georgia in 1999. Recognized by Russia and a handful of states." },
    { flagUrl: "/flags/south-ossetia.png", name: "South Ossetia", capital: "Tskhinvali", tag: "de-facto", administeredBy: "De facto independent, claimed by Georgia", description: "Breakaway region in the South Caucasus bordering Russia. Recognized by Russia after the 2008 war with Georgia." },
    { flagUrl: "/flags/transnistria.png", name: "Transnistria", capital: "Tiraspol", tag: "de-facto", administeredBy: "De facto independent, claimed by Moldova", description: "Breakaway state on the eastern bank of the Dniester river. De facto independent since 1990, not recognized by any UN member." },
    { flagUrl: "/flags/crimea.png", name: "Crimea", capital: "Simferopol", tag: "disputed", administeredBy: "Administered by Russia, claimed by Ukraine", description: "Peninsula on the northern coast of the Black Sea. Annexed by Russia in 2014. Internationally recognized as Ukrainian territory." },
    { flagUrl: "/flags/donetsk.png", name: "Donetsk People's Republic", capital: "Donetsk", tag: "disputed", administeredBy: "Administered by Russia, claimed by Ukraine", description: "Breakaway region in eastern Ukraine, declared independence in 2014. Annexed by Russia in 2022, not recognized internationally." },
    { flagUrl: "/flags/lugansk.png", name: "Lugansk People's Republic", capital: "Lugansk", tag: "disputed", administeredBy: "Administered by Russia, claimed by Ukraine", description: "Breakaway region in eastern Ukraine, declared independence in 2014. Annexed by Russia in 2022, not recognized internationally." },
    { flagUrl: "/flags/northern-cyprus.png", name: "Northern Cyprus", capital: "North Nicosia", tag: "de-facto", administeredBy: "De facto independent, recognized only by Turkey", description: "Self-declared state in the northern third of Cyprus since the Turkish military intervention in 1974. Recognized only by Turkey." },
  ],
};

// ─── NORTH AMERICA ────────────────────────────────────────────────────────

export const NORTH_AMERICA = {
  name: "North America",
  sovereign: [
    { code: "ag", name: "Antigua and Barbuda", capital: "Saint John's" },
    { code: "bs", name: "The Bahamas", capital: "Nassau" },
    { code: "bb", name: "Barbados", capital: "Bridgetown" },
    { code: "bz", name: "Belize", capital: "Belmopan" },
    { code: "ca", name: "Canada", capital: "Ottawa" },
    { code: "cr", name: "Costa Rica", capital: "San José" },
    { code: "cu", name: "Cuba", capital: "Havana" },
    { code: "dm", name: "Dominica", capital: "Roseau" },
    { code: "do", name: "Dominican Republic", capital: "Santo Domingo" },
    { code: "sv", name: "El Salvador", capital: "San Salvador" },
    { code: "gd", name: "Grenada", capital: "Saint George's" },
    { code: "gt", name: "Guatemala", capital: "Guatemala City" },
    { code: "ht", name: "Haiti", capital: "Port-au-Prince" },
    { code: "hn", name: "Honduras", capital: "Tegucigalpa" },
    { code: "jm", name: "Jamaica", capital: "Kingston" },
    { code: "mx", name: "Mexico", capital: "Mexico City" },
    { code: "ni", name: "Nicaragua", capital: "Managua" },
    { code: "pa", name: "Panama", capital: "Panama City" },
    { code: "kn", name: "Saint Kitts and Nevis", capital: "Basseterre" },
    { code: "lc", name: "Saint Lucia", capital: "Castries" },
    { code: "vc", name: "Saint Vincent and the Grenadines", capital: "Kingstown" },
    { code: "tt", name: "Trinidad and Tobago", capital: "Port of Spain" },
    { code: "us", name: "United States", capital: "Washington D.C." },
  ],
  territories: [
    { code: "ai", name: "Anguilla", capital: "The Valley", tag: "territory", administeredBy: "UK", description: "British Overseas Territory, the most northerly of the Leeward Islands in the Caribbean." },
    { code: "aw", name: "Aruba", capital: "Oranjestad", tag: "territory", administeredBy: "Netherlands", description: "Constituent country of the Kingdom of the Netherlands in the southern Caribbean, near Venezuela." },
    { code: "bm", name: "Bermuda", capital: "Hamilton", tag: "territory", administeredBy: "UK", description: "British Overseas Territory in the North Atlantic. The oldest and most populous British Overseas Territory." },
    { code: "bq", name: "Caribbean Netherlands", capital: "Kralendijk", tag: "territory", administeredBy: "Netherlands", description: "Three special municipalities of the Netherlands in the Caribbean: Bonaire, Sint Eustatius and Saba." },
    { code: "vg", name: "British Virgin Islands", capital: "Road Town", tag: "territory", administeredBy: "UK", description: "British Overseas Territory in the Caribbean, part of the Virgin Islands archipelago." },
    { code: "ky", name: "Cayman Islands", capital: "George Town", tag: "territory", administeredBy: "UK", description: "British Overseas Territory in the western Caribbean Sea. A major international financial centre." },
    { code: "cw", name: "Curaçao", capital: "Willemstad", tag: "territory", administeredBy: "Netherlands", description: "Constituent country of the Kingdom of the Netherlands in the southern Caribbean." },
    { code: "gl", name: "Greenland", capital: "Nuuk", tag: "territory", administeredBy: "Denmark", description: "World's largest island, autonomous territory within the Kingdom of Denmark. Mostly covered by the Arctic ice sheet." },
    { code: "gp", name: "Guadeloupe", capital: "Basse-Terre", tag: "territory", administeredBy: "France", description: "French overseas region in the Caribbean Sea, southeast of Puerto Rico." },
    { code: "mq", name: "Martinique", capital: "Fort-de-France", tag: "territory", administeredBy: "France", description: "French overseas region in the Caribbean Sea, part of the Lesser Antilles." },
    { code: "ms", name: "Montserrat", capital: "Brades (de facto)", tag: "territory", administeredBy: "UK", description: "British Overseas Territory in the Caribbean. Plymouth, the official capital, was buried by the Soufrière Hills volcanic eruption in 1995." },
    { code: "bl", name: "Saint Barthélemy", capital: "Gustavia", tag: "territory", administeredBy: "France", description: "French overseas collectivity in the Caribbean, known as a luxury tourism destination." },
    { code: "mf", name: "Saint Martin", capital: "Marigot", tag: "territory", administeredBy: "France", description: "French overseas collectivity on the northern half of the island of Saint Martin." },
    { code: "pm", name: "Saint Pierre and Miquelon", capital: "Saint-Pierre", tag: "territory", administeredBy: "France", description: "French overseas collectivity off Newfoundland, Canada. The last French territory in North America." },
    { code: "sx", name: "Sint Maarten", capital: "Philipsburg", tag: "territory", administeredBy: "Netherlands", description: "Constituent country of the Kingdom of the Netherlands, on the southern half of the island of Saint Martin." },
    { code: "tc", name: "Turks and Caicos Islands", capital: "Cockburn Town", tag: "territory", administeredBy: "UK", description: "British Overseas Territory in the Atlantic Ocean, southeast of the Bahamas." },
    { code: "vi", name: "U.S. Virgin Islands", capital: "Charlotte Amalie", tag: "territory", administeredBy: "USA", description: "Unincorporated territory of the United States in the Caribbean, purchased from Denmark in 1917." },
    { code: "pr", name: "Puerto Rico", capital: "San Juan", tag: "territory", administeredBy: "USA", description: "Unincorporated territory of the United States in the Caribbean. A self-governing commonwealth." },
  ],
  disputed: [],
};

// ─── SOUTH AMERICA ────────────────────────────────────────────────────────

export const SOUTH_AMERICA = {
  name: "South America",
  sovereign: [
    { code: "ar", name: "Argentina", capital: "Buenos Aires" },
    { code: "bo", name: "Bolivia", capital: "Sucre" },
    { code: "br", name: "Brazil", capital: "Brasília" },
    { code: "cl", name: "Chile", capital: "Santiago" },
    { code: "co", name: "Colombia", capital: "Bogotá" },
    { code: "ec", name: "Ecuador", capital: "Quito" },
    { code: "gy", name: "Guyana", capital: "Georgetown" },
    { code: "py", name: "Paraguay", capital: "Asunción" },
    { code: "pe", name: "Peru", capital: "Lima" },
    { code: "sr", name: "Suriname", capital: "Paramaribo" },
    { code: "uy", name: "Uruguay", capital: "Montevideo" },
    { code: "ve", name: "Venezuela", capital: "Caracas" },
  ],
  territories: [
    { code: "fk", name: "Falkland Islands", capital: "Stanley", tag: "territory", administeredBy: "UK", description: "British Overseas Territory in the South Atlantic. Sovereignty disputed between the UK and Argentina." },
    { code: "gf", name: "French Guiana", capital: "Cayenne", tag: "territory", administeredBy: "France", description: "French overseas region on the northeastern coast of South America. Home to the Guiana Space Centre." },
    { code: "gs", name: "South Georgia and South Sandwich Islands", capital: "King Edward Point", tag: "territory", administeredBy: "UK", description: "Remote British Overseas Territory in the South Atlantic. No permanent civilian population. Famous for penguins and elephant seals." },
  ],
  disputed: [],
};

// ─── AFRICA ───────────────────────────────────────────────────────────────

export const AFRICA = {
  name: "Africa",
  sovereign: [
    { code: "dz", name: "Algeria", capital: "Algiers" },
    { code: "ao", name: "Angola", capital: "Luanda" },
    { code: "bj", name: "Benin", capital: "Porto-Novo" },
    { code: "bw", name: "Botswana", capital: "Gaborone" },
    { code: "bf", name: "Burkina Faso", capital: "Ouagadougou" },
    { code: "bi", name: "Burundi", capital: "Gitega" },
    { code: "cv", name: "Cape Verde", capital: "Praia" },
    { code: "cm", name: "Cameroon", capital: "Yaoundé" },
    { code: "cf", name: "Central African Republic", capital: "Bangui" },
    { code: "td", name: "Chad", capital: "N'Djamena" },
    { code: "km", name: "Comoros", capital: "Moroni" },
    { code: "cg", name: "Republic of the Congo", capital: "Brazzaville" },
    { code: "cd", name: "DR Congo", capital: "Kinshasa" },
    { code: "ci", name: "Côte d'Ivoire", capital: "Yamoussoukro" },
    { code: "dj", name: "Djibouti", capital: "Djibouti" },
    { code: "eg", name: "Egypt", capital: "Cairo" },
    { code: "gq", name: "Equatorial Guinea", capital: "Malabo" },
    { code: "er", name: "Eritrea", capital: "Asmara" },
    { code: "sz", name: "Eswatini", capital: "Mbabane" },
    { code: "et", name: "Ethiopia", capital: "Addis Ababa" },
    { code: "ga", name: "Gabon", capital: "Libreville" },
    { code: "gm", name: "Gambia", capital: "Banjul" },
    { code: "gh", name: "Ghana", capital: "Accra" },
    { code: "gn", name: "Guinea", capital: "Conakry" },
    { code: "gw", name: "Guinea-Bissau", capital: "Bissau" },
    { code: "ke", name: "Kenya", capital: "Nairobi" },
    { code: "ls", name: "Lesotho", capital: "Maseru" },
    { code: "lr", name: "Liberia", capital: "Monrovia" },
    { code: "ly", name: "Libya", capital: "Tripoli" },
    { code: "mg", name: "Madagascar", capital: "Antananarivo" },
    { code: "mw", name: "Malawi", capital: "Lilongwe" },
    { code: "ml", name: "Mali", capital: "Bamako" },
    { code: "mr", name: "Mauritania", capital: "Nouakchott" },
    { code: "mu", name: "Mauritius", capital: "Port Louis" },
    { code: "ma", name: "Morocco", capital: "Rabat" },
    { code: "mz", name: "Mozambique", capital: "Maputo" },
    { code: "na", name: "Namibia", capital: "Windhoek" },
    { code: "ne", name: "Niger", capital: "Niamey" },
    { code: "ng", name: "Nigeria", capital: "Abuja" },
    { code: "rw", name: "Rwanda", capital: "Kigali" },
    { code: "st", name: "São Tomé and Príncipe", capital: "São Tomé" },
    { code: "sn", name: "Senegal", capital: "Dakar" },
    { code: "sc", name: "Seychelles", capital: "Victoria" },
    { code: "sl", name: "Sierra Leone", capital: "Freetown" },
    { code: "so", name: "Somalia", capital: "Mogadishu" },
    { code: "za", name: "South Africa", capital: "Pretoria" },
    { code: "ss", name: "South Sudan", capital: "Juba" },
    { code: "sd", name: "Sudan", capital: "Khartoum" },
    { code: "tz", name: "Tanzania", capital: "Dodoma" },
    { code: "tg", name: "Togo", capital: "Lomé" },
    { code: "tn", name: "Tunisia", capital: "Tunis" },
    { code: "ug", name: "Uganda", capital: "Kampala" },
    { code: "zm", name: "Zambia", capital: "Lusaka" },
    { code: "zw", name: "Zimbabwe", capital: "Harare" },
  ],
  territories: [
    { code: "re", name: "Réunion", capital: "Saint-Denis", tag: "territory", administeredBy: "France", description: "French overseas region in the Indian Ocean, east of Madagascar." },
    { code: "yt", name: "Mayotte", capital: "Mamoudzou", tag: "territory", administeredBy: "France", description: "French overseas region in the Indian Ocean, between Madagascar and the Mozambique coast." },
    { code: "sh", name: "Saint Helena", capital: "Jamestown", tag: "territory", administeredBy: "UK", description: "Remote volcanic island in the South Atlantic. Famous as Napoleon Bonaparte's place of exile from 1815 until his death in 1821." },
    { flagUrl: "/flags/ascension.png", name: "Ascension Island", capital: "Georgetown", tag: "territory", administeredBy: "UK", description: "Remote volcanic island in the South Atlantic, part of the British Overseas Territory of Saint Helena, Ascension and Tristan da Cunha. Home to an important military and communications base." },
    { flagUrl: "/flags/tristan-da-cunha.png", name: "Tristan da Cunha", capital: "Edinburgh of the Seven Seas", tag: "territory", administeredBy: "UK", description: "The most remote inhabited island on Earth, located in the South Atlantic. Part of the British Overseas Territory of Saint Helena, Ascension and Tristan da Cunha. Has no airport — only accessible by boat." },
    { code: "tf", name: "French Southern and Antarctic Lands", capital: "Saint-Pierre", tag: "territory", administeredBy: "France", description: "Remote French territory comprising subantarctic islands including Kerguelen, Crozet, Amsterdam and Saint-Paul. No permanent civilian population." },
  ],
  disputed: [
    { flagUrl: "/flags/somaliland.png", name: "Somaliland", capital: "Hargeisa", tag: "de-facto", administeredBy: "De facto independent, claimed by Somalia", description: "Self-declared republic in the Horn of Africa. Declared independence from Somalia in 1991. Functions as a stable de facto state but is not recognized by any UN member." },
    { flagUrl: "/flags/puntland.png", name: "Puntland", capital: "Garowe", tag: "conflict", administeredBy: "Autonomous region of Somalia", description: "Semi-autonomous region in northeastern Somalia. Declared autonomy in 1998 but does not seek full independence. One of the more stable regions of Somalia." },
    { flagUrl: "/flags/western-sahara.png", name: "Western Sahara", capital: "El Aaiún", tag: "disputed", administeredBy: "Administered by Morocco, claimed by Sahrawi Republic", description: "Territory on the northwest African coast. Administered mostly by Morocco since 1975. The Polisario Front claims it on behalf of the Sahrawi people. Considered a non-self-governing territory by the UN." },
    { flagUrl: "/flags/cabinda.png", name: "Cabinda", capital: "Cabinda", tag: "conflict", administeredBy: "Angola (separatist movement active)", description: "Exclave of Angola separated from the main territory by the DR Congo. The FLEC separatist movement has sought independence since the 1960s." },
    { flagUrl: "/flags/ambazonia.png", name: "Ambazonia", capital: "Buea", tag: "conflict", administeredBy: "Cameroon (conflict since 2017)", description: "Anglophone region of northwestern Cameroon seeking independence. Armed conflict between separatists and the Cameroonian government has been ongoing since 2017." },
    { flagUrl: "/flags/azawad.png", name: "Azawad", capital: "Kidal", tag: "conflict", administeredBy: "Claimed by Tuareg groups, administered by Mali", description: "Northern Mali region declared independent by Tuareg rebels in 2012. The declaration lasted only months but the region remains unstable with ongoing separatist and jihadist activity." },
  ],
};

// ─── ASIA ─────────────────────────────────────────────────────────────────

export const ASIA = {
  name: "Asia",
  sovereign: [
    { code: "af", name: "Afghanistan", capital: "Kabul" },
    { code: "am", name: "Armenia", capital: "Yerevan" },
    { code: "az", name: "Azerbaijan", capital: "Baku" },
    { code: "bh", name: "Bahrain", capital: "Manama" },
    { code: "bd", name: "Bangladesh", capital: "Dhaka" },
    { code: "bt", name: "Bhutan", capital: "Thimphu" },
    { code: "bn", name: "Brunei", capital: "Bandar Seri Begawan" },
    { code: "kh", name: "Cambodia", capital: "Phnom Penh" },
    { code: "cn", name: "China", capital: "Beijing" },
    { code: "ge", name: "Georgia", capital: "Tbilisi" },
    { code: "in", name: "India", capital: "New Delhi" },
    { code: "id", name: "Indonesia", capital: "Jakarta" },
    { code: "ir", name: "Iran", capital: "Tehran" },
    { code: "iq", name: "Iraq", capital: "Baghdad" },
    { code: "il", name: "Israel", capital: "Jerusalem" },
    { code: "jp", name: "Japan", capital: "Tokyo" },
    { code: "jo", name: "Jordan", capital: "Amman" },
    { code: "kz", name: "Kazakhstan", capital: "Astana" },
    { code: "kw", name: "Kuwait", capital: "Kuwait City" },
    { code: "kg", name: "Kyrgyzstan", capital: "Bishkek" },
    { code: "la", name: "Laos", capital: "Vientiane" },
    { code: "lb", name: "Lebanon", capital: "Beirut" },
    { code: "my", name: "Malaysia", capital: "Kuala Lumpur" },
    { code: "mv", name: "Maldives", capital: "Malé" },
    { code: "mn", name: "Mongolia", capital: "Ulaanbaatar" },
    { code: "mm", name: "Myanmar", capital: "Naypyidaw" },
    { code: "np", name: "Nepal", capital: "Kathmandu" },
    { code: "kp", name: "North Korea", capital: "Pyongyang" },
    { code: "om", name: "Oman", capital: "Muscat" },
    { code: "pk", name: "Pakistan", capital: "Islamabad" },
    { code: "ps", name: "Palestine", capital: "Ramallah" },
    { code: "ph", name: "Philippines", capital: "Manila" },
    { code: "qa", name: "Qatar", capital: "Doha" },
    { code: "sa", name: "Saudi Arabia", capital: "Riyadh" },
    { code: "sg", name: "Singapore", capital: "Singapore" },
    { code: "kr", name: "South Korea", capital: "Seoul" },
    { code: "lk", name: "Sri Lanka", capital: "Sri Jayawardenepura Kotte" },
    { code: "sy", name: "Syria", capital: "Damascus" },
    { code: "tw", name: "Taiwan", capital: "Taipei" },
    { code: "tj", name: "Tajikistan", capital: "Dushanbe" },
    { code: "th", name: "Thailand", capital: "Bangkok" },
    { code: "tl", name: "Timor-Leste", capital: "Dili" },
    { code: "tr", name: "Turkey", capital: "Ankara" },
    { code: "tm", name: "Turkmenistan", capital: "Ashgabat" },
    { code: "ae", name: "United Arab Emirates", capital: "Abu Dhabi" },
    { code: "uz", name: "Uzbekistan", capital: "Tashkent" },
    { code: "vn", name: "Vietnam", capital: "Hanoi" },
    { code: "ye", name: "Yemen", capital: "Sana'a" },
  ],
  territories: [
    { code: "hk", name: "Hong Kong", capital: "Hong Kong", tag: "territory", administeredBy: "China (SAR)", description: "Special Administrative Region of China. Returned from British rule in 1997. Maintains separate legal and economic systems under 'one country, two systems'." },
    { code: "mo", name: "Macau", capital: "Macau", tag: "territory", administeredBy: "China (SAR)", description: "Special Administrative Region of China. Former Portuguese territory returned to China in 1999. Known as the 'Las Vegas of Asia'." },
    { code: "io", name: "British Indian Ocean Territory", capital: "Diego Garcia", tag: "territory", administeredBy: "UK", description: "British Overseas Territory in the central Indian Ocean. Home to a major US-UK military base on Diego Garcia atoll." },
    { code: "cx", name: "Christmas Island", capital: "Flying Fish Cove", tag: "territory", administeredBy: "Australia", description: "Australian external territory in the Indian Ocean. Famous for its annual red crab migration." },
    { code: "cc", name: "Cocos (Keeling) Islands", capital: "West Island", tag: "territory", administeredBy: "Australia", description: "Australian external territory in the Indian Ocean, consisting of two coral atolls." },
  ],
  disputed: [
    { flagUrl: "/flags/kashmir.png", name: "Jammu and Kashmir", capital: "Srinagar (summer) / Jammu (winter)", tag: "disputed", administeredBy: "Divided between India, Pakistan and China", description: "Former princely state divided between three countries. India administers Jammu & Kashmir and Ladakh; Pakistan administers Azad Kashmir and Gilgit-Baltistan; China controls Aksai Chin." },
    { flagUrl: "/flags/kurdistan.png", name: "Kurdistan Region", capital: "Erbil", tag: "conflict", administeredBy: "Autonomous region of Iraq; Kurdish homeland spans Iraq, Iran, Turkey and Syria", description: "The Kurdistan Region is an autonomous region in northern Iraq. The broader Kurdish homeland spans parts of Iraq, Iran, Turkey and Syria. Kurds are the largest stateless ethnic group in the world." },
    { flagUrl: "/flags/tibet.png", name: "Tibet", capital: "Lhasa", tag: "conflict", administeredBy: "Administered by China, independence claimed by Tibetan government-in-exile", description: "High-altitude plateau in Central Asia, administered by China as the Tibet Autonomous Region. The Tibetan government-in-exile operates from Dharamsala, India, led by the Dalai Lama." },
    { flagUrl: "/flags/rojava.png", name: "Rojava (Autonomous Administration of North and East Syria)", capital: "Qamishli", tag: "conflict", administeredBy: "De facto autonomous, within Syrian territory", description: "Kurdish-led autonomous region in northeastern Syria, established during the Syrian Civil War. Also known as the Autonomous Administration of North and East Syria (AANES)." },
    { flagUrl: "/flags/bangsamoro.png", name: "Bangsamoro", capital: "Cotabato City", tag: "conflict", administeredBy: "Autonomous region of the Philippines", description: "Autonomous region in Mindanao, Philippines, established in 2019 as part of a peace agreement with Moro Islamic separatists. Represents decades of struggle for Muslim self-determination." },
    { flagUrl: "/flags/artsakh.png", name: "Artsakh (Nagorno-Karabakh)", capital: "Stepanakert", tag: "de-facto", administeredBy: "Dissolved 2023, territory returned to Azerbaijan", description: "Former self-declared Armenian republic in the South Caucasus, internationally recognized as part of Azerbaijan. Dissolved in September 2023 after an Azerbaijani military offensive." },
  ],
};

// ─── OCEANIA ──────────────────────────────────────────────────────────────

export const OCEANIA = {
  name: "Australia & Oceania",
  sovereign: [
    { code: "au", name: "Australia", capital: "Canberra" },
    { code: "fj", name: "Fiji", capital: "Suva" },
    { code: "ki", name: "Kiribati", capital: "South Tarawa" },
    { code: "mh", name: "Marshall Islands", capital: "Majuro" },
    { code: "fm", name: "Micronesia", capital: "Palikir" },
    { code: "nr", name: "Nauru", capital: "Yaren" },
    { code: "nz", name: "New Zealand", capital: "Wellington" },
    { code: "pw", name: "Palau", capital: "Ngerulmud" },
    { code: "pg", name: "Papua New Guinea", capital: "Port Moresby" },
    { code: "ws", name: "Samoa", capital: "Apia" },
    { code: "sb", name: "Solomon Islands", capital: "Honiara" },
    { code: "to", name: "Tonga", capital: "Nukuʻalofa" },
    { code: "tv", name: "Tuvalu", capital: "Funafuti" },
    { code: "vu", name: "Vanuatu", capital: "Port Vila" },
  ],
  territories: [
    { code: "as", name: "American Samoa", capital: "Pago Pago", tag: "territory", administeredBy: "USA", description: "Unincorporated territory of the United States in the South Pacific, east of independent Samoa." },
    { code: "ck", name: "Cook Islands", capital: "Avarua", tag: "territory", administeredBy: "New Zealand (free association)", description: "Self-governing island nation in free association with New Zealand in the South Pacific." },
    { code: "pf", name: "French Polynesia", capital: "Papeete", tag: "territory", administeredBy: "France", description: "French overseas collectivity in the South Pacific, comprising over 100 islands including Tahiti and Bora Bora." },
    { code: "gu", name: "Guam", capital: "Hagåtña", tag: "territory", administeredBy: "USA", description: "Unincorporated territory of the United States in the western Pacific. Strategically important US military base." },
    { code: "mp", name: "Northern Mariana Islands", capital: "Saipan", tag: "territory", administeredBy: "USA", description: "Commonwealth of the United States in the western Pacific Ocean, north of Guam." },
    { code: "nc", name: "New Caledonia", capital: "Nouméa", tag: "territory", administeredBy: "France", description: "French special collectivity in the southwestern Pacific. Voted to remain part of France in referendums in 2018, 2020 and 2021." },
    { code: "nu", name: "Niue", capital: "Alofi", tag: "territory", administeredBy: "New Zealand (free association)", description: "Island nation in free association with New Zealand in the South Pacific. One of the world's largest coral islands." },
    { code: "nf", name: "Norfolk Island", capital: "Kingston", tag: "territory", administeredBy: "Australia", description: "External territory of Australia in the Pacific. Settled by descendants of HMS Bounty mutineers." },
    { code: "pn", name: "Pitcairn Islands", capital: "Adamstown", tag: "territory", administeredBy: "UK", description: "British Overseas Territory in the South Pacific. The least populous national jurisdiction on Earth." },
    { code: "wf", name: "Wallis and Futuna", capital: "Mata-Utu", tag: "territory", administeredBy: "France", description: "French overseas collectivity in the South Pacific, between Fiji and Samoa." },
  ],
  disputed: [],
};

// ─── HELPERS ──────────────────────────────────────────────────────────────

export const ALL_REGIONS = [EUROPE, NORTH_AMERICA, SOUTH_AMERICA, AFRICA, ASIA, OCEANIA];

export function getEntriesForLevel(region, level) {
  // level: "sovereign" | "territories" | "disputed"
  if (level === "sovereign") return region.sovereign;
  if (level === "territories") return [...region.sovereign, ...region.territories];
  if (level === "disputed") return [...region.sovereign, ...region.territories, ...region.disputed];
  return region.sovereign;
}

export function getEntryId(entry) {
  return entry.code || entry.name;
}

export function getFlagUrl(entry) {
  if (entry.flagUrl) return entry.flagUrl;
  return `https://flagcdn.com/w320/${entry.code}.png`;
}

export function countForLevel(region, level) {
  return getEntriesForLevel(region, level).length;
}

export function worldEntriesForLevel(level) {
  return ALL_REGIONS.flatMap(r => getEntriesForLevel(r, level));
}

export function territoriesOnlyEntries() {
  return ALL_REGIONS.flatMap(r => r.territories);
}

export function territoriesAndDisputedEntries() {
  return ALL_REGIONS.flatMap(r => [...r.territories, ...r.disputed]);
}
