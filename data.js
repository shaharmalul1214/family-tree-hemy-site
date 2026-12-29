/*
  Family tree database. Open index.html in a browser to see it.
  The value assigned below is strict JSON (double quotes, no comments, no trailing commas).

  EVIDENCE RULES
  - Every name, fact and family link has "status" and "sources" (a list of source ids).
      "documented"  a document or archive record says so (source kind: document, record, grave, photo, book)
      "family"      a relative told us (source kind: interview; say who and when)
      "guess"       an inference, a record that matches only by name, or an unsourced online tree (Geni, MyHeritage...)
  - Never present a guess as documented. A record found in an archive stays "guess" and becomes a
    "confirm" question until the user has checked parents' names, ages and places and confirmed it.
  - Old lists often misspell names and get ages wrong: keep the record's spelling as a "variant" name
    and the age exactly as written in "age".

  FORMATS
  - Dates: "1932", "1932-05", "1932-05-14", "~1932" about, "<1940" before, ">1920" after, "1930/1934" between.
    The date as written (Hebrew calendar, original language) goes in "dateText".
  - Person: {"id","sex":"M|F|U","living":true|false|null,"label","noGaps","names":[...],"facts":[...],"notes"}
    "label" is shown while the name is unknown ("Your mother"); "noGaps" leaves the person out of the gap list.
  - Name: {"kind","he","latin","status","sources","note"}; the first name is the main one.
    kind: birth | hebrew | religious | maiden | married | changed | nickname | variant | aka
  - Fact: {"type","date","dateText","place","from","via","ship","age","value","status","sources","note"}
    type: birth, death, burial, immigration, emigration, residence, occupation, military, education,
    namechange, citizenship, other. place/from/via are place ids. value is free text (cemetery and plot, job...).
  - Relation: {"type":"parent","parent","child","kind":"birth|adoptive|step","status","sources","note"}
              {"type":"spouse","a","b","date","dateText","place","status","sources","note"}
  - Place: {"id","name":"Town, Country","he","lat","lng","note"}; note old names and border changes.
  - Source: {"id","kind","title","date","dateText","repository","ref","url","files":["documents/..."],
             "language","holder","people":[ids],"transcription","translation","note"}
    kind: document | record | grave | photo | book | interview | website | other
  - Question: {"id","kind":"ask|confirm|research","text","people":[ids],"ask":"who to ask",
               "record":"source id (confirm)","fits","conflicts","status":"open|answered|closed","answer","sources"}
  - Log: {"date","where","url","query","result","people":[ids],"sources":[ids]}; log searches that found nothing too.
  - Story: {"id","title","period","status":"documented|family|guess|mixed","lead","paragraphs":[...],"people":[ids],
            "sources":[ids],"image":"documents/...","open":"what is still unknown","questions":[ids],"lang":"he"}
    English versions: "title_en","period_en","lead_en","paragraphs_en","open_en". Questions: "text" (Hebrew) and "text_en".
    People may have "label_he"; meta may have "title_he".
    In story text, [S5] links a source and [[P3|name]] links a person. Hedge every guess in the wording.
*/
window.FAMILY = {
 "meta": {
  "title": "Mother's family: Shapira and Hemi",
  "title_he": "משפחת אמא: שפירא והמי",
  "rootId": "P0",
  "updated": "2026-12-29"
 },
 "people": [
  {
   "id": "P0",
   "sex": "U",
   "living": true,
   "label": "You",
   "label_he": "אני",
   "noGaps": true,
   "names": [],
   "facts": [],
   "notes": "The person this tree is for. Only the mother's side is being researched."
  },
  {
   "id": "P1",
   "sex": "F",
   "living": null,
   "label": "Your mother",
   "label_he": "אמא שלך",
   "names": [
    {
     "he": "סמדר מלול",
     "latin": "Smadar Malloul",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "kind": "maiden",
     "he": "סמדר שפירא",
     "latin": "Smadar Shapira",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "Follows from her parents, Israel and Sharina Shapira."
    },
    {
     "kind": "nickname",
     "latin": "Smadi Malloul",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ],
     "note": "Smadi is short for Smadar."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1969-11-01",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ]
    }
   ],
   "notes": "Daughter of Israel and Sharina Shapira, so born Shapira; Malloul is her married name (her husband is Ami Malloul)."
  },
  {
   "id": "P2",
   "sex": "M",
   "living": false,
   "names": [
    {
     "he": "ישראל שפירא",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "kind": "aka",
     "latin": "Isidore Shapira",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ]
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1931-02-10",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ]
    },
    {
     "type": "birth",
     "place": "PL1",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "type": "death",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "Year and place not certain.",
     "date": "2011",
     "place": "PL9"
    },
    {
     "type": "burial",
     "place": "PL17",
     "value": "Old Herzliya cemetery (Pinsker Street)",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "Plot not known yet (Q10)."
    }
   ],
   "notes": "Saadia (Felix) Shapira is his brother. He came from Egypt; when he immigrated is not known yet."
  },
  {
   "id": "P3",
   "sex": "F",
   "living": true,
   "names": [
    {
     "kind": "married",
     "he": "שרינה שפירא",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "kind": "maiden",
     "latin": "Sarina Hemy",
     "he": "שרינה המי",
     "status": "documented",
     "sources": [
      "S5",
      "S1"
     ],
     "note": "Spelling used in Rome in 1951. Also written Sharina Hemi; the surname also appears as חמי."
    },
    {
     "kind": "aka",
     "latin": "Nina Shapira",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ]
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1930-11-15",
     "place": "PL2",
     "status": "documented",
     "sources": [
      "S5",
      "S2",
      "S1"
     ],
     "note": "Sources agree on the date and place; an early mention of Cairo was later corrected to Alexandria."
    },
    {
     "type": "citizenship",
     "date": "1951-03",
     "value": "Egyptian",
     "status": "documented",
     "sources": [
      "S5"
     ],
     "note": "Her original nationality."
    },
    {
     "type": "residence",
     "date": "1951-02",
     "place": "PL8",
     "from": "PL3",
     "value": "Sent to Naples",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "February 1951 (also given as 1950) is probably when she left Egypt for Italy; she reached Israel only on 7.5.1951, on the Kedmah (Q28)."
    },
    {
     "type": "residence",
     "date": "1951-03",
     "place": "PL11",
     "value": "Via Rasella 29, Rome",
     "status": "documented",
     "sources": [
      "S5"
     ],
     "note": "Her mother had the same address on 14.3.1951."
    },
    {
     "type": "other",
     "date": "1951-03-29",
     "place": "PL11",
     "value": "Received an Israeli immigrant visa",
     "status": "documented",
     "sources": [
      "S5"
     ],
     "note": "She travelled at her own expense."
    },
    {
     "type": "immigration",
     "date": "1951-05-07",
     "ship": "Kedmah (קדמה)",
     "status": "documented",
     "sources": [
      "S7",
      "S1"
     ],
     "note": "Arrived on the Kedmah (row 10, born 1930) in the family unit of her mother, Simha Hemi (row 9), five weeks after receiving the visa. Consistent with the Rome cards in every detail; confirmed (Q28)."
    },
    {
     "type": "residence",
     "date": "1951-05-07",
     "place": "PL12",
     "value": "Sent to ש.ע. (Sha'ar Ha'aliya reception camp)",
     "status": "documented",
     "sources": [
      "S7",
      "S1"
     ],
     "note": "Sent there with her mother's family unit; confirmed (Q28)."
    },
    {
     "type": "residence",
     "date": "1951",
     "place": "PL9",
     "value": "First home in Israel",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "Sent there after her arrival in Israel."
    }
   ],
   "notes": "Living, so questions can be put to her directly. She travelled with her mother Semha (Allegra); their Rome registration numbers are Ro-0717 and Ro-0718."
  },
  {
   "id": "P4",
   "sex": "M",
   "living": false,
   "names": [
    {
     "he": "יוסף המי",
     "latin": "Joseph Hemi",
     "status": "documented",
     "sources": [
      "S2",
      "S3"
     ]
    },
    {
     "kind": "variant",
     "he": "יוסף המי",
     "status": "documented",
     "sources": [
      "S3",
      "S5"
     ],
     "note": "Named as the father of Clement (1949) and of Sarina (1951)."
    },
    {
     "kind": "variant",
     "latin": "Joseph Mordoh",
     "status": "guess",
     "sources": [
      "S16"
     ],
     "note": "Groom of Simha Elazra, Alexandria, 1912; Mordoh may stand for his father Mordechai. Not confirmed (Q50)."
    },
    {
     "kind": "variant",
     "latin": "Giuseppe Hemy",
     "note": "Italian form of his name.",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1888-02-03",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ]
    },
    {
     "type": "birth",
     "place": "PL13",
     "status": "guess",
     "sources": [
      "S1"
     ],
     "note": "Uncertain: possibly Italy, possibly elsewhere."
    },
    {
     "type": "military",
     "value": "Italian army",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "Date not known; he was 26 to 30 during the First World War."
    },
    {
     "type": "death",
     "date": "~1982",
     "status": "family",
     "sources": [
      "S2"
     ],
     "note": "Handwritten note on the family list (about 1982, aged 94); does not match the gravestone (S15)."
    },
    {
     "type": "death",
     "date": "1969-02-07",
     "dateText": "י\"ט שבט תשכ\"ט",
     "status": "documented",
     "sources": [
      "S15",
      "S1"
     ],
     "note": "Aged 81, matching the birth date."
    },
    {
     "type": "burial",
     "date": "1969-02",
     "value": "Holon cemetery",
     "status": "documented",
     "sources": [
      "S15",
      "S1"
     ],
     "note": "Plot not yet recorded (Q49).",
     "place": "PL10"
    },
    {
     "type": "birth",
     "place": "PL18",
     "status": "guess",
     "sources": [
      "S17"
     ],
     "note": "Possibly: a 1935 Alexandria marriage authorization lists a witness 'Youssef, son of Mordoch', aged 46, born in Haifa, an Italian national; the surname is not given (Q51)."
    },
    {
     "type": "marriage",
     "date": "1912-03",
     "place": "PL2",
     "value": "Joseph Mordoh and Simha Elazra, wedding announced for before Passover",
     "status": "guess",
     "sources": [
      "S16"
     ],
     "note": "Not confirmed (Q50). Their eldest daughter was born in 1912 and Jacquitto on 3.5.1913, so the parents probably married by 1911, earlier than this notice."
    },
    {
     "type": "citizenship",
     "date": "1935",
     "value": "Italian",
     "status": "guess",
     "sources": [
      "S17"
     ],
     "note": "If he is the 1935 witness (Q51)."
    }
   ],
   "notes": "Died on 7.2.1969, aged 81 (S15). He is not on the 1951 Kedmah list with his wife and daughter; when he came to Israel is not known (Q25). Son of Mordechai and Sara (née Mizrahi) Hami. His Italian nationality passed to his children: Annette left Egypt on an Italian passport (S21)."
  },
  {
   "id": "P5",
   "sex": "F",
   "living": false,
   "names": [
    {
     "he": "אליגרה המי",
     "latin": "Allegra Hemi",
     "status": "documented",
     "sources": [
      "S2",
      "S3"
     ]
    },
    {
     "kind": "hebrew",
     "latin": "Semha Hemy",
     "he": "שמחה המי",
     "status": "documented",
     "sources": [
      "S6",
      "S5",
      "S1",
      "S14"
     ],
     "note": "Used in Rome in 1951."
    },
    {
     "kind": "variant",
     "he": "אליגרה המי",
     "status": "documented",
     "sources": [
      "S3"
     ],
     "note": "Named as the mother of Clement (1949)."
    },
    {
     "kind": "maiden",
     "he": "אליגרה אלעזרא",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "Uncertain: אלעזרא or אלעזרי. Lazra and Elazra are forms of one Moroccan Jewish surname (Laredo, No. 111)."
    },
    {
     "kind": "maiden",
     "he": "שמחה אלעזרא",
     "latin": "Simha Elazra",
     "status": "guess",
     "sources": [
      "S16"
     ],
     "note": "Bride on an Alexandria wedding list of 1912; not confirmed (Q50)."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1894",
     "place": "PL14",
     "status": "documented",
     "sources": [
      "S6"
     ],
     "note": "The only record that names a birthplace; nothing found contradicts it. Probably her birthplace, but not proven (Q30, Q33)."
    },
    {
     "type": "birth",
     "date": "1896",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Year only; sources differ: 1896 or 1894."
    },
    {
     "type": "birth",
     "value": "Tiberias or Safed",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "She lived in Tiberias at least for a time; whether she was born there is not known. No Elazra or Lazra family appears in the Montefiore censuses of Tiberias and Safed, 1839–1875 (Q30)."
    },
    {
     "type": "residence",
     "date": "1951-03",
     "place": "PL11",
     "value": "Via Rasella 29, Rome",
     "status": "documented",
     "sources": [
      "S6"
     ],
     "note": "As of 14.3.1951."
    },
    {
     "type": "other",
     "date": "1951-03-29",
     "place": "PL11",
     "value": "Received an Israeli immigrant visa",
     "status": "documented",
     "sources": [
      "S6"
     ]
    },
    {
     "type": "immigration",
     "date": "1951-05-07",
     "ship": "Kedmah (קדמה)",
     "value": "List number 25057",
     "status": "documented",
     "sources": [
      "S7",
      "S1"
     ],
     "note": "Arrived on the Kedmah as Simha Hemi (row 9, no. 25057), born 1894, daughter of Yaakov, with Sharina (born 1930); sent to Sha'ar Ha'aliya. Consistent with her Rome card; confirmed (Q28)."
    },
    {
     "type": "residence",
     "date": "1951-05-07",
     "place": "PL12",
     "value": "Sent to ש.ע. (Sha'ar Ha'aliya reception camp)",
     "status": "documented",
     "sources": [
      "S7",
      "S1"
     ]
    },
    {
     "type": "burial",
     "place": "PL9",
     "value": "Herzliya cemetery (בית העלמין הרצליה)",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "Date of death and plot not known yet (Q26)."
    },
    {
     "type": "burial",
     "place": "PL17",
     "value": "Probably the old cemetery on Pinsker Street",
     "status": "guess",
     "sources": [
      "S9"
     ],
     "note": "Herzliya's new cemetery opened only in 2011, so she is probably buried in the old one (Q26)."
    },
    {
     "type": "death",
     "date": "1980-10-12",
     "dateText": "ב' חשון תשמ\"א",
     "status": "documented",
     "sources": [
      "S14"
     ],
     "note": "Aged 86."
    },
    {
     "type": "birth",
     "date": "~1894",
     "status": "documented",
     "sources": [
      "S14"
     ],
     "note": "From her age at death (86, October 1980)."
    },
    {
     "type": "marriage",
     "date": "1912-03",
     "place": "PL2",
     "value": "Joseph Mordoh and Simha Elazra, wedding announced for before Passover",
     "status": "guess",
     "sources": [
      "S16"
     ],
     "note": "If this notice is hers, she married in Alexandria about March 1912 (Q50). Their eldest daughter was born in 1912 and Jacquitto on 3.5.1913, so the parents probably married by 1911, earlier than this notice."
    },
    {
     "type": "residence",
     "place": "PL20",
     "value": "Lived in Tiberias; was there during a major earthquake",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "When, and for how long, is not known (Q54)."
    },
    {
     "type": "other",
     "date": "1927-07-11",
     "place": "PL20",
     "value": "Probably in Tiberias during the earthquake of 11 July 1927",
     "status": "guess",
     "sources": [
      "S1",
      "S19"
     ],
     "note": "The great Galilee earthquake of 1837 was before her birth; the 1927 earthquake heavily damaged Tiberias, so it is probably the one remembered (Q54)."
    },
    {
     "type": "other",
     "place": "PL20",
     "value": "Sent to Egypt as a child after her parents were murdered in Tiberias",
     "note": "Family tradition (Q54).",
     "status": "family",
     "sources": [
      "S21"
     ]
    },
    {
     "type": "occupation",
     "value": "Seamstress in a haute couture workshop in Egypt",
     "status": "family",
     "sources": [
      "S21"
     ]
    },
    {
     "type": "other",
     "value": "Made a gala dress with hundreds of pearls and sequins for Josephine Baker",
     "note": "Family tradition.",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "notes": "Her father was Yaakov (יעקוב); her mother was Hanna (חנה)."
  },
  {
   "id": "P6",
   "sex": "M",
   "living": false,
   "names": [
    {
     "he": "קלם המי",
     "latin": "Clement Hemy",
     "status": "documented",
     "sources": [
      "S4",
      "S1"
     ],
     "note": "Arabic form (probable reading): كليمان حيمي. The Hebrew form uses his short name, Clem (קלם), with the surname transliterated."
    },
    {
     "kind": "nickname",
     "latin": "Clem Hemi",
     "status": "documented",
     "sources": [
      "S2"
     ]
    },
    {
     "kind": "variant",
     "he": "קלימן המי",
     "status": "documented",
     "sources": [
      "S3"
     ],
     "note": "Written in 1949 with first and family names reversed."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1926-08-23",
     "status": "documented",
     "sources": [
      "S4",
      "S2"
     ],
     "note": "Sources agree on the date; birthplace not known."
    },
    {
     "type": "residence",
     "date": "1946-10",
     "place": "PL1",
     "status": "documented",
     "sources": [
      "S4"
     ],
     "note": "As of 9 Oct 1946."
    },
    {
     "type": "occupation",
     "date": "1946-10",
     "value": "Operator",
     "status": "documented",
     "sources": [
      "S4"
     ]
    },
    {
     "type": "emigration",
     "date": "1949-08-14",
     "place": "PL2",
     "status": "documented",
     "sources": [
      "S4"
     ],
     "note": "Date of the medical (quarantine) clearance at Alexandria."
    },
    {
     "type": "other",
     "date": "1949-08-17",
     "place": "PL4",
     "value": "Transit through Italy",
     "status": "documented",
     "sources": [
      "S4"
     ],
     "note": "Italian transit visa from Cairo, 11.8.1949. Entered at Brindisi 17.8.1949; Israeli immigrant visa issued in Rome; left from Venice 23.8.1949."
    },
    {
     "type": "immigration",
     "date": "1949-08-30",
     "place": "PL6",
     "via": "PL5",
     "ship": "Abbazia (אבציה)",
     "age": "23",
     "value": "Immigrant certificate 47161",
     "status": "documented",
     "sources": [
      "S3",
      "S4"
     ],
     "note": "Israeli border-control stamp no. 3982 is dated 31.8.1949."
    },
    {
     "type": "residence",
     "date": "1949-08-30",
     "place": "PL7",
     "value": "Pardes Hanna D immigrant camp",
     "status": "documented",
     "sources": [
      "S3"
     ],
     "note": "Where he was sent on arrival."
    },
    {
     "type": "other",
     "date": "1946-10-14",
     "value": "Visa for Cyrenaica (British Military Administration)",
     "status": "documented",
     "sources": [
      "S4"
     ]
    },
    {
     "type": "other",
     "date": "1947-01-24",
     "value": "Visa for Cyrenaica (British Military Administration), no. 2275",
     "status": "documented",
     "sources": [
      "S4"
     ]
    },
    {
     "type": "death",
     "date": "<2021-03-13",
     "note": "By March 2021 he was the last of Sharina's brothers to have died.",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "notes": "Sharina's brother: both are children of Joseph and Allegra Hemi. In Israel he worked on the road to Ein Gev and in fishing at the kibbutz, and served in combat engineering."
  },
  {
   "id": "P7",
   "sex": "M",
   "living": null,
   "names": [
    {
     "he": "ז'קיטו המי",
     "latin": "Jacquitto Hemi",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ],
     "note": "Also written זקיטו."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1913-05-03",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Sharina's brother, the eldest of the known siblings."
  },
  {
   "id": "P8",
   "sex": "M",
   "living": null,
   "names": [
    {
     "he": "מארק המי",
     "latin": "Marc Hemi",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ],
     "note": "The Hebrew surname is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1914-12-08",
     "status": "documented",
     "sources": [
      "S2"
     ]
    },
    {
     "type": "residence",
     "date": "1941",
     "place": "PL1",
     "value": "Hotel Tewfik, 29 Rue Tewfik, Cairo",
     "status": "guess",
     "sources": [
      "S8"
     ],
     "note": "A Marc Hemy, employee at the S.O.P. printing works. Name match only; not confirmed (Q36)."
    },
    {
     "type": "occupation",
     "date": "1941",
     "value": "Employee at the S.O.P. printing works",
     "status": "guess",
     "sources": [
      "S8"
     ],
     "note": "Name match only; not confirmed (Q36)."
    }
   ],
   "notes": "Sharina's brother. He married twice, to Vicky and to Fanny; the order of the marriages is not known. Andrée and Rosi are his daughters with Vicky."
  },
  {
   "id": "P9",
   "sex": "M",
   "living": null,
   "names": [
    {
     "he": "פליקס המי",
     "latin": "Felix Hemi",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ],
     "note": "Hebrew spelling of the surname is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1920-02-11",
     "status": "documented",
     "sources": [
      "S2"
     ]
    },
    {
     "type": "residence",
     "date": "1941",
     "place": "PL1",
     "value": "16 Rue Gaafar, Cairo",
     "status": "guess",
     "sources": [
      "S8"
     ],
     "note": "Name match only. Felix would have been 21, young for a financial editor, so this may be an older Felix Hemy (Q36)."
    },
    {
     "type": "occupation",
     "date": "1941",
     "value": "Financial editor, The Egyptian Gazette",
     "status": "guess",
     "sources": [
      "S8"
     ],
     "note": "Name match only; not confirmed (Q36)."
    }
   ],
   "notes": "Sharina's brother."
  },
  {
   "id": "P10",
   "sex": "M",
   "living": null,
   "names": [
    {
     "he": "אליו המי",
     "latin": "Elio Hemi",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ],
     "note": "Hebrew spelling of the surname is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1922-02-23",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Sharina's brother. His wife is Mimi."
  },
  {
   "id": "P11",
   "sex": "F",
   "living": false,
   "names": [
    {
     "kind": "married",
     "he": "אנט רוסו",
     "latin": "Annette Rousso",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ],
     "note": "Hebrew spelling of the surname is a transliteration."
    },
    {
     "kind": "maiden",
     "latin": "Annette Hemi",
     "he": "אנט המי",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "Maiden name follows from her being Sharina's sister."
    },
    {
     "kind": "variant",
     "latin": "Annette Hemy",
     "status": "guess",
     "sources": [
      "S18"
     ],
     "note": "Birth surname in the French register of deaths (Q52)."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1924-06-29",
     "status": "documented",
     "sources": [
      "S2"
     ]
    },
    {
     "type": "birth",
     "date": "1924-06-29",
     "place": "PL2",
     "status": "guess",
     "sources": [
      "S18"
     ],
     "note": "Alexandria, per the French register of deaths (Q52)."
    },
    {
     "type": "death",
     "date": "2017-12-07",
     "place": "PL19",
     "value": "Paris 16e, death act no. 1430",
     "status": "guess",
     "sources": [
      "S18"
     ],
     "note": "Exact birth-date match with the family list; not yet confirmed (Q52)."
    },
    {
     "type": "residence",
     "place": "PL13",
     "value": "Italy, after leaving Egypt (on an Italian passport)",
     "status": "family",
     "sources": [
      "S21"
     ]
    },
    {
     "type": "residence",
     "date": "1961",
     "place": "PL19",
     "value": "France, from 1961",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "notes": "Sharina's sister; possibly deceased. Her husband is Albert Rousso. Henry (1954) and Martine (1963) Rousso may be their children; not confirmed (Q43)."
  },
  {
   "id": "P12",
   "sex": "F",
   "living": null,
   "names": [
    {
     "kind": "married",
     "he": "לולה סווירי",
     "latin": "Lola Swery",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ],
     "note": "Hebrew spelling of the surname is a transliteration."
    },
    {
     "kind": "maiden",
     "latin": "Lola Hemi",
     "he": "לולה המי",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "Maiden name follows from her being Sharina's sister."
    },
    {
     "kind": "variant",
     "latin": "Lola (Rachel) Hemsi",
     "status": "guess",
     "sources": [
      "S25"
     ],
     "note": "Farhi Souery tree spelling; may be a new surname variant or a transcription error."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1929-08-14",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Sharina's sister; her husband is Jacques Swery. Their children are Sara (1950) and Michael (1959) Swery."
  },
  {
   "id": "P13",
   "sex": "F",
   "living": null,
   "names": [
    {
     "kind": "married",
     "he": "ויקי המי",
     "latin": "Vicky Hemi",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ],
     "note": "Maiden name not known. The Hebrew spelling of the surname is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1923-05-01",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Marc's wife, mother of Andrée and Rosi."
  },
  {
   "id": "P14",
   "sex": "F",
   "living": null,
   "names": [
    {
     "kind": "married",
     "he": "מימי המי",
     "latin": "Mimi Hemi",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ],
     "note": "Maiden name not known. The Hebrew spelling of the surname is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1923-06-21",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Elio's wife."
  },
  {
   "id": "P15",
   "sex": "F",
   "living": null,
   "names": [
    {
     "kind": "married",
     "he": "פאני המי",
     "latin": "Fanny Hemi",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ],
     "note": "Maiden name not known. The Hebrew spelling of the surname is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1928-05-31",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Year uncertain: 1928, possibly 1927."
    }
   ],
   "notes": "Marc's other wife (he married twice); which marriage came first is not known."
  },
  {
   "id": "P16",
   "sex": "M",
   "living": null,
   "names": [
    {
     "he": "סעדיה שפירא",
     "latin": "Felix Shapira",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ],
     "note": "Known in Hebrew as Saadia (סעדיה)."
    },
    {
     "kind": "aka",
     "latin": "Saadia Shapira",
     "he": "סעדיה שפירא",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ]
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1933-05-01",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Israel's brother."
  },
  {
   "id": "P17",
   "sex": "M",
   "living": null,
   "label": "Israel's father",
   "label_he": "אבא של ישראל",
   "names": [
    {
     "he": "ברנרד שפירא",
     "latin": "Bernard Shapira",
     "status": "family",
     "sources": [
      "S1"
     ]
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1894",
     "status": "guess",
     "sources": [
      "S10"
     ],
     "note": "From the 1957 immigrant list, if that Bernard Shapira is him (Q40)."
    },
    {
     "type": "immigration",
     "date": "1957-01-13",
     "from": "PL3",
     "ship": "Plane",
     "value": "Sent to Tel Aviv; immigrant certificate 100549",
     "status": "guess",
     "sources": [
      "S10"
     ],
     "note": "The only Shapira from Egypt in the 1956–58 lists; travelled alone. Probably him (Q40)."
    }
   ],
   "notes": "Father of Israel and Saadia. Probably the Bernard Shapira, born 1894, son of Isidore and Sarah-Leah, who came from Egypt in 1957 (Q40)."
  },
  {
   "id": "P18",
   "sex": "F",
   "living": null,
   "label": "Israel's mother",
   "label_he": "אמא של ישראל",
   "names": [
    {
     "he": "שרינה שפירא",
     "latin": "Sharina Shapira",
     "status": "family",
     "sources": [
      "S1"
     ]
    }
   ],
   "facts": [],
   "notes": "Mother of Israel and Saadia. Maiden name not known."
  },
  {
   "id": "P19",
   "sex": "M",
   "living": false,
   "names": [
    {
     "he": "יעקוב",
     "status": "documented",
     "sources": [
      "S1",
      "S6",
      "S7",
      "S14"
     ],
     "note": "Named on her 1951 Rome card, the Kedmah list and her gravestone; confirmed by the family."
    },
    {
     "kind": "variant",
     "he": "יעקוב לזרה",
     "status": "guess",
     "sources": [
      "S6"
     ],
     "note": "Uncertain reading of the surname: לזרה or לעזרה, consistent with the family name אלעזרא / אלעזרי."
    }
   ],
   "facts": [
    {
     "type": "death",
     "place": "PL20",
     "value": "Murdered in Tiberias",
     "note": "Family tradition; date not known.",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "notes": "Allegra's father. His daughter was born in 1894, so he was born before about 1875."
  },
  {
   "id": "P20",
   "sex": "F",
   "living": false,
   "names": [
    {
     "he": "חנה",
     "status": "documented",
     "sources": [
      "S1",
      "S6"
     ],
     "note": "Name on her daughter's 1951 Rome card; confirmed by the family."
    }
   ],
   "facts": [
    {
     "type": "death",
     "place": "PL20",
     "value": "Murdered in Tiberias",
     "note": "Family tradition; date not known.",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "notes": "Mother of Simha (Allegra)."
  },
  {
   "id": "P21",
   "sex": "M",
   "living": null,
   "names": [
    {
     "he": "ז'אק סווירי",
     "latin": "Jacques Swery",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    },
    {
     "kind": "variant",
     "latin": "Jacques Souery",
     "status": "documented",
     "sources": [
      "S5",
      "S6"
     ],
     "note": "Spelling used in 1951 for Sarina and Semha's relative in Israel. A short Hebrew word that may give the exact relationship is not clearly legible (S6)."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1919-10-23",
     "status": "documented",
     "sources": [
      "S2"
     ]
    },
    {
     "type": "residence",
     "date": "1951-03",
     "place": "PL15",
     "value": "c/o El Al, Lydda",
     "status": "documented",
     "sources": [
      "S5",
      "S6"
     ],
     "note": "Contact address in Israel."
    }
   ],
   "notes": "Lola's husband. In March 1951 he was the family's contact in Israel, care of El Al at Lydda."
  },
  {
   "id": "P22",
   "sex": "M",
   "living": null,
   "names": [
    {
     "he": "אלבר רוסו",
     "latin": "Albert Rousso",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1924-01-11",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Annette's husband. Held Egyptian citizenship, lost it and became stateless; settled in France with Annette in 1961."
  },
  {
   "id": "P23",
   "sex": "F",
   "living": null,
   "names": [
    {
     "kind": "married",
     "he": "סילביה המי",
     "latin": "Silvia Hemi",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ],
     "note": "Maiden name not known. The Hebrew spelling of the surname is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1932-12-17",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Clem's wife. Clement's wife; her family lived in Austria."
  },
  {
   "id": "P24",
   "sex": "F",
   "living": null,
   "names": [
    {
     "kind": "married",
     "he": "אנדרה להב",
     "latin": "Andrée Lahav",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ],
     "note": "The Hebrew spelling of the surname is a transliteration."
    },
    {
     "kind": "maiden",
     "latin": "Andrée Hemi",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "Daughter of Marc and Vicky, so born Hemi."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1940-08-31",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Daughter of Marc and Vicky. Yuval (1961) and Miri (1964) Lahav may be her children."
  },
  {
   "id": "P25",
   "sex": "F",
   "living": null,
   "names": [
    {
     "he": "רוזי המי",
     "latin": "Rosi Hemi",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ],
     "note": "The Hebrew spelling of the surname is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1942-06-24",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Daughter of Marc and Vicky."
  },
  {
   "id": "P26",
   "sex": "F",
   "living": null,
   "names": [
    {
     "he": "עדנה שפירא",
     "latin": "Edna Shapira",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "Sister of Smadar and Yosef (Gogi)."
    },
    {
     "kind": "married",
     "latin": "Edna Naaman",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ],
     "note": "Identification with Smadar's sister confirmed (Q34)."
    }
   ],
   "facts": [
    {
     "type": "divorce",
     "value": "Divorced from Noam Naaman",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "type": "birth",
     "date": "1961-09-26",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ]
    }
   ],
   "notes": "Smadar's sister."
  },
  {
   "id": "P27",
   "sex": "M",
   "living": null,
   "names": [
    {
     "he": "יוסף שפירא",
     "latin": "Yosef Shapira",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "Mostly called Yosef rather than Gogi."
    },
    {
     "kind": "nickname",
     "he": "גוגי",
     "latin": "Joji Shapira",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ]
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1964-05-08",
     "status": "documented",
     "sources": [
      "S2",
      "S1"
     ]
    }
   ],
   "notes": "Smadar's brother. Probably named after his grandfather Joseph Hemi, who was still alive in 1964; naming a child after a living grandparent is a Sephardi custom (Q35)."
  },
  {
   "id": "P28",
   "sex": "M",
   "living": null,
   "names": [
    {
     "he": "נועם נעמן",
     "latin": "Noam Naaman",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "divorce",
     "value": "Divorced from Edna",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "type": "birth",
     "date": "1959-02-17",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Edna's ex-husband."
  },
  {
   "id": "P29",
   "sex": "F",
   "living": null,
   "names": [
    {
     "he": "ענבר נעמן",
     "latin": "Inbar Naaman",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1988-10-19",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Daughter of Edna and Noam."
  },
  {
   "id": "P30",
   "sex": "F",
   "living": null,
   "names": [
    {
     "he": "לימור נעמן",
     "latin": "Limor Naaman",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1991-09-21",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Daughter of Edna and Noam."
  },
  {
   "id": "P31",
   "sex": "M",
   "living": null,
   "names": [
    {
     "he": "עמי מלול",
     "latin": "Ami Malloul",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1967-06-11",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Smadar's husband and father of the person this tree is for."
  },
  {
   "id": "P32",
   "sex": "M",
   "living": null,
   "names": [
    {
     "he": "אביאל מלול",
     "latin": "Aviel Malloul",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1994-03-11",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Son of Smadar and Ami Malloul."
  },
  {
   "id": "P33",
   "sex": "U",
   "living": null,
   "names": [
    {
     "he": "ליסה שפירא",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "Spelling in Latin letters not known."
    },
    {
     "kind": "variant",
     "latin": "Lisse Shapira",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "The reading of the handwritten first name is uncertain."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "2002-06-12",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Child of Yosef Shapira."
  },
  {
   "id": "P34",
   "sex": "U",
   "living": null,
   "names": [
    {
     "he": "אליה שפירא",
     "latin": "Elya Shapira",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "2006-04-13",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Child of Yosef Shapira."
  },
  {
   "id": "P35",
   "sex": "U",
   "living": null,
   "names": [
    {
     "he": "אנרי רוסו",
     "latin": "Henry Rousso",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1954-11-23",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Probably a child of Annette and Albert Rousso (guess, Q43)."
  },
  {
   "id": "P36",
   "sex": "U",
   "living": null,
   "names": [
    {
     "he": "מרטין רוסו",
     "latin": "Martine Rousso",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1963-04-11",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Probably a child of Annette and Albert Rousso (guess, Q43)."
  },
  {
   "id": "P37",
   "sex": "U",
   "living": null,
   "names": [
    {
     "he": "שרה סווירי",
     "latin": "Sara Swery",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1950-12-26",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Child of Lola and Jacques Swery."
  },
  {
   "id": "P38",
   "sex": "U",
   "living": null,
   "names": [
    {
     "he": "מיכאל סווירי",
     "latin": "Michael Swery",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1959-01-04",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Child of Lola and Jacques Swery. Possibly lived in Texas (S2)."
  },
  {
   "id": "P39",
   "sex": "U",
   "living": null,
   "names": [
    {
     "he": "יובל להב",
     "latin": "Yuval Lahav",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1961-03-21",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Probably Andrée's child (guess, Q43)."
  },
  {
   "id": "P40",
   "sex": "U",
   "living": null,
   "names": [
    {
     "he": "מירי להב",
     "latin": "Miri Lahav",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1964-12-15",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Probably Andrée's child (guess, Q43)."
  },
  {
   "id": "P41",
   "sex": "U",
   "living": null,
   "names": [
    {
     "he": "אבי המי",
     "latin": "Avi Hemi",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1957-07-21",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Relationship to the family not yet known (Q44)."
  },
  {
   "id": "P42",
   "sex": "U",
   "living": null,
   "names": [
    {
     "he": "נדין המי",
     "latin": "Nadine Hemi",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1959-12-11",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Niece of Sharina (Nina): daughter of one of Sharina's brothers (Q58)."
  },
  {
   "id": "P43",
   "sex": "U",
   "living": null,
   "names": [
    {
     "he": "מיקי המי",
     "latin": "Micky Hemi",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1961-03-15",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Relationship to the family not yet known (Q44)."
  },
  {
   "id": "P44",
   "sex": "U",
   "living": null,
   "names": [
    {
     "he": "מירלה המי",
     "latin": "Mirella Hemi",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    },
    {
     "kind": "variant",
     "he": "מירית המי",
     "latin": "Mirit Hemy",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1963-10-14",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Daughter of Clement Hemy."
  },
  {
   "id": "P45",
   "sex": "U",
   "living": null,
   "names": [
    {
     "he": "סיגל המי",
     "latin": "Sigal Hemi",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1988-03-10",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Relationship to the family not yet known (Q44)."
  },
  {
   "id": "P46",
   "sex": "U",
   "living": null,
   "names": [
    {
     "he": "עידן המי",
     "latin": "Idan Hemi",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1990-01-11",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Relationship to the family not yet known (Q44)."
  },
  {
   "id": "P47",
   "sex": "U",
   "living": null,
   "names": [
    {
     "he": "דניאל המי",
     "latin": "Daniel Hemi",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1991-08-09",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Relationship to the family not yet known (Q44)."
  },
  {
   "id": "P48",
   "sex": "U",
   "living": null,
   "names": [
    {
     "he": "איריס קדם",
     "latin": "Iris Kedem",
     "status": "documented",
     "sources": [
      "S2"
     ],
     "note": "Hebrew spelling is a transliteration."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1966-08-07",
     "status": "documented",
     "sources": [
      "S2"
     ]
    }
   ],
   "notes": "Daughter of Rosi, granddaughter of Marc and Vicky Hemi."
  },
  {
   "id": "P49",
   "sex": "U",
   "living": null,
   "names": [
    {
     "he": "גלעד",
     "latin": "Gilad",
     "status": "family",
     "sources": [
      "S1"
     ]
    }
   ],
   "facts": [],
   "notes": "Child of Edna and Noam. Birth date not yet known."
  },
  {
   "id": "P50",
   "sex": "U",
   "living": null,
   "names": [
    {
     "he": "טל",
     "latin": "Tal",
     "status": "family",
     "sources": [
      "S1"
     ]
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "2003",
     "status": "family",
     "sources": [
      "S1"
     ]
    }
   ],
   "notes": "Probably a child of Smadar and Ami; not explicitly confirmed."
  },
  {
   "id": "P51",
   "sex": "M",
   "living": false,
   "names": [
    {
     "he": "איזידור שפירא",
     "latin": "Isidore Shapira",
     "status": "guess",
     "sources": [
      "S10"
     ]
    }
   ],
   "facts": [],
   "notes": "Father of Bernard Shapira according to the 1957 immigrant list; in the tree because that Bernard is probably Israel's father (Q40)."
  },
  {
   "id": "P52",
   "sex": "F",
   "living": false,
   "names": [
    {
     "he": "שרה-לאה שפירא",
     "latin": "Sarah-Leah Shapira",
     "status": "guess",
     "sources": [
      "S10"
     ]
    }
   ],
   "facts": [],
   "notes": "Mother of Bernard Shapira according to the 1957 immigrant list; in the tree because that Bernard is probably Israel's father (Q40)."
  },
  {
   "id": "P53",
   "sex": "M",
   "living": false,
   "names": [
    {
     "he": "מרדכי המי",
     "latin": "Mordechai Hemi",
     "status": "documented",
     "sources": [
      "S15"
     ]
    },
    {
     "kind": "variant",
     "he": "אלעזר מרדכי חאמי",
     "latin": "Elazar Mordechai Hami",
     "note": "Name in National Library catalogue records (reported).",
     "status": "family",
     "sources": [
      "S21"
     ]
    },
    {
     "kind": "variant",
     "latin": "Mordechai Hami ben Yitzhak",
     "note": "Copyist, in a National Library manuscript record (reported).",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [
    {
     "type": "occupation",
     "value": "Copyist and illustrator of Hebrew books",
     "note": "Works attributed to him: a hand-written, illustrated Passover Haggadah (Israel Museum; another copy in the Jewish Museum London), 'Megillat Purim al-Masriyin', 'Haggadat Purim' and the printed 'Leil Shimurim' (National Library of Israel). Reported from catalogue records; not checked here.",
     "status": "family",
     "sources": [
      "S21"
     ]
    },
    {
     "type": "residence",
     "place": "PL1",
     "value": "Cairo",
     "status": "guess",
     "note": "Probable: his works were made and printed in Cairo.",
     "sources": [
      "S21"
     ]
    }
   ],
   "notes": "Joseph Hemi's father, named on Joseph's gravestone. Married Sara Mizrahi; son of Felix (or Yitzhak) Hami."
  },
  {
   "id": "P55",
   "sex": "F",
   "living": false,
   "label": "Eldest daughter",
   "label_he": "הבת הבכורה",
   "names": [
    {
     "he": "נינה המי",
     "latin": "Nina Hemi",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "Name not certain."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1912",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "type": "death",
     "date": "1912",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "A few days after her birth."
    }
   ],
   "notes": "First child of Joseph and Simha (Allegra) Hemi, probably named Nina. Place of birth not known (Q55). In the family, Nina is used as a pet name for Sara."
  },
  {
   "id": "P56",
   "sex": "F",
   "living": false,
   "names": [
    {
     "he": "פלור המי",
     "latin": "Flor Hemi",
     "status": "family",
     "sources": [
      "S1"
     ]
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1898",
     "status": "guess",
     "sources": [
      "S20"
     ],
     "note": "If she is the Flor Hemi of the 1957 Hermes list (Q56)."
    },
    {
     "type": "immigration",
     "date": "1957-05-10",
     "from": "PL3",
     "ship": "Hermes",
     "value": "With the Aburabia family (her son-in-law Yosef, born 1919, and his wife Fortuna, born 1920)",
     "status": "guess",
     "sources": [
      "S20"
     ],
     "note": "Name match only (Q56)."
    }
   ],
   "notes": "Sister of Joseph Hemi. In the family chat, Esther and Flora (Zahra) appear as daughters of Joseph's brother Azar, i.e. cousins of Sharina (Q57)."
  },
  {
   "id": "P57",
   "sex": "F",
   "living": false,
   "names": [
    {
     "he": "אסתר המי",
     "latin": "Esther Hemi",
     "status": "family",
     "sources": [
      "S1"
     ]
    }
   ],
   "facts": [],
   "notes": "Sister of Joseph Hemi. In the family chat, Esther and Flora (Zahra) appear as daughters of Joseph's brother Azar, i.e. cousins of Sharina (Q57)."
  },
  {
   "id": "P58",
   "sex": "F",
   "living": false,
   "names": [
    {
     "he": "שרה המי",
     "latin": "Sara Hami",
     "status": "family",
     "sources": [
      "S21"
     ]
    },
    {
     "kind": "maiden",
     "he": "שרה מזרחי",
     "latin": "Sara Mizrahi",
     "note": "As in the 1881 Beirut marriage record of her daughter Clara (reported).",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [],
   "notes": "Mother of Joseph Hemi; wife of Mordechai Hami."
  },
  {
   "id": "P59",
   "sex": "M",
   "living": false,
   "names": [
    {
     "he": "פליקס חאמי",
     "latin": "Felix Hami",
     "status": "family",
     "sources": [
      "S21"
     ]
    },
    {
     "kind": "variant",
     "he": "יצחק חאמי",
     "latin": "Yitzhak Hami",
     "status": "guess",
     "note": "From 'Mordechai Hami ben Yitzhak' in a National Library record (reported).",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [],
   "notes": "Father of Mordechai Hami, as reported from the 1881 Beirut record; a National Library catalogue record names Mordechai's father as Yitzhak."
  },
  {
   "id": "P60",
   "sex": "F",
   "living": false,
   "names": [
    {
     "he": "קלרה חאמי",
     "latin": "Clara Hami",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1864",
     "status": "family",
     "sources": [
      "S21"
     ]
    },
    {
     "type": "marriage",
     "date": "1881",
     "place": "PL21",
     "value": "Married Joseph Breit",
     "note": "Reported from a Beirut record found by a genealogist in Livorno; the record also names her parents and her grandfather Felix.",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "notes": "Daughter of Mordechai and Sara Hami."
  },
  {
   "id": "P61",
   "sex": "U",
   "living": false,
   "names": [
    {
     "he": "רחמים חאמי",
     "latin": "Rahamim Hami",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1884",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "notes": "Son of Mordechai and Sara Hami."
  },
  {
   "id": "P62",
   "sex": "U",
   "living": false,
   "names": [
    {
     "he": "עזר חמי",
     "latin": "Azar Hami",
     "status": "family",
     "sources": [
      "S21"
     ]
    },
    {
     "kind": "variant",
     "latin": "Lazar Hami",
     "status": "family",
     "sources": [
      "S21"
     ]
    },
    {
     "kind": "variant",
     "he": "אלעזר חאמי",
     "latin": "Elazar Hami",
     "status": "guess",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [
    {
     "type": "occupation",
     "value": "Money changer (Cairo); land dealer",
     "status": "family",
     "sources": [
      "S21"
     ]
    },
    {
     "type": "residence",
     "place": "PL1",
     "value": "Cairo",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "notes": "Brother of Joseph Hemi. Money changer in Cairo, also dealt in land."
  },
  {
   "id": "P63",
   "sex": "U",
   "living": false,
   "names": [
    {
     "he": "מסעודה חמי",
     "latin": "Masouda Hami",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [
    {
     "type": "death",
     "date": "1975",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "notes": "Wife of Azar Hami."
  },
  {
   "id": "P64",
   "sex": "U",
   "living": false,
   "names": [
    {
     "he": "ויקטוריה חאמי",
     "latin": "Victoria Hami",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [],
   "notes": "Sister of Joseph and Azar. Her daughter Sarina married into the Haroush family (Tirat Carmel)."
  },
  {
   "id": "P65",
   "sex": "U",
   "living": false,
   "names": [
    {
     "he": "רחמה חאמי",
     "latin": "Rachma Hami",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [],
   "notes": "Sister of Joseph and Azar."
  },
  {
   "id": "P66",
   "sex": "U",
   "living": false,
   "names": [
    {
     "he": "מחטואה חאמי",
     "latin": "Machtua Hami",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [],
   "notes": "Sister of Joseph and Azar; spelling of the name uncertain."
  },
  {
   "id": "P67",
   "sex": "U",
   "living": false,
   "names": [
    {
     "he": "אסתר חמי",
     "latin": "Esther Hami",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [],
   "notes": "Child of Azar and Masouda Hami; first cousin of Sharina (Nina)."
  },
  {
   "id": "P68",
   "sex": "U",
   "living": false,
   "names": [
    {
     "he": "אברהם (אלבר) חמי",
     "latin": "Avraham (Albert) Hami",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [],
   "notes": "Child of Azar and Masouda Hami; first cousin of Sharina (Nina)."
  },
  {
   "id": "P69",
   "sex": "U",
   "living": false,
   "names": [
    {
     "he": "שרה (נינה) חמי",
     "latin": "Sara (Nina) Hami",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [],
   "notes": "Child of Azar and Masouda Hami; first cousin of Sharina (Nina)."
  },
  {
   "id": "P70",
   "sex": "U",
   "living": false,
   "names": [
    {
     "he": "זהרה (פלורה) חמי",
     "latin": "Zahra (Flora) Hami",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [],
   "notes": "Child of Azar and Masouda Hami; first cousin of Sharina (Nina)."
  },
  {
   "id": "P71",
   "sex": "U",
   "living": false,
   "names": [
    {
     "he": "סעד חמי",
     "latin": "Sa'ad Hami",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [],
   "notes": "Child of Azar and Masouda Hami; first cousin of Sharina (Nina)."
  },
  {
   "id": "P72",
   "sex": "U",
   "living": false,
   "names": [
    {
     "he": "מרדכי (מרקו) חמי",
     "latin": "Mordechai (Marko) Hami",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [],
   "notes": "Child of Azar and Masouda Hami; first cousin of Sharina (Nina)."
  },
  {
   "id": "P73",
   "sex": "U",
   "living": false,
   "names": [
    {
     "he": "יצחק (זאקי) חמי",
     "latin": "Yitzhak (Zacki) Hami",
     "status": "family",
     "sources": [
      "S21"
     ]
    }
   ],
   "facts": [],
   "notes": "Child of Azar and Masouda Hami; first cousin of Sharina (Nina)."
  }
 ],
 "relations": [
  {
   "type": "parent",
   "parent": "P1",
   "child": "P0",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P2",
   "child": "P1",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P3",
   "child": "P1",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P26",
   "child": "P49",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P28",
   "child": "P49",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P1",
   "child": "P50",
   "status": "family",
   "sources": [
    "S1"
   ],
   "note": "Probable link, implied by context rather than stated explicitly."
  },
  {
   "type": "parent",
   "parent": "P31",
   "child": "P50",
   "status": "family",
   "sources": [
    "S1"
   ],
   "note": "Probable link, implied by context rather than stated explicitly."
  },
  {
   "type": "parent",
   "parent": "P31",
   "child": "P0",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P2",
   "child": "P26",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P3",
   "child": "P26",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P2",
   "child": "P27",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P3",
   "child": "P27",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "spouse",
   "a": "P26",
   "b": "P28",
   "status": "family",
   "sources": [
    "S1",
    "S2"
   ],
   "note": "Married and later divorced."
  },
  {
   "type": "parent",
   "parent": "P26",
   "child": "P29",
   "status": "family",
   "sources": [
    "S1",
    "S2"
   ]
  },
  {
   "type": "parent",
   "parent": "P28",
   "child": "P29",
   "status": "family",
   "sources": [
    "S1",
    "S2"
   ]
  },
  {
   "type": "parent",
   "parent": "P26",
   "child": "P30",
   "status": "family",
   "sources": [
    "S1",
    "S2"
   ]
  },
  {
   "type": "parent",
   "parent": "P28",
   "child": "P30",
   "status": "family",
   "sources": [
    "S1",
    "S2"
   ]
  },
  {
   "type": "spouse",
   "a": "P1",
   "b": "P31",
   "status": "family",
   "sources": [
    "S1",
    "S2"
   ],
   "note": "Parents of the person this tree is for."
  },
  {
   "type": "parent",
   "parent": "P1",
   "child": "P32",
   "status": "family",
   "sources": [
    "S1",
    "S2"
   ]
  },
  {
   "type": "parent",
   "parent": "P31",
   "child": "P32",
   "status": "family",
   "sources": [
    "S1",
    "S2"
   ]
  },
  {
   "type": "parent",
   "parent": "P27",
   "child": "P33",
   "status": "family",
   "sources": [
    "S1",
    "S2"
   ]
  },
  {
   "type": "parent",
   "parent": "P27",
   "child": "P34",
   "status": "family",
   "sources": [
    "S1",
    "S2"
   ]
  },
  {
   "type": "parent",
   "parent": "P11",
   "child": "P35",
   "status": "guess",
   "sources": [
    "S2"
   ],
   "note": "Inferred only from the surname and birth year. Not confirmed (Q43)."
  },
  {
   "type": "parent",
   "parent": "P22",
   "child": "P35",
   "status": "guess",
   "sources": [
    "S2"
   ],
   "note": "Inferred only from the surname and birth year. Not confirmed (Q43)."
  },
  {
   "type": "parent",
   "parent": "P11",
   "child": "P36",
   "status": "family",
   "sources": [
    "S21",
    "S2"
   ],
   "note": "Martine is Annette's daughter."
  },
  {
   "type": "parent",
   "parent": "P22",
   "child": "P36",
   "status": "guess",
   "sources": [
    "S2"
   ],
   "note": "Inferred only from the surname and birth year. Not confirmed (Q43)."
  },
  {
   "type": "parent",
   "parent": "P12",
   "child": "P37",
   "status": "family",
   "sources": [
    "S1",
    "S2"
   ]
  },
  {
   "type": "parent",
   "parent": "P21",
   "child": "P37",
   "status": "family",
   "sources": [
    "S1",
    "S2"
   ]
  },
  {
   "type": "parent",
   "parent": "P12",
   "child": "P38",
   "status": "family",
   "sources": [
    "S1",
    "S2"
   ]
  },
  {
   "type": "parent",
   "parent": "P21",
   "child": "P38",
   "status": "family",
   "sources": [
    "S1",
    "S2"
   ]
  },
  {
   "type": "parent",
   "parent": "P24",
   "child": "P39",
   "status": "guess",
   "sources": [
    "S2"
   ],
   "note": "Inferred only from the surname and birth year. Not confirmed (Q43)."
  },
  {
   "type": "parent",
   "parent": "P24",
   "child": "P40",
   "status": "guess",
   "sources": [
    "S2"
   ],
   "note": "Inferred only from the surname and birth year. Not confirmed (Q43)."
  },
  {
   "type": "spouse",
   "a": "P2",
   "b": "P3",
   "date": "1959-11",
   "dateText": "8/11/59 (S2); possibly 15.11 (S1)",
   "place": "PL16",
   "status": "documented",
   "sources": [
    "S2",
    "S1"
   ],
   "note": "Wedding at the Great Synagogue on Allenby Street, Tel Aviv. Sources differ on the day: 8 November 1959 or, less certainly, 15 November (also Sharina's birthday)."
  },
  {
   "type": "parent",
   "parent": "P4",
   "child": "P3",
   "status": "documented",
   "sources": [
    "S5",
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P5",
   "child": "P3",
   "status": "documented",
   "sources": [
    "S5",
    "S1"
   ],
   "note": "Allegra is also known as Semha."
  },
  {
   "type": "spouse",
   "a": "P4",
   "b": "P5",
   "status": "family",
   "sources": [
    "S1"
   ],
   "note": "Marriage date and place not known."
  },
  {
   "type": "parent",
   "parent": "P4",
   "child": "P6",
   "status": "documented",
   "sources": [
    "S3"
   ]
  },
  {
   "type": "parent",
   "parent": "P5",
   "child": "P6",
   "status": "documented",
   "sources": [
    "S3"
   ]
  },
  {
   "type": "parent",
   "parent": "P4",
   "child": "P7",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P5",
   "child": "P7",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P4",
   "child": "P8",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P5",
   "child": "P8",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P4",
   "child": "P9",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P5",
   "child": "P9",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P4",
   "child": "P10",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P5",
   "child": "P10",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P4",
   "child": "P11",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P5",
   "child": "P11",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P4",
   "child": "P12",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P5",
   "child": "P12",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "spouse",
   "a": "P8",
   "b": "P13",
   "status": "family",
   "sources": [
    "S1"
   ],
   "note": "Marc's wife; mother of Andrée and Rosi."
  },
  {
   "type": "spouse",
   "a": "P10",
   "b": "P14",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "spouse",
   "a": "P8",
   "b": "P15",
   "status": "family",
   "sources": [
    "S1"
   ],
   "note": "Marc married twice, to Vicky and to Fanny; the order and dates of the marriages are not known."
  },
  {
   "type": "spouse",
   "a": "P12",
   "b": "P21",
   "status": "family",
   "sources": [
    "S1",
    "S2"
   ]
  },
  {
   "type": "spouse",
   "a": "P11",
   "b": "P22",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "spouse",
   "a": "P6",
   "b": "P23",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P8",
   "child": "P24",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P13",
   "child": "P24",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P8",
   "child": "P25",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P13",
   "child": "P25",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P17",
   "child": "P2",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P18",
   "child": "P2",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P17",
   "child": "P16",
   "status": "family",
   "sources": [
    "S1"
   ],
   "note": "Saadia is Israel's brother; whether full or half brother is not known."
  },
  {
   "type": "parent",
   "parent": "P18",
   "child": "P16",
   "status": "family",
   "sources": [
    "S1"
   ],
   "note": "Saadia is Israel's brother; whether full or half brother is not known."
  },
  {
   "type": "parent",
   "parent": "P19",
   "child": "P5",
   "status": "documented",
   "sources": [
    "S1",
    "S6"
   ]
  },
  {
   "type": "parent",
   "parent": "P20",
   "child": "P5",
   "status": "documented",
   "sources": [
    "S1",
    "S6"
   ],
   "note": "Name probably חנה; the reading is not certain."
  },
  {
   "type": "parent",
   "parent": "P51",
   "child": "P17",
   "status": "guess",
   "sources": [
    "S10"
   ],
   "note": "Depends on the 1957 identification (Q40)."
  },
  {
   "type": "parent",
   "parent": "P52",
   "child": "P17",
   "status": "guess",
   "sources": [
    "S10"
   ],
   "note": "Depends on the 1957 identification (Q40)."
  },
  {
   "type": "parent",
   "parent": "P53",
   "child": "P4",
   "status": "documented",
   "sources": [
    "S15"
   ],
   "note": "Joseph's gravestone (S15)."
  },
  {
   "type": "parent",
   "parent": "P4",
   "child": "P55",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P5",
   "child": "P55",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P53",
   "child": "P56",
   "status": "family",
   "sources": [
    "S1"
   ],
   "note": "Sister of Joseph."
  },
  {
   "type": "parent",
   "parent": "P53",
   "child": "P57",
   "status": "family",
   "sources": [
    "S1"
   ],
   "note": "Sister of Joseph."
  },
  {
   "type": "spouse",
   "a": "P53",
   "b": "P58",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P59",
   "child": "P53",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P58",
   "child": "P4",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P53",
   "child": "P60",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P58",
   "child": "P60",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P53",
   "child": "P61",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P58",
   "child": "P61",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P53",
   "child": "P62",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P58",
   "child": "P62",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P53",
   "child": "P64",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P58",
   "child": "P64",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P53",
   "child": "P65",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P58",
   "child": "P65",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P53",
   "child": "P66",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P58",
   "child": "P66",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "spouse",
   "a": "P62",
   "b": "P63",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P62",
   "child": "P67",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P63",
   "child": "P67",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P62",
   "child": "P68",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P63",
   "child": "P68",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P62",
   "child": "P69",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P63",
   "child": "P69",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P62",
   "child": "P70",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P63",
   "child": "P70",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P62",
   "child": "P71",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P63",
   "child": "P71",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P62",
   "child": "P72",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P63",
   "child": "P72",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P62",
   "child": "P73",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P63",
   "child": "P73",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P6",
   "child": "P44",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P23",
   "child": "P44",
   "note": "Mirella's mother came from Austria; presumably Silvia.",
   "status": "family",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "parent",
   "parent": "P25",
   "child": "P48",
   "status": "family",
   "sources": [
    "S21"
   ]
  }
 ],
 "places": [
  {
   "id": "PL1",
   "name": "Cairo, Egypt",
   "he": "קהיר",
   "lat": 30.0444,
   "lng": 31.2357
  },
  {
   "id": "PL2",
   "name": "Alexandria, Egypt",
   "he": "אלכסנדריה",
   "lat": 31.2001,
   "lng": 29.9187
  },
  {
   "id": "PL3",
   "name": "Egypt",
   "he": "מצרים",
   "lat": 26.8206,
   "lng": 30.8025,
   "note": "Country only; town not known."
  },
  {
   "id": "PL4",
   "name": "Brindisi, Italy",
   "lat": 40.6327,
   "lng": 17.9418
  },
  {
   "id": "PL5",
   "name": "Venice, Italy",
   "lat": 45.4408,
   "lng": 12.3155
  },
  {
   "id": "PL6",
   "name": "Tel Aviv port, Israel",
   "he": "נמל תל אביב",
   "lat": 32.0975,
   "lng": 34.7729
  },
  {
   "id": "PL7",
   "name": "Pardes Hanna, Israel",
   "he": "פרדס חנה",
   "lat": 32.4731,
   "lng": 34.9706,
   "note": "Immigrant camp פרדס חנה ד'."
  },
  {
   "id": "PL8",
   "name": "Naples, Italy",
   "he": "נאפולי",
   "lat": 40.8518,
   "lng": 14.2681
  },
  {
   "id": "PL9",
   "name": "Herzliya, Israel",
   "he": "הרצליה",
   "lat": 32.1624,
   "lng": 34.8447
  },
  {
   "id": "PL10",
   "name": "Holon, Israel",
   "he": "חולון",
   "lat": 32.0158,
   "lng": 34.7874
  },
  {
   "id": "PL11",
   "name": "Rome, Italy",
   "he": "רומא",
   "lat": 41.902,
   "lng": 12.488,
   "note": "Pin at Via Rasella, central Rome (approximate)."
  },
  {
   "id": "PL12",
   "name": "Sha'ar Ha'aliya camp, Haifa, Israel",
   "he": "שער העלייה, חיפה",
   "lat": 32.794,
   "lng": 34.9896,
   "note": "Immigrant reception camp. Pin at Haifa; the camp site is not marked exactly."
  },
  {
   "id": "PL13",
   "name": "Italy",
   "he": "איטליה",
   "lat": 41.8719,
   "lng": 12.5674,
   "note": "Country only."
  },
  {
   "id": "PL14",
   "name": "Casablanca, Morocco",
   "he": "קזבלנקה",
   "lat": 33.5731,
   "lng": -7.5898
  },
  {
   "id": "PL15",
   "name": "Lydda airport, Israel",
   "he": "נמל התעופה לוד",
   "lat": 32.0055,
   "lng": 34.8854,
   "note": "Now Ben Gurion Airport."
  },
  {
   "id": "PL16",
   "name": "Great Synagogue, Allenby Street, Tel Aviv, Israel",
   "he": "בית הכנסת הגדול, אלנבי, תל אביב",
   "lat": 32.0652,
   "lng": 34.7717,
   "note": "Pin approximate."
  },
  {
   "id": "PL17",
   "name": "Old Herzliya cemetery (Pinsker cemetery), Herzliya, Israel",
   "he": "בית העלמין הישן (פינסקר), הרצליה",
   "lat": 32.168822,
   "lng": 34.83081
  },
  {
   "id": "PL18",
   "name": "Haifa, Ottoman Palestine (now Israel)",
   "he": "חיפה",
   "lat": 32.8191,
   "lng": 34.9983
  },
  {
   "id": "PL19",
   "name": "Paris, France",
   "he": "פריז",
   "lat": 48.8566,
   "lng": 2.3522
  },
  {
   "id": "PL20",
   "name": "Tiberias, Ottoman Palestine (now Israel)",
   "he": "טבריה",
   "lat": 32.7922,
   "lng": 35.5312
  },
  {
   "id": "PL21",
   "name": "Beirut, Lebanon",
   "he": "ביירות",
   "lat": 33.8938,
   "lng": 35.5018
  }
 ],
 "sources": [
  {
   "id": "S1",
   "kind": "interview",
   "title": "Family interviews",
   "date": "2026-12-27",
   "people": [
    "P0",
    "P1",
    "P2",
    "P3",
    "P4",
    "P5",
    "P7",
    "P8",
    "P9",
    "P10",
    "P11",
    "P12",
    "P13",
    "P14",
    "P15",
    "P16",
    "P21",
    "P22",
    "P23",
    "P24",
    "P25",
    "P26",
    "P27",
    "P28",
    "P29",
    "P30",
    "P31",
    "P32",
    "P33",
    "P34",
    "P37",
    "P38",
    "P49",
    "P50",
    "P17",
    "P18",
    "P20",
    "P19",
    "P55",
    "P56",
    "P57"
   ],
   "note": "Israel Shapira (deceased) and Sharina Shapira, née Hemi (living), the parents of Smadar Malloul, came from Egypt. Israel is also known as Isidore and Sharina as Nina (S2). The surname Hemi is written המי, sometimes חמי; the spelling ספירא for Shapira is a typo. Sharina was born in Alexandria, not Cairo, and Israel in Cairo. Saadia is Israel's brother. Sharina came in February 1951 (not 1950) and was sent to Naples, and in Israel to Herzliya; she travelled on the ship Kedmah and passed through Sha'ar Ha'aliya. Sharina and Israel married at the Great Synagogue on Allenby Street, Tel Aviv, on 8.11.1959 (S2) or, less certainly, on 15.11.1959.\n\nSharina's parents are Joseph Hemi, born 3.2.1888, and Allegra Hemi. Joseph was born in Italy or elsewhere, served in the Italian army and is buried in Holon. Allegra's maiden name is אלעזרא or אלעזרי; her birthplace is not known and is disputed within the family, with Tiberias or Safed as one version. She is buried in the Herzliya cemetery (בית העלמין הרצליה). Allegra is also known as Semha, and Sharina as Sarina; copies of their 1951 Rome cards (S5, S6) were also supplied. Sharina's siblings are Jacquitto, Marc, Felix, Elio, Clem, Annette and Lola. Marc married twice, to Vicky and to Fanny; Rosi and Andrée are Marc and Vicky's daughters. Mimi is Elio's wife, Silvia is Clem's wife, Albert Rousso is Annette's husband and Jacques Swery is Lola's husband; Sara and Michael Swery are Lola and Jacques's children.\n\nSmadar's siblings are Edna (Edna Naaman, S2) and Yosef, sometimes called Gogi; Iris Kedem is not a sibling. Noam Naaman is Edna's ex-husband; Inbar and Limor are their daughters, and Gilad is also their child. Yosef's children are ליסה (Lisse, S2) and Elya. Smadar and Ami Malloul are the parents of the person this tree is for; Aviel is that person's brother, and Tal (born 2003) is probably another sibling. Israel's parents: Bernard and Sharina Shapira. Joseph Hemi's parents are not known in the family. Israel Shapira died about 2011, probably in Herzliya. He is buried in the old Herzliya cemetery (Pinsker Street). Simha (Allegra) lived in Tiberias at least for a time and was there during a major earthquake. Simha's mother was Hanna. Her father was Yaakov. Joseph and Simha's eldest daughter was born in 1912 and died a few days later. She was probably named Nina. Joseph had two sisters, Flor and Esther."
  },
  {
   "id": "S2",
   "kind": "document",
   "title": "Family birthday list, Hemi and related families (typed, with handwritten notes)",
   "date": ">1994",
   "repository": "Family papers",
   "holder": "Family (photo)",
   "language": "French (typed), French and Hebrew notes",
   "files": [
    "documents/hemi-family-birthday-list.png"
   ],
   "people": [
    "P1",
    "P2",
    "P3",
    "P4",
    "P5",
    "P6",
    "P7",
    "P8",
    "P9",
    "P10",
    "P11",
    "P12",
    "P13",
    "P14",
    "P15",
    "P16",
    "P21",
    "P22",
    "P23",
    "P24",
    "P25",
    "P27",
    "P26",
    "P28",
    "P29",
    "P30",
    "P31",
    "P32",
    "P33",
    "P34",
    "P35",
    "P36",
    "P37",
    "P38",
    "P39",
    "P40",
    "P41",
    "P42",
    "P43",
    "P44",
    "P45",
    "P46",
    "P47",
    "P48"
   ],
   "transcription": "[handwritten, top] Louise[?] 12/3/1962 [?]\nDATES DE NAISSANCE\n[handwritten, top right, partly illegible] ... est décédé en ... 1982\n\nALPHABETIQUE [handwritten: en Février]\nNOM / DATE\nHEMI ALLEGRA  -96   [handwritten next to it: Papa ① 3/2/1888]\nHEMI AVI  21/07/57\nHEMI CLEM  23/08/26\nHEMI DANIEL  09/08/91\nHEMI ELIO  23/02/22\nHEMI FANNY  31/05/28  [handwritten: ou 1927 ?]\nHEMI FELIX  11/02/20\nHEMI IDAN  11/01/90\nHEMI JACQUITTO  03/05/13\nHEMI JOSEPH  03/02/88\nHEMI MARC  08/12/14\nHEMI MICKY  15/03/61\nHEMI MIMI  21/06/23\nHEMI MIRELLA  14/10/63\nHEMI NADINE  11/12/59\nHEMI ROSI  24/06/42\nHEMI SIGAL  10/03/88\nHEMI SILVIA  17/12/32\nHEMI VICKY  01/05/23\nKEDEM IRIS  07/08/66\nLAHAV ANDREE  31/08/40\nLAHAV MIRI  15/12/64\nLAHAV YUVAL  21/03/61\nMALLOUL AMI  11/06/67\nMALLOUL AVIEL  11/03/94\nMALLOUL SMADI  01/11/69\nNAAMAN EDNA  26/09/61\nNAAMAN INBAR  19/10/88\nNAAMAN LIMOR  21/09/91\nNAAMAN NOAM  17/02/59\nROUSSO ANNETTE  29/06/24  [handwritten: Décédé(e) ..., date unclear]\nROUSSO HENRY  23/11/54\nROUSSO MARTINE  11/04/63\nSHAPIRA FELIX  01/05/33  [handwritten: Saadia]\nSHAPIRA ISIDORE  10/02/31  [handwritten: ⑤ 7.2 Vendredi (?)]\nSHAPIRA JOJI  08/05/64\nSHAPIRA NINA  15/11/30\nSWERY LOLA  14/08/29\nSWERY MICHAEL  04/01/59  [handwritten, chronological column: à Texas]\nSWERY SARA  26/12/50\n\nCHRONOLOGIQUE (same people by date): 03/02/88 Hemi Joseph; -96 Hemi Allegra; 03/05/13 Hemi Jacquitto; 08/12/14 Hemi Marc; 11/02/20 Hemi Felix; 23/02/22 Hemi Elio; 01/05/23 Hemi Vicky; 21/06/23 Hemi Mimi; 29/06/24 Rousso Annette; 23/08/26 Hemi Clem; 31/05/28 Hemi Fanny; 14/08/29 Swery Lola; 15/11/30 Shapira Nina; 10/02/31 Shapira Isidore; 17/12/32 Hemi Silvia; 01/05/33 Shapira Felix; 31/08/40 Lahav Andree; 24/06/42 Hemi Rosi; 26/12/50 Swery Sara; 23/11/54 Rousso Henry; 21/07/57 Hemi Avi; 04/01/59 Swery Michael; 17/02/59 Naaman Noam; 11/12/59 Hemi Nadine; 15/03/61 Hemi Micky; 21/03/61 Lahav Yuval; 26/09/61 Naaman Edna; 11/04/63 Rousso Martine; 14/10/63 Hemi Mirella; 08/05/64 Shapira Joji; 15/12/64 Lahav Miri; 07/08/66 Kedem Iris; 11/06/67 Malloul Ami; 01/11/69 Malloul Smadi; 10/03/88 Hemi Sigal; 19/10/88 Naaman Inbar; 11/01/90 Hemi Idan; 09/08/91 Hemi Daniel; 21/09/91 Naaman Limor; 11/03/94 Malloul Aviel.\n\n[handwritten notes]\nNext to the first rows, with corrections: Décédé à l'âge de 94 ... en 1982 ?\nNear the Swery and Shapira rows: Mariage 8/11/59\nAt the bottom: Albert Rousso[?] 11/1/24 ; Jacques Swery[?] 23/10/1919 ; Saadia Shapira 1/5/1933 ; Elya Shapira 13/4/2006 ; Lisse[?] Shapira 12/6/2002\nRight side, February birthdays: 3/2 Papa ; 11/2 Félix ; 23/2 Elio ; 10/2 [Isidore?] ; 17/2/59 Noam\nSeveral names are crossed out or marked X (probably deceased).",
   "translation": "A family list of birth dates, sorted by name and by date. Notes: 'en Février' = in February (the circled numbers 1 to 5 mark February birthdays); 'Papa' = Joseph; 'Décédé à l'âge de 94 ... en 1982 ?' = died at the age of 94 ... in 1982?; 'ou 1927 ?' = or 1927?; 'à Texas' = in Texas; 'Mariage 8/11/59' = wedding 8/11/1959 (Nina and Isidore's wedding); 'Décédé(e)' = died.",
   "note": "A family-made list, not an official record, typed after March 1994 (its latest typed date). It gives exact birth dates but does not state who is whose child or spouse; those links come from the family interviews (S1)."
  },
  {
   "id": "S3",
   "kind": "record",
   "title": "Immigrant list, ship Abbazia (אבציה), 30 Aug 1949, page 193, row 10",
   "date": "1949-08-30",
   "repository": "Israel State Archives, immigrant lists (via Pinpoint)",
   "ref": "רשימת עולים 1949 (אוגוסט), גל-15494/2, page 193",
   "url": "https://journaliststudio.google.com/pinpoint/document-view?collection=585158a3cc8e02af&docid=6108d48976aab9d9_585158a3cc8e02af",
   "files": [
    "documents/1949-08-30-abbazia-immigrant-list-p193.png"
   ],
   "language": "Hebrew",
   "people": [
    "P4",
    "P5",
    "P6"
   ],
   "transcription": "\"אבציה\" 30.8.1949\nמס' סד. | שם המשפחה | שם הפרטי | שם האב | שם האם | גיל | מספר התעודה | ארץ המוצא | לאן נשלח\n1 | חסדאי | ציון | חיים | סרינה | 21 | 47165 | מצרים | פרדס כץ ...\n2 | חכמיגרי | אברהם | משה | מזלטוב | 43 | 26898 | \" | פרדס חנה ד'\n...\n10 | קלימן | המי | יוסף | אליגרה | 23 | 47161 | \" | \"",
   "translation": "Ship 'Abbazia', 30 August 1949. Row 10: family name קלימן (Clement), first name המי (Hemi); the clerk swapped the two. Father: Yosef (Joseph). Mother: Allegra. Age 23. Immigrant certificate no. 47161. Country of origin: Egypt (ditto mark). Sent to: Pardes Hanna D (ditto mark).",
   "note": "The certificate number 47161 matches the one stamped in Clement Hemy's laissez-passer (S4), so this row is him."
  },
  {
   "id": "S4",
   "kind": "record",
   "title": "Egyptian laissez-passer no. 10163 of Clement Hemy, issued in Cairo, 9 Oct 1946",
   "date": "1946-10-09",
   "repository": "Israel State Archives, passports and immigration documents (via Pinpoint)",
   "ref": "Hemy, Clement, גל-47971/66",
   "url": "https://journaliststudio.google.com/pinpoint/document-view?collection=585158a3cc8e02af&docid=6a722e14fbe54fa5_585158a3cc8e02af",
   "files": [
    "documents/clement-hemy-laissez-passer-p4.png",
    "documents/clement-hemy-laissez-passer-p5.png",
    "documents/clement-hemy-laissez-passer-p9.png",
    "documents/clement-hemy-laissez-passer-p22.png",
    "documents/clement-hemy-laissez-passer-p23.png",
    "documents/clement-hemy-laissez-passer-p24.png"
   ],
   "language": "English, Arabic, Italian, Hebrew, French",
   "people": [
    "P6"
   ],
   "transcription": "p.4: تذكرة مرور ... تاريخ 9 اكتوبر 1946 ... من القاهرة ... حامل هذه التذكرة هو كليمان حيمي ... مقيم في القاهرة. LAISSEZ-PASSER No. 10163, Date 9 Oct. 1946, Issued at Cairo. To whom it may concern: The Bearer is (Name) Clement Hemy, resident at Cairo, and his photograph and description are shown herein. Commandant of Police.\np.5: DESCRIPTION. Occupation: Operator. Age: 23 August 1926. Height: 168 cm. Colour of eye: Hazel. Colour of hair: Brown.\np.9: photograph of the bearer.\np.22: Consolato d'Italia, Cairo. Visto No. 617, valido per transito in Italia entro il periodo di due mesi e per un soggiorno di dieci giorni. Motivo del viaggio: transito ... Luogo di soggiorno: Napoli. ... autorizz. Min. Est. con telegr. 23 del 9.8.49. Cairo, 11.8.1949. Stamps: Polizia di Frontiera, Scalo Marittimo Brindisi, Entrata 17 Ago 1949; Venezia Scalo Marittimo, Uscita 23.8.49; 'Lista Adriatica'.\np.23: الحجر الصحي – الاسكندرية 14/8/1949 (Medical Office). מדינת ישראל – תחנת ההסגר – נמל תל-אביב. מדינת ישראל – משרד העליה – אגף בקורת הגבולות / Section Contrôle Frontalier – רשיון קבע לעולה במדינת ישראל, 30[?]/08/49, 3982[?], תל-אביב. קבל ת\"ע מס. 47161.\np.24: מדינת ישראל – משרד העליה / Etat d'Israël – Ministère de l'Immigration. Visa d'entrée No. 4229[?]. Catégorie: Immigration. Nom: Hemy Clement. Jusqu'à: 31-8-949. Lieu: Rome. Date: 2?-8-949. Stamp: קצין העליה, רומא.",
   "translation": "Egyptian travel document (laissez-passer) issued by the Cairo police on 9 October 1946 to Clement Hemy, resident of Cairo, operator, born 23 August 1926, 168 cm, hazel eyes, brown hair. In August 1949: Italian transit visa issued in Cairo (11.8); Alexandria quarantine stamp (14.8); entry to Italy at Brindisi (17.8); Israeli immigrant visa issued in Rome; exit from Venice by sea (23.8); Israeli quarantine station and border control at Tel Aviv port, permanent immigrant permit, immigrant certificate no. 47161. Other pages of the file: Cyrenaica visas (British Military Administration) dated 14.10.1946 and 24.1.1947 (no. 2275); passport renewal valid until 11.1.1950; Italian consulate in Cairo, transit visa no. 617, 11.8.1949; Israeli border-control stamp no. 3982, 31.8.1949.",
   "note": "A primary record. The file has 37 pages; the six saved here carry the personal details and the 1949 journey."
  },
  {
   "id": "S5",
   "kind": "record",
   "title": "Registration card of Sarina Hemy, Rome, March 1951 (no. Ro-0718)",
   "date": "1951-03",
   "repository": "Not known yet (Q29)",
   "ref": "Ro-0718",
   "holder": "Family (PDF)",
   "files": [
    "documents/1951-03-rome-registration-card-sarina-hemy.jpg",
    "documents/1951-hemy-sarina-and-semha-registration-cards.pdf"
   ],
   "language": "Hebrew form, filled in in Latin letters and Hebrew",
   "people": [
    "P3",
    "P4",
    "P5",
    "P21"
   ],
   "transcription": "מס' Ro-0718 | כתובת: Roma, via Rasella 29\nשם המשפחה (מקורי): HEMY | שם פרטי: SARINA | מקום הלידה: ALEXANDRIE | מקצוע: — | שם האב: יוסף\nתאריך הלידה: 15.11.1930 | נתינות מקורית: מצרי | בדיקה רפואית: בסדר | שם האם: SEMHA\nקרובים בארץ (שם, סוג וכתובת): Jacques Souery, Lydda – c/o EL AL\nהערות: נוסעת על חשבונה – קבלה ויזה עליה 29/3/51 [initial]\n[photo of the bearer; the other fields are empty]",
   "translation": "Card no. Ro-0718. Address: Rome, Via Rasella 29. Original family name HEMY; first name SARINA; born in Alexandria on 15.11.1930; occupation: none given; father Yosef (Joseph); mother SEMHA; original nationality Egyptian; medical check: OK. Relatives in Israel: Jacques Souery, Lydda, care of El Al. Remarks: travels at her own expense; received an immigrant visa on 29.3.1951.",
   "note": "A printed Hebrew form for immigrants waiting in Italy, with fields for the camp entry and departure dates. The 'Ro-' number probably stands for Rome. Her mother's card is Ro-0717, so they registered together."
  },
  {
   "id": "S6",
   "kind": "record",
   "title": "Registration card of Semha Hemy, Rome, 14 March 1951 (no. Ro-0717)",
   "date": "1951-03-14",
   "repository": "Not known yet (Q29)",
   "ref": "Ro-0717",
   "holder": "Family (PDF)",
   "files": [
    "documents/1951-03-rome-registration-card-semha-hemy.jpg",
    "documents/1951-hemy-sarina-and-semha-registration-cards.pdf"
   ],
   "language": "Hebrew form, filled in in Latin letters and Hebrew",
   "people": [
    "P5",
    "P19",
    "P20",
    "P21"
   ],
   "transcription": "[handwritten, top] 14/3/51 | מס' Ro-0717 | כתובת: Roma, via Rasella 29\nשם המשפחה (מקורי): HEMY | שם פרטי: SEMHA | מקום הלידה: CASABLANCA | מקצוע: — | שם האב: יעקוב לזרה[?] (surname hard to read: לזרה or לעזרה)\nתאריך הלידה: 1894 | נתינות מקורית: [empty] | בדיקה רפואית: בסדר | שם האם: חנה[?]\nקרובים בארץ: Jacques Souery c/o ELAL – [short Hebrew word, unclear] – LYDDA\nהערות: נוסעת על חשבונה [rest of the line unclear, possibly ג'וינט] / קבלה ויזה עליה 29/3/51\n[photo of the bearer; the other fields are empty]",
   "translation": "Card no. Ro-0717, dated 14.3.1951 at the top. Address: Rome, Via Rasella 29. Original family name HEMY; first name SEMHA; born 1894 in Casablanca; father Yaakov (surname reads like Lazra or La'azra); mother Hanna (reading not certain); medical check: OK. Relatives in Israel: Jacques Souery, care of El Al, Lydda. Remarks: travels at her own expense (the rest of the line is unclear and may mention the Joint); received an immigrant visa on 29.3.1951.",
   "note": "Semha is Sarina's mother (S5) and is identified as Allegra; the two cards are numbered consecutively."
  },
  {
   "id": "S7",
   "kind": "record",
   "title": "Immigrant list, ship Kedmah (קדמה), arrived 7 May 1951, list page 1, rows 9–10",
   "date": "1951-05-07",
   "repository": "Israel State Archives, immigrant lists (via Pinpoint)",
   "ref": "רשימת עולים 1951 (מאי – יוני), גל-15496/7, file page 6",
   "url": "https://journaliststudio.google.com/pinpoint/document-view?collection=585158a3cc8e02af&docid=4d1eb014fdfe8b67_585158a3cc8e02af",
   "files": [
    "documents/1951-05-07-kedmah-immigrant-list-p1.png"
   ],
   "language": "Hebrew",
   "people": [
    "P3",
    "P5",
    "P19"
   ],
   "transcription": "רשימת העולים שהגיעו באניה \"קדמה\" ב-7.5.51\nמס' סד. | המשפחה והשם | הגיל | אב/אם | ארץ לידה | מס. ת.ע. / קופ\"ח | נשלח ל-\n7 | הרבסט זליג | 1875 | אליעזר/צפורה | | 25069 | ש.ע.\n8 | גיטל | 1889\n9 | המי שמחה | 1894 | יעקב | | 25057 | ש.ע.\n10 | שרינה | 1930\n11 | הרמן רות שרה | 1924 | ולטר/רוזה | | 25056 | תל-יוסף",
   "translation": "List of immigrants who arrived on the ship 'Kedmah' on 7.5.1951. Row 9: Hemi, Simha (Semha), born 1894, father Yaakov (mother's name left blank), number 25057, sent to ש.ע. (Sha'ar Ha'aliya reception camp). Row 10: Sarina, born 1930, in the same family unit. The 'age' column gives birth years; the country column is empty for them.",
   "note": "Located by a text search for המי in the 1951 lists. It matches the Rome cards (S5, S6) in surname, both first names, both birth years and Semha's father's name, and the ship arrived five weeks after they received their visas. Joseph is not listed with them. Family memory of the Kedmah and Sha'ar Ha'aliya confirms the identification (Q28). The Kedmah (formerly Kedah), bought in 1947, was the first passenger ship of the Zim line (Hebrew Wikipedia, צים)."
  },
  {
   "id": "S8",
   "kind": "book",
   "title": "Egyptian Directory 1941 (Annuaire Égyptien, 55th edition): Hemy, Felix and Hemy, Marc, Cairo",
   "date": "1941",
   "repository": "Full text on archive.org (1941egyptiandirectory); index of Jewish names by Mathilde Tagger, Sephardic Genealogy (sephardicgen.com)",
   "ref": "Cairo section, page 728 in the index",
   "url": "https://archive.org/details/1941egyptiandirectory",
   "language": "French",
   "people": [
    "P8",
    "P9"
   ],
   "transcription": "Hemy (Félix), financial editor Egyptian Gazette. 16, r. Gaafar.\nHemy (Marc), employé, imprimerie S.O.P. hôtel Tewfik, 29, r. Tewfik.",
   "translation": "Hemy, Felix: financial editor of The Egyptian Gazette, 16 Rue Gaafar. Hemy, Marc: employee, S.O.P. printing works, Hotel Tewfik, 29 Rue Tewfik.",
   "note": "Name match only. Felix would have been 21, young for a financial editor, so this may be an older Felix Hemy (Q36)."
  },
  {
   "id": "S9",
   "kind": "website",
   "title": "Hebrew Wikipedia: בית העלמין הישן בהרצליה (the old Herzliya cemetery, Pinsker Street)",
   "date": "2026-12-27",
   "repository": "Hebrew Wikipedia",
   "url": "https://he.wikipedia.org/wiki/בית_העלמין_הישן_בהרצליה",
   "language": "Hebrew",
   "people": [
    "P2",
    "P5"
   ],
   "note": "The old cemetery, also called the Pinsker cemetery (בית העלמין פינסקר), is a Jewish cemetery on Pinsker Street in Herzliya, founded in the 1920s and managed by the Hevra Kadisha Herzliya association (עמותת חברא קדישא הרצליה). Herzliya's new municipal cemetery opened in May 2011, so a Herzliya burial before 2011 was almost certainly in the old cemetery. Grave indexes: JewishGen JOWBR cemetery ISR-11394; BillionGraves 'Herzliya Pinsker Old Cemetery'."
  },
  {
   "id": "S10",
   "kind": "record",
   "title": "Immigrant list, flight of 13 January 1957 from Egypt, list page 3, row 105: Shapira, Bernard",
   "date": "1957-01-13",
   "repository": "Israel State Archives, immigrant lists (via Pinpoint)",
   "ref": "רשימת עולים ינואר 1957, גל-15499-5, file page 135",
   "url": "https://journaliststudio.google.com/pinpoint/document-view?collection=585158a3cc8e02af&docid=55182012b9271867_585158a3cc8e02af",
   "files": [
    "documents/1957-01-13-flight-list-p3-shapira-bernard.png"
   ],
   "language": "Hebrew",
   "people": [
    "P17",
    "P51",
    "P52"
   ],
   "transcription": "אוירון מיום 13.1.57\nמס' סד. | המשפחה והשם | הגיל | אב/אם | ארץ מוצא | מס' ת.ע. | נשלח ל-\n105 | שפירא ברנרד | 1894 | איזידור/שרה-לאה | מצרים | 100549 | ת\"א",
   "translation": "Plane of 13.1.57. Row 105: Shapira, Bernard, born 1894; father Isidore, mother Sarah-Leah; from Egypt; immigrant certificate 100549; sent to Tel Aviv. He travelled alone.",
   "note": "Of all Shapira entries in the 1946–1958 immigrant lists, his is the only one from Egypt in 1956–58. No link to Israel or Saadia is documented, so he is only a candidate for their father (Q40)."
  },
  {
   "id": "S14",
   "kind": "grave",
   "title": "Gravestone of Simha Hemi (שמחה המי), died 2 Heshvan 5741",
   "date": "1980-10-12",
   "dateText": "ב' חשון תשמ\"א",
   "repository": "Photo on BillionGraves (2015)",
   "files": [
    "documents/gravestone-simha-hemi.png"
   ],
   "language": "Hebrew",
   "people": [
    "P5",
    "P19"
   ],
   "transcription": "אמנו וסבתנו היקרה\nשמחה המי\nבת יעקב ז\"ל\nנפטרה ב' חשון תשמ\"א\nבת 86 לחייה\nתנצב\"ה",
   "translation": "Our dear mother and grandmother Simha Hemi, daughter of Yaakov, of blessed memory. Died 2 Heshvan 5741 (12 October 1980), aged 86. May her soul be bound in the bond of life.",
   "note": "Name, father's name and age (born about 1894) agree with the 1951 Rome card (S6) and the Kedmah list (S7)."
  },
  {
   "id": "S15",
   "kind": "grave",
   "title": "Gravestone of Yosef Hemi (יוסף המי), son of R. Mordechai, died 19 Shevat 5729",
   "date": "1969-02-07",
   "dateText": "י\"ט שבט תשכ\"ט",
   "repository": "Photo on BillionGraves (2015), record 12436159",
   "ref": "Holon Cemetery (Tel Aviv District, Bat Yam), BillionGraves cemetery 183145",
   "url": "https://billiongraves.com/images?t=rec12436159&col=1&cat=183145&rec=12436159",
   "files": [
    "documents/gravestone-yosef-hemi-1969.png"
   ],
   "language": "Hebrew",
   "people": [
    "P4",
    "P53"
   ],
   "transcription": "פ\"נ\nאבינו וסבנו היקר\nיוסף המי\nבן ר' מרדכי ז\"ל\nנפטר י\"ט שבט תשכ\"ט\nבן 81 לחייו\nתנצב\"ה",
   "translation": "Here lies our dear father and grandfather Yosef Hemi, son of R. Mordechai, of blessed memory. Died 19 Shevat 5729 (7 February 1969), aged 81. May his soul be bound in the bond of life.",
   "note": "Age 81 matches a birth on 3.2.1888. Plot not yet recorded (Q49)."
  },
  {
   "id": "S16",
   "kind": "book",
   "title": "Revue Israélite d'Égypte, vol. 1 no. 3, 1 April 1912, p. 48: weddings before Passover, 'Joseph Mordoh – Simha Elazra'",
   "date": "1912-04-01",
   "repository": "Alliance Israélite Universelle digital library, item 15873 (AIU P1295)",
   "url": "https://www.bibliotheque-numerique-aiu.org/records/item/15873-revue-israelite-d-egypte-vol-1-n-3-1er-avril-1912",
   "files": [
    "documents/1912-04-01-revue-israelite-egypte-p48-weddings.jpg",
    "documents/1912-04-01-revue-israelite-egypte-p48-full.jpg"
   ],
   "language": "French",
   "people": [
    "P4",
    "P5"
   ],
   "transcription": "Mariages qui auront lieu avant Pâques. ... Haim Mattatia Baruch » Rina Elaezer / David Cohen » Elena Cohen / Joseph Mordoh » Simha Elazra / Nissim Amiel » Massaouda Sisso / Nissim Abergil » Freha Aronsch / Moïse Toriel » Gamila Sussan.",
   "translation": "Weddings to take place before Passover [2 April 1912]: ... Joseph Mordoh with Miss Simha Elazra ...",
   "note": "Alexandria. The bride's first name and maiden name and the groom's first name match; Mordoh may stand for Joseph's father Mordechai (S15), but Mordoh was also an Alexandria family name. Not confirmed (Q50)."
  },
  {
   "id": "S17",
   "kind": "record",
   "title": "Alexandria rabbinate marriage authorizations 1934–35, no. 963 (10.2.1935): witness 'Youssef, son of Mordoch, 46, born Haifa, Italian'",
   "date": "1935-02-10",
   "dateText": "7 Adar I 5695",
   "repository": "Index by Mathilde Tagger for the Nebi Daniel Association (JNUL ARC 4° 1815)",
   "url": "https://www.nebidaniel.org/",
   "language": "French",
   "people": [
    "P4"
   ],
   "transcription": "No.963 | 7 Adar I 5695 | 10.2.1935 | Epoux: Abramino, f. Naftali, 40, Alexandrie | Epouse: Esther, f. Abraham, 26, Tunis | Témoin 1: Rahamim, f. Abraham, 35, Haifa, Eretz Israel, Italien | Témoin 2: Youssef, f. Mordoch, 46, Haifa, Eretz Israel, Italien",
   "translation": "Authorization no. 963, 10 February 1935. Second witness: Youssef, son of Mordoch, aged 46, born in Haifa (Eretz Israel), Italian national.",
   "note": "The index gives no surnames for witnesses. Name-level match with Joseph Hemi (son of Mordechai, born 1888, Italian army) only; not confirmed (Q51)."
  },
  {
   "id": "S18",
   "kind": "record",
   "title": "French register of deaths (INSEE): Annette Hemy, born 29.6.1924 in Alexandria, died 7.12.2017 in Paris 16e",
   "date": "2017-12-07",
   "repository": "INSEE, Fichier des personnes décédées (via deces.matchid.io)",
   "ref": "Death act no. 1430, Paris 16e; record N7EzbtpSL6Tc",
   "url": "https://deces.matchid.io/search?q=Annette+Hemy",
   "language": "French",
   "people": [
    "P11"
   ],
   "transcription": "Hemy Annette | F | née le 29/06/1924 à Alexandrie (Egypte) | décédée le 07/12/2017 à Paris 16e | acte n° 1430 | 93 ans",
   "translation": "Annette Hemy, female, born 29 June 1924 in Alexandria (Egypt), died 7 December 2017 in Paris 16th arrondissement, death act no. 1430, aged 93.",
   "note": "Same first name, birth surname and exact birth date as Annette on the family list (S2); the only Egypt-born Hemy in the register. Not yet confirmed by the family (Q52). The full death act names her parents."
  },
  {
   "id": "S19",
   "kind": "website",
   "title": "Wikipedia: 1927 Jericho earthquake",
   "date": "2026-12-27",
   "repository": "English Wikipedia",
   "url": "https://en.wikipedia.org/wiki/1927_Jericho_earthquake",
   "language": "English",
   "people": [
    "P5"
   ],
   "note": "Earthquake of 11 July 1927: 'The cities of Jerusalem, Jericho, Ramla, Tiberias, and Nablus were heavily damaged.' The great Galilee earthquake that destroyed Tiberias and Safed was in 1837."
  },
  {
   "id": "S20",
   "kind": "record",
   "title": "Immigrant list, ship Hermes from Egypt, 10 May 1957, list page 1, rows 21–25: Aburabia family with 'Hemi Flor, 1898'",
   "date": "1957-05-10",
   "repository": "Israel State Archives, immigrant lists (via Pinpoint)",
   "ref": "רשימת עולים מאי 1957, גל-15499-9, file page 118",
   "url": "https://journaliststudio.google.com/pinpoint/document-view?collection=585158a3cc8e02af&docid=fb14fa017ee99837_585158a3cc8e02af",
   "files": [
    "documents/1957-05-10-hermes-list-p1-flor-hemi.jpg"
   ],
   "language": "Hebrew",
   "people": [
    "P56"
   ],
   "transcription": "רשימת עולי מצרים שהגיעו באניה \"הרמס\" ביום 10.5.57\n21 | אבורביה יוסף | 1919 | יעקב/סרינה | 117994 | מבטחים\n22 | פורטונה | 1920\n23 | אברהם | 1947\n24 | אדלין | 1950\n25 | חמתו: המי פלור | 1898 | ב.נ. 113552",
   "translation": "List of immigrants from Egypt who arrived on the ship Hermes on 10.5.57. Row 21: Aburabia, Yosef, born 1919, parents Yaakov/Sarina, certificate 117994, sent to Mivtahim; row 22 Fortuna, born 1920; row 23 Avraham, 1947; row 24 Adeline, 1950; row 25: his mother-in-law, Hemi, Flor, born 1898.",
   "note": "Name match with Joseph's sister Flor; a married woman listed under the surname Hemi may also belong to another Hemi family. Not confirmed (Q56)."
  },
  {
   "id": "S21",
   "kind": "interview",
   "title": "Family group chat 'Hami & Hemy' (2021–2026)",
   "date": "2021/2026",
   "repository": "Family; chat export shared for this research (not stored in the project)",
   "language": "Hebrew, English, French",
   "people": [
    "P4",
    "P5",
    "P53"
   ],
   "note": "Messages by relatives of the Hemi/Hami/Hemy family. They include findings reported from other research: an 1881 Beirut marriage record and an 1887 Cairo marriage record found by a genealogist in Livorno, and National Library of Israel and Israel Museum records of manuscripts by Mordechai Hami. These documents were not seen here. Contact details from the chat are not recorded."
  },
  {
   "id": "S22",
   "kind": "website",
   "title": "Wikipedia: Zim (צים) and Enrico Levi, on the ship Kedmah",
   "date": "2026-12-28",
   "repository": "Hebrew and English Wikipedia",
   "url": "https://he.wikipedia.org/wiki/צים",
   "language": "Hebrew, English",
   "people": [
    "P3",
    "P5"
   ],
   "note": "Zim bought its first ship in 1947 with Harris and Dixon of London, refurbished it and renamed it Kedmah (formerly Kedah); it first reached Tel Aviv port on 27 July 1947 and was Zim's only passenger ship when the state was founded. Captain Enrico Levi, its first Israeli captain, sailed it from Marseille with immigrants on 17 May 1948."
  },
  {
   "id": "S23",
   "kind": "website",
   "title": "Wikipedia: Adriatica di Navigazione and Tirrenia, on the steamer Abbazia",
   "date": "2026-12-28",
   "repository": "Italian and English Wikipedia",
   "url": "https://it.wikipedia.org/wiki/Adriatica_di_Navigazione",
   "language": "Italian, English",
   "people": [
    "P6"
   ],
   "note": "'Sopravvissero al conflitto solo i piroscafi Abbazia e Campidoglio, inizialmente requisiti dagli Alleati e poi noleggiati alla Tirrenia.' In December 1944 the Abbazia reopened the first post-war service between Naples and Cagliari."
  },
  {
   "id": "S24",
   "kind": "record",
   "title": "Maariv condolence notice for Joseph Hemi",
   "date": "1969-02-09",
   "repository": "National Library of Israel, Historical Jewish Press",
   "url": "https://www.nli.org.il/he/newspapers/mar/1969/02/09/01/article/50.3",
   "people": [
    "P4",
    "P8"
   ],
   "transcription": "למרק המי ולמשפחתו / תנחומים / במות האב / יוסף המי ז״ל / ״מעריב״",
   "note": "Condolences to Mark Hemy and his family on the death of his father Joseph Hemi, signed by Maariv. Confirms Mark is Joseph's son and was in Israel in 1969."
  },
  {
   "id": "S25",
   "kind": "website",
   "title": "Les Fleurs de l'Orient - Souery tree (Jacques Souery and Hemsi Lola)",
   "url": "https://www.farhi.org/genealogy/register.php?personID=I69382&tree=Farhi",
   "people": [
    "P12"
   ],
   "note": "Unsourced online tree; 'Hemsi' spelling is a guess-level lead (29.12.2026)."
  },
  {
   "id": "S26",
   "kind": "website",
   "title": "Josephine Baker in Cairo, February 1934 (Al-Sabah cover 23.2.1934)",
   "url": "https://shahrayar-stars.com/2024/02/65007/",
   "people": [
    "P5"
   ],
   "note": "Secondary source quoting contemporary press; dates the gala-dress story window to 1932-1934."
  },
  {
   "id": "S27",
   "kind": "record",
   "title": "French register of deaths (INSEE): Morocco-born ALEZRA and ELZRA deaths in France",
   "repository": "INSEE, Fichier des personnes décédées (via acte-deces.fr)",
   "url": "https://www.acte-deces.fr/recherche-deces-famille-alezra",
   "language": "French",
   "people": [
    "P5"
   ],
   "note": "Documented existence only; INSEE gives no parents or spouse, so no kinship to Allegria is proven. Morocco-born ALEZRA: Salomon 1906, Esther 1907 (died Marseille 4.1.1994, acte 21/R1), Zarie 1913 (died Drancy 23.12.1989, acte 585), Sarah 1928, Rebecca 1930. Alice ELZRA born Morocco 29.10.1926, died Quesnoy-sur-Deûle 5.3.2002, acte 13 (https://www.acte-deces.fr/recherche-deces-famille-elzra). 1 January birth dates are probably year-only placeholders. Secondary claims of specific birth cities (Tafilalet, Boudenib) are unverified and are not stated as fact. Full death acts requested free on 2026-12-29; the parents fields are the decisive test."
  },
  {
   "id": "S28",
   "kind": "record",
   "title": "French register of deaths (INSEE): Maurice HAMY and Egypt-born ROUSSO deaths in France",
   "repository": "INSEE, Fichier des personnes décédées (via acte-deces.fr / GénéaFrance)",
   "url": "https://www.acte-deces.fr/recherche-deces-famille-hamy",
   "language": "French",
   "people": [
    "P4",
    "P11",
    "P22"
   ],
   "note": "Maurice HAMY born in Egypt 22.2.1915 (Cairo per GénéaFrance, decoding the same INSEE file, not an independent source), died Férolles-Attilly 28.7.1994, acte 167; the only Egypt-born person among 371 HAMY deaths in France since 1970. Parents/spouse not in INSEE; link to Joseph unproven, full act requested free 2026-12-29. Egypt-born ROUSSO cohort: Suzanne 1913, Anna 1915, Albert 1924, Jacqueline 1927, Sabatino 1929 (https://www.acte-deces.fr/recherche-deces-famille-rousso); Annette is registered under her maiden name HEMY [S18]. Sibling links among the cohort are unproven."
  },
  {
   "id": "S29",
   "kind": "record",
   "title": "Alexandria Actes de Notoriété transcription (Farhi): Fortunée née Lazraa, wife of Ezra Setton",
   "url": "https://www.farhi.org/Documents/Alexandria%20Actes.html",
   "language": "French",
   "people": [
    "P5"
   ],
   "note": "The only two LAZRAA mentions in the transcribed Alexandria Actes de Notoriété (1910–1940) are Fortunée, wife of Ezra Setton; children Albert 1918 (transcription conflict 4.3 vs 4.5), André 1920, Freddy 1923, Denise 1925. No parents, age or birthplace. Documented person; kinship to Allegria is a guess only. The transcription is selective, so absence of HEMY/ALEZRA there proves nothing."
  },
  {
   "id": "S30",
   "kind": "record",
   "title": "Dutch National Archive index: Benlezraa, S. (Tangier Legislative Assembly file 106)",
   "repository": "Nationaal Archief, archive 2.05.120 (Dutch representative, Tangier)",
   "url": "https://www.nationaalarchief.nl/onderzoeken/archief/2.05.120/beschrijving/appendices",
   "language": "Dutch",
   "people": [
    "P5"
   ],
   "note": "Index entry 'Benlezraa, S.' in file 106, on the organisation of the Tangier Legislative Assembly 1929–1956 including members' appointments. Independent corroboration of a Benlezraa linked to the Assembly, matching the secondary account of Simon Belezra, technical director of Tangier's first tobacco factory, elected/appointed 1930. Identity with Simeon BenLezra born 1886 in a single unsourced Geneanet tree, his parents, and any link to Allegria remain unproven; Hanna vs Aicha Benamor conflict is open. Do not merge."
  },
  {
   "id": "S31",
   "kind": "website",
   "title": "Yahasra: Lezra / Benlezra burials and Alliance pupils (aggregate)",
   "url": "https://cimetierejuifagadir.com/name-origins/lezra",
   "people": [
    "P5"
   ],
   "note": "Aggregate counts only, no first names: 7 of 8 Lezra/Benlezra burials in Tangier Route de Rabat cemetery (opened 1935, so post-1935 burials), 21 of 22 Alliance pupils 1934–1963 in Tangier. A generation after Allegria; no named link to her."
  },
  {
   "id": "S32",
   "kind": "record",
   "title": "Isaac Pisa (Alliance, Casablanca), report 23.9.1907 on the August 1907 riots and relief lists",
   "repository": "Alliance Israélite Universelle (printed report)",
   "url": "https://sammlungen.ub.uni-frankfurt.de/download/pdf/2589327.pdf",
   "language": "French",
   "people": [
    "P5"
   ],
   "note": "About 30 Jews killed and 250 women and children kidnapped in Casablanca, August 1907; named relief lists including orphans were kept by the temporary committee, but the names were not published and the lists survival/location is undocumented. Correction 29.12.2026: AIU MOROCCO II C 3 is 1934-1941 general situation per the USHMM finding aid, not the 1907 Casablanca relief, and must not be cited as the orphan-list location. Allegria would have been about 13. Any link to her orphaning is a hypothesis only."
  },
  {
   "id": "S33",
   "kind": "record",
   "title": "Jewish Telegraphic Agency, 13.7.1927, on the 11 July 1927 earthquake",
   "repository": "Jewish Telegraphic Agency",
   "people": [
    "P5"
   ],
   "note": "Contemporary report: no casualties were reported among the Jewish population in the country; a Tiberias synagogue was destroyed. Allegria, born about 1894, was about 33 and living in Egypt in 1927. Together with the 1837 Safed/Tiberias earthquake (about 57 years before her birth) and no lethal Safed/Tiberias earthquake in her childhood, this makes a compressed earlier-generation or other-event tradition likely — an inference, not a disproof of a Tiberias/Safed origin."
  },
  {
   "id": "S34",
   "kind": "website",
   "title": "Geneanet tree (David Gordon): Jacob BenLezra of Tangier, Aicha Benamor, Simeon born 1886",
   "url": "https://gw.geneanet.org/dgordon?lang=pt&m=P&v=aicha",
   "people": [
    "P5"
   ],
   "note": "Single unsourced online tree, guess level only: Jacob BenLezra died Tangier 1.7.1906, wife Aicha Benamor, son Simeon born 8.8.1886, married Dina Sebbon in Oran 9.10.1912. No independent confirmation found. Aicha conflicts with Hanna as Allegria's mother; two wives/half-siblings, a different Jacob, or a tree error are all open. The Oran 1912 marriage act (ANOM) would name Simeon's parents."
  }
 ],
 "questions": [
  {
   "id": "Q57",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P56",
    "P57",
    "P67",
    "P70"
   ],
   "status": "open",
   "text": "אסתר ופלור היו אחיות של יוסף, או בנות של אחיו עזר (בנות הדודה של נינה)? בקבוצה המשפחתית הן מופיעות כבנותיו של עזר, ואחיותיו של יוסף שם הן ויקטוריה, רחמה ומחטואה, וגם קלרה (ילידת 1864).",
   "text_en": "Were Esther and Flor sisters of Joseph, or daughters of his brother Azar (Nina's cousins)? In the family chat they appear as Azar's daughters, and Joseph's sisters are named as Victoria, Rachma and Machtua, and Clara (born 1864)."
  },
  {
   "id": "Q58",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P7",
    "P8",
    "P9",
    "P10",
    "P42"
   ],
   "status": "open",
   "text": "אילו שניים מהאחים של נינה היגרו לארצות הברית ב-1949? מי ההורים של נדין המי (1959)?",
   "text_en": "Which two of Nina's brothers emigrated to the United States in 1949? Who are the parents of Nadine Hemi (1959)?"
  },
  {
   "id": "Q59",
   "kind": "research",
   "people": [
    "P53",
    "P58",
    "P59",
    "P60"
   ],
   "status": "open",
   "text": "להשיג עותקים של המסמכים שמצא הגנאלוג בליבורנו: רישום הנישואין של קלרה חאמי בביירות (1881; ההורים מרדכי חאמי ושרה מזרחי, מרדכי בן פליקס), רישום הנישואין של רחל חאמי בקהיר (1887; ההורים רחמין חאמי ורחל הוהב), והמסמכים על מרקו, רוזי ואנדרה. וגם את רשומות הספרייה הלאומית ומוזיאון ישראל על כתבי היד של מרדכי חאמי.",
   "text_en": "Obtain copies of the documents found by the genealogist in Livorno: the 1881 Beirut marriage record of Clara Hami (parents Mordechai Hami and Sara Mizrahi; Mordechai son of Felix), the 1887 Cairo marriage record of Rachele Hami (parents Rahmin Hami and Rachele Hohab), and the documents about Marco, Rosy and Andrée; and the National Library and Israel Museum records of Mordechai Hami's manuscripts."
  },
  {
   "id": "Q56",
   "kind": "confirm",
   "ask": "Grandma Sharina",
   "people": [
    "P56"
   ],
   "record": "S20",
   "status": "open",
   "text": "ברשימת עולי מצרים של האונייה הרמס (10.5.1957) רשומה פלור המי, ילידת 1898, כחמותו של יוסף אבורביה (יליד 1919), שאשתו פורטונה ילידת 1920. זו פלור, אחותו של אבא שלך? עם מי התחתנו פלור ואסתר, ואיפה הן חיו?",
   "text_en": "The list of immigrants from Egypt on the Hermes (10.5.1957) has Flor Hemi, born 1898, as mother-in-law of Yosef Aburabia (born 1919), whose wife Fortuna was born in 1920. Is this Flor, your father's sister? Whom did Flor and Esther marry, and where did they live?",
   "fits": "Same first name and surname; from Egypt; born ten years after Joseph.",
   "conflicts": "A married woman listed under the surname Hemi may have married a Hemi, or belong to another Hemi family."
  },
  {
   "id": "Q55",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P55",
    "P4",
    "P5"
   ],
   "status": "open",
   "text": "איך קראו לאחות הבכורה שנולדה ב-1912 ונפטרה אחרי כמה ימים? איפה נולדה ואיפה נקברה?",
   "text_en": "What was the name of the eldest sister, born in 1912, who died a few days later? Where was she born and buried?",
   "answer": "Partly: probably Nina. Place of birth and burial not known. No notice of her birth or death in the Alexandria Jewish press of 1912–13; such events were recorded in the Alexandria rabbinate's birth and death registers and the Jewish cemetery registers, which are not online (Nebi Daniel Association).",
   "sources": [
    "S1"
   ]
  },
  {
   "id": "Q54",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P5"
   ],
   "status": "open",
   "text": "מתי הייתה אמא שלך בטבריה בזמן רעידת האדמה, ובאיזה גיל? רעידת האדמה החזקה שפגעה בטבריה במאה ה-20 הייתה ב-11 ביולי 1927. האם גרה בטבריה כילדה עם הוריה, או ביקרה שם אז? עם מי גרה שם, ומתי עברה למצרים?",
   "text_en": "When was your mother in Tiberias during the earthquake, and how old was she? The strong earthquake that hit Tiberias in the 20th century was on 11 July 1927. Did she live in Tiberias as a child with her parents, or was she visiting then? Whom did she live with there, and when did she move to Egypt?"
  },
  {
   "id": "Q50",
   "kind": "confirm",
   "ask": "Grandma Sharina",
   "people": [
    "P4",
    "P5"
   ],
   "record": "S16",
   "status": "open",
   "text": "מתי ואיפה התחתנו הורייך? ב-1912 פורסמה באלכסנדריה רשימת חתונות לפני פסח, ובה Joseph Mordoh ו-Simha Elazra, אבל אם הבת הבכורה נולדה כבר ב-1912, החתונה הייתה כנראה מוקדמת יותר. האם אבא שלך נקרא אי פעם Mordoh או יוסף מרדכי?",
   "text_en": "When and where did your parents marry? In 1912 an Alexandria journal listed the weddings before Passover, among them Joseph Mordoh and Simha Elazra; but if the eldest daughter was born in 1912, the wedding was probably earlier. Was your father ever called Mordoh or Joseph Mordechai?",
   "fits": "Bride Simha Elazra (her first name and the family's maiden name); groom Joseph; Joseph's father was Mordechai (S15); their first child was born 13 months later.",
   "conflicts": "The groom's printed surname is Mordoh, not Hemi; Mordoh was also a family name in Alexandria. The eldest daughter was born in 1912 and Jacquitto on 3.5.1913, which points to a marriage by 1911. The same list has a bride Lucia Mordoh, so a Mordoh family lived in Alexandria and the groom may belong to it."
  },
  {
   "id": "Q51",
   "kind": "confirm",
   "ask": "Grandma Sharina",
   "people": [
    "P4"
   ],
   "record": "S17",
   "status": "open",
   "text": "ברישומי הנישואין של אלכסנדריה מ-1935 מופיע עד בשם יוסף בן מרדכי, בן 46, יליד חיפה ונתין איטלקי. האם אבא שלך נולד בחיפה? האם הייתה לו נתינות איטלקית?",
   "text_en": "The 1935 Alexandria marriage records list a witness 'Youssef, son of Mordoch', aged 46, born in Haifa, an Italian national. Was your father born in Haifa? Did he hold Italian nationality?",
   "fits": "Youssef son of Mordechai; aged 46–47 in 1935 for a birth in 1888; Italian, as the family remembers his Italian army service.",
   "conflicts": "No surname is given for the witness, and a second witness has the same origin; the family thinks Joseph was born in Italy or elsewhere."
  },
  {
   "id": "Q52",
   "kind": "confirm",
   "ask": "You",
   "people": [
    "P11"
   ],
   "record": "S18",
   "status": "open",
   "text": "במרשם הפטירות של צרפת רשומה Annette Hemy, ילידת אלכסנדריה 29.6.1924, שנפטרה בפריז ב-7.12.2017. זו אנט, אחותה של סבתא? אם כן, תעודת הפטירה המלאה (פריז 16, תעודה 1430) אמורה לציין את שמות הוריה.",
   "text_en": "The French register of deaths has Annette Hemy, born in Alexandria on 29.6.1924, died in Paris on 7.12.2017. Is this Annette, Grandma's sister? If so, the full death act (Paris 16e, no. 1430) should name her parents.",
   "fits": "Same first name, birth surname Hemy and exact birth date as on the family list.",
   "conflicts": "Her married name (Rousso) is not in the register."
  },
  {
   "id": "Q53",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P5",
    "P19",
    "P20"
   ],
   "status": "open",
   "text": "באיזו ערבית דיברה אמא שלך: מרוקאית, מצרית או ארץ-ישראלית? באיזה גיל הגיעה למצרים, ומאיפה? איפה חיו ונקברו הוריה, יעקב וחנה? היו לה אחים או אחיות, ואולי קרובים בשם Lazrah במצרים או בצרפת?",
   "text_en": "Which Arabic did your mother speak: Moroccan, Egyptian or Palestinian? At what age did she come to Egypt, and from where? Where did her parents, Yaakov and Hanna, live and where are they buried? Did she have brothers or sisters, perhaps relatives named Lazrah in Egypt or France?"
  },
  {
   "id": "Q49",
   "kind": "research",
   "people": [
    "P4"
   ],
   "status": "open",
   "text": "למצוא את מיקום הקבר (גוש, אזור, שורה) של יוסף המי בבית העלמין חולון; נפטר ב-7.2.1969 (י\"ט בשבט תשכ\"ט). לחפש באתר חברה קדישא תל אביב לפי תאריך הפטירה, וגם בכתיב חמי.",
   "text_en": "Find the plot (block, area, row) of Joseph Hemi's grave in the Holon cemetery; he died on 7.2.1969 (19 Shevat 5729). Search the Tel Aviv Chevra Kadisha site by date of death, also under the spelling חמי.",
   "answer": "Partly: Holon Cemetery (BillionGraves). Plot not yet recorded.",
   "sources": [
    "S15"
   ]
  },
  {
   "id": "Q47",
   "kind": "research",
   "people": [
    "P4"
   ],
   "status": "answered",
   "text": "לצלם את המצבה של יוסף המי בבית העלמין חולון (הדרום): גוש 25, אזור 2, שורה 21, מקום 30. על המצבה אמור להיות כתוב שם אביו, וזה הדור הבא בענף של המי.",
   "text_en": "Photograph Joseph Hemi's gravestone in the Holon cemetery (Ha-Darom): block 25, area 2, row 21, plot 30. The stone should give his father's name, the next generation of the Hemi line.",
   "answer": "Gravestone found: 'Yosef Hemi, son of R. Mordechai', died 19 Shevat 5729 (7.2.1969), aged 81.",
   "sources": [
    "S15"
   ]
  },
  {
   "id": "Q45",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P7",
    "P8",
    "P9",
    "P10",
    "P11",
    "P12"
   ],
   "status": "open",
   "text": "לאן הגיעו האחים אחרי שעזבו את מצרים? מארק, פליקס, אליו, ז'קיטו, לולה ואנט לא נמצאו ברשימות העולים לישראל. אולי חלקם היגרו לצרפת, לאיטליה, לארצות הברית או למקום אחר? מתי ואיפה הם נפטרו?",
   "text_en": "Where did the brothers and sisters go after leaving Egypt? Marc, Felix, Elio, Jacquitto, Lola and Annette were not found in the Israeli immigrant lists. Did some of them go to France, Italy, the United States or elsewhere? When and where did they die?"
  },
  {
   "id": "Q46",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P13",
    "P14",
    "P15",
    "P23"
   ],
   "status": "open",
   "text": "מה היו שמות הנעורים של ויקי, פאני, מימי וסילביה, ומאיפה באו המשפחות שלהן?",
   "text_en": "What were the maiden names of Vicky, Fanny, Mimi and Silvia, and where did their families come from?"
  },
  {
   "id": "Q43",
   "kind": "confirm",
   "ask": "You",
   "people": [
    "P35",
    "P36",
    "P39",
    "P40"
   ],
   "record": "S2",
   "status": "open",
   "text": "שני קשרים נוספים עדיין לא אושרו: האם אנרי (1954) ומרטין (1963) רוסו הם הילדים של אנט ואלבר? והאם יובל (1961) ומירי (1964) להב הם הילדים של אנדרה?",
   "text_en": "Two more links are still unconfirmed: are Henry (1954) and Martine (1963) Rousso the children of Annette and Albert? And are Yuval (1961) and Miri (1964) Lahav the children of Andrée?",
   "fits": "Each surname matches a couple already in the tree, and the birth years fit one generation later.",
   "conflicts": "No parents or spouses are given, so each of these links is a guess.",
   "answer": "Partly. Confirmed: Noam is Edna's ex-husband, and Inbar and Limor are their daughters (Edna also has Gilad); Ami is Smadar's husband and Aviel their son (there is also Tal); ליסה and Elya are Yosef's children; Sara and Michael are Lola and Jacques's children. Still open: the Rousso and Lahav children.",
   "sources": [
    "S1"
   ]
  },
  {
   "id": "Q44",
   "kind": "ask",
   "ask": "Grandma Sharina or you",
   "people": [
    "P41",
    "P42",
    "P43",
    "P44",
    "P45",
    "P46",
    "P47",
    "P48"
   ],
   "status": "open",
   "text": "של מי הילדים אבי (1957), נדין (1959), מיקי (1961) ומירלה (1963) המי? ושל מי סיגל (1988), עידן (1990) ודניאל (1991) המי? ומה הקשר של איריס קדם (1966) למשפחה? בינתיים הם מופיעים בנפרד, בתחתית העץ.",
   "text_en": "Whose children are Avi (1957), Nadine (1959), Micky (1961) and Mirella (1963) Hemi? And Sigal (1988), Idan (1990) and Daniel (1991) Hemi? How is Iris Kedem (1966) related to the family? Meanwhile they appear separately at the bottom of the tree."
  },
  {
   "id": "Q41",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P4",
    "P5",
    "P7",
    "P8",
    "P9",
    "P10",
    "P6",
    "P11",
    "P12",
    "P3"
   ],
   "status": "open",
   "text": "מה היו השמות העבריים של האחים והאחיות שלך: ז'קיטו, מארק, פליקס, אליו, קלם, אנט, לולה, ושלך? על שם מי נקרא כל אחד? אצל ספרדים הבן הראשון נקרא בדרך כלל על שם אבי האב, כך שהשמות יכולים לגלות איך קראו להורים של יוסף.",
   "text_en": "What were the Hebrew names of your brothers and sisters (Jacquitto, Marc, Felix, Elio, Clem, Annette, Lola) and yours? Who was each named after? Among Sephardim the first son is usually named after the paternal grandfather, so the names can reveal Joseph's parents' names.",
   "answer": "Partly: Felix carried the name of his great-grandfather Felix Hami (S21).",
   "sources": [
    "S21"
   ]
  },
  {
   "id": "Q42",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P4"
   ],
   "status": "answered",
   "text": "היו ליוסף אחים או אחיות?",
   "text_en": "Did Joseph have brothers or sisters?",
   "answer": "Joseph had two sisters, Flor and Esther.",
   "sources": [
    "S1"
   ]
  },
  {
   "id": "Q40",
   "kind": "confirm",
   "ask": "Grandma Sharina or your mother",
   "people": [
    "P2",
    "P16",
    "P17",
    "P18",
    "P51",
    "P52"
   ],
   "record": "S10",
   "status": "open",
   "text": "ברנרד שפירא, יליד 1894, הגיע ממצרים במטוס ב-13.1.1957 ונשלח לתל אביב. שמות הוריו ברשימה: איזידור ושרה-לאה. האם זה אביו של ישראל? מתי עלו ישראל, סעדיה ושרינה האם?",
   "text_en": "Bernard Shapira, born 1894, came from Egypt by plane on 13.1.1957 and was sent to Tel Aviv; the list gives his parents as Isidore and Sarah-Leah. Is this Israel's father? When did Israel, Saadia and their mother Sharina come?",
   "fits": "The only Shapira from Egypt found among the 1956–58 immigrants; aged 37 when Israel was born; his father was named Isidore, Israel's French name, and Ashkenazi families name a child after a dead grandfather; sent to Tel Aviv, where Israel married in 1959.",
   "conflicts": "No documented link to Israel or Saadia. He travelled alone, without a wife.",
   "answer": "Partly: Israel's parents are Bernard and Sharina Shapira. The identification with the 1957 Bernard is still to be confirmed.",
   "sources": [
    "S1"
   ]
  },
  {
   "id": "Q36",
   "kind": "confirm",
   "ask": "Grandma Sharina",
   "people": [
    "P8",
    "P9"
   ],
   "record": "S8",
   "status": "open",
   "text": "ב-1941 עבדו בקהיר Felix Hemy, עורך כלכלי בעיתון Egyptian Gazette (רחוב ג'עפר 16), ו-Marc Hemy, פקיד בבית הדפוס S.O.P. (מלון תאופיק, רחוב תאופיק 29). אלה האחים שלך? פליקס היה אז בן 21 בלבד, כך שאולי זה פליקס אחר מהמשפחה. איפה גרה המשפחה, ובמה עבדו?",
   "text_en": "In 1941 a Felix Hemy worked in Cairo as financial editor of The Egyptian Gazette (16 Rue Gaafar), and a Marc Hemy as an employee of the S.O.P. printing works (Hotel Tewfik, 29 Rue Tewfik). Are these your brothers? Felix would have been only 21, so this may be another Felix from the family. Where did the family live, and what did they do for a living?",
   "fits": "The rare surname in the spelling Hemy, also used for Clement (1946) and for Sarina and Semha (1951); the first names of two brothers (born 1914 and 1920); Cairo, where Clement lived in 1946.",
   "conflicts": "No ages or family relations are given, and Joseph does not appear."
  },
  {
   "id": "Q37",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P5",
    "P19",
    "P20"
   ],
   "status": "open",
   "text": "איך נכתב שם הנעורים של אמא שלך באותיות לועזיות: Lazra, Lazrah או Elazra? היו לה קרובי משפחה בשם הזה במצרים?",
   "text_en": "How was your mother's maiden name written in Latin letters: Lazra, Lazrah or Elazra? Did she have relatives of that name in Egypt?"
  },
  {
   "id": "Q38",
   "kind": "research",
   "people": [
    "P4",
    "P5",
    "P8",
    "P9"
   ],
   "status": "open",
   "text": "לחפש בדפדפן רגיל בארכיון העיתונות של הספרייה הלאומית (nli.org.il, עיתונות יהודית היסטורית), שחוסם גישה אוטומטית: מודעות אבל בעברית על 'יוסף המי' או 'יוסף חמי' מסביב ל-1982, ואת 'Hemy' בעיתונים היהודיים בצרפתית ממצרים (L'Aurore, La Tribune Juive, Israël), משנות ה-10 עד שנות ה-50.",
   "text_en": "Search the National Library's newspaper archive (nli.org.il, Historical Jewish Press) in a normal browser; it blocks automated access. Look for Hebrew death notices for 'יוסף המי' or 'יוסף חמי' around 1982, and for 'Hemy' in the French-language Egyptian Jewish papers (L'Aurore, La Tribune Juive, Israël), 1910s–1950s."
  },
  {
   "id": "Q39",
   "kind": "research",
   "people": [
    "P4",
    "P5",
    "P2"
   ],
   "status": "open",
   "text": "לחפש בדפדפן רגיל בקטלוג ארכיון המדינה (catalog.archives.gov.il), שחוסם גישה אוטומטית: תיקים על שם 'Hemy', 'המי' ו'חמי' (למשל תיק עלייה, דרכון או אזרחות של יוסף), ו-Shapira עם Isidore או Felix.",
   "text_en": "Search the State Archives catalog (catalog.archives.gov.il) in a normal browser for name files 'Hemy', 'המי' and 'חמי' (for example an immigration, passport or citizenship file for Joseph) and for Shapira with Isidore or Felix. It blocks automated access."
  },
  {
   "id": "Q34",
   "kind": "confirm",
   "ask": "You",
   "people": [
    "P26"
   ],
   "record": "S2",
   "status": "answered",
   "answer": "Yes: Edna Naaman is Smadar's sister Edna.",
   "sources": [
    "S1"
   ],
   "text": "האם עדנה נעמן, ילידת 26/09/1961, היא עדנה, אחותה של סמדר, ונעמן הוא שם המשפחה שלה מנישואין?",
   "text_en": "Is Edna Naaman, born 26/09/1961, Smadar's sister Edna, with Naaman as her married name?",
   "fits": "First name Edna; born 1961, two years after the 1959 wedding and before Gogi (1964) and Smadar (1969); included in the family's own birthday list.",
   "conflicts": "Her parents and maiden name are not given."
  },
  {
   "id": "Q35",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P26",
    "P1",
    "P27",
    "P2",
    "P17",
    "P18"
   ],
   "status": "open",
   "text": "על שם מי נקראו עדנה, סמדר ויוסף (גוגי)? במשפחות ספרדיות נותנים לילדים את שמות הסבים והסבתות, כך שהשמות יכולים לגלות איך קראו להורים של ישראל.",
   "text_en": "Who were Edna, Smadar and Yosef (Gogi) named after? Sephardi families give children the names of their grandparents, so the names can reveal Israel's parents' names."
  },
  {
   "id": "Q28",
   "kind": "confirm",
   "ask": "Grandma Sharina",
   "people": [
    "P3",
    "P5"
   ],
   "record": "S7",
   "status": "answered",
   "answer": "Yes. The Kedmah and Sha'ar Ha'aliya are confirmed; February 1951 was probably when Sharina left Egypt.",
   "sources": [
    "S1"
   ],
   "text": "שמחה המי (ילידת 1894, בת יעקב) ושרינה (ילידת 1930) הגיעו באונייה \"קדמה\" ב-7.5.1951 ונשלחו לשער העלייה. אלה את ואמא שלך? את זוכרת את השם \"קדמה\", או שהיית קודם בשער העלייה בחיפה?",
   "text_en": "Simha Hemi (born 1894, daughter of Yaakov) and Sharina (born 1930) arrived on the ship Kedmah on 7.5.1951 and were sent to Sha'ar Ha'aliya. Are these you and your mother? Do you remember the name Kedmah, or being at Sha'ar Ha'aliya in Haifa first?",
   "fits": "Surname המי; the birth years (Semha 1894, Sarina 1930) and Semha's father Yaakov match the 1951 Rome registration; arrival five weeks after the 29.3.1951 visa.",
   "conflicts": "Sources differ: arrival in February 1951 and then Herzliya, or in May 1951 and then Sha'ar Ha'aliya."
  },
  {
   "id": "Q30",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P5",
    "P19",
    "P20"
   ],
   "status": "answered",
   "answer": "Still unknown. The 1951 Rome card (Casablanca) is the only record that names a birthplace. She lived in Tiberias at least for a time and was there during a major earthquake, but whether she was born there is not known (story T3).",
   "sources": [
    "S1"
   ],
   "text": "איפה נולדה אמא שלך? המקורות חלוקים: קזבלנקה (1894), או טבריה או צפת. אולי המשפחה שלה באה ממרוקו, או שעברה בין מרוקו לארץ? ואיך קראו להורים שלה (יעקב, וכנראה חנה)?",
   "text_en": "Where was your mother born? Sources differ: Casablanca (1894), or Tiberias or Safed. Perhaps her family came from Morocco, or moved between Morocco and the Land of Israel? And what were her parents' names (Yaakov, and probably Hanna)?"
  },
  {
   "id": "Q20",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P8",
    "P13",
    "P15"
   ],
   "status": "answered",
   "answer": "Both: Marc married twice, to Vicky and to Fanny.",
   "sources": [
    "S1"
   ],
   "text": "האם גם ויקי וגם פאני היו נשותיו של מארק, כלומר הוא התחתן פעמיים? או שאחת מהן הייתה אשתו של אח אחר (ז'קיטו, פליקס או קלם)?",
   "text_en": "Were both Vicky and Fanny Marc's wives, meaning he married twice? Or was one of them the wife of another brother (Jacquitto, Felix or Clem)?"
  },
  {
   "id": "Q22",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P12",
    "P21",
    "P11",
    "P22"
   ],
   "status": "answered",
   "answer": "Yes: Jacques Swery is Lola's husband and Albert Rousso is Annette's.",
   "sources": [
    "S1"
   ],
   "text": "ז'אק סווירי (Jacques Swery, נולד 23/10/1919) הוא בעלה של לולה? ב-1951 הוא היה קרוב המשפחה של שרינה ושמחה בארץ, וכתובתו הייתה אצל אל-על בלוד. ומי זה אלבר רוסו (Albert Rousso, נולד 11/1/1924)? בעלה של אנט?",
   "text_en": "Is Jacques Swery (born 23/10/1919) Lola's husband? In 1951 he was Sharina and Simha's relative in Israel, reachable care of El Al in Lydda. And who is Albert Rousso (born 11/1/1924)? Annette's husband?"
  },
  {
   "id": "Q21",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P23",
    "P24",
    "P25"
   ],
   "status": "answered",
   "answer": "Silvia is Clem's wife; Rosi and Andrée are Marc and Vicky's daughters.",
   "sources": [
    "S1"
   ],
   "text": "מי הן סילביה המי (נולדה 17/12/1932), רוזי המי (24/06/1942) ואנדרה להב (31/08/1940)? של מי הן בנות, או של מי הן נשים?",
   "text_en": "Who are Silvia Hemi (born 17/12/1932), Rosi Hemi (24/06/1942) and Andrée Lahav (31/08/1940)? Whose daughters or wives are they?"
  },
  {
   "id": "Q25",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P4",
    "P5"
   ],
   "status": "open",
   "answer": "Partly: Allegra (Simha) died on 12.10.1980 (S14). When Joseph came is still unknown.",
   "sources": [
    "S14"
   ],
   "text": "מתי ואיך עלה אבא שלך יוסף? הוא לא רשום עם שמחה ושרינה באונייה קדמה. ומתי נפטרה אליגרה (שנה, ואם אפשר תאריך)?",
   "text_en": "When and how did your father Joseph come to Israel? He is not recorded with Simha and Sharina on the Kedmah. And when did Allegra die (year, and the date if possible)?"
  },
  {
   "id": "Q24",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P4"
   ],
   "status": "open",
   "text": "איפה נולד יוסף? מה היו שמות ההורים שלו? מתי שירת בצבא האיטלקי? היו לו אזרחות או דרכון איטלקיים?",
   "text_en": "Where was Joseph born? What were his parents' names? When did he serve in the Italian army? Did he have Italian citizenship or an Italian passport?",
   "answer": "Partly: his parents were Mordechai and Sara (née Mizrahi) Hami (S15, S21). His birthplace and army service are still unknown.",
   "sources": [
    "S15",
    "S21"
   ]
  },
  {
   "id": "Q23",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P2",
    "P3"
   ],
   "status": "answered",
   "answer": "At the Great Synagogue on Allenby Street, Tel Aviv.",
   "sources": [
    "S1"
   ],
   "text": "איפה התחתנתם ב-1959 (עיר, בית כנסת או רבנות)?",
   "text_en": "Where did you marry in 1959 (city, synagogue or rabbinate)?"
  },
  {
   "id": "Q29",
   "kind": "ask",
   "ask": "You",
   "people": [
    "P3",
    "P5"
   ],
   "status": "open",
   "text": "מאיפה הכרטיסים של שרינה ושמחה מרומא: מהבית, מארכיון (למשל הארכיון הציוני), או מאתר? אם מארכיון, כדאי לבקש שם גם את הכרטיס של יוסף ואת שאר התיק.",
   "text_en": "Where do Sharina's and Simha's Rome cards come from: from home, from an archive (for example the Central Zionist Archives), or from a website? If from an archive, ask there for Joseph's card and the rest of the file too."
  },
  {
   "id": "Q5",
   "kind": "ask",
   "ask": "Grandma Sharina or your mother",
   "people": [
    "P2",
    "P16",
    "P17",
    "P18"
   ],
   "status": "open",
   "text": "מה השמות של ההורים של ישראל וסעדיה? מתי ישראל עלה לארץ, באיזו אונייה, ועם מי?",
   "text_en": "What were the names of Israel's and Saadia's parents? When did Israel come to Israel, on which ship, and with whom?",
   "answer": "Partly: the parents are Bernard and Sharina Shapira. When and how Israel came is still unknown.",
   "sources": [
    "S1"
   ]
  },
  {
   "id": "Q6",
   "kind": "ask",
   "ask": "Grandma Sharina or your mother",
   "people": [
    "P2"
   ],
   "status": "open",
   "text": "מתי ישראל נפטר, ואיפה הוא קבור (בית עלמין, עיר, גוש וחלקה אם ידוע)?",
   "text_en": "When did Israel die, and where is he buried (cemetery, city, block and plot if known)?",
   "answer": "Partly: died about 2011, probably in Herzliya; buried in the old Herzliya cemetery on Pinsker Street. Plot not known yet.",
   "sources": [
    "S1"
   ]
  },
  {
   "id": "Q7",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P2",
    "P3",
    "P4"
   ],
   "status": "open",
   "text": "אילו עוד מסמכים ישנים יש בבית? תעודת עולה, לסה-פסה או דרכון מצרי או איטלקי, הכתובה מהחתונה ב-1959, תעודות לידה, מכתבים, תמונות עם כיתוב מאחור.",
   "text_en": "What other old documents are at home? Immigrant certificate, laissez-passer, Egyptian or Italian passport, the 1959 ketubah, birth certificates, letters, photos with writing on the back."
  },
  {
   "id": "Q32",
   "kind": "ask",
   "ask": "Grandma Sharina or your mother",
   "people": [
    "P1",
    "P2",
    "P3",
    "P26",
    "P27"
   ],
   "status": "answered",
   "answer": "Smadar's siblings are Edna and Gogi (Yosef). Gogi is JOJI SHAPIRA (8.5.1964); Iris Kedem is not a sibling.",
   "sources": [
    "S1"
   ],
   "text": "מי ברשימה המשפחתית הם האחים והאחיות של סמדר? למשל JOJI SHAPIRA (8/5/1964) ו-IRIS KEDEM (7/8/1966)?",
   "text_en": "Who on the family list are Smadar's brothers and sisters? For example JOJI SHAPIRA (8/5/1964) and IRIS KEDEM (7/8/1966)?"
  },
  {
   "id": "Q33",
   "kind": "research",
   "people": [
    "P4",
    "P5"
   ],
   "status": "open",
   "text": "להזמין מרשות האוכלוסין תמציות רישום עבור יוסף ואליגרה המי; שרינה, כבתם, יכולה לבקש אותן. מופיעים בהן שמות ההורים, ארץ הלידה ותאריך הכניסה לארץ. יוסף לא נמצא ברשימות העולים שנבדקו (1948–1968), ולכן התמצית שלו היא עכשיו הדרך הטובה ביותר לדעת מתי עלה ומי היו הוריו.",
   "text_en": "Request population registry extracts (תמצית רישום) for Joseph and Allegra Hemi; Sharina, as their daughter, can ask for them. They give parents' names, country of birth and date of entry. Joseph is not in the immigrant lists searched (1948–1968), so his extract is now the best way to learn when he came and who his parents were."
  },
  {
   "id": "Q8",
   "kind": "ask",
   "ask": "You",
   "people": [
    "P1"
   ],
   "status": "answered",
   "text": "מי ברשימה המשפחתית היא סמדר?",
   "text_en": "Who on the family list is Smadar?",
   "answer": "Smadar Malloul: MALLOUL SMADI, born 1.11.1969.",
   "sources": [
    "S1",
    "S2"
   ]
  },
  {
   "id": "Q9",
   "kind": "research",
   "people": [
    "P2"
   ],
   "status": "open",
   "text": "להזמין תמצית רישום עבור ישראל שפירא. שרינה או אחד מילדיו יכולים לבקש אותה. אמורים להופיע בה שמות הוריו, מקום הלידה ותאריך הכניסה לארץ.",
   "text_en": "Request Israel Shapira's population registry extract (תמצית רישום). Sharina or one of his children can request it. It should list his parents' names, his birthplace and his date of entry."
  },
  {
   "id": "Q31",
   "kind": "research",
   "people": [
    "P3"
   ],
   "status": "closed",
   "answer": "Not needed now: the arrival on the Kedmah in May 1951 is settled.",
   "sources": [
    "S7",
    "S1"
   ],
   "text": "שרינה יכולה להזמין את תמצית הרישום שלה מרשות האוכלוסין. מופיע בה תאריך הכניסה הרשמי, שהיה מכריע בין פברואר למאי 1951.",
   "text_en": "Sharina can order her own population registry extract (תמצית רישום) from the Population Authority. It shows her official date of entry, which would settle February versus May 1951."
  },
  {
   "id": "Q10",
   "kind": "research",
   "people": [
    "P2"
   ],
   "status": "open",
   "text": "למצוא את הקבר של ישראל שפירא בבית העלמין הישן בהרצליה (רחוב פינסקר); נפטר כנראה ב-2011. לחפש 'שפירא ישראל' במאגר הקברים של JewishGen (JOWBR, בית עלמין ISR-11394), ב-BillionGraves ('Herzliya Pinsker Old Cemetery') ובאתר חברה קדישא הרצליה. על המצבה כתוב בדרך כלל שם האב, וזה יאשר את ברנרד.",
   "text_en": "Find Israel Shapira's grave in the old Herzliya cemetery (Pinsker Street); he probably died in 2011. Search 'Shapira Israel' in JewishGen's burial registry (JOWBR, cemetery ISR-11394), on BillionGraves ('Herzliya Pinsker Old Cemetery') and on the Herzliya Chevra Kadisha site. The stone usually gives the father's name, which would confirm Bernard."
  },
  {
   "id": "Q19",
   "kind": "research",
   "people": [
    "P4"
   ],
   "status": "answered",
   "text": "למצוא את הקבר של יוסף המי בבית העלמין חולון (נפטר בערך ב-1982). בית העלמין מנוהל בידי חברה קדישא תל אביב (kadisha.biz, איתור נפטרים); לחפש המי, חמי ו-Hemi. על המצבה אמורים להיות שם אביו ותאריך הפטירה המדויק.",
   "text_en": "Find Joseph Hemi's grave in the Holon cemetery (died about 1982). The cemetery is run by the Tel Aviv Chevra Kadisha (kadisha.biz, deceased search); search המי, חמי and Hemi. The stone should give his father's name and the exact date of death.",
   "answer": "Grave found in the Holon cemetery: died 7.2.1969, son of R. Mordechai (S15).",
   "sources": [
    "S15"
   ]
  },
  {
   "id": "Q26",
   "kind": "research",
   "people": [
    "P5"
   ],
   "status": "answered",
   "text": "למצוא את הקבר של אליגרה (שמחה) המי, כנראה בבית העלמין הישן ברחוב פינסקר בהרצליה (החדש נפתח רק ב-2011). לחפש גם 'אליגרה' וגם 'שמחה', עם המי וחמי, במאגר הקברים של JewishGen (JOWBR, בית עלמין ISR-11394), ב-BillionGraves ('Herzliya Pinsker Old Cemetery') ובאתר חברה קדישא הרצליה (kadisha-herzeliya.co.il). על המצבה אמור להיות תאריך הפטירה, ואולי גם שם אביה (יעקב) ושם הנעורים.",
   "text_en": "Find Allegra (Semha) Hemi's grave, probably in the old Herzliya cemetery on Pinsker Street (בית העלמין הישן / פינסקר); the new one opened only in 2011. Search under both אליגרה and שמחה, with המי and חמי, in JewishGen's burial registry (JOWBR, cemetery ISR-11394), on BillionGraves ('Herzliya Pinsker Old Cemetery') and on the Herzliya Chevra Kadisha site (kadisha-herzeliya.co.il). The stone should give her date of death and may give her father's name (Yaakov) and her maiden name.",
   "answer": "Gravestone found: Simha Hemi, daughter of Yaakov, died 2 Heshvan 5741 (12.10.1980), aged 86.",
   "sources": [
    "S14"
   ]
  },
  {
   "id": "Q11",
   "kind": "confirm",
   "people": [
    "P3"
   ],
   "record": "S2",
   "status": "answered",
   "text": "האם SHAPIRA NINA ברשימה המשפחתית (נולדה 15/11/1930) היא סבתא שרינה? קראו לה נינה?",
   "text_en": "Is SHAPIRA NINA on the family list (born 15/11/1930) Grandma Sharina? Was she called Nina?",
   "answer": "Yes, confirmed.",
   "sources": [
    "S1"
   ]
  },
  {
   "id": "Q12",
   "kind": "confirm",
   "people": [
    "P2"
   ],
   "record": "S2",
   "status": "answered",
   "text": "האם SHAPIRA ISIDORE ברשימה המשפחתית (נולד 10/02/1931) הוא סבא ישראל?",
   "text_en": "Is SHAPIRA ISIDORE on the family list (born 10/02/1931) Grandpa Israel?",
   "answer": "Yes, confirmed.",
   "sources": [
    "S1"
   ]
  },
  {
   "id": "Q13",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P3",
    "P4",
    "P5"
   ],
   "status": "answered",
   "text": "מי מאלה ברשימה הם האחים והאחיות של שרינה, ומי נכנס למשפחה בנישואין?",
   "text_en": "Which people on the list are Sharina's brothers and sisters, and who joined the family by marriage?",
   "answer": "Siblings: Jacquitto, Marc, Felix, Elio, Clem, Annette, Lola. By marriage: Vicky and Fanny, both Marc's wives (Q20), and Mimi, Elio's wife. For Silvia, Rosi and Andrée, see Q21.",
   "sources": [
    "S1"
   ]
  },
  {
   "id": "Q14",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P4",
    "P5"
   ],
   "status": "answered",
   "text": "מה שם הנעורים של אמא שלך אליגרה? איפה נולדו יוסף ואליגרה, ומה היו שמות ההורים שלהם?",
   "text_en": "What was your mother Allegra's maiden name? Where were Joseph and Allegra born, and what were their parents' names?",
   "answer": "Maiden name אלעזרא or אלעזרי. Allegra's birthplace: sources differ between Tiberias or Safed (S1) and Casablanca (S6); see Q30. Her parents were יעקוב and חנה (S6). Joseph's birthplace is uncertain, possibly Italy (Q24).",
   "sources": [
    "S1",
    "S6"
   ]
  },
  {
   "id": "Q15",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P4",
    "P5"
   ],
   "status": "answered",
   "text": "האם יוסף ואליגרה עלו לארץ? מתי? איפה הם נפטרו ואיפה הם קבורים?",
   "text_en": "Did Joseph and Allegra come to Israel? When? Where did they die and where are they buried?",
   "answer": "Allegra is buried in Herzliya and Joseph in Holon. Allegra (Semha) travelled with Sharina in 1951; Joseph's arrival is still open (Q25).",
   "sources": [
    "S1",
    "S6"
   ]
  },
  {
   "id": "Q2",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P3"
   ],
   "status": "answered",
   "text": "באיזה חודש הגעת, באיזו אונייה, ומאיזה נמל? לאן שלחו אותך בהתחלה?",
   "text_en": "In which month did you arrive, on which ship and from which port? Where were you sent first?",
   "answer": "Sources differ: February 1951, Naples, then Herzliya (S1); Rome in March 1951 and an immigrant visa on 29.3.1951 (S5), then very likely the Kedmah on 7.5.1951 (S7, Q28).",
   "sources": [
    "S1",
    "S5",
    "S7"
   ]
  },
  {
   "id": "Q16",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P2",
    "P3"
   ],
   "status": "answered",
   "text": "מתי ואיפה התחתנתם? של מי החתונה בתאריך 8/11/59 שמופיעה ברשימה המשפחתית?",
   "text_en": "When and where did you marry? Whose wedding is the one dated 8/11/59 on the family list?",
   "answer": "The 8/11/59 wedding is Nina and Isidore's. Sources differ on the day: the 8th (S2) or the 15th (S1). For the place, see Q23.",
   "sources": [
    "S1",
    "S2"
   ]
  },
  {
   "id": "Q17",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P2"
   ],
   "status": "answered",
   "text": "מי זה SHAPIRA FELIX, שנקרא גם סעדיה (נולד 1/5/1933)? אח של ישראל?",
   "text_en": "Who is SHAPIRA FELIX, also called Saadia (born 1/5/1933)? Israel's brother?",
   "answer": "Yes, Saadia is Israel's brother.",
   "sources": [
    "S1"
   ]
  },
  {
   "id": "Q18",
   "kind": "research",
   "people": [
    "P3"
   ],
   "status": "answered",
   "text": "למצוא את העלייה של שרינה ברשימות העולים.",
   "text_en": "Find Sharina's arrival in the immigrant lists.",
   "answer": "Very likely found: Kedmah, 7.5.1951 (S7); see Q28.",
   "sources": [
    "S7"
   ]
  },
  {
   "id": "Q1",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P3"
   ],
   "status": "answered",
   "text": "מה השמות המלאים של ההורים שלך?",
   "text_en": "What are your parents' full names?",
   "answer": "Joseph Hemi (born 3.2.1888) and Allegra (Semha) Hemi, née אלעזרא.",
   "sources": [
    "S1",
    "S3",
    "S5"
   ]
  },
  {
   "id": "Q3",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P3"
   ],
   "status": "answered",
   "text": "איך כתבו את השם המי באותיות לטיניות?",
   "text_en": "How was the name Hemi written in Latin letters?",
   "answer": "HEMI (S2) and HEMY (S4, S5, S6); also written חמי.",
   "sources": [
    "S1",
    "S2",
    "S4",
    "S5"
   ]
  },
  {
   "id": "Q4",
   "kind": "ask",
   "ask": "Grandma Sharina",
   "people": [
    "P3"
   ],
   "status": "closed",
   "text": "מה השמות של האחים והאחיות שלך?",
   "text_en": "What are the names of your brothers and sisters?",
   "answer": "Replaced by Q13, using the family list."
  }
 ],
 "stories": [
  {
   "id": "T1",
   "title": "ממצרים לשער העלייה: המסע של 1951",
   "period": "פברואר–מאי 1951",
   "status": "mixed",
   "lead": "בחורף 1951 יצאו [[P3|שרינה]], בת 20, ואמה [[P5|שמחה (אליגרה)]] ממצרים. כעבור שלושה חודשים הן הגיעו לארץ באונייה \"קדמה\".",
   "paragraphs": [
    "שרינה יצאה ממצרים, ככל הנראה בפברואר 1951, ונשלחה לנאפולי [S1]. במרץ 1951 נרשמו האם והבת ברומא כעולות ממתינות, במספרים העוקבים Ro-0717 ו-Ro-0718, וכתובתן הייתה Via Rasella 29. הרישום של שמחה מתוארך ל-14 במרץ [S6] [S5].",
    "שתיהן נסעו על חשבונן, וב-29 במרץ 1951 קיבלו ויזות עלייה. איש הקשר שלהן בארץ היה [[P21|ז'אק סווירי]], בעלה של לולה, שכתובתו הייתה אצל אל-על בלוד [S5] [S6].",
    "ב-7 במאי 1951 הגיעו לארץ שמחה המי, ילידת 1894, בת יעקב, ושרינה, ילידת 1930, באונייה \"קדמה\", אוניית הנוסעים הראשונה של חברת צים. שתיהן נשלחו לשער העלייה, מחנה הקליטה בחיפה [S7] [S1].",
    "משער העלייה נשלחה שרינה להרצליה [S1]. [[P4|יוסף]], אביה, לא היה איתן באונייה, ועדיין לא ידוע מתי ואיך הגיע לארץ."
   ],
   "people": [
    "P3",
    "P5",
    "P21",
    "P4"
   ],
   "sources": [
    "S1",
    "S5",
    "S6",
    "S7"
   ],
   "image": "documents/1951-05-07-kedmah-immigrant-list-p1.png",
   "open": "איפה היו שרינה ואמה בין פברואר למרץ 1951? מאיזה נמל הפליגה \"קדמה\"? ומתי הגיע יוסף?",
   "questions": [
    "Q25",
    "Q33"
   ],
   "lang": "he",
   "title_en": "From Egypt to Sha'ar Ha'aliya: the journey of 1951",
   "period_en": "February–May 1951",
   "lead_en": "In the winter of 1951 [[P3|Sharina]], aged 20, and her mother [[P5|Simha (Allegra)]] left Egypt. Three months later they reached Israel on the ship Kedmah.",
   "paragraphs_en": [
    "Sharina left Egypt, probably in February 1951, and was sent to Naples [S1]. In March 1951 mother and daughter registered in Rome as waiting immigrants, under the consecutive numbers Ro-0717 and Ro-0718; their address was Via Rasella 29. Simha's registration is dated 14 March [S6] [S5].",
    "Both travelled at their own expense, and on 29 March 1951 they received immigrant visas. Their contact in Israel was [[P21|Jacques Swery]], Lola's husband, whose address was care of El Al, Lydda [S5] [S6].",
    "On 7 May 1951 Simha Hemi, born 1894, daughter of Yaakov, and Sharina, born 1930, reached Israel on the Kedmah, the first passenger ship of the Zim line. Both were sent to Sha'ar Ha'aliya, the reception camp in Haifa [S7] [S1].",
    "From Sha'ar Ha'aliya Sharina was sent to Herzliya [S1]. Her father [[P4|Joseph]] was not with them on the ship, and when and how he came is still unknown."
   ],
   "open_en": "Where were Sharina and her mother between February and March 1951? From which port did the Kedmah sail? And when did Joseph come?"
  },
  {
   "id": "T3",
   "title": "תעלומה: איפה נולדה שמחה (אליגרה)?",
   "period": "1894",
   "status": "mixed",
   "lead": "רק מסמך אחד מציין את מקום הולדתה של [[P5|שמחה]]: קזבלנקה [S6]. ידוע שחייתה בטבריה לפחות תקופה מסוימת, והייתה שם בזמן רעידת אדמה גדולה [S1]. השאלה אם נולדה בטבריה או בקזבלנקה עדיין פתוחה.",
   "paragraphs": [
    "במרץ 1951, ברישום כעולה ברומא, נרשמו קזבלנקה כמקום הולדתה ו-1894 כשנת לידתה, והוריה נרשמו [[P19|יעקב]] ו[[P20|חנה]] [S6]. זה המסמך היחיד שמציין מקום לידה. המצבה תואמת את השנה ואת שם האב [S14], ברשימה המשפחתית מופיעה השנה 1896 [S2], וברשימת העולים של האונייה קדמה נשארה עמודת ארץ הלידה ריקה אצל כל הנוסעים [S7].",
    "לפי מסורת המשפחה, הוריה יעקב וחנה נרצחו בטבריה, והיא נשלחה למצרים כילדה [S21]. כך טבריה הייתה בית ילדותה, והשאלה היא רק אם נולדה שם או הגיעה אליה מקזבלנקה.",
    "הרעידה הגדולה של הגליל, שהחריבה את טבריה ואת צפת, הייתה ב-1837, לפני שנולדה. הרעידה של 11 ביולי 1927 פגעה קשות בטבריה [S19], ולכן כנראה שזו הרעידה שבה הייתה שם. ב-1927 כבר חיה המשפחה במצרים, כך שאולי ביקרה אז בטבריה; ייתכן גם שהזיכרון מתייחס לתקופה אחרת.",
    "גרסת טבריה או צפת שנויה במחלוקת גם בתוך המשפחה [S1]. במפקדי מונטיפיורי של יהודי טבריה וצפת (1839–1875) אין משפחה בשם אלעזרא או לזרה, והאלזראקי היחיד בטבריה, ב-1855, בא מאיזמיר. עם זאת, משפחה ממרוקו יכלה להגיע לשם אחרי 1875: יהודים ממרוקו ומאלג'יריה המשיכו להתיישב בשתי הערים עד מלחמת העולם הראשונה.",
    "שם הנעורים נרשם לזרה או לעזרה [S6], ובמשפחה זוכרים אלעזרא או אלעזרי [S1]. במילון שמות המשפחה של יהודי מרוקו של אברהם לרדו, Lazra הוא צורה של Elezra, כך שהשם שנרשם ברומא והשם שזוכרים במשפחה הם כנראה אותו שם. במרשם הנפטרים הצרפתי, נושאי השמות Alezra ו-Lezra נולדו בעיקר בחבל תאפילאלת שבדרום-מזרח מרוקו ובמערב אלג'יריה, ואף לא אחד מהם בקזבלנקה. גם ברשימות העולים לישראל השם מופיע בעיקר אצל יהודים ממרוקו ומאלג'יריה, ובשתי משפחות ממצרים.",
    "רמז חדש עלה מאלכסנדריה. כתב העת היהודי של העיר, Revue Israélite d'Égypte, מונה בגיליון של 1 באפריל 1912 את החתונות הצפויות לפני פסח, וביניהן את חתונתם של Simha Elazra ו-Joseph Mordoh [S16]. שם הכלה תואם בדיוק, וגם שמו הפרטי של החתן. אביו של [[P4|יוסף]] נקרא מרדכי [S15], ו-Mordoh שימש במצרים גם כקיצור של השם הזה, אבל Mordoh היה גם שם משפחה באלכסנדריה, ולכן הזיהוי אינו ודאי. אם זו היא, שמחה חיה באלכסנדריה כבר בתחילת 1912, כשנה לפני שנולד בנה הבכור [S2]. אבל הבת הבכורה של שמחה ויוסף נולדה כבר ב-1912 ונפטרה אחרי כמה ימים [S1], ולכן הם כנראה התחתנו לפני כן, וייתכן שההודעה מ-1912 עוסקת בזוג אחר.",
    "שתי הגרסאות אינן סותרות בהכרח. משפחות ממרוקו נעו בין מרוקו, טבריה ואלכסנדריה, ורבים מיהודי צפון אפריקה בגליל היו בני חסות של צרפת. טבריה הייתה בוודאות תחנה בחייה; אם נולדה שם או בקזבלנקה, שנרשמה ב-1951 כמקום הולדתה, עדיין לא ידוע."
   ],
   "people": [
    "P5",
    "P19",
    "P20",
    "P4",
    "P11"
   ],
   "sources": [
    "S1",
    "S2",
    "S6",
    "S7",
    "S14",
    "S15",
    "S16",
    "S18",
    "S19",
    "S21"
   ],
   "open": "עדיין לא ידוע איפה נולדה שמחה, אם הכלה מ-1912 היא אכן היא, ואיפה חיו הוריה. שלושה מסמכים יכולים לעזור יותר מכול: תמצית הרישום שלה במרשם האוכלוסין, שבה רשומה ארץ לידה; רישום הנישואין באלכסנדריה, אם השתמר; ותעודת הפטירה של Annette Hemy, שנפטרה בפריז ב-2017 [S18]. היא נולדה באלכסנדריה באותו תאריך שבו נולדה [[P11|אנט]] לפי הרשימה המשפחתית [S2], ותעודת הפטירה אמורה לציין את שמות הוריה.",
   "questions": [
    "Q54",
    "Q30",
    "Q50",
    "Q52",
    "Q53",
    "Q33"
   ],
   "lang": "he",
   "title_en": "A mystery: where was Simha (Allegra) born?",
   "period_en": "1894",
   "lead_en": "Only one document names [[P5|Simha]]'s birthplace: Casablanca [S6]. She is known to have lived in Tiberias at least for a time, and was there during a major earthquake [S1]. Whether she was born in Tiberias or in Casablanca is still open.",
   "paragraphs_en": [
    "When she registered as an immigrant in Rome in March 1951, Casablanca was recorded as her birthplace, 1894 as her year of birth, and [[P19|Yaakov]] and [[P20|Hanna]] as her parents [S6]. No other document names a birthplace. Her gravestone agrees on the year and her father's name [S14], the family list gives 1896 [S2], and on the Kedmah arrival list the country-of-birth column was left blank for every passenger [S7].",
    "According to family tradition, her parents Yaakov and Hanna were murdered in Tiberias, and she was sent to Egypt as a child [S21]. Tiberias was thus her childhood home; the question is only whether she was born there or came from Casablanca.",
    "The great Galilee earthquake that destroyed Tiberias and Safed was in 1837, before she was born. The earthquake of 11 July 1927 heavily damaged Tiberias [S19], so it is probably the one she lived through there. By 1927 the family lived in Egypt, so she may have been visiting Tiberias; the memory may also belong to another period.",
    "The Tiberias or Safed version is disputed within the family itself [S1]. The Montefiore censuses of the Jews of Tiberias and Safed (1839–1875) include no Elazra or Lazra family, and the only Alazraki in Tiberias, in 1855, came from Izmir. A Moroccan family could still have arrived after 1875: Jews from Morocco and Algeria kept settling in both towns until the First World War.",
    "Her maiden name was recorded as Lazra or La'azra [S6], and the family remembers Elazra or Elazri [S1]. Abraham Laredo's dictionary of Moroccan Jewish surnames lists Lazra as a form of Elezra, so the name registered in Rome and the name the family remembers are probably the same. In the French register of deaths, people named Alezra or Lezra were born mainly in the Tafilalet region of southeastern Morocco and in western Algeria, and none in Casablanca. In the Israeli immigrant lists, too, the name appears mainly among Jews from Morocco and Algeria, and in two families from Egypt.",
    "A new clue came from Alexandria. The city's Jewish journal, Revue Israélite d'Égypte, lists in its issue of 1 April 1912 the weddings expected before Passover, among them that of Simha Elazra and Joseph Mordoh [S16]. The bride's name matches exactly, and so does the groom's first name. [[P4|Joseph]]'s father was Mordechai [S15], a name sometimes shortened to Mordoh in Egypt, but Mordoh was also a family name in Alexandria, so the identification is unproven. If the bride is Simha, she was living in Alexandria by early 1912, about a year before her eldest son was born [S2]. But Simha and Joseph's eldest daughter was born in 1912 and died a few days later [S1], so they probably married earlier, and the 1912 notice may concern another couple.",
    "The two versions need not conflict. Moroccan families moved between Morocco, Tiberias and Alexandria, and many North African Jews in the Galilee were French protégés. Tiberias was certainly a stage in her life; whether she was born there or in Casablanca, recorded as her birthplace in 1951, is still unknown."
   ],
   "open_en": "Still unknown: where Simha was born, whether she is the bride of 1912, and where her parents lived. Three records could help most: her Israeli population-registry extract, which records a country of birth; the record of her marriage in Alexandria, if it survives; and the death certificate of Annette Hemy, who died in Paris in 2017 [S18]. Annette Hemy was born in Alexandria on the same date as [[P11|Annette]] on the family list [S2], and the certificate should name her parents."
  },
  {
   "id": "T4",
   "title": "קלמנט יוצא לדרך, 1949",
   "period": "1946-1949",
   "status": "documented",
   "lead": "שנתיים לפני אחותו שרינה, [[P6|קלמנט]], בן 23, יצא ממצרים לבד. מסעו מתועד כמעט יום אחר יום.",
   "paragraphs": [
    "באוקטובר 1946 הנפיקה לו משטרת קהיר תעודת מעבר, לסה-פסה. הוא גר אז בקהיר ועבד כ-operator. הוא נולד ב-23 באוגוסט 1926, גובהו היה 168 ס\"מ, עיניו בצבע אגוז ושערו חום [S4].",
    "באוקטובר 1946 ובינואר 1947 קיבל גם אשרות לקירנאיקה שבלוב, שהייתה אז תחת ממשל צבאי בריטי [S4].",
    "באוגוסט 1949 יצא לדרך: ויזת מעבר איטלקית בקהיר ב-11 באוגוסט, בדיקה רפואית באלכסנדריה ב-14, כניסה לאיטליה בברינדיזי ב-17, ויזת עלייה ישראלית שהונפקה ברומא, ויציאה בים מוונציה ב-23 באוגוסט [S4].",
    "ב-30 באוגוסט 1949 הגיעה האונייה \"אבציה\" לנמל תל אביב. הוא נרשם בשם קלימן המי, כשהשם הפרטי ושם המשפחה הוחלפו ביניהם, אבל שאר הפרטים מזהים אותו בבירור: בן 23, האב יוסף, האם אליגרה, ממצרים, ותעודת עולה מספר 47161, אותו מספר שמוטבע בלסה-פסה שלו [S3] [S4]. משם נשלח למחנה העולים פרדס חנה ד'.",
    "רישום העלייה מ-1949 הוא התיעוד המוקדם ביותר שנמצא שבו [[P4|יוסף]] ו[[P5|אליגרה]] מופיעים כהורים."
   ],
   "people": [
    "P6",
    "P4",
    "P5"
   ],
   "sources": [
    "S4",
    "S3"
   ],
   "image": "documents/1949-08-30-abbazia-immigrant-list-p193.png",
   "lang": "he",
   "title_en": "Clement sets out, 1949",
   "period_en": "1946-1949",
   "lead_en": "Two years before his sister Sharina, [[P6|Clement]], aged 23, left Egypt alone. His journey is documented almost day by day.",
   "paragraphs_en": [
    "In October 1946 the Cairo police issued him a travel document, a laissez-passer. At the time he lived in Cairo and worked as an operator. He was born on 23 August 1926, was 168 cm tall, and had hazel eyes and brown hair [S4].",
    "In October 1946 and January 1947 he also received visas for Cyrenaica in Libya, then under British military administration [S4].",
    "In August 1949 he set out: an Italian transit visa in Cairo on 11 August, a medical check in Alexandria on the 14th, entry into Italy at Brindisi on the 17th, an Israeli immigrant visa issued in Rome, and departure by sea from Venice on 23 August [S4].",
    "On 30 August 1949 the ship Abbazia reached Tel Aviv port. He was registered as Kliman Hemi, with his first name and surname swapped, but the other details clearly identify him: aged 23, father Yosef, mother Allegra, from Egypt, and immigrant certificate 47161, the same number stamped in his laissez-passer [S3] [S4]. He was sent on to the Pardes Hanna D immigrant camp.",
    "The 1949 registration is the earliest record found that names [[P4|Joseph]] and [[P5|Allegra]] as parents."
   ]
  },
  {
   "id": "T5",
   "title": "יוסף המי, 1888–1969",
   "period": "1888-1969",
   "status": "mixed",
   "lead": "[[P4|יוסף המי]] נולד ב-3 בפברואר 1888 ונפטר ב-7 בפברואר 1969 (י\"ט בשבט תשכ\"ט), בגיל 81. אביו היה [[P53|מרדכי]] [S2] [S15].",
   "paragraphs": [
    "תאריך הלידה שלו, 3 בפברואר 1888, מתועד פעמיים, מודפס ובכתב יד [S2]. מקום הולדתו אינו ודאי, אולי איטליה, והוא ככל הנראה שירת בצבא האיטלקי [S1].",
    "הוריו היו [[P53|מרדכי]] ו[[P58|שרה]] חאמי, לבית מזרחי [S15] [S21]. אחיו [[P62|עזר]] היה חלפן כספים בקהיר, והנתינות האיטלקית של יוסף עברה לילדיו: [[P11|אנט]] יצאה ממצרים בדרכון איטלקי [S21].",
    "שירות בצבא האיטלקי מרמז שהייתה לו נתינות איטלקית. בתחילת המאה ה-20 חיו במצרים יהודים רבים עם נתינות איטלקית, ובמלחמת העולם הראשונה, כשיוסף היה בן 27 עד 30, גויסו נתינים איטלקים גם מחוץ לאיטליה. זה רקע היסטורי, לא ממצא על יוסף עצמו.",
    "ליוסף ואליגרה נולדו שמונה ילדים בין 1913 ל-1930: [[P7|ז'קיטו]], [[P8|מארק]], [[P9|פליקס]], [[P10|אליו]], [[P11|אנט]], [[P6|קלמנט]], [[P12|לולה]] ו[[P3|שרינה]] [S2]. ב-1941 גרו בקהיר Felix Hemy, עורך כלכלי בעיתון Egyptian Gazette, ו-Marc Hemy, פקיד בבית דפוס; כנראה אלה שניים מהבנים [S8].",
    "שני רישומים מאלכסנדריה אולי מתייחסים אליו. ב-1912 הוכרזה בה חתונתם של Joseph Mordoh ו-Simha Elazra [S16], וברישומי הנישואין של 1935 מופיע עד בשם יוסף בן מרדכי, בן 46, יליד חיפה ונתין איטלקי [S17]. אם זה הוא, יוסף נולד בחיפה. שני הזיהויים עדיין לא ודאיים, ולגבי החתונה יש גם קושי: הבת הבכורה נולדה כבר ב-1912 [S1].",
    "יוסף לא עלה עם אשתו ובתו ב-1951, והוא לא נמצא באף רשימת עולים בין 1948 ל-1968. הוא קבור בבית העלמין חולון, ועל מצבתו כתוב \"יוסף המי בן ר' מרדכי\" [S15], וזה דור נוסף בענף של המי."
   ],
   "people": [
    "P3",
    "P4",
    "P6",
    "P7",
    "P8",
    "P9",
    "P10",
    "P11",
    "P12",
    "P53",
    "P58",
    "P62"
   ],
   "sources": [
    "S1",
    "S2",
    "S8",
    "S14",
    "S15",
    "S16",
    "S17",
    "S21"
   ],
   "open": "איפה נולד יוסף, מי היו הוריו, ומתי עלה לארץ?",
   "questions": [
    "Q51",
    "Q50",
    "Q49",
    "Q24",
    "Q25",
    "Q41",
    "Q42"
   ],
   "lang": "he",
   "title_en": "Joseph Hemi, 1888–1969",
   "period_en": "1888-1969",
   "lead_en": "[[P4|Joseph Hemi]] was born on 3 February 1888 and died on 7 February 1969 (19 Shevat 5729), aged 81. His father was [[P53|Mordechai]] [S2] [S15].",
   "paragraphs_en": [
    "His birth date, 3 February 1888, is recorded twice, typed and handwritten [S2]. His birthplace is uncertain, possibly Italy, and he probably served in the Italian army [S1].",
    "His parents were [[P53|Mordechai]] and [[P58|Sara]] Hami, née Mizrahi [S15] [S21]. His brother [[P62|Azar]] was a money changer in Cairo, and Joseph's Italian nationality passed to his children: [[P11|Annette]] left Egypt on an Italian passport [S21].",
    "Service in the Italian army suggests Italian nationality. In the early 20th century many Jews in Egypt held Italian nationality, and in the First World War, when Joseph was 27 to 30, Italian nationals living abroad were also called up. This is historical background, not a finding about Joseph himself.",
    "Joseph and Allegra had eight children between 1913 and 1930: [[P7|Jacquitto]], [[P8|Marc]], [[P9|Felix]], [[P10|Elio]], [[P11|Annette]], [[P6|Clement]], [[P12|Lola]] and [[P3|Sharina]] [S2]. In 1941 a Felix Hemy, financial editor of The Egyptian Gazette, and a Marc Hemy, an employee at a printing works, lived in Cairo; they were probably two of the sons [S8].",
    "Two Alexandria records may refer to him. In 1912 the wedding of Joseph Mordoh and Simha Elazra was announced there [S16], and the 1935 marriage records list a witness 'Youssef, son of Mordoch', aged 46, born in Haifa, an Italian national [S17]. If this is Joseph, he was born in Haifa. Both identifications are still uncertain, and the wedding has a further difficulty: the eldest daughter was already born in 1912 [S1].",
    "Joseph did not come with his wife and daughter in 1951, and he has not been found in any immigrant list from 1948 to 1968. He is buried in the Holon cemetery, and his gravestone reads 'Yosef Hemi, son of R. Mordechai' [S15], one more generation of the Hemi line."
   ],
   "open_en": "Where was Joseph born, who were his parents, and when did he come to Israel?"
  },
  {
   "id": "T6",
   "title": "החתונה בבית הכנסת הגדול, 1959",
   "period": "נובמבר 1959",
   "status": "mixed",
   "lead": "[[P3|נינה]] ו[[P2|איזידור]], כלומר שרינה וישראל, התחתנו בנובמבר 1959 בבית הכנסת הגדול ברחוב אלנבי בתל אביב.",
   "paragraphs": [
    "המקורות חלוקים לגבי התאריך המדויק: 8 בנובמבר 1959 [S2] או 15 בנובמבר 1959 [S1], וייתכן שהתאריך השני שגוי. החתונה נערכה בבית הכנסת הגדול ברחוב אלנבי [S1].",
    "אם הכתובה מהחתונה עדיין שמורה במשפחה, היא יכולה להכריע בשאלת התאריך. בכתובה מופיעים גם שמות האבות של החתן והכלה, כך שהיא עשויה לגלות את שם אביו של ישראל."
   ],
   "people": [
    "P2",
    "P3"
   ],
   "sources": [
    "S2",
    "S1"
   ],
   "open": "האם הכתובה עדיין שמורה במשפחה?",
   "questions": [
    "Q7",
    "Q40"
   ],
   "lang": "he",
   "title_en": "The wedding at the Great Synagogue, 1959",
   "period_en": "November 1959",
   "lead_en": "[[P3|Nina]] and [[P2|Isidore]], that is Sharina and Israel, married in November 1959 at the Great Synagogue on Allenby Street in Tel Aviv.",
   "paragraphs_en": [
    "Sources differ on the exact date: 8 November 1959 [S2] or 15 November 1959 [S1]; the second date may be an error. The wedding took place at the Great Synagogue on Allenby Street [S1].",
    "If the wedding ketubah is still in the family's possession, it could settle the date. A ketubah also names the fathers of the groom and bride, so it may reveal the name of Israel's father."
   ],
   "open_en": "Is the ketubah still in the family's possession?"
  },
  {
   "id": "T7",
   "title": "ברנרד שפירא, אביו של ישראל",
   "period": "1894-1957",
   "status": "mixed",
   "lead": "הוריו של [[P2|ישראל]] הם [[P17|ברנרד]] ו[[P18|שרינה]] שפירא [S1]. ברשימות העולים יש ברנרד שפירא אחד בלבד ממצרים, וכנראה שזה הוא.",
   "paragraphs": [
    "ב-13 בינואר 1957 הגיע לארץ במטוס ממצרים ברנרד שפירא, יליד 1894, ונשלח לתל אביב. ברשימה רשומים הוריו: [[P51|איזידור]] ו[[P52|שרה-לאה]] [S10]. הוא העולה היחיד בשם שפירא ממצרים ברשימות של 1956 עד 1958, והוא הגיע לבד.",
    "אם זה הוא, ישראל, ששמו הצרפתי איזידור, נקרא על שם סבו, ועץ המשפחה מגיע דור נוסף אחורה, לאיזידור ושרה-לאה שפירא."
   ],
   "people": [
    "P2",
    "P16",
    "P17",
    "P18",
    "P51",
    "P52"
   ],
   "sources": [
    "S1",
    "S10"
   ],
   "image": "documents/1957-01-13-flight-list-p3-shapira-bernard.png",
   "open": "לאשר שברנרד מרשימת 1957 הוא אביו של ישראל, ולמצוא מתי עלו ישראל, סעדיה ושרינה האם.",
   "questions": [
    "Q40",
    "Q5",
    "Q9"
   ],
   "lang": "he",
   "title_en": "Bernard Shapira, Israel's father",
   "period_en": "1894-1957",
   "lead_en": "[[P2|Israel]]'s parents were [[P17|Bernard]] and [[P18|Sharina]] Shapira [S1]. The immigrant lists contain only one Bernard Shapira from Egypt, and it is probably him.",
   "paragraphs_en": [
    "On 13 January 1957 Bernard Shapira, born 1894, arrived by plane from Egypt and was sent to Tel Aviv. The list names his parents as [[P51|Isidore]] and [[P52|Sarah-Leah]] [S10]. He is the only Shapira from Egypt in the 1956–58 lists, and he travelled alone.",
    "If this is him, Israel, whose French name was Isidore, was named after his grandfather, and the tree reaches one generation further back, to Isidore and Sarah-Leah Shapira."
   ],
   "open_en": "Confirm that the Bernard of the 1957 list is Israel's father, and find when Israel, Saadia and their mother Sharina came."
  },
  {
   "id": "T8",
   "title": "הרשימה המשפחתית",
   "period": "אחרי 1994",
   "status": "documented",
   "lead": "דף מודפס אחד עם תאריכי הלידה של כל המשפחה, ממוין פעמיים, ועליו הערות בכתב יד. ממנו באו רוב האנשים שבעץ.",
   "paragraphs": [
    "הדף כתוב בצרפתית, השפה שבה דיברו רבים מיהודי מצרים. יש בו שתי רשימות של תאריכי לידה, אחת לפי סדר האלף-בית ואחת לפי סדר הזמן, מיוסף, יליד 1888, ועד נכדים ונינים שנולדו בשנות ה-90 [S2].",
    "תוספות בכתב יד מעדכנות את הרשימה: תאריך הלידה של \"Papa\" (אבא), 3 בפברואר 1888, ליד אליגרה; הערה, עם סימן שאלה, שהוא נפטר ב-1982 בגיל 94; תאריך חתונה, 8 בנובמבר 1959; הכינוי סעדיה ליד פליקס שפירא; ציון המקום טקסס ליד [[P38|מיכאל סווירי]]; ושני ילדיו של [[P27|יוסף]], שנולדו ב-2002 וב-2006 [S2]. הכינוי \"Papa\" ליוסף המי מרמז שההערות נכתבו בידי אחד מילדיו.",
    "ברשימה יש גם אנשים שהקשר שלהם למשפחה עדיין לא ברור, למשל אבי, נדין, מיקי ומירלה המי, ואיריס קדם. בעץ הם מופיעים בנפרד, בתחתית, עד שיתברר של מי הם."
   ],
   "people": [
    "P4",
    "P5",
    "P3",
    "P2",
    "P16",
    "P38"
   ],
   "sources": [
    "S2"
   ],
   "image": "documents/hemi-family-birthday-list.png",
   "open": "מי הכין את הרשימה, ומתי?",
   "questions": [
    "Q43",
    "Q44"
   ],
   "lang": "he",
   "title_en": "The family list",
   "period_en": "After 1994",
   "lead_en": "One typed page with the birth dates of the whole family, sorted twice, with handwritten notes. Most of the people in the tree come from it.",
   "paragraphs_en": [
    "The page is in French, the language many Jews of Egypt spoke. It has two lists of birth dates, one alphabetical and one chronological, from Joseph, born 1888, to grandchildren and great-grandchildren born in the 1990s [S2].",
    "Handwritten additions bring the list up to date: the birth date of 'Papa', 3 February 1888, next to Allegra; a note, with a question mark, that he died in 1982 aged 94; a wedding date, 8 November 1959; the nickname Saadia next to Felix Shapira; the place name Texas next to [[P38|Michael Swery]]; and the two children of [[P27|Yosef]], born in 2002 and 2006 [S2]. Calling Joseph Hemi 'Papa' suggests that the notes were written by one of his children.",
    "The list also includes people whose link to the family is not yet clear, such as Avi, Nadine, Micky and Mirella Hemi, and Iris Kedem. In the tree they appear separately, at the bottom, until it is clear whose relatives they are."
   ],
   "open_en": "Who made the list, and when?"
  },
  {
   "id": "T10",
   "title": "מרדכי חאמי, הסופר והמאייר",
   "period": "המאה ה-19",
   "status": "family",
   "lead": "אביו של [[P4|יוסף]], [[P53|מרדכי חאמי]], היה מעתיק ומאייר של ספרים עבריים, וכתבי היד שלו שמורים היום בספרייה הלאומית ובמוזיאון ישראל [S21].",
   "paragraphs": [
    "בקטלוגים מופיעים כתבי יד שלו: הגדה של פסח כתובה ומאוירת ביד, שעותק אחד שלה במוזיאון ישראל ועותק נוסף במוזיאון היהודי בלונדון; \"מגילת פורים אל מצריין\"; \"הגדת פורים\"; והספר המודפס \"ליל שימורים\" [S21]. ב-1929 כתב ואייר בכור חאמי הגדה דומה, שאולי ממשיכה את המסורת שלו.",
    "מרדכי היה בנו של [[P59|פליקס]] (ובקטלוג אחד: יצחק), ואשתו הייתה [[P58|שרה מזרחי]]. בתם [[P60|קלרה]], ילידת 1864, נישאה בביירות ב-1881, ובין ילדיהם היו גם [[P61|רחמים]], [[P4|יוסף]] ו[[P62|עזר]], שהיה חלפן כספים בקהיר [S21]. פליקס, בנו של יוסף, נקרא על שם סבו של אביו."
   ],
   "people": [
    "P53",
    "P58",
    "P59",
    "P60",
    "P61",
    "P4",
    "P62"
   ],
   "sources": [
    "S21",
    "S15"
   ],
   "open": "הרשומות עצמן עדיין לא נבדקו כאן, והקשר לבכור חאמי לא ידוע.",
   "questions": [
    "Q59"
   ],
   "lang": "he",
   "title_en": "Mordechai Hami, scribe and illustrator",
   "period_en": "19th century",
   "lead_en": "[[P4|Joseph]]'s father, [[P53|Mordechai Hami]], was a copyist and illustrator of Hebrew books, and his manuscripts are now held by the National Library of Israel and the Israel Museum [S21].",
   "paragraphs_en": [
    "The catalogues list manuscripts by him: a hand-written, illustrated Passover Haggadah, one copy in the Israel Museum and another in the Jewish Museum London; 'Megillat Purim al-Masriyin'; 'Haggadat Purim'; and the printed book 'Leil Shimurim' [S21]. In 1929 a Bechor Hami wrote and illustrated a similar Haggadah, perhaps continuing his tradition.",
    "Mordechai was the son of [[P59|Felix]] (in one catalogue: Yitzhak), and his wife was [[P58|Sara Mizrahi]]. Their daughter [[P60|Clara]], born 1864, married in Beirut in 1881, and their children also included [[P61|Rahamim]], [[P4|Joseph]] and [[P62|Azar]], a money changer in Cairo [S21]. Joseph's son Felix carried the name of his father's grandfather."
   ],
   "open_en": "The records themselves have not been checked here, and the link to Bechor Hami is not known."
  },
  {
   "id": "T11",
   "title": "התופרת ושמלת הנשף של ז'וזפין בייקר",
   "period": "מצרים",
   "status": "family",
   "lead": "[[P5|שמחה]] עבדה במצרים כתופרת בסדנה של אופנה עילית. אחת השמלות שתפרה הייתה שמלת נשף לז'וזפין בייקר, רקומה במאות פנינים ופאייטים [S21].",
   "paragraphs": [
    "חייה התחילו בטרגדיה: לפי מסורת המשפחה, הוריה [[P19|יעקב]] ו[[P20|חנה]] נרצחו בטבריה, והיא נשלחה למצרים כילדה [S21]. שם נישאה ל[[P4|יוסף]], גידלה שמונה ילדים ועבדה בתפירה.",
    "במשפחה היא נזכרת כאישה אלגנטית וחזקה, וב-1951, בגיל 57, עלתה לארץ עם בתה [[P3|שרינה]] [S7].",
    "הסיפור מתוארך כעת: ז'וזפין בייקר הופיעה באופרה בקהיר בפברואר 1934, והסיור שלה כלל גם את אלכסנדריה, כך שהשמלה נתפרה כנראה ב-1932–1934, כשאלגריה הייתה כבת 38–40 [S26]."
   ],
   "people": [
    "P5",
    "P19",
    "P20",
    "P4",
    "P3"
   ],
   "sources": [
    "S21",
    "S7",
    "S26"
   ],
   "questions": [
    "Q54"
   ],
   "lang": "he",
   "title_en": "The seamstress and Josephine Baker's gala dress",
   "period_en": "Egypt",
   "lead_en": "[[P5|Simha]] worked in Egypt as a seamstress in a haute couture workshop. Among the dresses she sewed was a gala dress for Josephine Baker, embroidered with hundreds of pearls and sequins [S21].",
   "paragraphs_en": [
    "Her life began in tragedy: according to family tradition, her parents [[P19|Yaakov]] and [[P20|Hanna]] were murdered in Tiberias, and she was sent to Egypt as a child [S21]. There she married [[P4|Joseph]], raised eight children and worked as a seamstress.",
    "She is remembered in the family as an elegant, strong woman. In 1951, aged 57, she came to Israel with her daughter [[P3|Sharina]] [S7].",
    "The story is now dated: Josephine Baker performed at the Cairo Opera in February 1934 and her tour included Alexandria, so the dress was most likely sewn in 1932-1934, when Allegria was about 38-40 [S26]."
   ]
  },
  {
   "id": "T12",
   "title": "האוניות שהביאו את המשפחה",
   "period": "1949-1951",
   "status": "mixed",
   "lead": "[[P6|קלמנט]] הגיע ב-1949 באונייה איטלקית ותיקה, ו[[P3|שרינה]] ואמה [[P5|שמחה]] הגיעו ב-1951 באוניית הנוסעים הראשונה של צים. בהפלגות האלה לא נמצא נוסע מפורסם, אבל לאוניות עצמן יש סיפור.",
   "paragraphs": [
    "\"קדמה\" נקנתה ב-1947 בידי צים, יחד עם חברה לונדונית, שופצה וקיבלה את שמה העברי. היא הגיעה לראשונה לנמל תל אביב ב-27 ביולי 1947, ובהקמת המדינה הייתה אוניית הנוסעים היחידה של צים. במאי 1948 יצאה ממרסיי עם עולים בפיקודו של אנריקו לוי, הקברניט הישראלי הראשון שלה [S22].",
    "בהפלגה של מאי 1951 היו 50 עולים. בסיכום החודשי רשומות ארצות המוצא צרפת, פורטוגל, אוסטרליה והולנד, כך שכנראה יצאה ממרסיי [S7].",
    "\"אבציה\" הייתה ספינת קיטור איטלקית של חברת Adriatica di Navigazione, אחת משתי ספינות החברה ששרדו את מלחמת העולם השנייה. בעלות הברית החרימו אותה ואחר כך הושכרה לחברת Tirrenia, ובדצמבר 1944 פתחה את הקו הראשון שאחרי המלחמה בין נאפולי לסרדיניה [S23]. ב-30 באוגוסט 1949 הביאה לנמל תל אביב כמאתיים עולים, ובהם קלמנט [S3]."
   ],
   "people": [
    "P6",
    "P3",
    "P5"
   ],
   "sources": [
    "S22",
    "S23",
    "S7",
    "S3"
   ],
   "open": "לא נמצא נוסע מפורסם באף אחת מההפלגות או בטיסה של ברנרד שפירא ב-1957, אבל לא כל השמות ברשימות נבדקו לעומק.",
   "lang": "he",
   "title_en": "The ships that brought the family",
   "period_en": "1949-1951",
   "lead_en": "[[P6|Clement]] came in 1949 on an old Italian steamer, and [[P3|Sharina]] and her mother [[P5|Simha]] came in 1951 on Zim's first passenger ship. No famous fellow passenger was found on these voyages, but the ships have their own story.",
   "paragraphs_en": [
    "The Kedmah was bought in 1947 by Zim, together with a London firm, refurbished and given its Hebrew name. It first reached Tel Aviv port on 27 July 1947 and, when the state was founded, was Zim's only passenger ship. In May 1948 it sailed from Marseille with immigrants under Enrico Levi, its first Israeli captain [S22].",
    "The May 1951 sailing carried 50 immigrants. The monthly summary gives their countries of origin as France, Portugal, Australia and Holland, so the ship probably sailed from Marseille [S7].",
    "The Abbazia was an Italian steamer of the Adriatica di Navigazione company, one of only two of its ships to survive the Second World War. Requisitioned by the Allies and then chartered to Tirrenia, it reopened the first post-war service between Naples and Sardinia in December 1944 [S23]. On 30 August 1949 it brought about two hundred immigrants to Tel Aviv port, Clement among them [S3]."
   ],
   "open_en": "No famous passenger was found on any of these voyages or on Bernard Shapira's 1957 flight, though not every name on the lists was checked in depth."
  },
  {
   "id": "T13",
   "title": "עדכון מחקר 29.12.2026: מה מאומת, מה משפחתי ומה השערה",
   "period": "2026",
   "status": "mixed",
   "lead": "אין עדיין פריצת דרך: שום רשומה חדשה לא סגרה את מקום הלידה של [[P5|אלגריה]], את שירותו של [[P4|יוסף]] באיטליה או את [[P17|ברנרד]], ואין שרשרת מתועדת של עשרה דורות לאף קו. ההתקדמות היא מועמדים מתועדים, תשע תעודות פטירה מלאות שהוזמנו חינם וממתינות, וצמצום של כמה מסורות. ההשערות רשומות כאן בנפרד, מסומנות כהשערות, ולא נכנסו לעץ כעובדות.",
   "paragraphs": [
    "מתועד: במרשם הפטירות הצרפתי (INSEE) רשומים ילידי מרוקו בשם Alezra: Salomon (1906), Esther (1907, נפטרה במרסיי ב-4.1.1994), Zarie (1913, נפטרה ב-Drancy ב-23.12.1989), Sarah (1928) ו-Rebecca (1930), וגם Alice Elzra, ילידת מרוקו 29.10.1926 [S27]. Maurice Hamy נולד במצרים ב-22.2.1915 ונפטר בצרפת ב-1994, היחיד יליד מצרים בין 371 פטירות Hamy שם [S28]. ב-INSEE אין שמות הורים או בני זוג, ותאריכי 1 בינואר הם כנראה שנה בלבד. קיום האנשים מתועד; קשר לאלגריה או ליוסף לא הוכח לאף אחד מהם.",
    "מתועד: תשע בקשות חינמיות לתעודות פטירה מלאות נשלחו וממתינות, בלי ששולם דבר: Esther במרסיי (בקשה 73-29659), Salomon ב-Sarcelles, Sarah בפריז, Rebecca ב-Villeurbanne, Annette Hemy ו-Albert Rousso בפריז, Maurice Hamy ב-Férolles-Attilly, Zarie ב-Drancy ו-Alice ב-Quesnoy-sur-Deûle. שדה ההורים בתעודות הוא המבחן המכריע לכמה מההשערות שלמטה.",
    "מתועד: Fortunée Lazraa באלכסנדריה, אשת Ezra Setton, עם ילדים מ-1918 עד 1925, בלי שמות הורים או מקום לידה [S29]. בטנג'יר, Simon Belezra מופיע במקור משני כמנהל טכני של מפעל הטבק הראשון וכחבר האספה המחוקקת מ-1930, ואינדקס הארכיון הלאומי ההולנדי רושם Benlezraa בהקשר אותה אספה [S30]. קבורות ותלמידי Alliance בשם Lezra/Benlezra מרוכזים בטנג'יר, אבל בלי שמות פרטיים ובדור מאוחר יותר [S31].",
    "משפחתי, כפי שסופר ב-29.12.2026: סבתא שרינה זוכרת שאמה אלגריה סיפרה שכל משפחתה, או חלק ממנה, נספתה ברעידת האדמה בצפת או בטבריה, אולי גם מאוחר יותר. הבדיקה המתועדת: הרעידה הגדולה של 1837 הייתה כ-57 שנה לפני לידתה; ב-11.7.1927 הייתה כבת 33 במצרים, ודיווח בן התקופה אומר שלא היו נפגעים יהודים בארץ [S33]; בילדותה לא הייתה רעידה קטלנית בצפת או בטבריה, וברשימות מאוחרות שנבדקו (צפת 1929, טבריה 1938) אין Lazra. ההסקה, לא הוכחה: המסורת כנראה דחוסה מדור קודם או מאירוע אחר. זה לא מפריך מוצא מטבריה או מצפת.",
    "משפחתי: הזיכרון של סבתא שרינה מעומעם, ולכן אסתר נשארת פתוחה משלושת הכיוונים ולא נסגרת: אחות של יוסף, בת של עזר ומסעודה, או Esther Alezra מצד אלגריה. בעץ יש שתי אסתר ושתי פלור בשני דורות, וייתכן שבני דודים נקראו על שם דודות, כמנהג ספרדי, או שזיכרון העלה או הוריד דור.",
    "השערות, צד אלגריה (guess, לא בעץ): Esther, Salomon ו-Zarie יכולים להיות אחים של אלגריה, ו-Sarah, Rebecca ו-Alice דור הבא או ענף אחר, אבל יש מתח כרונולוגי אם ההורים מתו בילדותה. Fortunée Lazraa יכולה להיות אחות או קרובה. Simon/Simeon מטנג'יר יכול להיות אח, אביו Jacob יכול להיות אביה, וחנה מול Aicha Benamor יכולות להיות שתי נשים ואחים למחצה, טעות בעץ או Jacob אחר [S34]. מסלולי אלגריה מדורגים כהשערות: נולדה בקזבלנקה, ילדות בטבריה או בצפת, התייתמה ונשלחה למצרים; נולדה וגדלה בקזבלנקה והוריה נהרגו בפרעות אוגוסט 1907 כשהייתה כבת 13 [S32]; או נולדה בטבריה או בצפת להורים מרוקאים והכרטיס מ-1951 רשם מוצא או טעות. מוצא המשפחה מתאפילאלת, שם מתועד אשכול Elzra, הוא השערה נוספת, וקשר ליעקב אלזרע משם לא הוכח. מה שיכריע: שמות ההורים בתעודות Esther ו-Salomon, מעשה הנישואין באוראן 1912, רישומי נאנט 92PO/C/63 ונפוס טבריה 1903.",
    "השערות, צד יוסף (guess): Maurice Hamy יכול להיות בן של יוסף, שהיה כבן 27 ב-1915, וגם אחיין או חסר קשר; תעודת הפטירה שלו תכריע. יוסף יכול היה להיות אזרח או מוגן איטלקי יליד חיפה, עם פטור זמני מגיוס בחו\"ל או שירות בחלונות 1908–1910, לוב 1911–1912, מלחמת העולם הראשונה או פלוגת הציידים הארץ-ישראלית 1917–1918; שום שירות לא הוכח. Clara ו-Rachel יכולות להיות אחיות, אחיות למחצה, דודה או טעות בדיווח ליבורנו, ו-Felix מול Yitzhak כשם אבי מרדכי יכול להיות אותו אדם בשם אזרחי ועברי, או בלבול דורות. Hemsi אצל Lola יכול להיות כתיב משפחתי נוסף או שגיאת תעתיק [S25].",
    "השערות, שפירא ורוסו (guess): ברנרד שעלה ב-13.1.1957 הוא כנראה אביו של ישראל, והגעתו מתאימה כרונולוגית לאונייה Misr שהגיעה לנאפולי ב-6.1.1957, אבל אין רשימת נוסעים שמית. איזידור כנראה הגיע למצרים ממזרח אירופה בין 1881 ל-1894, ושרינה כנראה Sarina ספרדייה או מקומית; שם נעוריה לא נמצא. Albert Rousso ו-Annette Hemy הם כנראה הוריו של ההיסטוריון Henry Rousso, ו-Martine כנראה אחותו, וקבוצת Rousso ילידי מצרים בצרפת כנראה אחים; שמות הוריו של Henry לא מופיעים במקורות ציבוריים, ותעודות פריז יכריעו [S28].",
    "שליליים ותיקונים: אין עדיין תשובה מהותית מאף ארכיון, רק אישורי קבלה ומספרי תיק. בית העלמין חולון נפתח ב-1964, לא ב-1976. אישורי הנישואין מאלכסנדריה בספרייה הלאומית הם מ-1934–35 בלבד ולא יכסו נישואין סביב 1912. אין Felix Lazra במצרים 1941, זה ערבוב של Felix Hemy עם Massoud/Felix מלונדון. מקום לידתו והוריו של Eliaou Alezra לא הוכחו. היעדים הבאים, חינם: ANOM אוראן נישואין 1912, נאנט 92PO/C/63, נפוס טבריה וחיפה, דוח הקהילה האשכנזית בקהיר 1938 ב-IGRA, בדיקת פרופיל JewishGen בערב 29.12.2026, עיתונות JPress, מפקדי מונטיפיורי ורשימות עולים של ברנרד וקלמנט."
   ],
   "people": [
    "P5",
    "P4",
    "P17",
    "P11",
    "P22",
    "P12"
   ],
   "sources": [
    "S27",
    "S28",
    "S29",
    "S30",
    "S31",
    "S32",
    "S33",
    "S34",
    "S25",
    "S18"
   ],
   "open": "ממתינים לתשע התעודות ולתשובות הארכיונים. עד אז כל המועמדים נשארים מחוץ לעץ, וההשערות מסומנות כהשערות.",
   "questions": [
    "Q54",
    "Q57",
    "Q52"
   ],
   "lang": "he",
   "title_en": "Research update 29.12.2026: documented, family and guess",
   "period_en": "2026",
   "lead_en": "No breakthrough yet: no new record has closed [[P5|Allegria]]'s birthplace, [[P4|Joseph]]'s Italian service or [[P17|Bernard]], and there is no documented ten-generation chain for any line. The progress is documented candidates, nine free full death-certificate requests sent and awaiting, and narrowing of several traditions. Hypotheses are listed separately, labelled as guesses, and were not merged into the tree as facts.",
   "paragraphs_en": [
    "Documented: the French register of deaths (INSEE) lists Morocco-born ALEZRA deaths: Salomon (1906), Esther (1907, died Marseille 4.1.1994), Zarie (1913, died Drancy 23.12.1989), Sarah (1928) and Rebecca (1930), plus Alice ELZRA, born Morocco 29.10.1926 [S27]. Maurice HAMY was born in Egypt on 22.2.1915 and died in France in 1994, the only Egypt-born person among 371 HAMY deaths there [S28]. INSEE has no parents or spouse, and 1 January birth dates are probably year-only placeholders. The people's existence is documented; kinship to Allegria or Joseph is proven for none of them.",
    "Documented: nine free requests for full death certificates (copie intégrale) were sent and are awaiting, with nothing paid: Esther in Marseille (request 73-29659), Salomon in Sarcelles, Sarah in Paris, Rebecca in Villeurbanne, Annette Hemy and Albert Rousso in Paris, Maurice Hamy in Férolles-Attilly, Zarie in Drancy and Alice in Quesnoy-sur-Deûle. The parents fields on the acts are the decisive test for several hypotheses below.",
    "Documented: Fortunée Lazraa in Alexandria, wife of Ezra Setton, with children from 1918 to 1925, no parents or birthplace [S29]. In Tangier, Simon Belezra appears in a secondary source as technical director of the first tobacco factory and a 1930 Legislative Assembly member, and the Dutch National Archive index lists Benlezraa in the Assembly context [S30]. Lezra/Benlezra burials and Alliance pupils concentrate in Tangier, without first names and a generation later [S31].",
    "Family, as told on 29.12.2026: Grandma Sharina remembers her mother Allegria saying her whole family, or part of it, perished in the earthquake in Safed or Tiberias, possibly later. The documented check: the great 1837 earthquake was about 57 years before her birth; on 11.7.1927 she was about 33 in Egypt, and a contemporary report said there were no Jewish casualties in the country [S33]; there was no lethal Safed/Tiberias earthquake in her childhood, and later lists checked (Safed 1929, Tiberias 1938) contain no Lazra. The inference, not proof: the tradition is probably compressed from an earlier generation or another event. This does not disprove a Tiberias or Safed origin.",
    "Family: Grandma Sharina's memory is hazy, so Esther stays open in all three directions and is not closed: Joseph's sister, Ezer and Masouda's daughter, or Esther Alezra on Allegria's side. The tree has two Esthers and two Flors in two generations; cousins may have been named for aunts, in Sephardi custom, or memory raised or lowered a generation.",
    "Hypotheses, Allegria's side (guess, not in the tree): Esther, Salomon and Zarie could be Allegria's siblings, and Sarah, Rebecca and Alice the next generation or another branch, with a chronology tension if the parents died in her childhood. Fortunée Lazraa could be a sister or relative. Simon/Simeon of Tangier could be a brother, his father Jacob could be her father, and Hanna versus Aicha Benamor could be two wives and half-siblings, a tree error, or a different Jacob [S34]. Ranked Allegria routes, all hypotheses: born Casablanca, childhood in Tiberias or Safed, orphaned and sent to Egypt; born and raised in Casablanca, parents killed in the August 1907 riots when she was about 13 [S32]; or born in Tiberias or Safed to Moroccan parents, the 1951 card recording origin or error. A Tafilalet origin, where an Elzra cluster is documented, is a further hypothesis; a link to Yaakov Elzra there is unproven. Decisive tests: parents on the Esther and Salomon acts, the Oran 1912 marriage act, Nantes 92PO/C/63 and the Tiberias 1903 nüfus.",
    "Hypotheses, Joseph's side (guess): Maurice Hamy could be Joseph's son (Joseph was about 27 in 1915), a nephew, or unrelated; his death act will decide. Joseph could have been an Italian citizen or protégé born in Haifa, with a temporary peacetime conscription dispensation abroad or service in 1908–1910, Libya 1911–1912, the First World War, or the 1917–1918 Palestine hunters company; no service is proven. Clara and Rachel could be sisters, half-sisters, an aunt, or an error in the Livorno report, and Felix versus Yitzhak as Mordechai's father could be one man under civil and Hebrew names or a generation mix-up. Hemsi for Lola could be another family spelling or a transcription error [S25].",
    "Hypotheses, Shapira and Rousso (guess): the Bernard who arrived on 13.1.1957 is probably Israel's father, and his arrival fits the ship Misr reaching Naples on 6.1.1957, but there is no named passenger list. Isidore probably reached Egypt from Eastern Europe between 1881 and 1894, and Sharina was probably a Sephardi or local Sarina; her maiden name was not found. Albert Rousso and Annette Hemy are probably historian Henry Rousso's parents, Martine probably his sister, and the Egypt-born Rousso cohort in France probably siblings; Henry's parents are unnamed in public sources, and the Paris acts will decide [S28].",
    "Negatives and corrections: still no substantive archive reply, only acknowledgements and case numbers. Holon cemetery opened in 1964, not 1976. The National Library's Alexandria marriage authorizations are 1934–35 only and will not cover a marriage around 1912. There is no Felix Lazra in Egypt in 1941; that mixed Felix Hemy with Massoud/Felix of London. Eliaou Alezra's birthplace and parents are unproven. Next free targets: ANOM Oran marriages 1912, Nantes 92PO/C/63, Tiberias and Haifa nüfus, IGRA Cairo Ashkenazi report 1938, JewishGen profile check on the evening of 29.12.2026, JPress, Montefiore censuses, and immigrant lists for Bernard and Clement."
   ],
   "open_en": "Awaiting the nine certificates and archive replies. Until then every candidate stays out of the tree and hypotheses stay labelled as guesses."
  }
 ],
 "log": [
  {
   "date": "2026-12-28",
   "where": "Revue Israélite d'Égypte 1912–1913 (AIU digital library, 45 issues, 752 pages); PFEnum (CEAlex); archive.org; Antenati name index; SephardicGen; Nebi Daniel",
   "query": "Birth or death of the first daughter (Nina, 1912); marriage of Joseph and Simha; Hemy, Hemi, Mordoh, Elazra, Lazra",
   "people": [
    "P55",
    "P4",
    "P5"
   ],
   "sources": [
    "S16"
   ],
   "result": "Nothing found. The journal printed only wedding lists (until August 1912) and births and deaths of notable families. It notes that the Alexandria rabbinate kept birth and death registers and that there were 408 Jewish burials in Alexandria in 1912; those registers are not online. The 1912 wedding list also has a bride Lucia Mordoh, so a Mordoh family lived in Alexandria. Gallica and HathiTrust refused automated access."
  },
  {
   "date": "2026-12-28",
   "where": "Passenger lists of the family's voyages; Wikipedia (site search)",
   "query": "Kedmah 7.5.1951 (50 rows), Abbazia 30.8.1949 (rows 1–200), Hermes 10.5.1957, plane 13.1.1957: notable passengers",
   "people": [
    "P3",
    "P5",
    "P6",
    "P17",
    "P56"
   ],
   "sources": [
    "S7",
    "S3",
    "S20",
    "S10",
    "S22",
    "S23"
   ],
   "result": "No notable fellow passenger found where name, birth year and origin all fit. Ship histories added (story T12). A second short Abbazia list is dated 31.8.1949, the day after the main list."
  },
  {
   "date": "2026-12-28",
   "where": "Pinpoint method note",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "לעזרה (56 documents)",
   "people": [
    "P5",
    "P19"
   ],
   "result": "All hits are the common word 'for help' (aid institutions), not a surname. OCR also misses handwritten forms and some typed rows."
  },
  {
   "date": "2026-12-28",
   "where": "State Archives immigrant lists and 1950 questionnaires (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "לזרה, לעזרה, לזרא, לזרע, אלעזרה, אלעזרא, אלעזרי, אלזרה, אלזרקי; Lazra, Elazra, Alazraki, Benlezra",
   "people": [
    "P5",
    "P19"
   ],
   "result": "No row with parents Yaakov and Hanna. The surname appears mainly among Jews from Morocco and Algeria; no relative of Simha identified (Q53)."
  },
  {
   "date": "2026-12-27",
   "where": "Sites that refused or failed",
   "query": "Gallica, ANOM, Geneanet and Geni profile pages, WikiTree, Rodovid",
   "people": [
    "P5"
   ],
   "result": "403, bot challenges, 502 errors or DNS failures; not circumvented."
  },
  {
   "date": "2026-12-27",
   "where": "Casablanca Jewish cemetery; Egyptian directories 1891–1941; Geni; farhi.org; JDC names; IGS index",
   "query": "Lazra/Elazra/Alazraki; Simha/Allegra Hemi",
   "people": [
    "P5"
   ],
   "result": "No Yaakov and Hanna, and no Simha born about 1894."
  },
  {
   "date": "2026-12-27",
   "where": "Israel State Archives lists (Pinpoint), May 1951",
   "query": "Kedmah list and neighbouring lists",
   "people": [
    "P5"
   ],
   "result": "The country-of-birth column is blank for all 50 Kedmah passengers and on the neighbouring ship lists; no other record of Simha found."
  },
  {
   "date": "2026-12-27",
   "where": "Nebi Daniel: Alexandria marriage authorizations 1934–35",
   "query": "Lazra, Elazra, Hemy; witnesses son of Mordechai",
   "people": [
    "P5"
   ],
   "result": "No Lazra or Hemy among 2,086 names. Authorization no. 963 (10.2.1935): witness Youssef, son of Mordoch, 46, born Haifa, Italian (Q51)."
  },
  {
   "date": "2026-12-27",
   "where": "French register of deaths (INSEE, via matchID)",
   "query": "Alezra, Lezra, Lazra, Elazra, Lazrah; Hemy, Hemi",
   "people": [
    "P5"
   ],
   "result": "Bearers of the surname Alezra/Lezra were born mainly in Tafilalet, Figuig and western Algeria, none in Casablanca. Annette Hemy, born 29.6.1924 in Alexandria, died 7.12.2017 in Paris 16e (Q52)."
  },
  {
   "date": "2026-12-27",
   "where": "SephardicGen North Africa surname index; Eisenbeth 1936",
   "query": "LAZRA, EZRA",
   "people": [
    "P5"
   ],
   "result": "Laredo No. 111: Elezra, with the variants Elzra and Lazra (Morocco); Alazraki is a separate name (No. 88). Eisenbeth found Lezra/Lezrah only in the Oran département (1931)."
  },
  {
   "date": "2026-12-27",
   "where": "Montefiore Endowment census search, 1839–1875",
   "query": "Surnames azra, lazr (Latin); זרא, זרה, זרי, עזרק (Hebrew)",
   "people": [
    "P5"
   ],
   "result": "No Elazra or Lazra family in Tiberias or Safed."
  },
  {
   "date": "2026-12-27",
   "where": "AIU digital library: Revue Israélite d'Égypte 1912",
   "query": "Elazra, Lazrah, Hemy (full text)",
   "people": [
    "P5"
   ],
   "result": "One hit: 1 April 1912, p. 48, weddings before Passover, 'Joseph Mordoh – Simha Elazra' (Alexandria). Possibly Simha's marriage (Q50)."
  },
  {
   "date": "2026-12-27",
   "where": "BillionGraves (gravestone photo)",
   "url": "https://billiongraves.com/images?t=rec12436159&col=1&cat=183145&rec=12436159",
   "query": "Yosef Hemi",
   "people": [
    "P4",
    "P53"
   ],
   "sources": [
    "S15"
   ],
   "result": "Yosef Hemi, son of R. Mordechai, died 19 Shevat 5729 (7.2.1969), aged 81: Joseph."
  },
  {
   "date": "2026-12-27",
   "where": "BillionGraves (gravestone photos)",
   "url": "https://billiongraves.com",
   "query": "Hemi: Simha",
   "people": [
    "P5"
   ],
   "sources": [
    "S14"
   ],
   "result": "Simha Hemi, daughter of Yaakov, died 2 Heshvan 5741 (12.10.1980), aged 86."
  },
  {
   "date": "2026-12-27",
   "where": "Verification of existing records",
   "query": "Rome cards S5/S6, Kedmah list S7, Abbazia list S3, laissez-passer S4, family list S2, 1957 flight list S10",
   "people": [
    "P3",
    "P5",
    "P6",
    "P17"
   ],
   "sources": [
    "S2",
    "S3",
    "S4",
    "S5",
    "S6",
    "S7",
    "S10"
   ],
   "result": "All transcriptions were re-read against the images and confirmed, including Kedmah rows 9–10 (שמחה 1894, father יעקב; שרינה 1930), the swapped name columns on Abbazia row 10 and row 105 of the 1957 list. Added from the full laissez-passer file: Cyrenaica visas (1946, 1947), passport renewal to 1950, Italian visa no. 617, border-control date 31.8.1949."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "Arrivals of Jacquitto, Marc, Vicky, Fanny, Andrée, Rosi, Felix, Elio, Mimi, Annette, Albert Rousso, Lola, Jacques Swery, Silvia: full OCR of 10 lists 1950–1957, name searches, parents-column searches (יוסף/שמחה, יוסף/אליגרה)",
   "people": [
    "P7",
    "P8",
    "P9",
    "P10",
    "P11",
    "P12",
    "P13",
    "P14",
    "P15",
    "P21",
    "P22",
    "P23",
    "P24",
    "P25"
   ],
   "result": "No arrival rows found; the only Hemi rows are the Kedmah 1951 rows and Flor Hemi (born 1898) on the Hermes, 10.5.1957 (link unknown). OCR quality is poor, so this is 'not found', not proof of absence (Q45)."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists and passport files (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "Joseph Hemi/Hemy (born 1888): immigrant, passport and status-change lists 1939–1973; Giuseppe/Joseph/Youssef Hemy",
   "people": [
    "P4"
   ],
   "result": "No record of Joseph."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "Israel/Isidore and Felix/Saadia Shapira: about 250 documents 1946–1975 incl. pre-1948 S-104 lists and illegal-immigrant forms; Bernard Shapira",
   "people": [
    "P2",
    "P16",
    "P17"
   ],
   "result": "No arrival of Israel or Saadia found. Bernard Shapira (1957) remains the only candidate for their father (Q40)."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint); Casablanca cemetery; sephardicgen Izmir",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "Lazra/Elazra line: לזרה, לעזרה, אלעזרא, אלעזרי with parents יעקב/חנה",
   "people": [
    "P5",
    "P19",
    "P20"
   ],
   "result": "No relative of Simha identified: no family with parents Yaakov and Hanna."
  },
  {
   "date": "2026-12-27",
   "where": "Italian sources",
   "query": "Hemy, Hemi (Joseph, born 1888); lists of Italians in Egypt and Libya",
   "people": [
    "P4"
   ],
   "result": "No Italian record found. A 1914 Libya awards list on archive.org has no hits; no annuals of Italians in Egypt are digitized there. Antenati (403), Internet Culturale (captcha), La Stampa (unreachable), Gazzetta Ufficiale (firewall) and CDEC (JavaScript only) could not be searched."
  },
  {
   "date": "2026-12-27",
   "where": "Egyptian Directory (Annuaire Égyptien) full texts on archive.org: 1908, 1911, 1912, 1913, 1923, 1924, 1941",
   "url": "https://archive.org/details/1941egyptiandirectory",
   "query": "Hemy, Lazra/Lazrah, Shapira/Schapira/Chapira, Souery, Rousso",
   "people": [
    "P8",
    "P9",
    "P19",
    "P17"
   ],
   "sources": [
    "S8"
   ],
   "result": "1941: Felix Hemy, financial editor of The Egyptian Gazette, 16 Rue Gaafar; Marc Hemy, employee at the S.O.P. printing works, 29 Rue Tewfik (Q36). No other Hemy family in the 1908–1924 directories."
  },
  {
   "date": "2026-12-27",
   "where": "Sephardic Genealogy combined surname index and Egypt databases; HSJE",
   "url": "https://www.sephardicgen.com/databases/IndexSearchEngine.php",
   "query": "Hemy, Hemi, Hemmy, Hemmi, Chemi, Hami, Elazra, Lazra, Lazrah, Alazraki, Swery, Sweri, Souery, Rousso, Shapira, Schapira, Chapira, Shapiro",
   "people": [
    "P4",
    "P5",
    "P2"
   ],
   "result": "Hemy appears only in the 1941 directory (Felix, Marc). Nothing else that fits in the Egypt databases (Annuaire 1942–43, Fargeon 1938, 1840 Alexandria census, Alexandria marriages 1934–35, deportee lists)."
  },
  {
   "date": "2026-12-27",
   "where": "Sites that refused or failed (Egypt sources)",
   "query": "Hemy",
   "people": [
    "P4"
   ],
   "result": "Gallica returned 403 after one query; HathiTrust full-text search sits behind a Cloudflare challenge; nebidaniel.org failed with an SSL error; bassatine.net timed out; the Yeshiva University finding aid for the Cairo community records (1886–1961) would not load. The blocks were not bypassed; these sites may work in a regular browser."
  },
  {
   "date": "2026-12-27",
   "where": "Casablanca Jewish cemetery (Ben M'Sik) site search",
   "url": "https://www.cimetierejuifcasablanca.com/site/recherche.php?recherche=Azra",
   "query": "Azra, Lazra",
   "people": [
    "P5",
    "P19",
    "P20"
   ],
   "result": "No Yaakov, Hanna or Simha/Allegra."
  },
  {
   "date": "2026-12-27",
   "where": "Sephardic Genealogy: Morocco, Palestine, Italy, Libya and Tunisia databases",
   "url": "https://www.sephardicgen.com/",
   "query": "Lazra, Lazrah, Elazra, Alazraki; Hemi, Hemy, Hami, Chemi, Hemsi, Hamui",
   "people": [
    "P4",
    "P5",
    "P19"
   ],
   "result": "Nothing that fits in: Ketubot Morocco, Meknes families, Mogador weddings, Montefiore 1839 census (Safed and Tiberias), Gaon index of Oriental Jews in Eretz Israel, Ketubot Italy/Libya/Tunisia, Livorno 1841 census, Annuaire des Juifs d'Égypte 1942–43. Fargeon 1938 (Egypt) lists Moussa Hami and Albert Hemsi, not linked to the family. Hemsi is a separate Izmir family, with no known link to Hemy."
  },
  {
   "date": "2026-12-27",
   "where": "Sites that refused or failed",
   "query": "Italy and Palestine census sources",
   "people": [
    "P4",
    "P5"
   ],
   "result": "Antenati (Italian state archives portal) returned 403 on every page; the Montefiore census site did not resolve. Tangier and Tetouan cemetery lists are JavaScript-only and were not searched."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "המי and חמי in the 1948–1949 and 1952–1968 lists, every hit page read by eye; also הימי, חימי; passport files Hemy Joseph, Giuseppe Hemy",
   "people": [
    "P4"
   ],
   "result": "No row for Joseph (born about 1888) or his household."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "Sharina's siblings and in-laws: ז'קיטו, מארק 1914, פליקס 1920, אליו 1922, אנט, לולה 1929, סווירי/סוירי/Swery/Souery, רוסו/Rousso 1924",
   "people": [
    "P7",
    "P8",
    "P9",
    "P10",
    "P11",
    "P12",
    "P21",
    "P22"
   ],
   "result": "Nothing that fits."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "אלעזרא (7 lists, every hit read), אלעזרקי, אלעזרי",
   "people": [
    "P5",
    "P19",
    "P20"
   ],
   "result": "No אלעזרא family with parents יעקב/חנה; the families found are from Morocco and Algeria."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "query": "Method check",
   "result": "Correction: hits that the viewer first showed as 'page 1' were not cover-page noise; the viewer shows page 1 until it scrolls to the hit. All such hits in 1949, late 1951 and 1957 were reread on their real pages, and the 1950 hit pages were checked against their real page numbers. Nothing new was found."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "Every row with שפירא, שפירה, שפירו or ספירא in 75 lists, 1946–1958 (288 of the 318 documents that mention שפירא)",
   "people": [
    "P2",
    "P16",
    "P17"
   ],
   "sources": [
    "S10"
   ],
   "result": "Only one fitting Shapira from Egypt: Bernard, born 1894, parents Isidore/Sarah-Leah, plane of 13.1.1957 (Q40). No Israel/Isidore 1931 and no Felix/Saadia 1933."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "Rows from Egypt: 849 pages in 28 lists of 1948–1951 and the hit pages of 19 lists of 1956–1958; ישראל, איזידור, איסידור, סעדיה or פליקס born 1929–1935; ברנרד + מצרים; passport files Chapira, Chapiro, Schapira, Shapiro",
   "people": [
    "P2",
    "P16"
   ],
   "result": "Nothing fits. The search depends on OCR, so rows can be missed; Israel may also have come before 1946."
  },
  {
   "date": "2026-12-27",
   "where": "Sephardic Genealogy: Egypt 1941 directory index (sephardicgen.com)",
   "url": "https://www.sephardicgen.com/databases/DirectoryEgypt1941.html",
   "query": "hem; azra; lazar; shapir; chapir",
   "people": [
    "P8",
    "P9",
    "P19",
    "P2"
   ],
   "sources": [
    "S8"
   ],
   "result": "Felix Hemy and Marc Hemy, Cairo, page 728 (Q36)."
  },
  {
   "date": "2026-12-27",
   "where": "Herzliya cemeteries (Hebrew Wikipedia; grave indexes)",
   "query": "Old Herzliya cemetery",
   "people": [
    "P5"
   ],
   "sources": [
    "S9"
   ],
   "result": "The old cemetery on Pinsker Street served Herzliya until the new one opened in 2011. The grave indexes (JOWBR ISR-11394, BillionGraves, the Chevra Kadisha site) were blocked or not reachable (Q26)."
  },
  {
   "date": "2026-12-27",
   "where": "Other online databases",
   "query": "Hemy, Hemi, Lazra, Elazra, Alazraki, Shapira",
   "people": [
    "P4",
    "P5",
    "P2"
   ],
   "result": "Nothing relevant in: Annuaire des Juifs d'Égypte 1942–43; Alexandria rabbinate marriage authorizations 1934–35 (Nebi Daniel); Montefiore 1839 census; Israel Genealogical Society indexes; Gallica; archive.org; JDC names database; Geni."
  },
  {
   "date": "2026-12-27",
   "where": "Sites that refuse automated access",
   "query": "Hemy / המי / Shapira",
   "people": [
    "P4",
    "P5"
   ],
   "result": "Blocked: National Library newspapers (403), State Archives catalog (403), Antenati (403), kadisha.biz (503 again), gravez.me (403); kadisha-herzeliya.co.il did not connect. These remain to be searched (Q26, Q38, Q39)."
  },
  {
   "date": "2026-12-27",
   "where": "Find a Grave, BillionGraves, Tel Aviv Chevra Kadisha (kadisha.biz)",
   "query": "Graves of Joseph Hemi (Holon) and Allegra Hemi (Herzliya)",
   "people": [
    "P4",
    "P5"
   ],
   "result": "Not searched: Find a Grave and BillionGraves refuse automated access (403), and kadisha.biz returned 503. The search remains open (Q19, Q26)."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "Hemy",
   "people": [
    "P6"
   ],
   "sources": [
    "S4"
   ],
   "result": "Passport and immigration file for Clement Hemy (37 pages), containing his Egyptian laissez-passer. The birth date matches his entry on the family list."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "47161 (Clement's immigrant certificate number)",
   "people": [
    "P4",
    "P5",
    "P6"
   ],
   "sources": [
    "S3"
   ],
   "result": "Clement appears in the August 1949 list (ship Abbazia, 30.8.1949, page 193, row 10), with parents יוסף and אליגרה."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "חמי, המי in all 1950 lists",
   "people": [
    "P3"
   ],
   "result": "All 14 hit pages (January to December 1950) were read by eye. No Hemi family from Egypt appears."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "שרינה המי; שרינה יוסף אליגרה; יוסף/אלגרה מצרים; המי יוסף 1888; birth-year combinations 1888/1896/1930/1932",
   "people": [
    "P3",
    "P4",
    "P5"
   ],
   "result": "Nothing that fits. These searches predate the finding that Allegra is listed as שמחה."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "Hemi, Hami, Hamy, Chemi, Hemmy (passport files)",
   "people": [
    "P3",
    "P4",
    "P5"
   ],
   "result": "No other Hemi family file besides Clement's."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "Shapira Isidore, Isidore, Chapira, Schapira Isidore, איזידור שפירא, איזידור 1931 מצרים",
   "people": [
    "P2"
   ],
   "result": "No Isidore or Israel Shapira from Egypt found."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "Sarina, Serina (passport files)",
   "people": [
    "P3"
   ],
   "result": "Files for other women named Sarina; none is her."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "המי",
   "people": [
    "P3"
   ],
   "result": "Initial search, run before the family details were known: 56 hits, mostly OCR noise."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "שרינה",
   "people": [
    "P3"
   ],
   "result": "275 hits, mostly immigrants from Egypt, Turkey, Tunisia and Sudan. Too common to check without a date."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "שרינה, נינה, הרצליה in the January to April 1951 lists",
   "people": [
    "P3"
   ],
   "result": "The name שרינה appears on 13 pages of the January–February list (גל-15496/1) and 3 pages of the March–April list (גל-15496/4). Of these, 10 and 2 respectively were read by eye; all are other families. The rest were left unread after the May 1951 Kedmah entry was found. נינה first appears in the April list, and הרצליה in the July–August list."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "המי, חמי in all 1951 lists",
   "people": [
    "P3",
    "P5"
   ],
   "sources": [
    "S7"
   ],
   "result": "The המי hit in the May–June list (גל-15496/7, file page 6) is on the Kedmah list of 7.5.1951, with שמחה המי (born 1894, father יעקב) and שרינה (born 1930). The other hits, rechecked on their actual pages, were OCR noise: המי in May (page 121) and June (page 150), and חמי in September–October (pages 80, 117, 186) and November–December (pages 74, 83)."
  },
  {
   "date": "2026-12-27",
   "where": "State Archives immigrant lists (Pinpoint)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "אליגרה, אלגרה, יוסף/אליגרה in the 1951 lists",
   "people": [
    "P5"
   ],
   "result": "The אלגרה hits in the January–February, March–April and July–August lists were not read page by page, since Allegra is listed as שמחה on the Kedmah list."
  },
  {
   "date": "2026-12-28",
   "where": "National Library historical Jewish press (live browser)",
   "url": "https://www.nli.org.il/he/newspapers/",
   "query": "יוסף המי; יוסף חמי; Hemy (French, 1910-1959); Joseph Hemy",
   "people": [
    "P4",
    "P8"
   ],
   "sources": [
    "S24"
   ],
   "result": "Found Maariv 9.2.1969 condolence notice to Mark Hemy on his father Joseph's death (S24). No 1982 obituary (OCR noise). No Hemy in French Egyptian Jewish papers 1910-1959 except Egyptian minister Hemy Issa Pacha (1940), unrelated."
  },
  {
   "date": "2026-12-28",
   "where": "Israel State Archives collections search (live browser)",
   "url": "https://www.archives.gov.il/",
   "query": "Hemy; המי יוסף; חמי יוסף; Shapira Isidore/Felix/Bernard",
   "people": [
    "P4",
    "P2"
   ],
   "result": "No file for Joseph Hemy or Isidore/Felix/Bernard Shapira under any spelling. Only Hemy file is Clement's Egyptian laissez-passer (גל-47971/66), already known."
  },
  {
   "date": "2026-12-28",
   "where": "BillionGraves, kadisha.biz, JewishGen JOWBR (live browser)",
   "query": "יוסף חמי Holon; ישראל שפירא Herzliya Pinsker; שמחה המי Herzliya",
   "people": [
    "P4",
    "P2",
    "P5"
   ],
   "result": "Joseph Hemi grave confirmed Holon, d.7.2.1969, father Mordechai (record 12436159), no plot shown; kadisha.biz under maintenance. Simha Hemi Herzliya Pinsker d.12.10.1980 father Yaakov (record 17407573). No Israel Shapira d.~2011 in BillionGraves Herzliya Pinsker; JOWBR results need JewishGen login (credentials rejected); kadisha-herzeliya.co.il did not resolve."
  },
  {
   "date": "2026-12-29",
   "where": "Les Fleurs de l'Orient (farhi.org) Souery tree",
   "query": "Jacques Souery; Lola Hemsi",
   "people": [
    "P12"
   ],
   "result": "NEW LEAD (guess): the Souery tree lists Jacques Souery's wife as 'Hemsi Lola (Rachel)', children Sarah and Michel, no dates/parents (updated 2009). Jacques+Lola matches the family, so Hemsi is a serious new spelling variant for the family surname, or a transcription error in that tree. Follow-up searches under Hemsi for the brothers were empty. Alberto Hemsi (1898 Turkey, Egypt 1927-1957) is a different person. https://www.farhi.org/genealogy/register.php?personID=I69382&tree=Farhi"
  },
  {
   "date": "2026-12-29",
   "where": "Josephine Baker in Egypt (A20)",
   "query": "Baker Cairo/Alexandria performances 1930s; couture houses",
   "people": [
    "P5"
   ],
   "result": "Baker performed at the Egyptian Opera in Cairo in February 1934 (Al-Sabah magazine cover 23.2.1934); her La Joie de Paris tour also included Alexandria. The gala-dress story window is therefore 1932-1934 (Allegria about 38-40), with a secondary wartime window 1941-1943. No source links Allegria herself to Baker; story stays family tradition, now chronologically placed. https://shahrayar-stars.com/2024/02/65007/"
  },
  {
   "date": "2026-12-29",
   "where": "Israel Museum IMAGINE; Jewish Museum London; NLI/Ktiv index (A7/A17)",
   "query": "Mordechai Hami/Hemy Haggadah; Hamy Bekhor",
   "people": [
    "P4"
   ],
   "result": "CORRECTION: both museum Haggadot are attributed to Hamy Bekhor of Cairo, not Mordechai Hami: Israel Museum, Cairo 1908; Jewish Museum London, Cairo 1929 (with Song of Songs). No public catalogue record links Mordechai Hami/Hemy as scribe/illustrator; Megillat Purim il-Misriyyin is a 1524 Cairo scroll, not his work. Whether Hamy Bekhor is a relative is unproven. Verified contacts: info@imj.org.il, curation@jewishmuseum.org.uk, reference@nli.org.il."
  },
  {
   "date": "2026-12-29",
   "where": "Antenati Cerca per nome, Livorno (A18, live browser)",
   "query": "Hami; Hemy; Hemi; Chami + Livorno",
   "people": [],
   "result": "No results for any of the four surnames with locality Livorno. Antenati holds Italian state civil registers (Livorno court district 1866-1935); no evidence it holds Beirut/Cairo/Alexandria consular registers. Broader no-locality search hit intermittent 403."
  },
  {
   "date": "2026-12-29",
   "where": "SephardicGen Beirut Jewish cemetery (A22, live browser)",
   "query": "Breit; Brait; Hami exact/contains",
   "people": [],
   "result": "No Breit, Brait or exact Hami among 3,184 graves 1829-2009. Contains-Hami gave 12 CHAMIE/CHAMI graves (1930-1968), none spelled HAMI. Farhi/Zeidan surname list also has no Breit/Hami. Clara Hami and Joseph Breit descendants not found."
  },
  {
   "date": "2026-12-29",
   "where": "Grave locators retry (A4/A5/A8/A23, live browser)",
   "query": "kadisha.biz; gravez.me; kadisha-herzeliya.co.il",
   "people": [
    "P4",
    "P2",
    "P5",
    "P8",
    "P56"
   ],
   "result": "Still blocked: kadisha.biz under maintenance again; gravez.me and JDC Names behind Cloudflare human-check that would not clear; kadisha-herzeliya.co.il DNS does not resolve. No plot for Joseph/Simha, no exact death date or father for Israel Shapira, no Flor/Aburabia or Marc grave. Verified official email for Chevra Kadisha Tel Aviv-Yafo: info@kadisha.org. Flor/Aburabia web searches empty in all variants."
  },
  {
   "date": "2026-12-29",
   "where": "Marc Hemy in Israel (A23); siblings to US (A13); online trees (A21)",
   "query": "מרק/מארק/מרקו המי/חמי; Marc/Marko Hemy; brothers passenger lists 1945-1956; Geni/Geneanet/FamilySearch/MyHeritage",
   "people": [
    "P8"
   ],
   "result": "Marc: nothing found - no death, obituary, grave, spouse, Maariv staff mention; 'Maariv employee' stays an unproven inference from the 1969 notice. Maariv after 1964 is in-building only at NLI. Siblings: no passenger/immigration record in public snippets; note NY arrivals 1.1-17.9.1949 have no surviving manifests (T715) and 1949-1957 has no NARA index, so absence is not evidence. JDC Vienna/Rome transmigrant index Egypt chapter searched full-text: no Hemy/Hemi/Hami/Hemsi/Souery. Online trees: no relevant profile in public snippets for any of the seven targets."
  },
  {
   "date": "2026-12-29",
   "where": "Historical press variants (A6/A16); Henry Rousso parents (A14)",
   "query": "Yaakov+Hanna Tiberias/Safed murder variants; Hemy/Swery/Rousso French Egypt press; Rousso parents",
   "people": [
    "P5",
    "P19",
    "P20",
    "P11"
   ],
   "result": "Murder: still no report in any variant. New archival leads: French-protected Algerian Jews in Tiberias/Safed register 1894-1906 (CADN 92PO/C/63, Nantes); Ottoman nüfus Tiberias 1903 (ISA). No catalogued Tiberias death registers 1890-1909, so absence is not evidence against the story. French press: no Hemy/Swery notices; Alexandria marriage authorizations index 1934-35 contains Rousso but not Hemy/Swery. Henry Rousso: parents' names appear in no public source; son-of-Albert-and-Annette stays a hypothesis."
  },
  {
   "date": "2026-12-29",
   "where": "State Archives catalog retry (A10, live browser)",
   "query": "חאמי; האמי; Chami; Khami; שפירו; Schapira; Chapira; אלעזרא; לזרא",
   "people": [],
   "result": "Catalog returned Forbidden with no search UI, also in a fresh browser. Index searches for these spellings found no personal file. Not a completed catalog search."
  },
  {
   "date": "2026-12-29",
   "where": "Ein Gev archive (A19); HSJE (A15)",
   "query": "Clement/Clem Hemi Ein Gev; HSJE contact",
   "people": [
    "P10"
   ],
   "result": "No public mention of Clement Hemi at Ein Gev; no published archive email (only resort reservations). Ein Gev archive is catalogued at NLI with 8,704 digitized photos 1937-2007. HSJE holds no life-cycle documents and requires name+phone signature, so no email sent (owner rule: no phone)."
  },
  {
   "date": "2026-12-29",
   "where": "Deep round: Allegria / Elzra; Joseph Italy; Shapira; Gmail",
   "query": "Allegria Elazra Lazra Alzra Tafilalet Tiberias; Joseph Hemy classe 1888 leva; Bernard Isidore Shapira Cairo; archive replies",
   "people": ["P4", "P5"],
   "result": "No new direct record. Allegria: Tafilalet Alzra cluster solid, Yaakov attested in parents generation, Tiberias Yosef a-Lazra c1889 wife Yafa Elhadif is not her father (parents Yaakov+Hanna), possible uncle; decisive free sources ISA Nufus Tiberias 1903 nef-361/1 and CADN 92PO/C/63. Joseph: classe 1888 born/resident abroad likely provisional peacetime dispensation (Ungaretti parallel, Alexandria 8.2.1888), WWI service unresolved, Cacciatori di Palestina 1918 hypothesis only; Ancestry lead Joseph Hemy + Allegra Lazzaro, add Lazzaro variant. Shapira: surname in 20c Cairo index, Ashkenazi community pattern, Lehmann personal material in Sephardic chief rabbinate boxes not Ashkenazi series; next IGRA 1938 Ashkenazi Cairo report. Gmail: Livorno archivist ill, NLI ref 00295095, Israel Museum forwarded, no substantive reply yet. No money spent."
  },
  {
   "date": "2026-12-29",
   "where": "INSEE French register of deaths (acte-deces.fr family pages)",
   "query": "ALEZRA; ELZRA; HAMY; ROUSSO; HEMY",
   "people": [
    "P5",
    "P4",
    "P11",
    "P22"
   ],
   "sources": [
    "S27",
    "S28"
   ],
   "result": "Documented existence only, no parents/spouse in INSEE, no kinship proven. Morocco-born ALEZRA: Salomon 1906, Esther 1907 d Marseille 4.1.1994 acte 21/R1, Zarie 1913 d Drancy 23.12.1989 acte 585, Sarah 1928, Rebecca 1930; Alice ELZRA b Morocco 29.10.1926 d Quesnoy-sur-Deûle 5.3.2002 acte 13. Maurice HAMY b Egypt 22.2.1915 (Cairo per GénéaFrance, same INSEE file, not independent) d Férolles-Attilly 28.7.1994 acte 167, only Egypt-born among 371 HAMY deaths. Egypt-born ROUSSO: Suzanne 1913, Anna 1915, Albert 1924, Jacqueline 1927, Sabatino 1929; Annette under maiden HEMY. Jan-1 dates likely placeholders; secondary birth-city claims for Salomon/Rebecca unverified, not stated as fact."
  },
  {
   "date": "2026-12-29",
   "where": "French mairies: free copie intégrale death-certificate requests",
   "query": "Esther/Salomon/Sarah/Rebecca ALEZRA; Alice ELZRA; Maurice HAMY; Zarie ALEZRA; Annette HEMY; Albert ROUSSO",
   "people": [
    "P5",
    "P4",
    "P11",
    "P22"
   ],
   "sources": [
    "S27",
    "S28"
   ],
   "result": "Nine free requests sent and awaiting, no fees paid, parents fields pending: Esther Marseille request 73-29659; Salomon Sarcelles email acknowledged; Sarah Paris ref D20261203345; Rebecca Villeurbanne request 8-10446; Annette HEMY and Albert ROUSSO Paris; Maurice HAMY Férolles-Attilly mairie form confirmed receipt, no reference; Zarie email to Drancy état civil awaiting acceptance; Alice email to Quesnoy-sur-Deûle awaiting reply. Candidates are not merged into the tree unless parents/ages/places confirm."
  },
  {
   "date": "2026-12-29",
   "where": "Farhi Alexandria Actes de Notoriété; Tangier (Tedano/Laredo, Dutch National Archive, Yahasra, Geneanet)",
   "query": "Fortunée Lazraa Setton; Simon Belezra/Benlezraa Tangier; Jacob BenLezra Aicha Benamor Simeon",
   "people": [
    "P5"
   ],
   "sources": [
    "S29",
    "S30",
    "S31",
    "S34"
   ],
   "result": "Fortunée née Lazraa documented in Alexandria, wife of Ezra Setton, children Albert 1918 (4.3 vs 4.5 conflict), André 1920, Freddy 1923, Denise 1925; no parents/birthplace, link to Allegria guess only. Simon Belezra secondary source plus Dutch archive index Benlezraa, S. file 106 corroborate surname/Assembly link only; identity with Geneanet Simeon b1886, parents and Allegria link unproven; Hanna vs Aicha Benamor open, not merged. Yahasra aggregate: 7/8 Lezra/Benlezra burials Tangier Route de Rabat (post-1935), 21/22 AIU pupils Tangier 1934-63, no names."
  },
  {
   "date": "2026-12-29",
   "where": "Family detail from Shahar; earthquake and Casablanca 1907 checks; Esther directions",
   "query": "Allegria family perished earthquake Safed/Tiberias; 1837; 1927 JTA; Safed 1929; Tiberias 1934/1938; Casablanca August 1907 Pisa",
   "people": [
    "P5",
    "P4"
   ],
   "sources": [
    "S32",
    "S33"
   ],
   "result": "Family (29.12.2026): grandmother Sharina recalls Allegria said her whole family, or part, perished in the Safed or Tiberias earthquake, possibly later; her memory is hazy. Documented check: 1837 mass quake about 57 years before Allegria b~1894; 11.7.1927 she was about 33 in Egypt and JTA reported no Jewish casualties in the country; no lethal Safed/Tiberias quake in her childhood; later lists checked contain no Lazra (Safed 1929, Tiberias flood 1934 no public named list, Tiberias 1938 all 19 named, no Lazra). Inference: tradition likely compressed an earlier generation or another event; not a disproof of Tiberias/Safed origin. Casablanca Aug 1907 riots about 30 killed/250 kidnapped at her age about 13, named relief/orphan lists created, names unpublished, survival/location undocumented (AIU MOROCCO II C 3 is 1934-1941 general situation per USHMM, not 1907 relief — correction); hypothesis only. Esther stays open: Joseph's sister vs Ezer+Masouda's daughter vs Allegria-side Esther Alezra; two Esthers/two Flors noted, Sephardi naming after aunts possible."
  },
  {
   "date": "2026-12-29",
   "where": "Hypotheses register (guess tier, not merged); negatives/corrections; next free targets",
   "query": "Allegria routes; Maurice son of Joseph; Joseph Italian service; Clara/Rachel Felix/Yitzhak; Bernard Misr; Henry Rousso parents; Hemsi Lola",
   "people": [
    "P5",
    "P4",
    "P17",
    "P11",
    "P22",
    "P12"
   ],
   "sources": [
    "S25",
    "S27",
    "S28",
    "S34"
   ],
   "result": "GUESS ONLY, each with its test: Alezra cohort possible Allegria siblings/relatives/next generation (chronology tension; certificate parents decide); Maurice possible son of Joseph vs nephew/unrelated (his act); Fortunée possible sister/relative (Alexandria marriage record); Simon/Simeon possible brother, Jacob possible father, Hanna/Aicha two wives or error (ANOM Oran mariages 1912); Allegria routes ranked Casablanca-born/Tiberias-Safed childhood orphan Egypt, Casablanca 1907 orphan, Tiberias/Safed-born Moroccan parents card origin/error, Tafilalet Elzra origin; Joseph Italian citizen/protected, Haifa birth, leva exemption/service windows, Cacciatori hypothesis (ASDMAE consular, Nufus); Clara/Rachel sisters/half/aunt/error, Felix/Yitzhak one man or mix-up; Bernard = Israel's father, Misr Naples 6.1.1957 timing only no passenger list, Isidore Eastern Europe 1881-94, Sharina a Sephardi/local Sarina (Lehmann, immigrant list); Albert+Annette = Henry Rousso's parents, Martine sister, Rousso cohort siblings (Paris acts); Hemsi Lola variant vs transcription error. Negatives/corrections: no substantive archive reply yet, only procedural acks/case numbers; Holon cemetery opened 1964 not 1976; NLI Alexandria marriage authorizations 1934-35 only; no Felix Lazra Egypt 1941 (Felix Hemy + London Massoud/Felix mix); Eliaou Alezra birthplace/parents unproven; Henry Rousso parents unnamed publicly. Next free: ANOM Oran 1912, Nantes 92PO/C/63 99 scans, ISA Nufus Tiberias/Haifa, IGRA Cairo 1938, JewishGen profile check evening 29.12.2026, JPress, Montefiore wildcards, immigrant lists Bernard/Clement. No money spent, no private contact details recorded."
  },
  {
   "date": "2026-12-29",
   "where": "Correction: Casablanca French consular registers; La Bourse égyptienne OCR; JDC Transmigrants",
   "query": "Nantes 245EC Casablanca gaps; La Courneuve 486QO Casablanca 1889-1911; La Bourse égyptienne 19.3.1942 engagement; JDC Transmigrants Egypt",
   "people": [
    "P5",
    "P4",
    "P17"
   ],
   "result": "Correction/precision: Nantes Casablanca primata 245EC has gaps 1905-09 and 1911-12, BUT duplicata at La Courneuve 486QO covers Casablanca 1889-1911 (1901-1917 series), with a free online form for consular acts 1900-1925; French citizens/protected only, so absence would not refute presence in Casablanca. La Bourse égyptienne 19.3.1942 engagement OCR lead is almost certainly Henri Haïm, not Hemy — ruled out as a Hemy lead pending the page image, do not use. JDC Transmigrants Egypt section: 13 names, no Shapira/Rousso/Sarina. Tangier old-cemetery searchable map is unverified; the Yahasra site covers the new Route de Rabat cemetery."
  }
 ],
 "agent": {
  "updated": "2026-12-28",
  "title": "Research tasks for AI agents",
  "title_he": "משימות מחקר לסוכן AI",
  "intro_he": "משימות מחקר מוגדרות לסוכן AI עם גישה לדואר אלקטרוני ולאינטרנט: למי לכתוב ומה לבקש, איפה לחפש, מה דורש אישור, ואיך לדווח על התוצאות. הפירוט כתוב באנגלית, והמיילים מנוסחים בשפת הנמען. אותו תוכן נמצא גם כדף סטטי, agent-tasks.html, וכקובץ טקסט, agent-tasks.md.",
  "intro": "Concrete research tasks for an AI agent with email and web access, working for the site owner: whom to write to and what to ask, where to search, what needs the owner's approval, and how to report results. Everything here is also available without JavaScript, as a web page (agent-tasks.html) and as plain text (agent-tasks.md); all data is in data.js (window.FAMILY, JSON).",
  "owner": "The site owner is a great-grandchild of Joseph and Simha (Allegra) Hemy, through their daughter Sharina ('Nina') Shapira née Hemy, born in Alexandria in 1930 and living. As Joseph and Simha's daughter, Sharina is the first-degree relative for their records.",
  "start": [
   "Read the rules and the family summary below; details and sources for every person are in data.js.",
   "Work by priority (1 first). Combine all requests to the same institution into one email.",
   "Before searching, check the research log (the 'Research log' tab, or log in data.js): many sources were already searched, including searches with no result. Sources that blocked automated access from the maintainer's machine are worth trying if you can reach them normally: National Library of Israel newspapers and catalogue, Israel State Archives catalogue, Antenati, Gallica, HathiTrust, burial-society locators (kadisha.biz, Herzliya), BillionGraves, Find a Grave, MyHeritage, Geni, Geneanet, nebidaniel.org.",
   "Report every result in the format at the end of this page."
  ],
  "rules": [
   "Act for the site owner. Send emails from the owner's account, signed with the owner's name. Keep them short and courteous and write in the recipient's language. Drafts are provided: adapt them, but never add facts that are not on this site.",
   "Ask the owner before you: pay any fee; give a postal address, phone number or ID number; create an account in the owner's name; contact private individuals (relatives, genealogists, family-tree managers, Henry Rousso); post on forums or social media.",
   "Never send ID numbers. Share only the details given in the task.",
   "Respect access rules: do not bypass logins, paywalls, CAPTCHAs or bot blocks. If a source refuses access, report it and move on.",
   "Cite every finding exactly: title, archive, reference or call number, page/row, date, URL. Mark it documented (seen in a record, document, gravestone or book), family (family tradition) or guess (a name or date match).",
   "A name match alone is not proof. State what fits and what conflicts, and never present a guess as fact.",
   "Search every spelling (list below), in Hebrew and Latin letters.",
   "Log every search, including those with no result.",
   "If an institution has not replied after 4 weeks, send one polite follow-up.",
   "You cannot edit this site. Send results to the owner in the format below; they will be added to the site."
  ],
  "family": [
   "Joseph Hemi (Hemy, Hami; Italian Giuseppe), 3.2.1888 – 7.2.1969, buried in Holon. Son of Mordechai Hami, a copyist and illustrator of Hebrew books, and Sara née Mizrahi; Mordechai was the son of Felix (or Yitzhak) Hami. Probably an Italian national, possibly born in Haifa (unconfirmed). Siblings reported: Clara (born 1864; married Joseph Breit, Beirut 1881), Rahamim (born 1884), Azar/Elazar (money changer in Cairo; wife Masouda), Victoria, Rachma and Machtua. Flor and Esther were either his sisters or Azar's daughters (Q57).",
   "His wife Simha (Allegra) née Elazra/Lazra, born about 1894, died 12.10.1980, buried in Herzliya. Daughter of Yaakov and Hanna, who according to the family were murdered in Tiberias; she was sent to Egypt as a child and worked there as a seamstress. Her birthplace was recorded as Casablanca in 1951; the family says Tiberias or Safed (Q30, Q53).",
   "Their children, born in Egypt: a first daughter (1912, died within days), Jacquitto (1913), Marc (1914; in Israel by 1969, S24), Felix (1920), Elio (1922), Annette (1924; married Albert Rousso; France from 1961), Clement (1926; Israel 1949), Lola (1929; married Jacques Swery) and Sharina 'Nina' (1930; Israel 1951; living).",
   "Sharina married Israel (Isidore) Shapira, born in Cairo on 10.2.1931, died about 2011, buried in the old Herzliya cemetery. His parents were Bernard and Sharina Shapira; Bernard is probably the Bernard Shapira, born 1894, son of Isidore and Sarah-Leah, who came from Egypt by plane on 13.1.1957 (Q40)."
  ],
  "spellings": [
   {
    "what": "Hemi (Joseph's surname)",
    "forms": "Hemy, Hémy, Hemi, Hami, Hamy, Chami, Khami, Chemi, Hemmy; Giuseppe Hemy; המי, חמי, חאמי, האמי. In 1912 possibly 'Joseph Mordoh' (Mordoh for his father Mordechai)."
   },
   {
    "what": "Simha's maiden name",
    "forms": "Elazra, Lazra, Lazrah, La'azra, Elezra, Alezra, Lezra, Elazri; אלעזרא, לזרה, לעזרא, אלעזרי. Alazraki is a different name."
   },
   {
    "what": "Simha",
    "forms": "Semha, Simha, Simcha, Allegra, Alegra, Alegria; שמחה, אליגרה, אלגרה."
   },
   {
    "what": "Shapira",
    "forms": "Shapiro, Schapira, Chapira, Schapiro; שפירא, שפירו. Israel = Isidore; Saadia = Felix; on Hebrew records Bernard may appear as Dov, Ber or Baruch."
   },
   {
    "what": "Other names",
    "forms": "Sharina = Sarina, Serina, Nina; Clement = Clem, Climan (קלם, קלימן); Jacquitto = Jacques; Elio = Elie; Rousso = Russo; Swery = Souery, Sweiry; Aburabia = Abourabia (אבורביע, אבו רביע); Breit."
   }
  ],
  "report": [
   "task: the task id (for example A2)",
   "date",
   "action: searched / email sent / reply received / request submitted / blocked",
   "where: institution or website, with URL",
   "query: what was searched or asked, with the spellings tried",
   "result: what was found, or 'nothing found'",
   "findings: for each new fact, the person id (or 'new person'), the fact, its status (documented / family / guess), the full source citation, and what fits and what conflicts",
   "files: names of saved images or PDFs (YYYY-MM-DD_institution_subject.ext)",
   "next: follow-up needed, and when"
  ]
 },
 "tasks": [
  {
   "id": "A1",
   "priority": 1,
   "kind": "request",
   "status": "open",
   "title": "Order Annette Hemy's full death certificate (Paris 16e, 2017)",
   "title_he": "להזמין את תעודת הפטירה המלאה של אנט המי (פריז, 2017)",
   "summary_he": "בתעודה המלאה רשומים שמות ההורים ובן הזוג. היא תאשר שזו אנט, אחותה של נינה, ואולי תראה איך נרשם בצרפת שם הנעורים של שמחה. ההזמנה בחינם, אבל התעודה נשלחת בדואר ולכן צריך כתובת למשלוח.",
   "goal": "Obtain the full copy (copie intégrale) of death act no. 1430, Paris 16e arrondissement: Annette HEMY (married name probably ROUSSO), born 29 June 1924 in Alexandria, Egypt, died 7 December 2017 (French register of deaths, S18).",
   "why": "A French full death certificate names the parents and the spouse. Expected: Joseph Hemy and Simha (Allegra) née Elazra/Lazra; spouse Albert Rousso. It would confirm the match (Q52), help with Q43, and give an independent spelling of Simha's maiden name.",
   "contact": {
    "name": "Mairie du 16e arrondissement de Paris, état civil",
    "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/R42838",
    "via": "Free online service 'Demande d'acte de décès (survenu en France)'. Rules: https://www.service-public.gouv.fr/particuliers/vosdroits/F1444 (anyone may request a death certificate, free of charge; never use paid intermediary sites)."
   },
   "steps": [
    "Ask the owner which postal address to use: the certificate is sent by post.",
    "Submit the online request (or a letter to the mairie) for a 'copie intégrale', not an extract, giving: HEMY Annette, died 7 December 2017 in Paris 16e, act no. 1430, born 29 June 1924 in Alexandria (Egypt).",
    "Record the request number and date.",
    "When the certificate arrives, transcribe the names of the parents and the spouse, the last address and the informant."
   ],
   "approval": "The owner's postal address.",
   "done": "The request is submitted and its number recorded.",
   "questions": [
    "Q52",
    "Q43"
   ],
   "people": [
    "P11",
    "P22",
    "P4",
    "P5"
   ],
   "sources": [
    "S18"
   ]
  },
  {
   "id": "A2",
   "priority": 1,
   "kind": "email",
   "status": "open",
   "title": "Nebi Daniel Association: search the Alexandria Jewish community registers",
   "title_he": "עמותת נבי דניאל: חיפוש ברישומי הקהילה היהודית באלכסנדריה",
   "summary_he": "נישואי יוסף ושמחה, הלידה והמוות של הבת הבכורה ב-1912, לידות הילדים, ושם המשפחה של העד מ-1935 (יוסף בן מרדכי, יליד חיפה, נתין איטלקי).",
   "goal": "Ask the association, which works to preserve the records of the Jewish community of Alexandria and open them to descendants, whether the registers can be searched for the Hemy family, and on what terms.",
   "why": "The marriage record would name Simha's parents and perhaps her birthplace (Q30, Q50); the children's birth records would show where the family lived (Q55); the 1935 entry may show whether the witness born in Haifa is Joseph (Q51).",
   "contact": {
    "name": "Association Internationale Nebi Daniel",
    "url": "https://www.nebidaniel.org/",
    "via": "Use the contact email or form published on the site (the site did not load from the maintainer's network)."
   },
   "steps": [
    "Find the current contact address on nebidaniel.org.",
    "Send the draft below (French; English is also fine).",
    "If they ask for a fee or for a request signed by a family member, ask the owner."
   ],
   "email": {
    "lang": "fr",
    "subject": "Recherche généalogique – famille HEMY (Hami), Alexandrie, 1910–1935",
    "body": "Madame, Monsieur,\n\nJe recherche les traces de mon arrière-grand-père, Joseph HEMY (aussi Hemi ou Hami ; Giuseppe en italien), né le 3 février 1888, fils de Mordechai Hami et de Sara Mizrahi, et de son épouse Simha (Allegra), née ELAZRA ou LAZRA vers 1894, fille de Yaakov et de Hanna. La famille a vécu à Alexandrie puis au Caire ; Joseph était probablement de nationalité italienne.\n\nLes registres de la communauté israélite d'Alexandrie permettent-ils de retrouver les actes suivants, et votre association peut-elle aider à en obtenir copie ?\n1. Le mariage de Joseph et Simha, vers 1910–1912 (la Revue Israélite d'Égypte du 1er avril 1912 annonce le mariage « Joseph Mordoh – Simha Elazra »).\n2. La naissance et le décès de leur première fille, en 1912.\n3. La naissance de leurs enfants, notamment Annette (29 juin 1924) et Sarina, dite Nina (15 novembre 1930), nées à Alexandrie, ainsi que Jacquitto (1913), Marc (1914), Felix (1920), Elio (1922), Clément (1926) et Lola (1929).\n4. L'autorisation de mariage n° 963 du 10 février 1935 : l'index de Mme Mathilde Tagger mentionne un témoin « Youssef, fils de Mordoch, 46 ans, né à Haïfa, Italien ». Le registre original donne-t-il son nom de famille ?\n5. D'éventuelles inhumations HEMY ou HAMI dans les cimetières juifs d'Alexandrie.\n\nMerci de m'indiquer les conditions (délais, frais éventuels) ; c'est volontiers que je soutiendrai le travail de l'association.\n\nAvec mes remerciements,\n[Nom]"
   },
   "approval": "Any fee, or a request signed by a family member.",
   "done": "The email is sent and the reply logged.",
   "questions": [
    "Q50",
    "Q55",
    "Q51",
    "Q30"
   ],
   "people": [
    "P4",
    "P5",
    "P55",
    "P11",
    "P3"
   ],
   "sources": [
    "S16",
    "S17"
   ]
  },
  {
   "id": "A3",
   "priority": 1,
   "kind": "prepare",
   "status": "open",
   "title": "Prepare the Israeli population-registry extract requests (Joseph, Simha, Israel)",
   "title_he": "להכין לבני המשפחה את הבקשות לתמציות רישום (יוסף, שמחה, ישראל)",
   "summary_he": "בתמצית רישום מופיעים ארץ הלידה, שמות ההורים ותאריך הכניסה לארץ. זה הסיכוי הטוב ביותר לפתור איפה נולדה שמחה ומתי עלה יוסף. רק קרוב מדרגה ראשונה יכול להגיש, ולכן הסוכן רק מכין הוראות.",
   "goal": "Population-registry extracts (תמצית רישום) of three deceased people: Joseph Hemi (died 7.2.1969), Simha (Allegra) Hemi (died 12.10.1980) and Israel (Isidore) Shapira (died about 2011). They show the country of birth, the parents' names and the date of entry into Israel.",
   "why": "The best available record for Simha's birthplace (Q30, Q53), Joseph's arrival and parents (Q25, Q33), and Israel's parents and arrival (Q5, Q9, Q40).",
   "contact": {
    "name": "Population and Immigration Authority (רשות האוכלוסין וההגירה)",
    "url": "https://www.gov.il/he/departments/population_and_immigration_authority",
    "via": "Current procedure on gov.il and kolzchut.org.il"
   },
   "steps": [
    "Find the current procedure for a relative to obtain the registry extract of a deceased person: who may apply, online or in person, forms, documents, fees, processing time.",
    "Write a one-page how-to in Hebrew for the family: Sharina applies for her parents; Sharina or her children apply for Israel.",
    "Send it to the owner only. Do not apply yourself, and do not ask for or handle ID numbers."
   ],
   "approval": "The owner passes the how-to to the family.",
   "done": "The how-to is delivered to the owner.",
   "questions": [
    "Q33",
    "Q9",
    "Q25",
    "Q30"
   ],
   "people": [
    "P4",
    "P5",
    "P2",
    "P3"
   ],
   "sources": []
  },
  {
   "id": "A4",
   "priority": 1,
   "kind": "web+email",
   "status": "open",
   "title": "Herzliya burial society: records of Israel Shapira (about 2011) and Simha Hemi (1980)",
   "title_he": "חברה קדישא הרצליה: רשומות הקבורה של ישראל שפירא ושמחה המי",
   "summary_he": "שם האב ברשומה או על המצבה של ישראל יבדוק אם ברנרד שעלה ב-1957 הוא אביו. מבקשים גם את תאריך הפטירה המדויק ואת מיקום הקברים.",
   "goal": "Exact date of death, plot and father's name for Israel (Isidore) Shapira, born in Cairo on 10.2.1931, died about 2011, buried in the old Herzliya cemetery (Pinsker Street); and the plot of Simha Hemi, daughter of Yaakov, died 2 Heshvan 5741 (12.10.1980).",
   "why": "Israel's father's name tests the 1957 Bernard Shapira candidate (Q40) and closes Q6 and Q10. A burial record may also give Simha's country of birth.",
   "contact": {
    "name": "Herzliya burial society (חברה קדישא הרצליה)",
    "url": "https://www.kadisha-herzeliya.co.il/",
    "via": "The address above did not resolve on 28.12.2026: look up the society's current site, email or phone."
   },
   "steps": [
    "Already checked on 28.12.2026 (see the research log): BillionGraves 'Herzliya Pinsker Old Cemetery' has Simha Hemi (record 17407573, no plot) and no Israel Shapira; JOWBR needs a JewishGen login (ask the owner); kadisha-herzeliya.co.il did not resolve.",
    "Find the Herzliya burial society's current website or contact and search its deceased locator for שפירא ישראל and for שמחה or אליגרה with המי or חמי. The new Herzliya cemetery opened in 2011, so if Israel died that year he may be buried there rather than in the old cemetery: check both.",
    "Save the record or the gravestone photo; note the plot, the dates and the father's name.",
    "If the online search fails, send the email below."
   ],
   "email": {
    "lang": "he",
    "subject": "בקשת מידע על קבורה: ישראל שפירא ושמחה המי, בית העלמין הישן בהרצליה",
    "body": "שלום רב,\n\nאנו עורכים מחקר על תולדות המשפחה ומבקשים מידע על שני קברים בבית העלמין הישן בהרצליה (רחוב פינסקר):\n1. ישראל (איזידור) שפירא, יליד קהיר, 10.2.1931, נפטר כנראה בשנת 2011.\n2. שמחה (אליגרה) המי, בת יעקב, נפטרה ב' בחשוון תשמ\"א (12.10.1980).\n\nנודה לכם אם תוכלו למסור את תאריכי הפטירה והקבורה, את מיקום הקבר (גוש, חלקה, שורה ומספר) ואת שם האב כפי שנרשם, ואם נרשמה, גם את ארץ הלידה.\n\nבתודה,\n[שם]"
   },
   "done": "Both records are found, or the email is sent and the reply logged.",
   "questions": [
    "Q6",
    "Q10",
    "Q40"
   ],
   "people": [
    "P2",
    "P5",
    "P17"
   ],
   "sources": [
    "S14",
    "S9"
   ]
  },
  {
   "id": "A5",
   "priority": 1,
   "kind": "web",
   "status": "open",
   "title": "Find Flor Hemi (born about 1898, arrived 1957) and her father's name",
   "title_he": "למצוא את פלור המי (ילידת 1898 בערך, עלתה ב-1957) ואת שם אביה",
   "summary_he": "שם האב על המצבה יכריע אם פלור הייתה אחותו של יוסף (בת מרדכי) או בת אחיו עזר.",
   "goal": "Find the grave or other Israeli records of Flor Hemi, born about 1898, who came from Egypt on the ship Hermes on 10.5.1957 with her son-in-law Joseph Aburabia (born 1919) and his wife Fortuna (born 1920) (S20).",
   "why": "Her father's name decides Q57: a daughter of Mordechai would be Joseph's sister; a daughter of Azar (Elazar) would be Joseph's niece (also Q56).",
   "steps": [
    "Search Israeli grave indexes (burial-society locators across Israel, BillionGraves, JOWBR) for פלור, פלורה or זהרה with המי, חמי or חאמי, and for the Aburabia family (אבורביע, אבו רביע, אבורביה, Aburabia, Abourabia), especially Joseph (born 1919) and Fortuna (born 1920); Flor may be buried near them.",
    "Record the inscription: father's name, dates and any married surname."
   ],
   "done": "Her grave or another record naming her father is found, or the search is logged as empty.",
   "questions": [
    "Q56",
    "Q57"
   ],
   "people": [
    "P56",
    "P57",
    "P70",
    "P62"
   ],
   "sources": [
    "S20"
   ]
  },
  {
   "id": "A6",
   "priority": 1,
   "kind": "web",
   "status": "open",
   "title": "Historical press: the murder of Yaakov and Hanna in Tiberias",
   "title_he": "עיתונות היסטורית: הרצח של יעקב וחנה בטבריה",
   "summary_he": "לחפש דיווח מהתקופה (בערך 1895–1910) על רצח זוג יהודי בטבריה. דיווח כזה יכול לתת את שם המשפחה, את המוצא ואת התאריך.",
   "goal": "Find a contemporary report of the murder of a Jewish couple, Yaakov and Hanna, in Tiberias, roughly 1895–1910. Their daughter Simha, born about 1894, was then sent to Egypt as a child.",
   "why": "A report would give the family's surname, origin (for example Moroccan) and the date: key evidence for where Simha was born (Q30, Q53).",
   "contact": {
    "name": "National Library of Israel – Historical Jewish Press",
    "url": "https://www.nli.org.il/he/newspapers",
    "via": "Full-text search (it blocked automated access from the maintainer's machine)"
   },
   "steps": [
    "Hebrew papers (HaZvi, HaOr, Hashkafa, Havatzelet, HaMelitz, HaZefira, Moriah, HaHerut): search טבריה with רצח, נרצח, נרצחו or רוצחים, and with יעקב, חנה, לזרה, אלעזרא, מערבי or מוגרבי.",
    "French: 'Tibériade' with 'assassinat' or 'assassinés' in the Bulletin de l'Alliance Israélite Universelle and L'Univers israélite (AIU digital library, Gallica). English: 'Tiberias' with 'murder' in the Jewish Chronicle, if accessible.",
    "Save page images with full citations (paper, date, page)."
   ],
   "done": "A report is found, or the searches are logged.",
   "questions": [
    "Q53",
    "Q54",
    "Q30"
   ],
   "people": [
    "P19",
    "P20",
    "P5"
   ],
   "sources": []
  },
  {
   "id": "A7",
   "priority": 1,
   "kind": "web+email",
   "status": "open",
   "title": "National Library of Israel: Mordechai Hami's manuscripts and their colophons",
   "title_he": "הספרייה הלאומית: כתבי היד של מרדכי חאמי והקולופונים שלהם",
   "summary_he": "תאריכים, מקומות ושמות בני משפחה בכתבי היד יכולים לגלות איפה ומתי פעל מרדכי, ומאיפה באה המשפחה.",
   "goal": "Find and record the catalogue entries for works by Mordechai Hami, Joseph's father: an illustrated hand-written Passover Haggadah (copies reported in the Israel Museum and the Jewish Museum London), 'Megillat Purim al-Masriyin', 'Haggadat Purim' and the printed book 'Leil Shimurim'; and the illustrated Haggadah of 1929 by Bechor Hami.",
   "why": "Colophons usually give the scribe's full name, his father's name, the city and the date: evidence for where the family lived and where Joseph may have been born (Q24, Q51, Q59).",
   "contact": {
    "name": "National Library of Israel – catalogue, Ktiv manuscripts portal, 'Ask a Librarian'",
    "url": "https://www.nli.org.il/",
    "via": "Catalogue search; reference questions through the 'Ask a Librarian' form"
   },
   "steps": [
    "Search the NLI catalogue and Ktiv for מרדכי חמי, מרדכי חאמי, מרדכי המי, Mordechai Hami, Hemi or Chami, and for בכור חמי or בכור חאמי.",
    "For each item record the call number, title, date, place, the scribe's name as written (with his father's name), the colophon text and the link to the images.",
    "Ask the reference service (draft below) for colophon transcriptions or scans, and for what is known about where and when Mordechai Hami worked."
   ],
   "email": {
    "lang": "he",
    "subject": "כתבי היד של מרדכי חאמי (חמי): קולופונים ופרטים על הסופר",
    "body": "שלום רב,\n\nאנו חוקרים את תולדות משפחתנו. מרדכי חאמי (חמי, המי), בן פליקס (או יצחק), היה מעתיק ומאייר של ספרים עבריים, וכתבי יד שלו שמורים בספרייה הלאומית ובמוזיאון ישראל, ובהם הגדה של פסח מאוירת, \"מגילת פורים אל-מצריין\", \"הגדת פורים\" והספר המודפס \"ליל שימורים\".\n\nנודה לכם אם תוכלו להפנות אותנו לרשומות הקטלוג (מספרי מדף), לתעתיק או לסריקה של הקולופונים, ולכל מידע על מקום פעילותו ועל תקופתה. מעניין אותנו גם קשר אפשרי לבכור חאמי, שכתב ואייר הגדה ב-1929.\n\nבתודה,\n[שם]"
   },
   "done": "The catalogue records are listed with call numbers, and the question is sent.",
   "questions": [
    "Q59",
    "Q24"
   ],
   "people": [
    "P53",
    "P59",
    "P4"
   ],
   "sources": [
    "S21"
   ]
  },
  {
   "id": "A8",
   "priority": 2,
   "kind": "web+email",
   "status": "open",
   "title": "Holon cemetery: plot and burial record of Joseph Hemi (died 7.2.1969)",
   "title_he": "בית העלמין חולון: מיקום הקבר ורשומת הקבורה של יוסף המי",
   "summary_he": "חיפוש באתר חברה קדישא תל אביב לפי השם ותאריך הפטירה (י\"ט בשבט תשכ\"ט). אם אין תוצאה, שולחים מייל.",
   "goal": "Plot (block, area, row, plot) and burial record of Yosef Hemi, son of R. Mordechai, died 19 Shevat 5729 (7 February 1969), aged 81, buried in Holon cemetery (S15).",
   "why": "Closes Q49. The burial record may add his last address, country of birth or the informant's name.",
   "contact": {
    "name": "Chevra Kadisha Tel Aviv-Yafo (operates Holon cemetery)",
    "url": "https://www.kadisha.biz/",
    "via": "Online deceased locator ('איתור נפטרים'); contact details on the site"
   },
   "steps": [
    "BillionGraves confirms the grave (record 12436159) but shows no plot; kadisha.biz was under maintenance on 28.12.2026. Try the locator again: המי יוסף, חמי יוסף, and the date of death 7.2.1969.",
    "If it is still unavailable, or he is not found, send the email below."
   ],
   "email": {
    "lang": "he",
    "subject": "בקשת מידע על קבורה: יוסף המי, בית העלמין חולון, 1969",
    "body": "שלום רב,\n\nאנו עורכים מחקר על תולדות המשפחה ומבקשים מידע על קברו של יוסף המי (חמי), בן ר' מרדכי, שנפטר בי\"ט בשבט תשכ\"ט (7.2.1969) בגיל 81 ונקבר בבית העלמין בחולון.\n\nנודה לכם אם תוכלו למסור את מיקום הקבר (גוש, אזור, שורה ומספר) ואת תאריך הקבורה, ואם נרשמו, גם את כתובתו האחרונה, את ארץ הלידה ואת שם המודיע.\n\nבתודה,\n[שם]"
   },
   "done": "The plot is recorded, or the email is sent and the reply logged.",
   "questions": [
    "Q49"
   ],
   "people": [
    "P4"
   ],
   "sources": [
    "S15"
   ]
  },
  {
   "id": "A9",
   "priority": 2,
   "kind": "email",
   "status": "open",
   "title": "Central Zionist Archives: family-research request (Hemy and Shapira)",
   "title_he": "הארכיון הציוני: בקשת חיפוש משפחתי (המי ושפירא)",
   "summary_he": "לברר אם הכרטיסים מרומא (1951) באים מהארכיון, ולבקש תיקים של יוסף, קלמן, ברנרד, ישראל וסעדיה. חיפוש מלא עולה 200 ש\"ח, ולכן צריך אישור; מייל ראשון עם שאלה הוא בחינם.",
   "goal": "Ask the CZA Family Research unit whether it holds Jewish Agency and immigration records on the family, starting with a free preliminary question before the paid request form.",
   "why": "Could explain the Rome cards (Q29), show how and when Joseph came (Q25), and document the Shapira family's emigration from Egypt (Q5, Q40).",
   "contact": {
    "name": "Central Zionist Archives – Family Research",
    "email": "familyresearch@wzo.org.il",
    "url": "https://www.zionistarchives.org.il/en/archives-services/family-research",
    "via": "Email; request forms (Individual / Family) on the same page; processing fee NIS 200."
   },
   "steps": [
    "Send the preliminary email below (English).",
    "If they hold relevant material, tell the owner about the NIS 200 fee and, with approval, fill in the Family form."
   ],
   "email": {
    "lang": "en",
    "subject": "Family research inquiry – HEMY family (Egypt–Italy–Israel, 1949–1951) and SHAPIRA family (Egypt, 1957)",
    "body": "Dear Family Research team,\n\nWe are researching the Hemy (Hemi) family from Alexandria and Cairo and would like to know whether the CZA holds records on them before we submit the request form.\n\n1. We have copies of two Hebrew registration cards from Rome, March 1951: Ro-0717 (Semha Hemy, born 1894) and Ro-0718 (Sarina Hemy, born 15.11.1930). Do they belong to a CZA record group (for example the Jewish Agency office in Italy)? If so, are the complete files available, and is there a card for Joseph Hemy (born 3.2.1888), Semha's husband?\n2. Clement Hemy, born 23.8.1926, who arrived on the Abbazia on 30.8.1949 (immigrant certificate 47161).\n3. Bernard Shapira, born 1894 (parents Isidore and Sarah-Leah), who came from Egypt by plane on 13.1.1957, and his sons Israel (Isidore) Shapira, born in Cairo on 10.2.1931, and Saadia (Felix) Shapira, born in 1933.\n\nThank you,\n[Name]"
   },
   "approval": "The NIS 200 fee for a full search.",
   "done": "The preliminary email is sent and the reply logged.",
   "questions": [
    "Q29",
    "Q25",
    "Q40",
    "Q5"
   ],
   "people": [
    "P4",
    "P5",
    "P3",
    "P6",
    "P17",
    "P2",
    "P16"
   ],
   "sources": [
    "S5",
    "S6",
    "S3",
    "S10"
   ]
  },
  {
   "id": "A10",
   "priority": 3,
   "kind": "web",
   "status": "open",
   "title": "Israel State Archives catalogue: files on the Hemy and Shapira families",
   "title_he": "קטלוג ארכיון המדינה: תיקים על משפחות המי ושפירא",
   "summary_he": "חלק מהחיפוש כבר נעשה (בלי תוצאות ליוסף ולמשפחת שפירא). נשאר לחפש בכתיבים חאמי ו-Hami, את שמחה ואת שם הנעורים לזרה/אלעזרא, ותיקי אזרחות מתקופת המנדט.",
   "goal": "Search the Israel State Archives catalogue for files not yet covered. Already searched on 28.12.2026 with no result: Hemy, המי יוסף, חמי יוסף, and Shapira with Isidore, Felix or Bernard (the only Hemy file is Clement's, S4).",
   "why": "Could show when Joseph came (Q25), Mandate-era papers if Joseph was born in Haifa or Simha lived in Tiberias (Q24, Q54), and the Shapira family's arrival (Q5, Q39).",
   "contact": {
    "name": "Israel State Archives",
    "url": "https://catalog.archives.gov.il/",
    "via": "Catalogue search; scanning requests through the site"
   },
   "steps": [
    "Search חאמי, Hami, Chami; שמחה המי, Semha or Allegra Hemy; Lazra, Elazra, לזרה, אלעזרא (Simha's maiden name); שפירא with ישראל, סעדיה or ברנרד in Hebrew.",
    "Look especially for Mandate-period citizenship and passport files (including applications by people born in Palestine and living in Egypt) and name-change files.",
    "List file numbers and titles, and request scanning of undigitized files that fit."
   ],
   "approval": "Creating an account in the owner's name, if the site requires one.",
   "done": "The results are listed (including 'nothing found') and scanning is requested where relevant.",
   "questions": [
    "Q39",
    "Q25",
    "Q24",
    "Q5"
   ],
   "people": [
    "P4",
    "P5",
    "P2",
    "P16",
    "P17"
   ],
   "sources": [
    "S4"
   ]
  },
  {
   "id": "A11",
   "priority": 2,
   "kind": "web+email",
   "status": "open",
   "title": "Alliance Israélite Universelle archives: Tiberias school records and reports, 1895–1910",
   "title_he": "ארכיון כל ישראל חברים (אליאנס) בפריז: בית הספר בטבריה, 1895–1910",
   "summary_he": "רשימות תלמידים ומכתבים של מנהלי בית הספר בטבריה (וגם בקזבלנקה), שאולי דיווחו על הרצח ועל הבת שהתייתמה.",
   "goal": "Find out whether AIU pupil registers or school directors' letters from Tiberias (and Casablanca) for about 1895–1910 survive and mention Simha (Allegra) Elazra/Lazra (born about 1894), her parents Yaakov and Hanna, or their murder.",
   "why": "AIU school directors reported local events to Paris; a letter or a register could settle Simha's origin (Q30, Q53).",
   "contact": {
    "name": "Alliance Israélite Universelle – library and archives (Paris)",
    "url": "https://www.aiu.org/",
    "via": "Digital library: https://www.bibliotheque-numerique-aiu.org/ ; contact address on aiu.org"
   },
   "steps": [
    "Search the AIU digital library for 'Tibériade' with 'assassinat' or 'assassinés' (1895–1910), and for Elazra, Lazra, Lazrah, Hemy, Hémy and Mordoh. The Revue Israélite d'Égypte for 1912–1913 was already searched (only S16 was found).",
    "Email the AIU library and archives (draft below)."
   ],
   "email": {
    "lang": "fr",
    "subject": "Recherche généalogique – Tibériade, vers 1895–1910 : Yaakov et Hanna, assassinés, et leur fille Simha (Allegra) Elazra",
    "body": "Madame, Monsieur,\n\nNous recherchons l'origine de notre arrière-grand-mère, Simha (Allegra) ELAZRA ou LAZRA, née vers 1894 (à Casablanca selon un document de 1951 ; à Tibériade ou à Safed selon la famille), fille de Yaakov et de Hanna. Selon la tradition familiale, ses parents ont été assassinés à Tibériade et elle a été envoyée enfant en Égypte, où elle a épousé Joseph Hemy vers 1911.\n\nLes archives de l'Alliance conservent-elles, pour Tibériade (et éventuellement Casablanca), des registres d'élèves ou la correspondance des directeurs d'école des années 1895–1910 qui pourraient mentionner ce meurtre ou cette famille ? Pourriez-vous nous indiquer les fonds à consulter et les conditions de consultation ou de reproduction ?\n\nAvec nos remerciements,\n[Nom]"
   },
   "done": "The digital library is searched, the email sent and the reply logged.",
   "questions": [
    "Q30",
    "Q53",
    "Q50"
   ],
   "people": [
    "P5",
    "P19",
    "P20"
   ],
   "sources": [
    "S16"
   ]
  },
  {
   "id": "A12",
   "priority": 2,
   "kind": "email",
   "status": "open",
   "title": "Livorno: the 1881 Beirut and 1887 Cairo marriage records, and the Hami family in Italian records",
   "title_he": "ליבורנו: רישומי הנישואין מביירות (1881) ומקהיר (1887), ומשפחת חאמי ברישומים האיטלקיים",
   "summary_he": "לבקש מהגנאלוג בליבורנו (הפרטים שלו בקבוצה המשפחתית ולא באתר) ומהארכיון של הקהילה היהודית בליבורנו את המסמכים, ולשאול על לידת יוסף ב-1888 ועל הנתינות האיטלקית.",
   "goal": "(a) With the owner's approval, ask the Livorno genealogist who found the 1881 Beirut marriage of Clara Hami and Joseph Breit (parents Mordechai Hami and Sara Mizrahi; Mordechai son of Felix) and the 1887 Cairo marriage of Rachel Hami (parents Rahamim Hami and Rachel 'הוהב', spelling uncertain) for copies, exact archival references, and whether Joseph's birth (3.2.1888) or other Hami records appear in the same series. (b) Ask the historical archive of the Jewish Community of Livorno whether it holds records of the Hami family, Italian-protected Jews in Beirut, Cairo, Alexandria or Haifa.",
   "why": "These records reach two generations back (Mordechai and Felix) and may explain the family's Italian nationality and Joseph's birthplace (Q24, Q51, Q59).",
   "contact": {
    "name": "Archivio storico della Comunità ebraica di Livorno; the Livorno genealogist",
    "via": "Find the community archive's official contact online. The genealogist's contact is in the family chat, not on this site: ask the owner."
   },
   "steps": [
    "Ask the owner for the genealogist's contact and for approval to write.",
    "Write to the genealogist (adapt the draft) and to the community archive (draft below, Italian)."
   ],
   "email": {
    "lang": "it",
    "subject": "Ricerca genealogica – famiglia HAMI / HEMY (Beirut, Cairo, Alessandria, 1860–1930)",
    "body": "Gentili Signori,\n\nstiamo ricostruendo la storia della famiglia HAMI (anche Hemy o Hemi; Giuseppe Hemy in italiano), ebrei di nazionalità italiana vissuti a Beirut, al Cairo e ad Alessandria d'Egitto. Sono già noti due atti: il matrimonio di Clara Hami con Joseph Breit (Beirut, 1881; genitori Mordechai Hami e Sara Mizrahi) e quello di Rachel Hami (Cairo, 1887; genitori Rahamim Hami e Rachel).\n\nIl vostro archivio conserva altri documenti sulla famiglia, in particolare sulla nascita di Giuseppe (Joseph) Hami/Hemy, nato il 3 febbraio 1888 (forse a Haifa), figlio di Mordechai e di Sara Mizrahi, e sulla sua cittadinanza italiana?\n\nSaremmo grati di conoscere le modalità ed eventuali costi della ricerca.\n\nDistinti saluti,\n[Nome]"
   },
   "approval": "Contacting the genealogist (a private person); any fee.",
   "done": "Both messages are sent and the replies logged.",
   "questions": [
    "Q59",
    "Q24",
    "Q51"
   ],
   "people": [
    "P60",
    "P53",
    "P58",
    "P59",
    "P4"
   ],
   "sources": [
    "S21"
   ]
  },
  {
   "id": "A13",
   "priority": 2,
   "kind": "web",
   "status": "open",
   "title": "Trace the siblings who left Egypt: the US in 1949, and elsewhere",
   "title_he": "לאתר את האחים שעזבו את מצרים: ארצות הברית ב-1949, ומקומות אחרים",
   "summary_he": "מפקד האוכלוסין האמריקאי של 1950, רשימות נוסעים, מאגר הפטירות האמריקאי ומודעות אבל, עבור ז'קיטו, מארק, פליקס ואליו. גם מאגר הפטירות הצרפתי ומאגר השמות של הג'וינט.",
   "goal": "Two of Sharina's brothers reportedly went to the US in 1949 (Q58); where the others went is not known (Q45). Siblings: Jacquitto (born 3.5.1913), Marc (8.12.1914), Felix (11.2.1920), Elio (23.2.1922); also Lola Swery (14.8.1929) and her husband Jacques Swery (23.10.1919).",
   "why": "Finds the branches abroad and cousins who may hold papers and photos.",
   "steps": [
    "1950 US Census (free name search on the US National Archives' 1950 census website): Hemy, Hemi, Hami, Hemmy; men born in Egypt about 1913–1922.",
    "New York passenger lists for 1949 and US naturalization indexes (FamilySearch; ask the owner before creating an account); the Social Security Death Index (surname plus the birth dates above); obituaries (legacy.com, newspapers); Find a Grave.",
    "France: the French death index (deces.matchid.io) for Hemy or Hemi born in Egypt 1913–1929, and for Swery, Souery and Rousso (Annette is already found, S18).",
    "JDC Archives Names Index (archives.jdc.org): Hemy, Hemi, Hami, Swery, Souery in emigration and relief lists of the 1940s–1950s (only Lazra and Simha Hemi were searched there so far)."
   ],
   "approval": "Creating accounts in the owner's name.",
   "done": "Each sibling's later whereabouts are found, or the searches are logged.",
   "questions": [
    "Q58",
    "Q45"
   ],
   "people": [
    "P7",
    "P8",
    "P9",
    "P10",
    "P12",
    "P21"
   ],
   "sources": []
  },
  {
   "id": "A14",
   "priority": 2,
   "kind": "web",
   "status": "open",
   "title": "Check whether Henry Rousso (born 23.11.1954) is the French historian Henry Rousso",
   "title_he": "לבדוק אם אנרי רוסו (נולד 23.11.1954) הוא ההיסטוריון הצרפתי אנרי רוסו",
   "summary_he": "ההיסטוריון אנרי רוסו נולד בקהיר באותו תאריך, והוריו גורשו ממצרים ב-1957. אם זה הוא, הוא כנראה בנם של אנט ואלבר רוסו. זו השערה בלבד, ולא פונים אליו בלי אישור.",
   "goal": "The French historian Henry Rousso was born in Cairo on 23 November 1954 to Jewish parents born in Egypt, who were expelled in 1957; his father lost his Egyptian nationality (French Wikipedia, citing an interview in Libération, April 2016). The family list has a Henry Rousso born on the same day, possibly a son of Annette (née Hemy) and Albert Rousso, who lost his Egyptian citizenship and settled in France (Q43).",
   "why": "Would confirm Annette's children (Q43) and the family's route from Egypt to France.",
   "steps": [
    "Read the Libération interview (April 2016) and other interviews or biographies for his parents' names (Albert? Annette née Hemy?), a sister Martine (born 1963) and the family's route (Egypt, possibly Italy, then France; 1957–1961).",
    "Report what fits and what conflicts, with citations."
   ],
   "approval": "Any contact with him or his family.",
   "done": "The evidence for and against is reported.",
   "questions": [
    "Q43",
    "Q52"
   ],
   "people": [
    "P35",
    "P36",
    "P11",
    "P22"
   ],
   "sources": [
    "S18"
   ]
  },
  {
   "id": "A15",
   "priority": 2,
   "kind": "email",
   "status": "open",
   "title": "Cairo records: ask the Historical Society of Jews from Egypt (HSJE)",
   "title_he": "רישומים מקהיר: פנייה לאגודה ההיסטורית של יהודי מצרים (HSJE)",
   "summary_he": "עזר חאמי (חלפן כספים בקהיר) ומשפחתו, נישואי רחל חאמי ב-1887, ומשפחת שפירא בקהיר (ברנרד, ישראל, סעדיה).",
   "goal": "Ask HSJE how to search the Cairo Jewish community's registers and the Bassatine cemetery records for the Hami/Hemy and Shapira families, or whom to ask.",
   "why": "Israel and Saadia Shapira were born in Cairo, and Azar Hami's branch lived there; their records would name parents and grandparents (Q5, Q40, Q57, Q36).",
   "contact": {
    "name": "Historical Society of Jews from Egypt (HSJE)",
    "email": "info@hsje.org",
    "url": "https://www.hsje.org/",
    "via": "Email address published on hsje.org"
   },
   "steps": [
    "Send the draft below (English).",
    "Follow any referral (the Cairo community, Bassatine cemetery projects, the Drop of Milk foundation) with a similar short email."
   ],
   "email": {
    "lang": "en",
    "subject": "Genealogy inquiry – HAMI/HEMY and SHAPIRA families, Cairo (1880s–1950s)",
    "body": "Dear HSJE team,\n\nWe are researching two Cairo Jewish families and would be grateful for any guidance on community registers, Bassatine cemetery records, or people who may remember them:\n\n1. HAMI / HEMY: Azar (Elazar) Hami, a money changer and land dealer in Cairo, his wife Masouda (died 1975) and their children; the marriage of Rachel Hami in Cairo in 1887; and Marc Hemy and Felix Hemy, listed in Cairo in the 1941 Egyptian Directory. Azar's brother Joseph Hemy (1888–1969) lived in Alexandria and Cairo; their father, Mordechai Hami, was a copyist and illustrator of Hebrew manuscripts.\n2. SHAPIRA (Chapira): Bernard Shapira (born 1894; parents Isidore and Sarah-Leah), his wife Sharina, and their sons Isidore (Israel), born in Cairo on 10 February 1931, and Felix (Saadia), born in 1933.\n\nIs there a way to search the Cairo community's birth and marriage registers, or a person or association you would recommend?\n\nThank you,\n[Name]"
   },
   "done": "The email is sent and the reply logged.",
   "questions": [
    "Q5",
    "Q40",
    "Q57",
    "Q36"
   ],
   "people": [
    "P62",
    "P63",
    "P17",
    "P18",
    "P2",
    "P16",
    "P8",
    "P9"
   ],
   "sources": [
    "S8",
    "S10"
   ]
  },
  {
   "id": "A16",
   "priority": 2,
   "kind": "web",
   "status": "open",
   "title": "French-language press of Egypt, 1910s–1950s: Hemy family notices",
   "title_he": "העיתונות בצרפתית במצרים, שנות ה-10 עד שנות ה-50: מודעות על משפחת המי",
   "summary_he": "מודעות לידה, נישואין ופטירה, וגם בדיקה אם פליקס המי מה-Egyptian Gazette הוא בנו של יוסף. גאליקה וארכיון העיתונות של הספרייה הלאומית חסומים מהמחשב שלנו.",
   "goal": "Search digitized French-language Jewish and general papers of Egypt for notices about the family: births, marriages (the children married about 1935–1955), deaths and bar mitzvahs.",
   "why": "Notices name parents, spouses and addresses; they could date the events of 1912 (Q50, Q55) and identify the Felix Hemy of 1941 (Q36).",
   "steps": [
    "The French-language Jewish papers of Egypt in the National Library of Israel's Historical Jewish Press were searched for Hemy (1910–1959) on 28.12.2026 with nothing relevant. Search them for the other names: Hami, Mordoh (with Joseph), Elazra/Lazra, Rousso, Swery/Souery, Shapira/Chapira; and search Gallica (French-language papers of Egypt, where digitized) and the AIU digital library (Revue Israélite d'Égypte after 1913) for all of them, including Hemy.",
    "The Egyptian Gazette: Felix Hemy was its financial editor in 1941. Find his bylines or mentions to tell whether he is Joseph's son (then 21) or an older relative.",
    "Save page images with full citations."
   ],
   "done": "Notices are found and cited, or the searches are logged.",
   "questions": [
    "Q38",
    "Q36",
    "Q50",
    "Q55"
   ],
   "people": [
    "P4",
    "P5",
    "P8",
    "P9",
    "P55"
   ],
   "sources": [
    "S8",
    "S16"
   ]
  },
  {
   "id": "A17",
   "priority": 3,
   "kind": "email",
   "status": "open",
   "title": "Israel Museum and Jewish Museum London: the Haggadah by Mordechai Hami",
   "title_he": "מוזיאון ישראל והמוזיאון היהודי בלונדון: ההגדה של מרדכי חאמי",
   "summary_he": "לבקש את פרטי הקטלוג (תאריך ומקום), תעתיק של הקולופון, מקור הפריט ותמונה לשימוש משפחתי.",
   "goal": "Get each museum's catalogue record for its copy of the illustrated Haggadah by Mordechai Hami: object number, date, place, colophon or inscriptions, provenance, and a reference image.",
   "why": "Dates and places Mordechai's work (Q59); the provenance may lead to relatives who owned it.",
   "contact": {
    "name": "Israel Museum, Jerusalem; Jewish Museum London",
    "url": "https://www.imj.org.il/",
    "via": "Search each museum's online collection first; then use the collections or curatorial inquiry address on the official sites (imj.org.il; jewishmuseum.org.uk)."
   },
   "steps": [
    "Look for the objects in the online collections (Hami, Hemi, Haggadah, Egypt).",
    "Send the draft below to each museum."
   ],
   "email": {
    "lang": "en",
    "subject": "Inquiry about an illustrated Haggadah by Mordechai Hami",
    "body": "Dear Sir or Madam,\n\nWe are researching the life of Mordechai Hami, a copyist and illustrator of Hebrew manuscripts, probably active in Egypt in the late nineteenth century, who was our great-great-grandfather. We understand that your collection holds an illustrated hand-written Passover Haggadah by him.\n\nCould you share the catalogue record (object number, date, place), any transcription of its colophon or inscriptions, its provenance and, if possible, a reference image for private family research?\n\nThank you,\n[Name]"
   },
   "done": "Both museums are contacted and the replies logged.",
   "questions": [
    "Q59"
   ],
   "people": [
    "P53"
   ],
   "sources": [
    "S21"
   ]
  },
  {
   "id": "A18",
   "priority": 3,
   "kind": "web",
   "status": "open",
   "title": "Antenati: Italian civil records of the Hami/Hemy family",
   "title_he": "אנטנטי: רישומים אזרחיים איטלקיים של משפחת חאמי/המי",
   "summary_he": "אם המשפחה הייתה נתינה איטלקית, ייתכן שלידות ונישואין שנרשמו בקונסוליות של איטליה הועתקו לרישומים בליבורנו. האתר חסום מהמחשב שלנו.",
   "goal": "Check the Italian state archives portal for civil records of the family, especially Livorno registers that may include acts registered at Italian consulates abroad (Beirut, Cairo, Alexandria), 1881–1930.",
   "why": "Could document Joseph's birth (1888), his parents and the family's Italian nationality (Q24, Q51).",
   "contact": {
    "name": "Portale Antenati (Italian state archives)",
    "url": "https://antenati.cultura.gov.it/",
    "via": "Name search ('Cerca i nomi') and browsable registers"
   },
   "steps": [
    "Name search for Hami, Hemy, Hemi, Chami and Kami, and for Giuseppe with Mordechai or Mordocai.",
    "If the Livorno civil registers for 1888 are online, check the annual birth index and the registers of acts recorded abroad (parte II, serie B) for Giuseppe Hami/Hemy, born 3.2.1888, father Mordechai; also the Hami marriages of 1881 (Beirut) and 1887 (Cairo)."
   ],
   "done": "Records are found, or the searches are logged.",
   "questions": [
    "Q24",
    "Q51"
   ],
   "people": [
    "P4",
    "P53"
   ],
   "sources": []
  },
  {
   "id": "A19",
   "priority": 3,
   "kind": "email",
   "status": "open",
   "title": "Kibbutz Ein Gev archive: Clement (Clem) Hemi",
   "title_he": "ארכיון קיבוץ עין גב: קלמן (קלם) המי",
   "summary_he": "קלמן עבד בסלילת הכביש לעין גב ובדיג בקיבוץ. לשאול את ארכיון הקיבוץ אם יש עליו רישומים או תמונות.",
   "goal": "Ask the Ein Gev archive for records or photos of Clement (Clem) Hemi, born in Egypt in 1926, who came to Israel in August 1949, worked on the road to Ein Gev and in the kibbutz fishery, and served in combat engineering.",
   "why": "Fills in Clement's life in Israel; documents and photos of this branch are rare.",
   "contact": {
    "name": "Kibbutz Ein Gev archive",
    "via": "Find the archive's contact on the kibbutz website, or through Yad Tabenkin (the archive of the kibbutz movement)."
   },
   "steps": [
    "Find the archive's contact.",
    "Send the draft below (Hebrew)."
   ],
   "email": {
    "lang": "he",
    "subject": "מידע על קלמן (קלם) המי, עין גב, שנות ה-50",
    "body": "שלום רב,\n\nאנו חוקרים את תולדות משפחתנו. קלמן (קלם) המי, יליד מצרים (1926), עלה ארצה באוגוסט 1949, עבד בסלילת הכביש לעין גב ובדיג בקיבוץ ושירת בהנדסה קרבית. אשתו הייתה סילביה.\n\nהאם יש בארכיון הקיבוץ רישומים, תמונות או אזכורים שלו, למשל ברשימות חברים או עובדים או בעלוני הקיבוץ? נשמח לכל מידע.\n\nבתודה,\n[שם]"
   },
   "done": "The email is sent and the reply logged.",
   "questions": [],
   "people": [
    "P6",
    "P23"
   ],
   "sources": [
    "S3",
    "S4"
   ]
  },
  {
   "id": "A20",
   "priority": 3,
   "kind": "web",
   "status": "open",
   "title": "Date the Josephine Baker gala-dress story",
   "title_he": "לתארך את הסיפור על שמלת הנשף של ז'וזפין בייקר",
   "summary_he": "מתי הופיעה ז'וזפין בייקר באלכסנדריה ובקהיר, ואילו בתי אופנה עבדו בשבילה שם.",
   "goal": "Find when Josephine Baker performed in Egypt (Alexandria, Cairo) and which local couture houses or dressmakers worked for her, to date the family story that Simha sewed a pearl-and-sequin gala dress for her (story T11).",
   "why": "Gives a date and perhaps a workplace for Simha's work as a seamstress.",
   "steps": [
    "Check biographies and the press of Egypt (The Egyptian Gazette, French-language dailies) for her performances in Egypt and for couture houses named in connection with her.",
    "Report dates and names with citations."
   ],
   "done": "The dates of her visits are found.",
   "questions": [],
   "people": [
    "P5"
   ],
   "sources": [
    "S21"
   ]
  },
  {
   "id": "A21",
   "priority": 3,
   "kind": "web",
   "status": "open",
   "title": "Online family trees and record sites (MyHeritage, Geni, Ancestry, FamilySearch)",
   "title_he": "עצים משפחתיים ומאגרי רשומות ברשת (MyHeritage, Geni, Ancestry, FamilySearch)",
   "summary_he": "עצים קיימים של קרובים יכולים לחסוך הרבה עבודה. מדווחים על מנהלי העצים, אבל לא פונים אליהם בלי אישור.",
   "goal": "Find existing trees and indexed records for: Hemy/Hemi/Hami/Chami (Alexandria, Cairo, Beirut, Haifa); Mordechai Hami and Sara Mizrahi; Clara Hami and Joseph Breit; Albert and Annette Rousso; Jacques and Lola Swery; Joseph and Fortuna Aburabia; Bernard and Sharina Shapira (Cairo); Simha Elazra/Lazra.",
   "why": "Relatives may already have documents, photos or traditions (Q41, Q44, Q46, Q57, Q58).",
   "steps": [
    "Search each site with all spellings; note matching trees, their managers and their sources.",
    "Copy only facts that have sources; mark the rest as family or guess."
   ],
   "approval": "Messaging tree managers or relatives.",
   "done": "Matching trees and their managers are listed.",
   "questions": [
    "Q41",
    "Q44",
    "Q46",
    "Q57",
    "Q58"
   ],
   "people": [
    "P4",
    "P53",
    "P60",
    "P11",
    "P12",
    "P56",
    "P17"
   ],
   "sources": []
  },
  {
   "id": "A22",
   "priority": 3,
   "kind": "web",
   "status": "open",
   "title": "Beirut: Clara Hami and Joseph Breit (married 1881)",
   "title_he": "ביירות: קלרה חאמי ויוסף בריט (נישאו ב-1881)",
   "summary_he": "לחפש את משפחת בריט בביירות ובמצרים ואת הצאצאים של קלרה. רישומים שלהם עשויים לגלות מאיפה בא מרדכי.",
   "goal": "Trace Clara Hami (born 1864, daughter of Mordechai Hami and Sara Mizrahi), her husband Joseph Breit (married in Beirut, 1881) and their descendants: Beirut Jewish cemetery lists, Lebanese Jewish community resources, and later records in Egypt or Palestine. Spellings: Breit, Brait, Bright, בריט.",
   "why": "Clara's records may name Mordechai's origin and the family's moves between Beirut, Egypt and Haifa (Q24, Q59).",
   "steps": [
    "Search Lebanese Jewish genealogy resources and cemetery lists, and Egyptian and Israeli records, for Breit with Hami or Clara.",
    "Report findings with citations."
   ],
   "done": "Findings, or empty searches, are logged.",
   "questions": [
    "Q59",
    "Q24"
   ],
   "people": [
    "P60",
    "P53",
    "P58"
   ],
   "sources": []
  },
  {
   "id": "A23",
   "priority": 2,
   "kind": "web",
   "status": "open",
   "title": "Marc Hemy in Israel: work at Maariv, death and grave",
   "title_he": "מארק המי בישראל: עבודה במעריב, פטירה וקבר",
   "summary_he": "ב-1969 פרסם מעריב מודעת תנחומים למארק על מות אביו יוסף, בחתימת העיתון עצמו, כך שמארק כנראה עבד שם. לחפש מתי עלה, איפה עבד, ומתי ואיפה נפטר ונקבר.",
   "goal": "Marc Hemy, born 8.12.1914, Joseph's son, was in Israel in February 1969: Maariv published a condolence notice to him and his family on his father's death (S24). The notice is signed by the newspaper itself, which usually means the bereaved worked there; in 1941 he worked at a printing works in Cairo (S8). Find when he came to Israel, where he worked, and when and where he died and is buried.",
   "why": "He is the first of Sharina's brothers known to have lived in Israel (Q45); his grave would give his Hebrew name and his father's name, and his records may name the siblings abroad (Q58).",
   "steps": [
    "Israeli grave indexes (burial-society locators, BillionGraves): מרק, מארק, מרקו or מרדכי with המי or חמי, born about 1914.",
    "National Library of Israel Historical Jewish Press: מרק המי, מארק המי, מרקו המי in Maariv and other papers, 1950–2000 (staff news, family notices, his own death notice).",
    "Note his wives Vicky and Fanny and his daughters Andrée and Rosi only as identifiers; do not contact living relatives without the owner's approval."
   ],
   "approval": "Contacting living relatives.",
   "done": "His death and burial are found, or the searches are logged.",
   "questions": [
    "Q45",
    "Q58"
   ],
   "people": [
    "P8",
    "P4",
    "P13",
    "P15",
    "P24",
    "P25"
   ],
   "sources": [
    "S24",
    "S8"
   ]
  }
 ]
};
