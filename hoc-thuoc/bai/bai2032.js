// 🎤 TOEIC Nói – Viết · 🎤 Nói Q8–10 · Trả lời theo thông tin (đặc tả 023, v226): đề + bài mẫu tự soạn, không chép đề ETS
const BAI2032 = {
 "meta": {
  "de": "🎤 Nói Q8–10 · Trả lời theo thông tin",
  "dang": "💬 Hỏi – đáp",
  "t": "Trả lời theo thông tin: lịch tour bảo tàng",
  "sub": "Đề Q8–10: đọc bảng thông tin 45 giây, rồi nghe 3 câu hỏi qua điện thoại và trả lời dựa vào bảng. Q8, Q9 có 15 giây, Q10 có 30 giây và cần tóm tắt từ hai mục trở lên. Chạm một câu để nghe và xem dịch.",
  "who": {
   "A": [
    "Khách gọi",
    "Nữ"
   ],
   "B": [
    "Nhân viên bảo tàng",
    "Nam"
   ]
  },
  "nv": {
   "chu": "nv-tt",
   "de": {
    "info": {
     "t": "Harbor City Museum · Saturday Tours",
     "r": [
      [
       "10:00 a.m.",
       "Ancient Art · Mr. Lee · $8"
      ],
      [
       "11:30 a.m.",
       "Modern Painting · Ms. Novak · $8"
      ],
      [
       "1:00 p.m.",
       "Family Tour (ages 6–12) · Mr. Lee · Free"
      ],
      [
       "2:30 p.m.",
       "Behind the Scenes · Ms. Novak · $15"
      ],
      [
       "Meeting point",
       "Main entrance (all tours)"
      ]
     ]
    },
    "items": [
     {
      "q": "What time does the Modern Painting tour start?"
     },
     {
      "q": "How much is the Behind the Scenes tour, and where does it begin?"
     },
     {
      "q": "I am visiting with my two children, aged eight and ten. Which tour would you recommend?"
     }
    ]
   },
   "tl": {
    "items": [
     {
      "info": {
       "t": "Riverside Cooking School · Evening Classes",
       "r": [
        [
         "Monday 6:30 p.m.",
         "Italian Pasta · Chef Rossi · $40"
        ],
        [
         "Wednesday 7:00 p.m.",
         "Bread Baking · Chef Dunn · $35"
        ],
        [
         "Thursday 6:00 p.m.",
         "Healthy Salads · Chef Park · $30"
        ],
        [
         "Saturday 10:00 a.m.",
         "Family Pizza Class (ages 8+) · Chef Rossi · $25"
        ],
        [
         "Location",
         "Second floor, Riverside Mall"
        ]
       ]
      },
      "q": "Hi, who teaches the bread baking class, and what time does it start?",
      "kw": [
       [
        "chef dunn",
        "dunn"
       ],
       [
        "seven",
        "7:00",
        "evening"
       ],
       [
        "wednesday",
        "bread"
       ]
      ],
      "mau": "Chef Dunn teaches the bread baking class. It is on Wednesday, and it starts at seven o'clock in the evening."
     },
     {
      "q": "How much is the healthy salads class, and where is the school?",
      "kw": [
       [
        "thirty",
        "30"
       ],
       [
        "second floor",
        "mall",
        "riverside"
       ],
       [
        "thursday",
        "salads",
        "six"
       ]
      ],
      "mau": "The healthy salads class costs thirty dollars, and it is on Thursday at six o'clock in the evening. The school is on the second floor of Riverside Mall."
     },
     {
      "q": "I would like to cook with my daughter, who is nine. What classes would you suggest?",
      "kw": [
       [
        "family",
        "pizza"
       ],
       [
        "saturday",
        "ten",
        "morning"
       ],
       [
        "twenty-five",
        "25",
        "eight"
       ],
       [
        "rossi",
        "chef"
       ]
      ],
      "mau": "I would suggest the Family Pizza Class, because it is for children aged eight and older. It is on Saturday at ten o'clock in the morning and costs twenty-five dollars. Chef Rossi teaches it. If you want a different class, Healthy Salads is on Thursday at six p.m. and costs thirty dollars. Either way, all classes are on the second floor of Riverside Mall."
     }
    ]
   }
  },
  "p2": [
   {
    "q": "What time does the Modern Painting tour start?",
    "o": [
     "At eleven thirty.",
     "It costs eight dollars.",
     "Mr. Lee is the guide."
    ],
    "a": 0
   },
   {
    "q": "How much is the Ancient Art tour?",
    "o": [
     "It starts at ten.",
     "Eight dollars.",
     "Ms. Novak leads it."
    ],
    "a": 1
   },
   {
    "q": "Where do the tours begin?",
    "o": [
     "Mr. Lee leads the first one.",
     "It is fifteen dollars.",
     "At the main entrance."
    ],
    "a": 2
   },
   {
    "q": "Who is the guide for the Family Tour?",
    "o": [
     "Mr. Lee is the guide.",
     "At one o'clock.",
     "It is free."
    ],
    "a": 0
   },
   {
    "q": "Which tour is for children?",
    "o": [
     "The Ancient Art tour costs eight dollars.",
     "The Family Tour, at one o'clock.",
     "The tours begin at the entrance."
    ],
    "a": 1
   },
   {
    "q": "Is the Family Tour free?",
    "o": [
     "At ten o'clock.",
     "Ms. Novak leads it.",
     "Yes, it is free."
    ],
    "a": 2
   }
  ]
 },
 "L": [
  [
   "A",
   "Hello, I would like to join a tour on Saturday.",
   "Xin chào, tôi muốn tham gia một tour vào thứ Bảy.",
   ""
  ],
  [
   "A",
   "What time does the Modern Painting tour start?",
   "Tour Hội họa Hiện đại bắt đầu lúc mấy giờ?",
   ""
  ],
  [
   "B",
   "The Modern Painting tour starts at eleven thirty, and the guide is Ms. Novak.",
   "Tour Hội họa Hiện đại bắt đầu lúc mười một giờ ba mươi, và hướng dẫn viên là bà Novak.",
   ""
  ],
  [
   "B",
   "It costs eight dollars, and it is one of four tours on Saturday.",
   "Giá tám đô la, và đây là một trong bốn tour vào thứ Bảy.",
   ""
  ],
  [
   "A",
   "How much is the Behind the Scenes tour, and where does it begin?",
   "Tour Hậu trường giá bao nhiêu, và bắt đầu ở đâu?",
   ""
  ],
  [
   "B",
   "The Behind the Scenes tour costs fifteen dollars, and all tours begin at the main entrance.",
   "Tour Hậu trường giá mười lăm đô la, và mọi tour đều bắt đầu ở lối vào chính.",
   ""
  ],
  [
   "B",
   "It starts at two thirty in the afternoon, and Ms. Novak is the guide.",
   "Tour bắt đầu lúc hai giờ ba mươi chiều, và bà Novak là hướng dẫn viên.",
   ""
  ],
  [
   "A",
   "I am visiting with my two children, aged eight and ten.",
   "Tôi đi cùng hai đứa con, tám tuổi và mười tuổi.",
   ""
  ],
  [
   "A",
   "Which tour would you recommend?",
   "Bạn khuyên tôi nên chọn tour nào?",
   ""
  ],
  [
   "B",
   "I would recommend the Family Tour at one o'clock, because it is made for children aged six to twelve.",
   "Tôi sẽ giới thiệu Tour Gia đình lúc một giờ, vì nó dành cho trẻ em từ sáu đến mười hai tuổi.",
   ""
  ],
  [
   "B",
   "It is free, and Mr. Lee is the guide.",
   "Tour miễn phí, và hướng dẫn viên là ông Lee.",
   ""
  ],
  [
   "B",
   "If you want a different experience, the Behind the Scenes tour starts at two thirty, but it costs fifteen dollars.",
   "Nếu bạn muốn một trải nghiệm khác, Tour Hậu trường bắt đầu lúc hai giờ ba mươi, nhưng giá mười lăm đô la.",
   ""
  ],
  [
   "B",
   "Whichever tour you choose, please remember that all tours begin at the main entrance.",
   "Dù chọn tour nào, xin nhớ rằng mọi tour đều bắt đầu ở lối vào chính.",
   ""
  ]
 ],
 "IPA": [
  [
   "həˈloʊ",
   "aɪ",
   "wʊd",
   "laɪk",
   "tə",
   "dʒɔɪn",
   "ə",
   "tʊr",
   "ɑːn",
   "ˈsætərdeɪ"
  ],
  [
   "wʌt",
   "taɪm",
   "dəz",
   "ðə",
   "ˈmɑːdərn",
   "ˈpeɪntɪŋ",
   "tʊr",
   "stɑːrt"
  ],
  [
   "ðə",
   "ˈmɑːdərn",
   "ˈpeɪntɪŋ",
   "tʊr",
   "stɑːrts",
   "ət",
   "ɪˈlevən",
   "ˈθɝːti",
   "ənd",
   "ðə",
   "ɡaɪd",
   "ɪz",
   "ˈmɪz",
   "ˈnoʊvɑːk"
  ],
  [
   "ɪt",
   "kɔːsts",
   "eɪt",
   "ˈdɑːlərz",
   "ənd",
   "ɪt",
   "ɪz",
   "wʌn",
   "əv",
   "fɔːr",
   "tʊrz",
   "ɑːn",
   "ˈsætərdeɪ"
  ],
  [
   "haʊ",
   "mʌtʃ",
   "ɪz",
   "ðə",
   "bɪˈhaɪnd",
   "ðə",
   "siːnz",
   "tʊr",
   "ənd",
   "wer",
   "dəz",
   "ɪt",
   "bɪˈɡɪn"
  ],
  [
   "ðə",
   "bɪˈhaɪnd",
   "ðə",
   "siːnz",
   "tʊr",
   "kɑːsts",
   "fɪfˈtiːn",
   "ˈdɑːlərz",
   "ənd",
   "ɔːl",
   "tʊrz",
   "bɪˈɡɪn",
   "ət",
   "ðə",
   "meɪn",
   "ˈentrəns"
  ],
  [
   "ɪt",
   "stɑːrts",
   "æt",
   "tuː",
   "ˈθɝːti",
   "ɪn",
   "ðə",
   "ˌæftərˈnuːn",
   "ənd",
   "mɪz",
   "ˈnoʊvæk",
   "ɪz",
   "ðə",
   "ɡaɪd"
  ],
  [
   "aɪ",
   "æm",
   "ˈvɪzɪtɪŋ",
   "wɪð",
   "maɪ",
   "tuː",
   "ˈtʃɪldrən",
   "eɪdʒd",
   "eɪt",
   "ənd",
   "ten"
  ],
  [
   "wɪtʃ",
   "tʊr",
   "wʊd",
   "juː",
   "ˌrekəˈmend"
  ],
  [
   "aɪ",
   "wʊd",
   "ˌrekəˈmend",
   "ðə",
   "ˈfæməli",
   "tʊr",
   "ət",
   "wʌn",
   "əˈklɑːk",
   "bɪˈkɔːz",
   "ɪt",
   "ɪz",
   "meɪd",
   "fər",
   "ˈtʃɪldrən",
   "eɪdʒd",
   "sɪks",
   "tə",
   "twelv"
  ],
  [
   "ɪt",
   "ɪz",
   "friː",
   "ənd",
   "ˈmɪstər",
   "liː",
   "ɪz",
   "ðə",
   "ɡaɪd"
  ],
  [
   "ɪf",
   "juː",
   "wɑːnt",
   "ə",
   "ˈdɪfərənt",
   "ɪkˈspɪriəns",
   "ðə",
   "bɪˈhaɪnd",
   "ðə",
   "siːnz",
   "tʊr",
   "stɑːrts",
   "ət",
   "tuː",
   "ˈθɝːti",
   "bʌt",
   "ɪt",
   "kɑːsts",
   "fɪfˈtiːn",
   "ˈdɑːlərz"
  ],
  [
   "wɪˈtʃevər",
   "tʊr",
   "juː",
   "tʃuːz",
   "pliːz",
   "rɪˈmembər",
   "ðæt",
   "ɔːl",
   "tʊrz",
   "bɪˈɡɪn",
   "æt",
   "ðə",
   "meɪn",
   "ˈentrəns"
  ]
 ],
 "STR": [
  [
   0,
   3,
   5,
   7,
   9
  ],
  [
   1,
   4,
   5,
   6,
   7
  ],
  [
   1,
   2,
   3,
   4,
   6,
   7,
   10,
   13
  ],
  [
   1,
   3,
   7,
   9,
   10,
   12
  ],
  [
   1,
   4,
   6,
   7,
   9,
   12
  ],
  [
   1,
   3,
   4,
   5,
   6,
   7,
   10,
   11,
   14,
   15
  ],
  [
   1,
   3,
   4,
   7,
   9,
   10,
   13
  ],
  [
   2,
   5,
   6,
   7,
   8,
   10
  ],
  [
   0,
   1,
   4
  ],
  [
   2,
   4,
   5,
   7,
   8,
   9,
   12,
   14,
   15,
   16,
   18
  ],
  [
   2,
   4,
   5,
   8
  ],
  [
   2,
   4,
   5,
   7,
   9,
   10,
   11,
   13,
   14,
   17,
   18,
   19
  ],
  [
   0,
   3,
   5,
   8,
   9,
   13
  ]
 ],
 "LK": [
  [],
  [],
  [
   [
    4,
    "starts‿at",
    "starts at: /s/ nối sang /ə/"
   ],
   [
    10,
    "guide‿is",
    "guide is: /d/ nối sang /ɪ/"
   ]
  ],
  [
   [
    5,
    "it‿is",
    "it is: /t/ nối sang /ɪ/"
   ],
   [
    7,
    "one‿of",
    "one of: /n/ nối sang /ə/"
   ],
   [
    10,
    "tours‿on",
    "tours on: /z/ nối sang /ɑː/"
   ]
  ],
  [
   [
    7,
    "tour‿and",
    "tour and: /r/ nối sang /ə/"
   ],
   [
    10,
    "does‿it",
    "does it: /z/ nối sang /ɪ/"
   ]
  ],
  [
   [
    11,
    "begin‿at",
    "begin at: /n/ nối sang /ə/"
   ]
  ],
  [
   [
    10,
    "Novak‿is",
    "Novak is: /k/ nối sang /ɪ/"
   ]
  ],
  [
   [
    8,
    "eight‿and",
    "eight and: /t/ nối sang /ə/"
   ]
  ],
  [],
  [
   [
    10,
    "it‿is",
    "it is: /t/ nối sang /ɪ/"
   ]
  ],
  [
   [
    0,
    "It‿is",
    "It is: /t/ nối sang /ɪ/"
   ]
  ],
  [
   [
    11,
    "starts‿at",
    "starts at: /s/ nối sang /ə/"
   ]
  ],
  [
   [
    6,
    "that‿all",
    "that all: /t/ nối sang /ɔː/"
   ]
  ]
 ],
 "INT": [
  [
   [
    9,
    "↘"
   ]
  ],
  [
   [
    7,
    "↘"
   ]
  ],
  [
   [
    7,
    "↗"
   ],
   [
    13,
    "↘"
   ]
  ],
  [
   [
    3,
    "↗"
   ],
   [
    12,
    "↘"
   ]
  ],
  [
   [
    7,
    "↗"
   ],
   [
    12,
    "↘"
   ]
  ],
  [
   [
    7,
    "↗"
   ],
   [
    15,
    "↘"
   ]
  ],
  [
   [
    7,
    "↗"
   ],
   [
    13,
    "↘"
   ]
  ],
  [
   [
    6,
    "↗"
   ],
   [
    10,
    "↘"
   ]
  ],
  [
   [
    4,
    "↘"
   ]
  ],
  [
   [
    8,
    "↗"
   ],
   [
    18,
    "↘"
   ]
  ],
  [
   [
    2,
    "↗"
   ],
   [
    8,
    "↘"
   ]
  ],
  [
   [
    5,
    "↗"
   ],
   [
    14,
    "↗"
   ],
   [
    19,
    "↘"
   ]
  ],
  [
   [
    3,
    "↗"
   ],
   [
    13,
    "↘"
   ]
  ]
 ],
 "PAU": [
  [],
  [],
  [
   7
  ],
  [
   3
  ],
  [
   7
  ],
  [
   7
  ],
  [
   7
  ],
  [
   6
  ],
  [],
  [
   8
  ],
  [
   2
  ],
  [
   5,
   14
  ],
  [
   3
  ]
 ],
 "EL": [
  [],
  [],
  [
   [
    8,
    "ən(d)",
    "and the: /d/ gần như mất trước /ð/"
   ]
  ],
  [],
  [
   [
    8,
    "ən(d)",
    "and where: /d/ gần như mất trước /w/"
   ]
  ],
  [],
  [],
  [
   [
    9,
    "ən(d)",
    "and ten: /d/ gần như mất trước /t/"
   ]
  ],
  [],
  [],
  [
   [
    3,
    "ən(d)",
    "and Mr.: /d/ gần như mất trước /m/"
   ]
  ],
  [],
  []
 ],
 "VNK": [
  [
   "Xin chào,",
   "tôi muốn tham gia",
   "một tour vào thứ Bảy."
  ],
  [
   "Tour Hội họa Hiện đại",
   "bắt đầu",
   "lúc mấy giờ?"
  ],
  [
   "Tour Hội họa Hiện đại",
   "bắt đầu lúc mười một giờ ba mươi,",
   "và hướng dẫn viên",
   "là bà Novak."
  ],
  [
   "Giá tám đô la,",
   "và đây là một trong",
   "bốn tour",
   "vào thứ Bảy."
  ],
  [
   "Tour Hậu trường",
   "giá bao nhiêu,",
   "và bắt đầu ở đâu?"
  ],
  [
   "Tour Hậu trường",
   "giá mười lăm đô la,",
   "và mọi tour",
   "đều bắt đầu",
   "ở lối vào chính."
  ],
  [
   "Tour bắt đầu",
   "lúc hai giờ ba mươi chiều,",
   "và bà Novak",
   "là hướng dẫn viên."
  ],
  [
   "Tôi đi cùng",
   "hai đứa con,",
   "tám tuổi",
   "và mười tuổi."
  ],
  [
   "Bạn khuyên",
   "tôi nên chọn",
   "tour nào?"
  ],
  [
   "Tôi sẽ giới thiệu",
   "Tour Gia đình",
   "lúc một giờ,",
   "vì nó dành cho trẻ em",
   "từ sáu đến mười hai tuổi."
  ],
  [
   "Tour miễn phí,",
   "và hướng dẫn viên",
   "là ông Lee."
  ],
  [
   "Nếu bạn muốn",
   "một trải nghiệm khác,",
   "Tour Hậu trường",
   "bắt đầu lúc hai giờ ba mươi,",
   "nhưng giá mười lăm đô la."
  ],
  [
   "Dù chọn tour nào,",
   "xin nhớ rằng",
   "mọi tour đều bắt đầu",
   "ở lối vào chính."
  ]
 ],
 "VNY": [
  [
   [
    "tôi muốn",
    "muốn tham gia"
   ],
   [
    "tham gia",
    "tham dự"
   ],
   [
    "thứ Bảy"
   ]
  ],
  [
   [
    "hội họa hiện đại",
    "hội họa"
   ],
   [
    "bắt đầu"
   ],
   [
    "mấy giờ",
    "lúc mấy giờ"
   ]
  ],
  [
   [
    "hội họa hiện đại",
    "hội họa"
   ],
   [
    "mười một giờ ba mươi",
    "11 giờ 30",
    "mười một rưỡi"
   ],
   [
    "hướng dẫn viên",
    "người dẫn tour"
   ],
   [
    "bà Novak",
    "Novak"
   ]
  ],
  [
   [
    "tám đô",
    "8 đô la"
   ],
   [
    "một trong"
   ],
   [
    "bốn tour",
    "bốn"
   ],
   [
    "thứ bảy"
   ]
  ],
  [
   [
    "hậu trường"
   ],
   [
    "giá bao nhiêu",
    "bao nhiêu tiền"
   ],
   [
    "bắt đầu ở đâu",
    "ở đâu"
   ]
  ],
  [
   [
    "hậu trường"
   ],
   [
    "mười lăm đô la",
    "15 đô"
   ],
   [
    "mọi tour",
    "tất cả tour"
   ],
   [
    "lối vào chính",
    "cổng chính"
   ]
  ],
  [
   [
    "bắt đầu"
   ],
   [
    "hai giờ ba mươi",
    "2:30",
    "hai rưỡi"
   ],
   [
    "Novak"
   ],
   [
    "hướng dẫn viên"
   ]
  ],
  [
   [
    "đi cùng",
    "đi với"
   ],
   [
    "hai đứa con",
    "hai con",
    "hai bé"
   ],
   [
    "tám tuổi",
    "8 tuổi"
   ],
   [
    "mười tuổi",
    "10 tuổi"
   ]
  ],
  [
   [
    "khuyên"
   ],
   [
    "nên chọn",
    "chọn"
   ]
  ],
  [
   [
    "giới thiệu",
    "đề xuất",
    "khuyên"
   ],
   [
    "tour gia đình",
    "gia đình"
   ],
   [
    "một giờ",
    "1 giờ"
   ],
   [
    "dành cho trẻ em",
    "trẻ em"
   ],
   [
    "sáu đến mười hai",
    "6 đến 12"
   ]
  ],
  [
   [
    "miễn phí"
   ],
   [
    "hướng dẫn viên"
   ],
   [
    "ông Lee"
   ]
  ],
  [
   [
    "trải nghiệm khác",
    "trải nghiệm"
   ],
   [
    "hậu trường"
   ],
   [
    "hai giờ ba mươi",
    "2 giờ 30",
    "hai rưỡi"
   ],
   [
    "mười lăm đô la",
    "15 đô"
   ]
  ],
  [
   [
    "dù chọn",
    "tour nào"
   ],
   [
    "xin nhớ",
    "nhớ"
   ],
   [
    "mọi tour",
    "tất cả các tour"
   ],
   [
    "bắt đầu"
   ],
   [
    "lối vào chính",
    "cổng chính"
   ]
  ]
 ],
 "CUM": [
  [
   "join a tour",
   "tham gia một tour"
  ],
  [
   "guide",
   "hướng dẫn viên"
  ],
  [
   "main entrance",
   "lối vào chính"
  ],
  [
   "cost + số tiền",
   "có giá …"
  ],
  [
   "recommend",
   "giới thiệu, khuyên dùng"
  ],
  [
   "for children aged six to twelve",
   "dành cho trẻ em từ sáu đến mười hai tuổi",
   "🎤 Cách đọc khoảng tuổi trong bảng thông tin."
  ],
  [
   "If you want …, …",
   "Nếu bạn muốn …, …",
   "🎤 Khuôn gợi ý lựa chọn thứ hai trong câu Q10."
  ]
 ],
 "EXQ": [
  {
   "q": "What time does the Modern Painting tour start?",
   "o": [
    "11:30 a.m.",
    "10:00 a.m.",
    "1:00 p.m.",
    "2:30 p.m."
   ],
   "a": 0,
   "vi": "Câu 3: starts at eleven thirty."
  },
  {
   "q": "How much is the Behind the Scenes tour?",
   "o": [
    "$15",
    "$8",
    "$12",
    "Free"
   ],
   "a": 0,
   "vi": "Câu 5: costs fifteen dollars."
  },
  {
   "q": "Which tour is made for children aged six to twelve?",
   "o": [
    "The Family Tour",
    "The Ancient Art tour",
    "The Modern Painting tour",
    "The Behind the Scenes tour"
   ],
   "a": 0,
   "vi": "Câu 8: the Family Tour … made for children aged six to twelve."
  },
  {
   "q": "Ở Q10, sau khi nêu lựa chọn thứ nhất, nên làm gì?",
   "o": [
    "Nêu thêm lựa chọn thứ hai từ bảng",
    "Dừng lại",
    "Hỏi ngược lại người gọi",
    "Đọc lại cả bảng"
   ],
   "a": 0,
   "vi": "Q10 cần ít nhất hai mục từ bảng."
  }
 ],
 "NEWQ2": [
  {
   "q": "Children under six can enter ___ charge.",
   "o": [
    "free of",
    "free",
    "freely of",
    "for free of"
   ],
   "a": 0,
   "vi": "free of charge = miễn phí."
  },
  {
   "q": "The gift shop is located ___ the exit.",
   "o": [
    "near",
    "nearly",
    "nearby of",
    "neared"
   ],
   "a": 0,
   "vi": "near + danh từ."
  },
  {
   "q": "Visitors ___ not touch the paintings.",
   "o": [
    "must",
    "may to",
    "should to",
    "can to"
   ],
   "a": 0,
   "vi": "must not + V."
  },
  {
   "q": "The guide will answer all your ___ at the end.",
   "o": [
    "questions",
    "question",
    "questioning",
    "questioned"
   ],
   "a": 0,
   "vi": "all your + danh từ đếm được số nhiều."
  },
  {
   "q": "Tickets can be bought ___ advance.",
   "o": [
    "in",
    "on",
    "at",
    "by"
   ],
   "a": 0,
   "vi": "in advance = trước."
  },
  {
   "q": "We are looking for a guide who ___ speak Spanish.",
   "o": [
    "can",
    "cans",
    "can to",
    "is can"
   ],
   "a": 0,
   "vi": "can + V."
  },
  {
   "q": "The tour lasts ___ ninety minutes.",
   "o": [
    "about",
    "among",
    "against",
    "between"
   ],
   "a": 0,
   "vi": "about = khoảng."
  }
 ],
 "MU": [
  {
   "id": "v1",
   "g": "v",
   "t": "join a tour",
   "vi": "tham gia một tour",
   "line": 0,
   "hl": "join a tour",
   "b1": {
    "s": "I would like to [[join a tour]] on Saturday",
    "q": "join a tour nghĩa là gì?",
    "o": [
     "tham gia một tour",
     "mua một tour",
     "hủy một tour",
     "dẫn một tour"
    ],
    "a": 0,
    "vi": "join = tham gia."
   },
   "b2": {
    "q": "Câu mới: “Do you want to join the walking tour?” — người nói hỏi gì?",
    "o": [
     "Có muốn tham gia tour đi bộ không",
     "Có muốn dẫn tour không",
     "Có hủy tour không",
     "Tour đi bộ giá bao nhiêu"
    ],
    "a": 0,
    "vi": "join = tham gia."
   },
   "b3": [
    {
     "q": "Visitors can ___ a guided tour at the desk.",
     "o": [
      "join",
      "joint",
      "joy",
      "jump"
     ],
     "a": 0,
     "vi": "join a tour."
    }
   ],
   "b4": {
    "q": "I would like to ___ the evening tour. (tham gia)",
    "hint": "4 chữ cái",
    "ans": [
     "join",
     "take"
    ],
    "vi": "join the tour."
   }
  },
  {
   "id": "v2",
   "g": "v",
   "t": "guide",
   "vi": "hướng dẫn viên",
   "line": 2,
   "hl": "guide",
   "b1": {
    "s": "and the [[guide]] is Ms. Novak",
    "q": "guide ở đây nghĩa là gì?",
    "o": [
     "hướng dẫn viên",
     "tài xế",
     "khách tham quan",
     "người bán vé"
    ],
    "a": 0,
    "vi": "the guide is Ms. Novak = người dẫn tour."
   },
   "b2": {
    "q": "Câu mới: “Our guide spoke three languages.” — người đó là ai?",
    "o": [
     "Hướng dẫn viên",
     "Giám đốc",
     "Khách tham quan",
     "Người bán vé"
    ],
    "a": 0,
    "vi": "guide = hướng dẫn viên."
   },
   "b3": [
    {
     "q": "The tour ___ will meet you at the gate.",
     "o": [
      "guide",
      "guild",
      "guilt",
      "guard"
     ],
     "a": 0,
     "vi": "tour guide."
    }
   ],
   "b4": {
    "q": "A tour ___ will lead the group. (hướng dẫn viên)",
    "hint": "5 chữ cái",
    "ans": [
     "guide"
    ],
    "vi": "tour guide."
   }
  },
  {
   "id": "v3",
   "g": "v",
   "t": "main entrance",
   "vi": "lối vào chính",
   "line": 5,
   "hl": "main entrance",
   "b1": {
    "s": "begin at the [[main entrance]]",
    "q": "main entrance là gì?",
    "o": [
     "lối vào chính",
     "lối thoát hiểm",
     "cửa sau",
     "bãi đỗ xe"
    ],
    "a": 0,
    "vi": "main = chính."
   },
   "b2": {
    "q": "Câu mới: “Please meet us at the main entrance.” — gặp ở đâu?",
    "o": [
     "Cổng chính",
     "Cổng sau",
     "Phòng họp",
     "Bãi xe"
    ],
    "a": 0,
    "vi": "main entrance = cổng chính."
   },
   "b3": [
    {
     "q": "The shuttle stops at the ___ entrance.",
     "o": [
      "main",
      "many",
      "mail",
      "mind"
     ],
     "a": 0,
     "vi": "main entrance."
    }
   ],
   "b4": {
    "q": "The tour begins at the ___ entrance. (chính)",
    "hint": "4 chữ cái",
    "ans": [
     "main"
    ],
    "vi": "main entrance."
   }
  },
  {
   "id": "v4",
   "g": "v",
   "t": "cost",
   "vi": "có giá",
   "line": 5,
   "hl": "costs fifteen dollars",
   "b1": {
    "s": "tour [[costs fifteen dollars]]",
    "q": "costs fifteen dollars nghĩa là gì?",
    "o": [
     "có giá mười lăm đô la",
     "mất mười lăm phút",
     "nhận mười lăm đô la",
     "trả lại mười lăm đô la"
    ],
    "a": 0,
    "vi": "cost = có giá."
   },
   "b2": {
    "q": "Câu mới: “The ticket costs twelve dollars.” — vé thế nào?",
    "o": [
     "Giá mười hai đô la",
     "Miễn phí",
     "Giảm mười hai phần trăm",
     "Chỉ bán mười hai vé"
    ],
    "a": 0,
    "vi": "costs = có giá."
   },
   "b3": [
    {
     "q": "The guidebook ___ ten dollars.",
     "o": [
      "costs",
      "spends",
      "pays",
      "takes"
     ],
     "a": 0,
     "vi": "costs ten dollars."
    }
   ],
   "b4": {
    "q": "The audio guide ___ five dollars. (có giá)",
    "hint": "hiện tại, ngôi 3",
    "ans": [
     "costs"
    ],
    "vi": "it costs."
   }
  },
  {
   "id": "v5",
   "g": "v",
   "t": "recommend",
   "vi": "giới thiệu, khuyên dùng",
   "line": 9,
   "hl": "recommend",
   "b1": {
    "s": "I would [[recommend]] the Family Tour",
    "q": "recommend nghĩa là gì?",
    "o": [
     "giới thiệu, khuyên dùng",
     "đòi hỏi",
     "cấm",
     "nhớ lại"
    ],
    "a": 0,
    "vi": "recommend = giới thiệu."
   },
   "b2": {
    "q": "Câu mới: “I recommend the fish soup.” — người nói làm gì?",
    "o": [
     "Gợi ý món súp cá",
     "Gọi món súp cá",
     "Chê món súp cá",
     "Nấu súp cá"
    ],
    "a": 0,
    "vi": "recommend = gợi ý."
   },
   "b3": [
    {
     "q": "Could you ___ a good hotel near the station?",
     "o": [
      "recommend",
      "rename",
      "record",
      "reduce"
     ],
     "a": 0,
     "vi": "recommend a hotel."
    }
   ],
   "b4": {
    "q": "I would ___ the early tour. (giới thiệu)",
    "hint": "9 chữ cái hoặc suggest",
    "ans": [
     "recommend",
     "suggest"
    ],
    "vi": "recommend."
   }
  },
  {
   "id": "v6",
   "g": "v",
   "t": "aged",
   "vi": "ở độ tuổi",
   "line": 7,
   "hl": "aged eight and ten",
   "b1": {
    "s": "my two children, [[aged eight and ten]]",
    "q": "aged eight and ten nghĩa là gì?",
    "o": [
     "tám tuổi và mười tuổi",
     "cao tám và mười mét",
     "học lớp tám và mười",
     "nặng tám và mười ký"
    ],
    "a": 0,
    "vi": "aged + số = ở tuổi."
   },
   "b2": {
    "q": "Câu mới: “The class is for children aged five to seven.” — lớp dành cho ai?",
    "o": [
     "Trẻ từ năm đến bảy tuổi",
     "Trẻ dưới năm tuổi",
     "Người lớn",
     "Trẻ từ bảy tuổi trở lên"
    ],
    "a": 0,
    "vi": "aged five to seven."
   },
   "b3": [
    {
     "q": "The camp is for students ___ between twelve and fifteen.",
     "o": [
      "aged",
      "aging",
      "agent",
      "agree"
     ],
     "a": 0,
     "vi": "students aged …"
    }
   ],
   "b4": {
    "q": "She has two sons, ___ six and nine. (tuổi)",
    "hint": "4 chữ cái",
    "ans": [
     "aged"
    ],
    "vi": "aged six and nine."
   }
  },
  {
   "id": "v7",
   "g": "v",
   "t": "experience",
   "vi": "trải nghiệm",
   "line": 11,
   "hl": "experience",
   "b1": {
    "s": "want a different [[experience]], the",
    "q": "experience ở đây nghĩa là gì?",
    "o": [
     "trải nghiệm",
     "thí nghiệm",
     "kinh doanh",
     "chuyên gia"
    ],
    "a": 0,
    "vi": "experience = trải nghiệm."
   },
   "b2": {
    "q": "Câu mới: “The trip was a great experience.” — chuyến đi thế nào?",
    "o": [
     "Một trải nghiệm tuyệt vời",
     "Một thất bại",
     "Một chuyến ngắn",
     "Một khoản chi lớn"
    ],
    "a": 0,
    "vi": "great experience."
   },
   "b3": [
    {
     "q": "Visitors enjoy a unique ___ at the farm.",
     "o": [
      "experience",
      "expense",
      "experiment",
      "expert"
     ],
     "a": 0,
     "vi": "unique experience."
    }
   ],
   "b4": {
    "q": "It was an amazing ___. (trải nghiệm)",
    "hint": "10 chữ cái",
    "ans": [
     "experience"
    ],
    "vi": "an amazing experience."
   }
  },
  {
   "id": "g1",
   "g": "g",
   "t": "would like to + V (lịch sự)",
   "line": 0,
   "hl": "would like to join",
   "b1": {
    "s": "I [[would like to join]] a tour",
    "q": "would like to join là kiểu câu gì?",
    "o": [
     "nói muốn làm gì một cách lịch sự",
     "câu hỏi về quá khứ",
     "lời từ chối",
     "mệnh lệnh"
    ],
    "a": 0,
    "vi": "would like to + V = muốn (lịch sự). · 🧱 Bài Nền liên quan: Would like (muốn – lịch sự) · A1"
   },
   "b2": {
    "q": "Câu mới: “I would like to book a table.” — người nói làm gì?",
    "o": [
     "Lịch sự nói muốn đặt bàn",
     "Hủy bàn",
     "Hỏi giá bàn",
     "Phàn nàn"
    ],
    "a": 0,
    "vi": "would like to book = muốn đặt."
   },
   "b3": [
    {
     "q": "I would like ___ a ticket for tomorrow.",
     "o": [
      "to buy",
      "buying",
      "buy",
      "bought"
     ],
     "a": 0,
     "vi": "would like + to V."
    },
    {
     "q": "We would ___ to see the schedule.",
     "o": [
      "like",
      "likes",
      "liking",
      "liked"
     ],
     "a": 0,
     "vi": "would like to."
    }
   ],
   "b4": {
    "q": "I would ___ to join the tour. (muốn, lịch sự)",
    "hint": "4 chữ cái",
    "ans": [
     "like"
    ],
    "vi": "would like to."
   }
  },
  {
   "id": "g2",
   "g": "g",
   "t": "What time does … start?",
   "line": 1,
   "hl": "does the Modern Painting tour start",
   "b1": {
    "s": "What time [[does the Modern Painting tour start]]?",
    "q": "Sau does, start có dạng gì?",
    "o": [
     "nguyên mẫu, không -s",
     "thêm -s",
     "quá khứ",
     "V-ing"
    ],
    "a": 0,
    "vi": "does + V nguyên mẫu. · 🧱 Bài Nền liên quan: Câu hỏi với từ để hỏi (Wh-) · Pre-A1"
   },
   "b2": {
    "q": "Câu mới: “What time does the film end?” — vì sao end không có -s?",
    "o": [
     "Vì đã có does",
     "Vì là quá khứ",
     "Vì film số nhiều",
     "Câu viết sai"
    ],
    "a": 0,
    "vi": "does đã mang -s."
   },
   "b3": [
    {
     "q": "What time ___ the show begin?",
     "o": [
      "does",
      "do",
      "are",
      "have"
     ],
     "a": 0,
     "vi": "the show + does."
    },
    {
     "q": "When ___ the class start?",
     "o": [
      "does",
      "do",
      "are",
      "is"
     ],
     "a": 0,
     "vi": "the class + does."
    }
   ],
   "b4": {
    "q": "What time ___ the museum usually open? (trợ động từ, hiện tại)",
    "hint": "4 chữ cái",
    "ans": [
     "does"
    ],
    "vi": "does the museum open."
   }
  },
  {
   "id": "g3",
   "g": "g",
   "t": "How much (hỏi giá)",
   "line": 4,
   "hl": "How much is",
   "b1": {
    "s": "[[How much is]] the Behind the Scenes tour",
    "q": "How much is … hỏi gì?",
    "o": [
     "giá bao nhiêu",
     "mấy giờ",
     "ở đâu",
     "bao lâu"
    ],
    "a": 0,
    "vi": "How much = bao nhiêu (tiền). · 🧱 Bài Nền liên quan: How much / How many · A1"
   },
   "b2": {
    "q": "Câu mới: “How many tickets do you need?” — hỏi gì?",
    "o": [
     "Số lượng vé",
     "Giá vé",
     "Giờ vé",
     "Nơi bán vé"
    ],
    "a": 0,
    "vi": "How many = bao nhiêu (số lượng)."
   },
   "b3": [
    {
     "q": "How ___ does the ticket cost?",
     "o": [
      "much",
      "many",
      "long",
      "few"
     ],
     "a": 0,
     "vi": "How much = giá."
    },
    {
     "q": "How ___ people are in your group?",
     "o": [
      "many",
      "much",
      "long",
      "far"
     ],
     "a": 0,
     "vi": "How many + danh từ đếm được."
    }
   ],
   "b4": {
    "q": "How ___ is a ticket? (giá bao nhiêu)",
    "hint": "4 chữ cái",
    "ans": [
     "much"
    ],
    "vi": "How much is…"
   }
  },
  {
   "id": "g4",
   "g": "g",
   "t": "because + mệnh đề (lý do)",
   "line": 9,
   "hl": "because it is made",
   "b1": {
    "s": "at one o'clock, [[because it is made]] for children",
    "q": "because it is made … nói gì?",
    "o": [
     "lý do",
     "kết quả",
     "sự đối lập",
     "điều kiện"
    ],
    "a": 0,
    "vi": "because = vì. · 🧱 Bài Nền liên quan: Liên từ: and / but / or / because · A1"
   },
   "b2": {
    "q": "Câu mới: “We chose the tour because it was free.” — vì sao chọn tour?",
    "o": [
     "Vì miễn phí",
     "Vì đắt",
     "Vì gần nhà",
     "Vì có trẻ em"
    ],
    "a": 0,
    "vi": "because it was free."
   },
   "b3": [
    {
     "q": "I recommend it ___ the guide is friendly.",
     "o": [
      "because",
      "but",
      "or",
      "so that if"
     ],
     "a": 0,
     "vi": "because + mệnh đề."
    },
    {
     "q": "She stayed home ___ she was tired.",
     "o": [
      "because",
      "but",
      "or",
      "and then if"
     ],
     "a": 0,
     "vi": "because she was tired."
    }
   ],
   "b4": {
    "q": "We left early ___ it started to rain. (vì)",
    "hint": "7 chữ cái",
    "ans": [
     "because",
     "as",
     "since"
    ],
    "vi": "because it started to rain."
   }
  },
  {
   "id": "g5",
   "g": "g",
   "t": "If + hiện tại (khả năng có thật)",
   "line": 11,
   "hl": "If you want a different experience",
   "b1": {
    "s": "[[If you want a different experience]], the Behind",
    "q": "If + hiện tại, … nói về điều gì?",
    "o": [
     "khả năng có thật",
     "điều không thể",
     "việc đã xong",
     "thói quen cũ"
    ],
    "a": 0,
    "vi": "If + hiện tại đơn, … · 🧱 Bài Nền liên quan: Câu điều kiện loại 1 · A2"
   },
   "b2": {
    "q": "Câu mới: “If you arrive early, you will get a better seat.” — điều gì có thể xảy ra?",
    "o": [
     "Có chỗ ngồi tốt hơn nếu đến sớm",
     "Chắc chắn mất chỗ",
     "Đã được chỗ tốt",
     "Không bao giờ có chỗ"
    ],
    "a": 0,
    "vi": "If + hiện tại, will + V."
   },
   "b3": [
    {
     "q": "If you ___ more details, ask at the desk.",
     "o": [
      "need",
      "needed",
      "will need",
      "would need"
     ],
     "a": 0,
     "vi": "if + hiện tại đơn."
    },
    {
     "q": "If it rains, the tour ___ inside.",
     "o": [
      "will be held",
      "was held",
      "has held",
      "would held"
     ],
     "a": 0,
     "vi": "vế chính: will + V."
    }
   ],
   "b4": {
    "q": "If you ___ a map, ask the guide. (cần)",
    "hint": "hiện tại",
    "ans": [
     "need",
     "want"
    ],
    "vi": "If you need…"
   }
  }
 ]
};

Object.assign(BAI2032.meta, {"muc":"nv","chu":"nv-tt","p2":[{"q":"What time does the Modern Painting tour start?","o":["At eleven thirty.","It costs eight dollars.","Mr. Lee is the guide."],"a":0},{"q":"How much is the Ancient Art tour?","o":["It starts at ten.","Eight dollars.","Ms. Novak leads it."],"a":1},{"q":"Where do the tours begin?","o":["Mr. Lee leads the first one.","It is fifteen dollars.","At the main entrance."],"a":2},{"q":"Who is the guide for the Family Tour?","o":["Mr. Lee is the guide.","At one o'clock.","It is free."],"a":0},{"q":"Which tour is for children?","o":["The Ancient Art tour costs eight dollars.","The Family Tour, at one o'clock.","The tours begin at the entrance."],"a":1},{"q":"Is the Family Tour free?","o":["At ten o'clock.","Ms. Novak leads it.","Yes, it is free."],"a":2}]});
