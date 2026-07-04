const verbalQuestions = [
  {
                question: "Q01: Why do parents send their children to school? (Analogy question",
                options: ["A) To make friends", "B) To stay away from home", "C) To get education and become responsible citizens", "D) To pass time"],
                correct: 2
            },
            {
                question: "Q02: Why do we boil milk before drinking it? (Analogy question)",
                options: ["A) Take it sweet", "B) To germs and bacteria", "C) To change color", "D) To increase its quantity"],
                correct: 1
            },
  {
    question: "Q03: 1z, 2y, 3x, What comes next in this pattern?",
    options: ["A) 4v", "B) 4w", "C) 5w", "D) 4u"],
    correct: 1,
    note: "Numbers increase by 1, and letters go backward in the alphabet[span_0](start_span)[span_0](end_span)."
  },
  {
    question: "Q04: Which word shows the SAME in mirror image? - from: MTVWMTVW",
    options: ["A) MTV", "B) MVTM", "C) MTVWMTVW itself", "D) WVM"],
    correct: 2
  },
  {
    question: "Q05: UTYEAB - after rearranging alphabetically, what is the LAST letter?",
    options: ["A) T", "B) U", "C) Y", "D) B"],
    correct: 2
  },
  {
    question: "Q06: Z3, X5, V7, T9, What comes next in this series?",
    options: ["A) S11", "B) R11", "C) S9", "D) R12"],
    correct: 1
  },
  {
    question: "Q07: Which is the ODD ONE OUT: Angle, Triangle, Square, Hexagon?",
    options: ["A) Angle", "B) Triangle", "C) Square", "D) Hexagon"],
    correct: 0
  },
  {
    question: "Q08: Choose the odd one out: Red, Green, Yellow, Circle.",
    options: ["A) Red", "B) Green", "C) Yellow", "D) Circle"],
    correct: 3
  },
  {
    question: "Q09: Which word does NOT belong with the others: Sun, Star, Planet, Moon?",
    options: ["A) Sun", "B) Star", "C) Planet", "D) Moon"],
    correct: 1
  },
  {
    question: "Q10: Find the missing number: 2, 5, 10, 17, ?",
    options: ["A) 22", "B) 24", "C) 26", "D) 28"],
    correct: 2
  },
  {
    question: "Q11: What will come next in the series: 8, 16, 24, 32, ?",
    options: ["A) 36", "B) 40", "C) 44", "D) 48"],
    correct: 1
  },
  {
    question: "Q12: Which one does not belong: Triangle, Rectangle, Square, Circle?",
    options: ["A) Triangle", "B) Square", "C) Rectangle", "D) Circle"],
    correct: 3
  },
  {
    question: "Q13: If 3 = 6, 4 = 8, and 5 = 10, then 6 = ?",
    options: ["A) 10", "B) 12", "C) 14", "D) 16"],
    correct: 1
  },
  {
    question: "Q14: If the code for APPLE is CQORK, what is the code for MANGO?",
    options: ["A) OCPSQ", "B) NCORS", "C) OBQPT", "D) OCQPS"],
    correct: 0
  },
  {
    question: "Q15: If ROSE is written as 9185, then TULIP is written as?",
    options: ["A) 81239", "B) 82315", "C) 93214", "D) 91238"],
    correct: 1
  },
  {
    question: "Q16: Choose the odd one out: Soccer, Basketball, Chess, Cricket.",
    options: ["A) Soccer", "B) Chess", "C) Cricket", "D) Basketball"],
    correct: 1
  },
  {
    question: "Q17: If CLOUD is coded as EOPWF, then RAIN is coded as?",
    options: ["A) SCJT", "B) SCJU", "C) TBJU", "D) TBUJ"],
    correct: 3
  },
  // {
  //   question: "Q18: Which of these numbers is different: 121, 169, 144, 196?",
  //   options: ["121", "B) 169", "C) 144", "D) 196"],
  //   correct: "None (تمام مربع اعداد ہیں)",
  //   note: "11², 13², 12², 14² سب مکمل مربع اعداد ہیں[span_3](start_span)[span_3](end_span)."
  // },
  {
    question: "Q19: What is the next number in the series: 6, 11, 21, 36, ___?",
    options: ["A) 40", "B) 54", "C) 51", "D) 55"],
    correct: 2
  },
  {
    question: "Q20: If ZEBRA is coded as AFCSB, what is TIGER coded as?",
    options: ["A) VJHFS", "B) UHFST", "C) UJHFR", "D) UJHFS"],
    correct: 3
  },
  {
    question: "Q21: Which of these is the odd one out: Apple, Orange, Banana, Potato?",
    options: ["A) Apple", "B) Orange", "C) Banana", "D) Potato"],
    correct: 3
  },
  {
    question: "Q22: Find the missing number: 4, 16, 36, 64, ___?",
    options: ["A) 100", "B) 82", "C) 94", "D) 121"],
    correct: 0
  },
  {
    question: "Q23: Complete the series 15, 30, 45, ___?",
    options: ["A) 60", "B) 70", "C) 55", "D) 75"],
    correct: 0
  },
  {
    question: "Q24: Find the missing term: ACE, BDF, CEG, ___?",
    options: ["A) DFG", "B) FGH", "C) DFH", "D) DHG"],
    correct: 0
  },
  {
    question: "Q25: Which of the following is the odd one out: Plate, Knife, Cup, Spoon?",
    options: ["A) Plate", "B) Knife", "C) Cup", "D) Spoon"],
    correct: 1
  },
  {
    question: "Q26: If FISH is coded as GJTK, then BIRD is coded as?",
    options: ["A) CJTE", "B) DKTJ", "C) DKUE", "D) CJUD"],
    correct: 0
  },
  // {
  //   question: "Q27: Which number is different from the others: 36, 81, 64, 49?",
  //   options: ["36", "B) 81", "C) 64", "D) 49"],
  //   correct: "None (All are perfect squares)",
  //   note: "All numbers are squares: 6², 9², 8², 7². Without further context, all fit the category."
  // },
  {
    question: "Q28: If WATER is coded as YCVGT, then FIRE is coded as?",
    options: ["A) HKTF", "B) HKTG", "C) HKUF", "D) GKTH"],
    correct: 0
  },
  {
    question: "Q29: If A=1, B=2, C=3, then what is Z?",
    options: ["A) 24", "B) 25", "C) 26", "D) 27"],
    correct: 2
  },
  {
    question: "Q30: Which is least like the others: Tomato, Onion, Carrot, Mango?",
    options: ["A) Tomato", "B) Onion", "C) Carrot", "D) Mango"],
    correct: 3
  },
  {
    question: "Q31: What comes next in the series: 11, 22, 33, 44, ___?",
    options: ["A) 50", "B) 55", "C) 66", "D) 77"],
    correct: 1
  },
  {
    question: "Q32: If TREE is coded as UUFI, then LEAF is coded as?",
    options: ["A) MFBI", "B) MFCG", "C) MGDH", "D) NFBI"],
    correct: 0
  },
  {
    question: "Q33: In a code language, MOUSE is written as OQWUG. How would HOUSE be written?",
    options: ["A) JQWUG", "B) JQWTF", "C) IOWTF", "D) IOWUG"],
    correct: 0
  },
  {
    question: "Q34: If 3=9, 4=16, 5=25, then 6=?",
    options: ["A) 26", "B) 36", "C) 32", "D) 42"],
    correct: 1
  },
  {
    question: "Q35: In a sequence, each letter moves forward by two. If A=C, B=D, what is M?",
    options: ["A) N", "B) P", "C) O", "D) Q"],
    correct: 0
  },
  {
    question: "Q36: Which one does not belong with the others? Eagle, Crow, Hawk, Shark.",
    options: ["A) Eagle", "B) Crow", "C) Hawk", "D) Shark"],
    correct: 3
  },
  {
    question: "Q37: What is the missing number in the sequence: 1, 4, 9, 16, ___?",
    options: ["A) 20", "B) 23", "C) 25", "D) 30"],
    correct: 2
  },
  {
    question: "Q38: Which of these is least like the others? Football, Hockey, Volleyball, Soccer.",
    options: ["A) Football", "B) Hockey", "C) Volleyball", "D) Soccer"],
    correct: 2
  },
  {
    question: "Q39: If CAT is coded as DBU, what is DOG coded as?",
    options: ["A) DPH", "B) EPF", "C) EPH", "D) FPJ"],
    correct: 2
  },
  {
    question: "Q40: What comes next in the series: 5, 10, 17, 26, ___?",
    options: ["A) 36", "B) 37", "C) 39", "D) 41"],
    correct: 1
  },
  {
    question: "Q41: If A=2, B=4, C=6, then what is E?",
    options: ["A) 6", "B) 8", "C) 10", "D) 12"],
    correct: 2
  },
  {
    question: "Q42: Find the odd one out: Pen, Pencil, Eraser, Chalk.",
    options: ["A) Pen", "B) Chalk", "C) Eraser", "D) Pencil"],
    correct: 2
  },
  {
    question: "Q43: What comes next in the series: 2, 6, 12, 20, ___?",
    options: ["A) 28", "B) 30", "C) 32", "D) 34"],
    correct: 1
  },
  {
    question: "Q44: In a code, TREE is written as UQFD. How is LEAF written?",
    options: ["A) MDFG", "B) MFBG", "C) MBFG", "D) MGFB"],
    correct: 0
  },
  {
    question: "Q45: Which word is different from the others? Oak, Maple, Rose, Pine.",
    options: ["A) Oak", "B) Maple", "C) Rose", "D) Pine"],
    correct: 2
  },
  {
    question: "Q46: If 2 = 8, 3 = 27, then 4 = ?",
    options: ["A) 32", "B) 16", "C) 64", "D) 24"],
    correct: 2
  },
  {
    question: "Q47: Which word does NOT belong with the others? Leopard, Whale, Camel, Bear.",
    options: ["A) Leopard", "B) Whale", "C) Camel", "D) Bear"],
    correct: 1
  }


];