/* Serve Ease recurring calendar. Cloud entries enhance this offline fallback. */
window.ServeEaseCelebrations = (function(){
"use strict";
const builtins = [
  {
    "id": "qatar-national",
    "name": "Qatar National Day",
    "month": 12,
    "day": 18,
    "region": "Qatar",
    "flag": "🇶🇦",
    "quote": "Celebrating Qatar’s unity, heritage and remarkable journey. Happy Qatar National Day!",
    "priority": 1
  },
  {
    "id": "qatar-sports",
    "name": "Qatar National Sports Day",
    "month": 2,
    "day": 0,
    "region": "Qatar",
    "flag": "🇶🇦",
    "quote": "Celebrating wellbeing, teamwork and an active community.",
    "priority": 2
  },
  {
    "id": "qatar-environment",
    "name": "Qatar Environment Day",
    "month": 2,
    "day": 26,
    "region": "Qatar",
    "flag": "🇶🇦",
    "quote": "Celebrating qatar environment day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 5
  },
  {
    "id": "qatar-family",
    "name": "Qatar Family Day",
    "month": 4,
    "day": 15,
    "region": "Qatar",
    "flag": "🇶🇦",
    "quote": "Celebrating qatar family day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 5
  },
  {
    "id": "uae-national",
    "name": "UAE National Day (Eid Al Etihad)",
    "month": 12,
    "day": 2,
    "region": "UAE",
    "flag": "🇦🇪",
    "quote": "Warm wishes to the United Arab Emirates on Eid Al Etihad.",
    "priority": 1
  },
  {
    "id": "uae-flag",
    "name": "UAE Flag Day",
    "month": 11,
    "day": 3,
    "region": "UAE",
    "flag": "🇦🇪",
    "quote": "Celebrating uae flag day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 5
  },
  {
    "id": "saudi-national",
    "name": "Saudi National Day",
    "month": 9,
    "day": 23,
    "region": "Saudi Arabia",
    "flag": "🇸🇦",
    "quote": "Celebrating the Kingdom of Saudi Arabia and its national heritage.",
    "priority": 1
  },
  {
    "id": "saudi-founding",
    "name": "Saudi Founding Day",
    "month": 2,
    "day": 22,
    "region": "Saudi Arabia",
    "flag": "🇸🇦",
    "quote": "Celebrating saudi founding day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 5
  },
  {
    "id": "oman-national",
    "name": "Oman National Day",
    "month": 11,
    "day": 20,
    "region": "Oman",
    "flag": "🇴🇲",
    "quote": "Warm greetings to the Sultanate of Oman on its National Day.",
    "priority": 1
  },
  {
    "id": "kuwait-national",
    "name": "Kuwait National Day",
    "month": 2,
    "day": 25,
    "region": "Kuwait",
    "flag": "🇰🇼",
    "quote": "Warm greetings to Kuwait on its National Day.",
    "priority": 1
  },
  {
    "id": "kuwait-liberation",
    "name": "Kuwait Liberation Day",
    "month": 2,
    "day": 26,
    "region": "Kuwait",
    "flag": "🇰🇼",
    "quote": "Celebrating kuwait liberation day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 5
  },
  {
    "id": "bahrain-national",
    "name": "Bahrain National Day",
    "month": 12,
    "day": 16,
    "region": "Bahrain",
    "flag": "🇧🇭",
    "quote": "Celebrating the Kingdom of Bahrain on its National Day.",
    "priority": 1
  },
  {
    "id": "india-republic",
    "name": "India Republic Day",
    "month": 1,
    "day": 26,
    "region": "India",
    "flag": "🇮🇳",
    "quote": "Celebrating the spirit of India’s Constitution and republic.",
    "priority": 1
  },
  {
    "id": "india-independence",
    "name": "India Independence Day",
    "month": 8,
    "day": 15,
    "region": "India",
    "flag": "🇮🇳",
    "quote": "Wishing India a joyful Independence Day.",
    "priority": 1
  },
  {
    "id": "india-gandhi",
    "name": "Gandhi Jayanti",
    "month": 10,
    "day": 2,
    "region": "India",
    "flag": "🇮🇳",
    "quote": "Honouring the values of peace and nonviolence.",
    "priority": 2
  },
  {
    "id": "india-children",
    "name": "India Children’s Day",
    "month": 11,
    "day": 14,
    "region": "India",
    "flag": "🇮🇳",
    "quote": "Celebrating india children’s day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 5
  },
  {
    "id": "india-teachers",
    "name": "India Teachers’ Day",
    "month": 9,
    "day": 5,
    "region": "India",
    "flag": "🇮🇳",
    "quote": "Celebrating india teachers’ day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 5
  },
  {
    "id": "new-year",
    "name": "New Year’s Day",
    "month": 1,
    "day": 1,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Wishing everyone a wonderful new year filled with opportunity.",
    "priority": 4
  },
  {
    "id": "education",
    "name": "International Day of Education",
    "month": 1,
    "day": 24,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating international day of education with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "women-science",
    "name": "International Day of Women and Girls in Science",
    "month": 2,
    "day": 11,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating international day of women and girls in science with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "social-justice",
    "name": "World Day of Social Justice",
    "month": 2,
    "day": 20,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating world day of social justice with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "women",
    "name": "International Women’s Day",
    "month": 3,
    "day": 8,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating the achievements and contributions of women everywhere.",
    "priority": 4
  },
  {
    "id": "happiness",
    "name": "International Day of Happiness",
    "month": 3,
    "day": 20,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating international day of happiness with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "water",
    "name": "World Water Day",
    "month": 3,
    "day": 22,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating world water day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "health",
    "name": "World Health Day",
    "month": 4,
    "day": 7,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating world health day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "earth",
    "name": "International Mother Earth Day",
    "month": 4,
    "day": 22,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating international mother earth day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "workers",
    "name": "International Workers’ Day",
    "month": 5,
    "day": 1,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Thank you to workers everywhere for their dedication and contributions.",
    "priority": 4
  },
  {
    "id": "families",
    "name": "International Day of Families",
    "month": 5,
    "day": 15,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating international day of families with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "biodiversity",
    "name": "International Day for Biological Diversity",
    "month": 5,
    "day": 22,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating international day for biological diversity with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "environment",
    "name": "World Environment Day",
    "month": 6,
    "day": 5,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Together for a cleaner, greener and more sustainable world.",
    "priority": 4
  },
  {
    "id": "oceans",
    "name": "World Oceans Day",
    "month": 6,
    "day": 8,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating world oceans day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "youth",
    "name": "International Youth Day",
    "month": 8,
    "day": 12,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating international youth day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "humanitarian",
    "name": "World Humanitarian Day",
    "month": 8,
    "day": 19,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating world humanitarian day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "literacy",
    "name": "International Literacy Day",
    "month": 9,
    "day": 8,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating international literacy day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "peace",
    "name": "International Day of Peace",
    "month": 9,
    "day": 21,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating international day of peace with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "tourism",
    "name": "World Tourism Day",
    "month": 9,
    "day": 27,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating world tourism day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "older-persons",
    "name": "International Day of Older Persons",
    "month": 10,
    "day": 1,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating international day of older persons with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "teachers",
    "name": "World Teachers’ Day",
    "month": 10,
    "day": 5,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Thank you to teachers who inspire generations.",
    "priority": 4
  },
  {
    "id": "mental-health",
    "name": "World Mental Health Day",
    "month": 10,
    "day": 10,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating world mental health day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "food",
    "name": "World Food Day",
    "month": 10,
    "day": 16,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating world food day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "un-day",
    "name": "United Nations Day",
    "month": 10,
    "day": 24,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating united nations day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "science",
    "name": "World Science Day for Peace and Development",
    "month": 11,
    "day": 10,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating world science day for peace and development with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "children",
    "name": "World Children’s Day",
    "month": 11,
    "day": 20,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating world children’s day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "volunteer",
    "name": "International Volunteer Day",
    "month": 12,
    "day": 5,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating international volunteer day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "human-rights",
    "name": "Human Rights Day",
    "month": 12,
    "day": 10,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating human rights day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "solidarity",
    "name": "International Human Solidarity Day",
    "month": 12,
    "day": 20,
    "region": "Worldwide",
    "flag": "🌍",
    "quote": "Celebrating international human solidarity day with our global community. Best wishes from Serve Ease Business Solutions.",
    "priority": 4
  },
  {
    "id": "christmas",
    "name": "Christmas Day",
    "month": 12,
    "day": 25,
    "region": "Worldwide",
    "flag": "🎄",
    "quote": "Merry Christmas! Wishing everyone celebrating peace, joy and happiness.",
    "priority": 1,
    "localPosters": [
      "celebration-assets/christmas.webp"
    ]
  },
  {
    "id": "new-year-eve",
    "name": "New Year’s Eve",
    "month": 12,
    "day": 31,
    "region": "Worldwide",
    "flag": "✨",
    "quote": "Wishing our global community a wonderful year ahead.",
    "priority": 4
  },
  {
    "id": "national-au",
    "name": "Australia Day",
    "month": 1,
    "day": 26,
    "region": "Australia",
    "flag": "🇦🇺",
    "quote": "Warm wishes to the people of Australia as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-at",
    "name": "Austria National Day",
    "month": 10,
    "day": 26,
    "region": "Austria",
    "flag": "🇦🇹",
    "quote": "Warm wishes to the people of Austria as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-bd",
    "name": "Bangladesh Independence Day",
    "month": 3,
    "day": 26,
    "region": "Bangladesh",
    "flag": "🇧🇩",
    "quote": "Warm wishes to the people of Bangladesh as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-be",
    "name": "Belgium National Day",
    "month": 7,
    "day": 21,
    "region": "Belgium",
    "flag": "🇧🇪",
    "quote": "Warm wishes to the people of Belgium as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-br",
    "name": "Brazil Independence Day",
    "month": 9,
    "day": 7,
    "region": "Brazil",
    "flag": "🇧🇷",
    "quote": "Warm wishes to the people of Brazil as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-bn",
    "name": "Brunei National Day",
    "month": 2,
    "day": 23,
    "region": "Brunei",
    "flag": "🇧🇳",
    "quote": "Warm wishes to the people of Brunei as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-ca",
    "name": "Canada Day",
    "month": 7,
    "day": 1,
    "region": "Canada",
    "flag": "🇨🇦",
    "quote": "Warm wishes to the people of Canada as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-cl",
    "name": "Chile National Day",
    "month": 9,
    "day": 18,
    "region": "Chile",
    "flag": "🇨🇱",
    "quote": "Warm wishes to the people of Chile as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-cn",
    "name": "China National Day",
    "month": 10,
    "day": 1,
    "region": "China",
    "flag": "🇨🇳",
    "quote": "Warm wishes to the people of China as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-co",
    "name": "Colombia National Day",
    "month": 7,
    "day": 20,
    "region": "Colombia",
    "flag": "🇨🇴",
    "quote": "Warm wishes to the people of Colombia as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-cr",
    "name": "Costa Rica Independence Day",
    "month": 9,
    "day": 15,
    "region": "Costa Rica",
    "flag": "🇨🇷",
    "quote": "Warm wishes to the people of Costa Rica as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-hr",
    "name": "Croatia National Day",
    "month": 5,
    "day": 30,
    "region": "Croatia",
    "flag": "🇭🇷",
    "quote": "Warm wishes to the people of Croatia as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-cz",
    "name": "Czechia National Day",
    "month": 10,
    "day": 28,
    "region": "Czechia",
    "flag": "🇨🇿",
    "quote": "Warm wishes to the people of Czechia as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-eg",
    "name": "Egypt National Day",
    "month": 7,
    "day": 23,
    "region": "Egypt",
    "flag": "🇪🇬",
    "quote": "Warm wishes to the people of Egypt as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-ee",
    "name": "Estonia Independence Day",
    "month": 2,
    "day": 24,
    "region": "Estonia",
    "flag": "🇪🇪",
    "quote": "Warm wishes to the people of Estonia as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-fi",
    "name": "Finland Independence Day",
    "month": 12,
    "day": 6,
    "region": "Finland",
    "flag": "🇫🇮",
    "quote": "Warm wishes to the people of Finland as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-fr",
    "name": "France National Day",
    "month": 7,
    "day": 14,
    "region": "France",
    "flag": "🇫🇷",
    "quote": "Warm wishes to the people of France as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-ge",
    "name": "Georgia National Day",
    "month": 5,
    "day": 26,
    "region": "Georgia",
    "flag": "🇬🇪",
    "quote": "Warm wishes to the people of Georgia as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-de",
    "name": "German Unity Day",
    "month": 10,
    "day": 3,
    "region": "Germany",
    "flag": "🇩🇪",
    "quote": "Warm wishes to the people of Germany as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-gh",
    "name": "Ghana Independence Day",
    "month": 3,
    "day": 6,
    "region": "Ghana",
    "flag": "🇬🇭",
    "quote": "Warm wishes to the people of Ghana as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-gr",
    "name": "Greece Independence Day",
    "month": 3,
    "day": 25,
    "region": "Greece",
    "flag": "🇬🇷",
    "quote": "Warm wishes to the people of Greece as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-is",
    "name": "Iceland National Day",
    "month": 6,
    "day": 17,
    "region": "Iceland",
    "flag": "🇮🇸",
    "quote": "Warm wishes to the people of Iceland as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-id",
    "name": "Indonesia Independence Day",
    "month": 8,
    "day": 17,
    "region": "Indonesia",
    "flag": "🇮🇩",
    "quote": "Warm wishes to the people of Indonesia as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-ie",
    "name": "St Patrick’s Day",
    "month": 3,
    "day": 17,
    "region": "Ireland",
    "flag": "🇮🇪",
    "quote": "Warm wishes to the people of Ireland as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-it",
    "name": "Italy Republic Day",
    "month": 6,
    "day": 2,
    "region": "Italy",
    "flag": "🇮🇹",
    "quote": "Warm wishes to the people of Italy as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-jp",
    "name": "Emperor’s Birthday",
    "month": 2,
    "day": 23,
    "region": "Japan",
    "flag": "🇯🇵",
    "quote": "Warm wishes to the people of Japan as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-jo",
    "name": "Jordan National Day",
    "month": 5,
    "day": 25,
    "region": "Jordan",
    "flag": "🇯🇴",
    "quote": "Warm wishes to the people of Jordan as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-ke",
    "name": "Jamhuri Day",
    "month": 12,
    "day": 12,
    "region": "Kenya",
    "flag": "🇰🇪",
    "quote": "Warm wishes to the people of Kenya as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-my",
    "name": "Malaysia National Day",
    "month": 8,
    "day": 31,
    "region": "Malaysia",
    "flag": "🇲🇾",
    "quote": "Warm wishes to the people of Malaysia as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-mv",
    "name": "Maldives Independence Day",
    "month": 7,
    "day": 26,
    "region": "Maldives",
    "flag": "🇲🇻",
    "quote": "Warm wishes to the people of Maldives as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-mt",
    "name": "Malta Independence Day",
    "month": 9,
    "day": 21,
    "region": "Malta",
    "flag": "🇲🇹",
    "quote": "Warm wishes to the people of Malta as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-mx",
    "name": "Mexico Independence Day",
    "month": 9,
    "day": 16,
    "region": "Mexico",
    "flag": "🇲🇽",
    "quote": "Warm wishes to the people of Mexico as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-ma",
    "name": "Morocco Throne Day",
    "month": 7,
    "day": 30,
    "region": "Morocco",
    "flag": "🇲🇦",
    "quote": "Warm wishes to the people of Morocco as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-nz",
    "name": "Waitangi Day",
    "month": 2,
    "day": 6,
    "region": "New Zealand",
    "flag": "🇳🇿",
    "quote": "Warm wishes to the people of New Zealand as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-no",
    "name": "Norway Constitution Day",
    "month": 5,
    "day": 17,
    "region": "Norway",
    "flag": "🇳🇴",
    "quote": "Warm wishes to the people of Norway as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-pk",
    "name": "Pakistan Day",
    "month": 3,
    "day": 23,
    "region": "Pakistan",
    "flag": "🇵🇰",
    "quote": "Warm wishes to the people of Pakistan as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-pe",
    "name": "Peru Independence Day",
    "month": 7,
    "day": 28,
    "region": "Peru",
    "flag": "🇵🇪",
    "quote": "Warm wishes to the people of Peru as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-ph",
    "name": "Philippines Independence Day",
    "month": 6,
    "day": 12,
    "region": "Philippines",
    "flag": "🇵🇭",
    "quote": "Warm wishes to the people of Philippines as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-pt",
    "name": "Portugal Day",
    "month": 6,
    "day": 10,
    "region": "Portugal",
    "flag": "🇵🇹",
    "quote": "Warm wishes to the people of Portugal as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-ro",
    "name": "Romania National Day",
    "month": 12,
    "day": 1,
    "region": "Romania",
    "flag": "🇷🇴",
    "quote": "Warm wishes to the people of Romania as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-sg",
    "name": "Singapore National Day",
    "month": 8,
    "day": 9,
    "region": "Singapore",
    "flag": "🇸🇬",
    "quote": "Warm wishes to the people of Singapore as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-za",
    "name": "Freedom Day",
    "month": 4,
    "day": 27,
    "region": "South Africa",
    "flag": "🇿🇦",
    "quote": "Warm wishes to the people of South Africa as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-es",
    "name": "Spain National Day",
    "month": 10,
    "day": 12,
    "region": "Spain",
    "flag": "🇪🇸",
    "quote": "Warm wishes to the people of Spain as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-lk",
    "name": "Sri Lanka Independence Day",
    "month": 2,
    "day": 4,
    "region": "Sri Lanka",
    "flag": "🇱🇰",
    "quote": "Warm wishes to the people of Sri Lanka as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-ch",
    "name": "Swiss National Day",
    "month": 8,
    "day": 1,
    "region": "Switzerland",
    "flag": "🇨🇭",
    "quote": "Warm wishes to the people of Switzerland as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-tz",
    "name": "Tanzania Union Day",
    "month": 4,
    "day": 26,
    "region": "Tanzania",
    "flag": "🇹🇿",
    "quote": "Warm wishes to the people of Tanzania as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-tn",
    "name": "Tunisia National Day",
    "month": 3,
    "day": 20,
    "region": "Tunisia",
    "flag": "🇹🇳",
    "quote": "Warm wishes to the people of Tunisia as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-tr",
    "name": "Türkiye Republic Day",
    "month": 10,
    "day": 29,
    "region": "Türkiye",
    "flag": "🇹🇷",
    "quote": "Warm wishes to the people of Türkiye as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-ua",
    "name": "Ukraine Independence Day",
    "month": 8,
    "day": 24,
    "region": "Ukraine",
    "flag": "🇺🇦",
    "quote": "Warm wishes to the people of Ukraine as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-us",
    "name": "United States Independence Day",
    "month": 7,
    "day": 4,
    "region": "United States",
    "flag": "🇺🇸",
    "quote": "Warm wishes to the people of United States as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-uy",
    "name": "Uruguay Independence Day",
    "month": 8,
    "day": 25,
    "region": "Uruguay",
    "flag": "🇺🇾",
    "quote": "Warm wishes to the people of Uruguay as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-vn",
    "name": "Vietnam National Day",
    "month": 9,
    "day": 2,
    "region": "Vietnam",
    "flag": "🇻🇳",
    "quote": "Warm wishes to the people of Vietnam as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-zw",
    "name": "Zimbabwe Independence Day",
    "month": 4,
    "day": 18,
    "region": "Zimbabwe",
    "flag": "🇿🇼",
    "quote": "Warm wishes to the people of Zimbabwe as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-dz",
    "name": "Algeria Revolution Day",
    "month": 11,
    "day": 1,
    "region": "Algeria",
    "flag": "🇩🇿",
    "quote": "Warm wishes to the people of Algeria as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-ar",
    "name": "Argentina May Revolution Day",
    "month": 5,
    "day": 25,
    "region": "Argentina",
    "flag": "🇦🇷",
    "quote": "Warm wishes to the people of Argentina as they mark this important occasion.",
    "priority": 5
  },
  {
    "id": "national-pl",
    "name": "Poland Constitution Day",
    "month": 5,
    "day": 3,
    "region": "Poland",
    "flag": "🇵🇱",
    "quote": "Warm wishes to the people of Poland as they mark this important occasion.",
    "priority": 5
  }
];
let events = builtins.map(e=>({...e}));
function dateFor(e,year){
 if(e.eventDate && !e.annual) return new Date(e.eventDate+'T00:00:00Z');
 if(e.id==='qatar-sports' && !e.eventDate){const first=new Date(Date.UTC(year,1,1)).getUTCDay();return new Date(Date.UTC(year,1,1+(2-first+7)%7+7));}
 // Leap-day recurrences occur only in leap years.
 const date=new Date(Date.UTC(year,e.month-1,e.day));
 return date.getUTCMonth()===e.month-1?date:null;
}
function qatarToday(){
 const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Qatar',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
 const get=k=>+parts.find(x=>x.type===k).value;return new Date(Date.UTC(get('year'),get('month')-1,get('day')));
}
function matches(date){return events.filter(e=>dateFor(e,date.getUTCFullYear())?.getTime()===date.getTime()).sort((a,b)=>a.priority-b.priority||a.name.localeCompare(b.name));}
function next(date){
 return events.flatMap(e=>{
   if(e.eventDate&&!e.annual){const d=dateFor(e,date.getUTCFullYear());return d>=date?[{event:e,date:d}]:[];}
   for(let y=date.getUTCFullYear();y<=date.getUTCFullYear()+8;y++){const d=dateFor(e,y);if(d&&d>=date)return [{event:e,date:d}];}
   return [];
 }).sort((a,b)=>a.date-b.date||a.event.priority-b.event.priority||a.event.name.localeCompare(b.event.name));
}
function formatDate(date){return new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(date);}
function mergeCloud(rows){
 const merged=new Map(builtins.map(e=>[e.id,{...e}]));
 for(const row of rows||[]){
  if(!row||typeof row.id!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(row.event_date||''))continue;
  const [,month,day]=row.event_date.split('-').map(Number);
  const base=merged.get(row.id);
  merged.set(row.id,{id:row.id,name:row.title,region:row.region,flag:row.emoji||'🌍',quote:row.greeting,priority:row.priority??4,month,day,eventDate:row.event_date,annual:row.annual,posterPaths:row.poster_paths||[],localPosters:row.poster_paths?.length?[]:base?.localPosters||[],cloud:true});
 }
 events=[...merged.values()];
 return events;
}
return {get events(){return events;},builtins,dateFor,qatarToday,matches,next,formatDate,mergeCloud};
})();
