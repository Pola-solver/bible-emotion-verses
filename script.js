const verses = {

happy: [

"This is the day the Lord has made; let us rejoice and be glad in it. — Psalm 118:24",
"Rejoice in the Lord always. I will say it again: Rejoice! — Philippians 4:4",
"A joyful heart is good medicine. — Proverbs 17:22",
"The joy of the Lord is your strength. — Nehemiah 8:10",
"Serve the Lord with gladness. — Psalm 100:2",
"You turned my mourning into dancing. — Psalm 30:11",
"Happy are the people whose God is the Lord. — Psalm 144:15",
"Ask and you will receive, and your joy will be complete. — John 16:24"

],

anxious: [

"Do not be anxious about anything. — Philippians 4:6",
"Cast all your anxiety on Him because He cares for you. — 1 Peter 5:7",
"When I am afraid, I put my trust in You. — Psalm 56:3",
"Do not fear, for I am with you. — Isaiah 41:10",
"Peace I leave with you; My peace I give you. — John 14:27",
"The Lord is my light and my salvation—whom shall I fear? — Psalm 27:1",
"Be still, and know that I am God. — Psalm 46:10",
"Trust in the Lord with all your heart. — Proverbs 3:5"

],

thankful: [

"Give thanks to the Lord, for He is good. — Psalm 107:1",
"Give thanks in all circumstances. — 1 Thessalonians 5:18",
"Enter His gates with thanksgiving. — Psalm 100:4",
"Thanks be to God for His indescribable gift! — 2 Corinthians 9:15",
"I will give thanks to You, Lord, with all my heart. — Psalm 9:1",
"Let us come before Him with thanksgiving. — Psalm 95:2",
"Give thanks to the Lord, call on His name. — Psalm 105:1",
"Always giving thanks to God the Father for everything. — Ephesians 5:20"

],

lonely: [

"Never will I leave you; never will I forsake you. — Hebrews 13:5",
"The Lord is close to the brokenhearted. — Psalm 34:18",
"I am with you always. — Matthew 28:20",
"God sets the lonely in families. — Psalm 68:6",
"I will not leave you as orphans. — John 14:18",
"The Lord Himself goes before you and will be with you. — Deuteronomy 31:8",
"The eternal God is your refuge. — Deuteronomy 33:27",
"Though my father and mother forsake me, the Lord will receive me. — Psalm 27:10"

],

angry: [

"In your anger do not sin. — Ephesians 4:26",
"Everyone should be quick to listen, slow to speak and slow to become angry. — James 1:19",
"A gentle answer turns away wrath. — Proverbs 15:1",
"Refrain from anger and turn from wrath. — Psalm 37:8",
"Human anger does not produce the righteousness that God desires. — James 1:20",
"Get rid of all bitterness, rage and anger. — Ephesians 4:31",
"Blessed are the peacemakers. — Matthew 5:9",
"Love is patient, love is kind. — 1 Corinthians 13:4"

],

sad: [

"He heals the brokenhearted and binds up their wounds. — Psalm 147:3",
"Blessed are those who mourn, for they will be comforted. — Matthew 5:4",
"Weeping may stay for the night, but rejoicing comes in the morning. — Psalm 30:5",
"Come to me, all you who are weary and burdened. — Matthew 11:28",
"Jesus wept. — John 11:35",
"You keep track of all my sorrows. — Psalm 56:8",
"The righteous cry out, and the Lord hears them. — Psalm 34:17",
"He will wipe every tear from their eyes. — Revelation 21:4"

]

};

let currentCategory = "";

function showCategory(category){

    currentCategory = category;

    document
        .getElementById("verseCard")
        .classList
        .remove("hidden");

    document.getElementById("categoryTitle").innerText =
        category.charAt(0).toUpperCase() +
        category.slice(1);

    nextVerse();
}

function nextVerse(){

    const list = verses[currentCategory];

    const randomIndex =
        Math.floor(Math.random() * list.length);

    document.getElementById("verseText").innerText =
        list[randomIndex];
}