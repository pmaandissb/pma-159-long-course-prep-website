const mathematicsQuestions = [
    {
        question: "Q1: If a car travels at a speed of 60 km per h, how much distance will it cover in 45 minutes?",
        options: ["A) 40 km", "B) 45 km", "C) 50 km", "D) 55 km"],
        correct: 1
    },
    {
        question: "Q2: What is the value of x if 2x + 5 = 15?",
        options: ["A) 3", "B) 5", "C) 10", "D) 7"],
        correct: 1
    },
    {
        question: "Q3: Complete the series: 2, 4, 8, 16, ___?",
        options: ["A) 20", "B) 24", "C) 32", "D) 64"],
        correct: 2
    },
    {
        question: "Q4: Out of 500 students, 360 are boys. What is the percentage of girls?",
        options: ["A) 20%", "B) 32%", "C) 28%", "D) 64%"],
        correct: 2
    },
    {
        question: "Q5: 2 + 2 x 2 = ? (Following BODMAS rule)",
        options: ["A) 8", "B) 6", "C) 4", "D) 2"],
        correct: 1
    },
    {
        question: "Q6: If the 4th day of a month is Monday, what day will the 26th be?",
        options: ["A) Friday", "B) Sunday", "C) Tuesday", "D) Monday"],
        correct: 2
    },
    {
        question: "Q7: What is the probability of getting a HEAD when a fair coin is tossed?",
        options: ["A) 0", "B) 1", "C) 1/2", "D) 1/4"],
        correct: 2
    },
    {
        question: "Q8: Express the probability of getting a HEAD in percentage or decimal form.",
        options: ["A) 0.25 or 25%", "B) 0.5 or 50%", "C) 0.75 or 75%", "D) 1.0 or 100%"],
        correct: 1
    },
    {
        question: "Q9: What is 80% of 80?",
        options: ["A) 62", "B) 64", "C) 68", "D) 84"],
        correct: 1
    },
    {
        question: "Q10: What is 90% of 90?",
        options: ["A) 72", "B) 81", "C) 90", "D) 100"],
        correct: 1
    },
    {
        question: "Q11: How many faces does a triangular prism have?",
        options: ["A) 3", "B) 4", "C) 5", "D) 6"],
        correct: 2
    },
    {
        question: "Q12: A triangular prism has 5 faces. How many edges and vertices does it have?",
        options: ["A) 6 edges and 4 vertices", "B) 9 edges and 6 vertices", "C) 12 edges and 8 vertices", "D) 5 edges and 5 vertices"],
        correct: 1
    },
    {
        question: "Q13: What is the area of a rectangle with width 3 and height 8?",
        options: ["A) 11", "B) 22", "C) 24", "D) 32"],
        correct: 2
    },
    {
        question: "Q14: What is the perimeter of a rectangle with width 3 and height 8?",
        options: ["A) 11", "B) 22", "C) 24", "D) 32"],
        correct: 1
    },
    {
        question: "Q15: What is the study of triangles and their properties called?",
        options: ["A) Geometry", "B) Algebra", "C) Trigonometry", "D) Calculus"],
        correct: 2
    },
    {
        question: "Q16: What is the world's fastest bird (in a hunting dive)?",
        options: ["A) Eagle", "B) Swift", "C) Ostrich", "D) Peregrine Falcon"],
        correct: 3
    },
    {
        question: "Q17: Which bird is known as the fastest bird in level flight (not in a dive)?",
        options: ["A) Common Swift", "B) Peregrine Falcon", "C) Eagle", "D) Ostrich"],
        correct: 0
    },
    {
        question: "Q18: Which bird is recognized as the fastest running bird on Earth?",
        options: ["A) Swift", "B) Ostrich", "C) Eagle", "D) Falcon"],
        correct: 1
    },
    {
        question: "Q19: According to the BODMAS rule, which operation is performed first between Multiplication and Addition?",
        options: ["A) Addition", "B) Multiplication", "C) Both at the same time", "D) Left to right rule"],
        correct: 1
    },
    {
        question: "Q20: What does the letter 'M' stand for in the BODMAS acronym?",
        options: ["A) Minus", "B) Mathematics", "C) Multiplication", "D) Modulus"],
        correct: 2
    },
    {
        question: "Q21: What is the value of 2 + 2 / 2?",
        options: ["A) 2", "B) 3", "C) 4", "D) 1"],
        correct: 1
    },
    {
        question: "Q22: Out of 500 students, if 360 are boys, what is the total number of girls?",
        options: ["A) 120", "B) 140", "C) 160", "D) 180"],
        correct: 1
    },
    {
        question: "Q23: Out of 500 students, if 360 are boys, what is the percentage of boys?",
        options: ["A) 60%", "B) 65%", "C) 72%", "D) 75%"],
        correct: 2
    },
    {
        question: "Q24: What is the factorial of 5 (5!)?",
        options: ["A) 25", "B) 60", "C) 100", "D) 120"],
        correct: 3
    },
    {
        question: "Q25: What is the value of 0! (0 factorial) by definition?",
        options: ["A) 0", "B) 1", "C) 5", "D) Undefined"],
        correct: 1
    },
    {
        question: "Q26: What is the mathematical value of 4! (4 factorial)?",
        options: ["A) 12", "B) 16", "C) 24", "D) 48"],
        correct: 2
    },
    {
        question: "Q27: What is the mathematical value of 6! (6 factorial)?",
        options: ["A) 120", "B) 360", "C) 720", "D) 5040"],
        correct: 2
    },
  {
    question: "Q28: Which of the following is a prime number?",
    options: ["A) 15", "B) 21", "C) 23", "D) 25"],
    correct: 2
  },
  {
    question: "Q29: If x+3 = 7, then x = ?",
    options: ["A) 2", "B) 3", "C) 4", "D) 5"],
    correct: 2
  },
  {
    question: "Q30: The slope of a line parallel to the x-axis is:",
    options: ["A) 0", "B) 1", "C) Infinite", "D) -1"],
    correct: 0
  },
  {
    question: "Q31: If x^2 = 49, then x = ?",
    options: ["A) 5", "B) 6", "C) 7", "D) 8"],
    correct: 2
  },
  {
    question: "Q32: The value of sin90° is:",
    options: ["A) 0", "B) 0.5", "C) 1", "D) -1"],
    correct: 2
  },
  {
    question: "Q33: The area of a circle with radius r is:",
    options: ["A) 2πr", "B) πr^2", "C) 4πr", "D) πr"],
    correct: 1
  },
  {
    question: "Q34: The solution of the equation 2x + 5 = 11 is:",
    options: ["A) 2", "B) 3", "C) 5", "D) 6"],
    correct: 1
  },
  {
    question: "Q35: The square root of 256 is:",
    options: ["A) 14", "B) 16", "C) 14", "D) 18"],
    correct: 1
  },
  {
    question: "Q36: If A={1,2,3} and B={3,4,5}, what is the complement of their UNION in universal set U={1,2,3,4,5,6,7}?",
    options: ["A) {6,7}", "B) {3}", "C) {1,2,4,5}", "D) {6}"],
    correct: 0
  },
  {
    question: "Q37: What is the eccentricity of a hyperbola?",
    options: ["A) e=0", "B) e=1", "C) 0<e<1", "D) e>1"],
    correct: 3
  },
  {
    question: "Q38: What is the 'domain' of a function in mathematics?",
    options: ["A) Set of all output values", "B) Set of all input values (x-values)", "C) The graph of the function", "D) The maximum value of f(x)"],
    correct: 1
  },
  {
    question: "Q39: If the 28th day of a month is Sunday, what day will the 2nd day of that month be?",
    options: ["A) Monday", "B) Sunday", "C) Friday", "D) Tuesday"],
    correct: 3
  },
  {
    question: "Q40: What is the transpose of a column matrix?",
    options: ["A) Another column matrix", "B) Diagonal matrix", "C) Row matrix", "D) Identity matrix"],
    correct: 2
  },
  {
    question: "Q41: Two parallel lines can intersect at how many points?",
    options: ["A) 0 points", "B) 1 point", "C) 2 points", "D) Infinite points"],
    correct: 0
  },
  {
    question: "Q42: log10(1000) equals:",
    options: ["A) 2", "B) 3", "C) 4", "D) 5"],
    correct: 1
  },
  {
    question: "Q43: The volume of a cube with side length s is:",
    options: ["A) s^2", "B) 2s", "C) s^3", "D) 3s"],
    correct: 2
  },
  {
    question: "Q44: What is -5 ÷ -2?",
    options: ["A) -2.5", "B) +2.5", "C) -10", "D) +10"],
    correct: 1
  },
];