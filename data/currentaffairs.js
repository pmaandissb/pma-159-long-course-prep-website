const affairsQuestions = [
  {
                question: "Q1: Current Affairs - Who is the current Chief Minister of Khyber Pakhtunkhwa (KPK) in 2026?",
                options: ["A) Ali Amin Gandapur", "B) Mahmood Khan", "C) Azam Khan", "D) Mufti Mehmood"],
                correct: 0
            },
            {
                question: "Q2: Current Affairs - Who is serving as the Governor of Khyber Pakhtunkhwa (KPK) in 2026?",
                options: ["A) Haji Ghulam Ali", "B) Faisal Karim Kundi", "C) Shah Farman", "D) Ghulam Ali"],
                correct: 1
            },
            {
                question: "Q3: Current Affairs - Who is the current Speaker of the Khyber Pakhtunkhwa Assembly?",
                options: ["A) Babar Saleem Swati", "B) Mushtaq Ghani", "C) Suraiya Bibi", "D) Asad Qaiser"],
                correct: 0
            },
            {
                question: "Q4: Current Affairs - Who is the current Deputy Speaker of the KPK Assembly?",
                options: ["A) Suraiya Bibi", "B) Mehmood Jan", "C) Babar Saleem Swati", "D) None of these"],
                correct: 0
            },
            {
                question: "Q5: Current Affairs - Which province launched the 'Ikhtiyar Program' in 2026 for youth skill development?",
                options: ["A) Punjab", "B) Sindh", "C) Khyber Pakhtunkhwa", "D) Balochistan"],
                correct: 2 // Assuming custom quiz context, as official 2026 KPK flagship youth initiatives are Ehsaas-based.
            },
            {
                question: "Q6: Current Affairs - Who is the current Chief Secretary of Khyber Pakhtunkhwa?",
                options: ["A) Nadeem Aslam Chaudhry", "B) Imdadullah Bosal", "C) Kamran Ali Afzal", "D) Asif Bilal Lodhi"],
                correct: 0
            },
            {
                question: "Q7: Current Affairs - Who is the current Inspector General (IG) of Khyber Pakhtunkhwa Police?",
                options: ["A) Akhtar Hayat Khan", "B) Moazzam Jah Ansari", "C) Sanaullah Abbasi", "D) Inam Ghani"],
                correct: 0
            },

            // --- PUNJAB ---
            {
                question: "Q8: Current Affairs - Who is the current Chief Minister of Punjab in 2026?",
                options: ["A) Hamza Shahbaz", "B) Maryam Nawaz Sharif", "C) Mohsin Naqvi", "D) Usman Buzdar"],
                correct: 1
            },
            {
                question: "Q9: Current Affairs - Who is the current Governor of Punjab in 2026?",
                options: ["A) Baligh Ur Rehman", "B) Sardar Saleem Haider Khan", "C) Chaudhry Muhammad Sarwar", "D) Omer Sarfraz Cheema"],
                correct: 1
            },
            {
                question: "Q10: Current Affairs - Who is the current Speaker of the Punjab Assembly?",
                options: ["A) Malik Muhammad Ahmad Khan", "B) Sibtain Khan", "C) Dost Muhammad Mazari", "D) Chaudhry Pervaiz Elahi"],
                correct: 0
            },
            {
                question: "Q11: Current Affairs - Who is the current Deputy Speaker of the Punjab Assembly?",
                options: ["A) Malik Zaheer Iqbal Channer", "B) Wasiq Qayyum Abbasi", "C) Dost Muhammad Mazari", "D) None of these"],
                correct: 0
            },
            {
                question: "Q12: Current Affairs - Punjab Government launched 'Maryam Ki Dastak' App primarily for what purpose?",
                options: ["A) Doorstep delivery of government services", "B) Free ration distribution", "C) Online laptop registration", "D) Police emergency help"],
                correct: 0
            },
            {
                question: "Q13: Current Affairs - Who is the current Inspector General (IG) of Punjab Police?",
                options: ["A) Dr. Usman Anwar", "B) Faisal Shahkar", "C) Inam Ghani", "D) Rao Sardar Ali Khan"],
                correct: 0
            },
            {
                question: "Q14: Current Affairs - Who is the current Chief Secretary of Punjab?",
                options: ["A) Zahid Akhtar Zaman", "B) Kamran Ali Afzal", "C) Abdullah Khan Sumbal", "D) Jawad Rafique Malik"],
                correct: 0
            },
            {
                question: "Q15: Current Affairs - Which province officially launched the 'Kisan Card' scheme to provide subsidies on fertilizers and seeds?",
                options: ["A) Sindh", "B) Punjab", "C) KPK", "D) Balochistan"],
                correct: 1
            },

            // --- SINDH ---
            {
                question: "Q16: Current Affairs - Who is the current Chief Minister of Sindh in 2026?",
                options: ["A) Murad Ali Shah", "B) Kamran Tessori", "C) Syed Qaim Ali Shah", "D) Maqbool Baqar"],
                correct: 0
            },
            {
                question: "Q17: Current Affairs - Who is the current Governor of Sindh in 2026?",
                options: ["A) Ishrat-ul-Ebad", "B) Saeed-uz-Zaman Siddiqui", "C) Kamran Tessori", "D) Mohammad Zubair"],
                correct: 2
            },
            {
                question: "Q18: Current Affairs - Who is the current Speaker of the Sindh Assembly?",
                options: ["A) Syed Awais Qadir Shah", "B) Agha Siraj Durrani", "C) Rehana Leghari", "D) Nisar Ahmad Khuhro"],
                correct: 0
            },
            {
                question: "Q19: Current Affairs - Who is the current Deputy Speaker of the Sindh Assembly?",
                options: ["A) Anthony Naveed", "B) Rehana Leghari", "C) Shehla Raza", "D) None of these"],
                correct: 0
            },
            {
                question: "Q20: Current Affairs - Who is the current Inspector General (IG) of Sindh Police?",
                options: ["A) Ghulam Nabi Memon", "B) Riffat Mukhtar", "C) Raja Umar Khattab", "D) Mushtaq Mahar"],
                correct: 0
            },
            {
                question: "Q21: Current Affairs - Who is the current Chief Secretary of Sindh?",
                options: ["A) Asif Hyder Shah", "B) Dr. Fakhre Alam Irfan", "C) Sohail Rajput", "D) Mumtaz Ali Shah"],
                correct: 0
            },
            {
                question: "Q22: Current Affairs - In 2026, the Peoples Bus Service launched new electric routes in which major city of Sindh?",
                options: ["A) Hyderabad", "B) Sukkur", "C) Karachi", "D) Larkana"],
                correct: 2
            },
            {
                question: "Q23: Current Affairs - Which province became the first to regularize land ownership rights for slum (Katchi Abadi) dwellers under a new 2026 housing initiative?",
                options: ["A) Punjab", "B) Sindh", "C) KPK", "D) Balochistan"],
                correct: 1
            },

            // --- BALOCHISTAN ---
            {
                question: "Q24: Current Affairs - Who is the current Chief Minister of Balochistan in 2026?",
                options: ["A) Mir Sarfraz Bugti", "B) Jam Kamal Khan", "C) Abdul Quddus Bizenjo", "D) Ali Mardan Domki"],
                correct: 0
            },
            {
                question: "Q25: Current Affairs - Who is serving as the Governor of Balochistan in 2026?",
                options: ["A) Abdul Wali Kakar", "B) Jaffar Khan Mandokhail", "C) Amanullah Khan Yasinzai", "D) Owais Ahmed Ghani"],
                correct: 1
            },
            {
                question: "Q26: Current Affairs - Who is the current Speaker of the Balochistan Assembly?",
                options: ["A) Captain (R) Abdul Khaliq Achakzai", "B) Jan Muhammad Jamali", "C) Mir Quddus Bizenjo", "D) Aslam Bhootani"],
                correct: 0
            },
            {
                question: "Q27: Current Affairs - Who is the current Deputy Speaker of the Balochistan Assembly?",
                options: ["A) Ghazala Gola", "B) Mir Babar Khettran", "C) Sardar Babar Musa Khel", "D) None of these"],
                correct: 0
            },
            {
                question: "Q28: Current Affairs - Who is the current Inspector General (IG) of Balochistan Police?",
                options: ["A) Moazzam Jah Ansari", "B) Abdul Khaliq Sheikh", "C) Rai Tahir", "D) Muhammad Tahir Rai"],
                correct: 0
            },
            {
                question: "Q29: Current Affairs - Who is the current Chief Secretary of Balochistan?",
                options: ["A) Shakeel Qadir Khan", "B) Abdul Aziz Uqaili", "C) Fazeel Asghar", "D) None of these"],
                correct: 0
            },
            {
                question: "Q30: Current Affairs - The strategic Gwadar Port, which observed a major trade boost in early 2026, is located in which province?",
                options: ["A) Sindh", "B) Balochistan", "C) Punjab", "D) KPK"],
                correct: 1
            },

            // --- GILGIT BALTISTAN ---
            {
                question: "Q31: Current Affairs - Who is the current Chief Minister of Gilgit-Baltistan in 2026?",
                options: ["A) Khalid Khurshid", "B) Gulbar Khan", "C) Hafiz Hafeez-ur-Rehman", "D) Mir Afzal"],
                correct: 1
            },
            {
                question: "Q32: Current Affairs - Who is the current Governor of Gilgit-Baltistan in 2026?",
                options: ["A) Syed Mehdi Shah", "B) Raja Jalal Hussain Maqpoon", "C) Mir Ghazanfar Ali Khan", "D) Chaudhry Muhammad Barjees Tahir"],
                correct: 0
            },
            {
                question: "Q33: Current Affairs - Who is the current Speaker of the Gilgit Baltistan Assembly?",
                options: ["A) Nazir Ahmed", "B) Amjad Zaidi", "C) Fida Muhammad Nashad", "D) Wazir Baig"],
                correct: 0
            },
            {
                question: "Q34: Who is the current Inspector General (IG) of Gilgit-Baltistan Police?",
                options: ["A) Afzal Mehmood Butt", "B) Saeed Wazir", "C) Muhammad Saeed", "D) Sanaullah Abbasi"],
                correct: 0
            },

            // --- FEDERAL & GENERAL PAKISTAN CURRENT AFFAIRS ---
            {
                question: "Q35:  Who is the current President of Pakistan in 2026?",
                options: ["A) Asif Ali Zardari", "B) Dr. Arif Alvi", "C) Mamnoon Hussain", "D) Nawaz Sharif"],
                correct: 0
            },
            {
                question: "Q36: Who is the current Prime Minister of Pakistan?",
                options: ["A) Nawaz Sharif", "B) Asif Zardari", "C) Shahbaz Sharif", "D) Imran Khan"],
                correct: 2
            },
            {
                question: "Q37: Who is the current Chief Justice of Pakistan (CJP) in 2026?",
                options: ["A) Justice Yahya Afridi", "B) Justice Qazi Faez Isa", "C) Justice Umar Ata Bandial", "D) Justice Mansoor Ali Shah"],
                correct: 0
            },
            {
                question: "Q38: Who is the current Chief Election Commissioner (CEC) of Pakistan?",
                options: ["A) Sikandar Sultan Raja", "B) Fakhruddin G Ebrahim", "C) Sardar Muhammad Raza", "D) None of these"],
                correct: 0
            },
            {
                question: "Q39: Current Affairs - Who is the current Chairman of the Joint Chiefs of Staff Committee (CJCSC) of Pakistan?",
                options: ["A) General Sahir Shamshad Mirza", "B) General Asim Munir", "C) General Nadeem Raza", "D) General Zubair Hayat"],
                correct: 0
            },
            {
                question: "Q40: Current Affairs - Who is the current Chief of Army Staff (COAS) of Pakistan?",
                options: ["A) General Qamar Javed Bajwa", "B) General Asim Munir", "C) General Raheel Sharif", "D) General Sahir Shamshad"],
                correct: 1
            },
            {
                question: "Q41: Current Affairs - Who is the current Chairman of Senate of Pakistan?",
                options: ["A) Yusuf Raza Gilani", "B) Sadiq Sanjrani", "C) Raza Rabbani", "D) Mir Jan Muhammad Jamali"],
                correct: 0
            },
            {
                question: "Q42: Current Affairs - Who is the current Speaker of the National Assembly of Pakistan?",
                options: ["A) Sardar Ayaz Sadiq", "B) Raja Pervaiz Ashraf", "C) Asad Qaiser", "D) Fahmida Mirza"],
                correct: 0
            },
            {
                question: "Q43: Current Affairs - Who is the current Federal Minister for Finance in Pakistan?",
                options: ["A) Muhammad Aurangzeb", "B) Ishaq Dar", "C) Miftah Ismail", "D) Shaukat Tarin"],
                correct: 0
            },
            {
                question: "Q44: Current Affairs - Who is the current Federal Minister for Foreign Affairs in Pakistan?",
                options: ["A) Ishaq Dar", "B) Bilawal Bhutto Zardari", "C) Shah Mehmood Qureshi", "D) Khawaja Asif"],
                correct: 0
            },
            {
                question: "Q45: Current Affairs - Who is the current Governor of the State Bank of Pakistan (SBP)?",
                options: ["A) Jameel Ahmad", "B) Reza Baqir", "C) Yaseen Anwar", "D) Shamshad Akhtar"],
                correct: 0
            },
            {
                question: "Q46: Current Affairs - Pakistan recently signed a major eco-tourism and green development project with which country in mid-2026?",
                options: ["A) China", "B) Saudi Arabia", "C) United Arab Emirates", "D) Turkey"],
                correct: 1
            },

            // --- GLOBAL CURRENT AFFAIRS 2026 ---
            {
                question: "Q47: Current Affairs - In February 2026, The United States launched which joint military operation alongside Israel?",
                options: ["A) Operation Desert Shield", "B) Operation Epic Fury", "C) Operation Project Freedom", "D) None of these"],
                correct: 1 // Fixed option targeting Operation Epic Fury
            },
            {
                question: "Q48: Current Affairs - Which edition of the G7 summit is being held in France in 2026?",
                options: ["A) 52nd", "B) 53rd", "C) 54th", "D) None of these"],
                correct: 0
            },
            {
                question: "Q49: Current Affairs - What is the theme of International Tea Day 2026?",
                options: ["A) Tea and Fair Transaction", "B) Tea for Better Lives", "C) Sustaining Tea, Supporting Communities", "D) None of these"],
                correct: 3 // Fixed: The real theme is "Fostering Growth and Inclusion"
            },
            {
                question: "Q50: Current Affairs - Which country is hosting the ICC Men's T20 World Cup in 2026 jointly?",
                options: ["A) Australia and New Zealand", "B) India and Sri Lanka", "C) England and Wales", "D) South Africa and Namibia"],
                correct: 1
            },
            {
                question: "Q51: Current Affairs - Who is the current Prime Minister of Pakistan?",
                options: ["A) Nawaz Sharif", "B) Asif Zardari", "C) Shahbaz Sharif", "D) Hassan Nawaz"],
                correct: 2
            },
            {
                question: "Q52: Current Affairs - In February 2026, The United States launched which joint military operation alongside Israel?",
                options: ["A) Operation Desert Shield", "B) Operation Epic Fury", "C) Operation Project Freedom", "D) None of these"],
                correct: 1 // Fixed duplicate
            },
            {
                question: "Q53: Current Affairs - Which edition of the G7 summit being held in France in 2026?",
                options: ["A) 52nd", "B) 53rd", "C) 54th", "D) None of these"],
                correct: 0
            },
            {
                question: "Q54: Current Affairs - What is the theme of International Tea Day 2026?",
                options: ["A) Tea and Fair Transaction", "B) Tea for Better Lives", "C) Sustaining Tea, Supporting Communities", "D) None of these"],
                correct: 3 // Fixed duplicate
            },
  {
    question: "Q55: The first US President to visit Pakistan was?",
    options: ["A) Harry Truman", "B) Richard Nixon", "C) John F. Kennedy", "D) Dwight D. Eisenhower"],
    correct: 3
  },
  {
    question: "Q56: In which month and year did US President Dwight D. Eisenhower visit Pakistan?",
    options: ["A) December 1956", "B) December 1959", "C) October 1958", "D) August 1947"],
    correct: 1
  },
  {
    question: "Q57: Dwight D. Eisenhower, the first US President to visit Pakistan, was the _____ President of the United States.",
    options: ["A) 32nd", "B) 33rd", "C) 34th", "D) 35th"],
    correct: 2
  },
  {
    question: "Q58: Nobel Prize ceremonies began in which year?",
    options: ["A) 1895", "B) 1898", "C) 1901", "D) 1905"],
    correct: 2
  },
  {
    question: "Q59: In which year was the Economics Nobel Prize added to the Nobel categories?",
    options: ["A) 1901", "B) 1950", "C) 1969", "D) 1975"],
    correct: 2
  },
  {
    question: "Q60: Dr. Abdus Salam won Pakistan's first Nobel Prize in Physics in which year?",
    options: ["A) 1979", "B) 1984", "C) 1999", "D) 2014"],
    correct: 0
  },
  {
    question: "Q61: Where is the Headquarters of OIC (Organisation of Islamic Cooperation)?",
    options: ["A) Riyadh", "B) Cairo", "C) Jeddah", "D) Istanbul"],
    correct: 2
  },
  {
    question: "Q62: Where was the OIC (Organisation of Islamic Cooperation) officially established?",
    options: ["A) Jeddah, Saudi Arabia", "B) Tehran, Iran", "C) Rabat, Morocco", "D) Cairo, Egypt"],
    correct: 2
  },
  {
    question: "Q63: In which year and month was the OIC established following an arson attack on Al-Aqsa Mosque?",
    options: ["A) September 1965", "B) September 1969", "C) October 1973", "D) August 1947"],
    correct: 1
  },
  {
    question: "Q64: What is the capital of Kazakhstan, which was renamed back to its original name in 2022?",
    options: ["A) Almaty", "B) Bishkek", "C) Astana", "D) Tashkent"],
    correct: 2
  },
  {
    question: "Q65: Which country is known as the largest landlocked country in the world by area?",
    options: ["A) Mongolia", "B) Kazakhstan", "C) Uzbekistan", "D) Chad"],
    correct: 1
  },
  {
    question: "Q66: Where is the Headquarters of the United Nations Organization (UNO) located?",
    options: ["A) Washington D.C.", "B) Geneva", "C) London", "D) New York"],
    correct: 3
  },
  {
    question: "Q67: The 'Rising Sun' is the national symbol and nickname of which country?",
    options: ["A) China", "B) South Korea", "C) India", "D) Japan"],
    correct: 3
  },
  {
    question: "Q68: What is the name of Iran's military operation launched against Israel in April 2024?",
    options: ["A) Operation Al-Aqsa", "B) Operation True Promise", "C) Operation Iron Sword", "D) Operation Prosperity Guardian"],
    correct: 1
  },
  {
    question: "Q69: Which natural resource is considered the most important asset of the Arabian (Gulf) countries?",
    options: ["A) Gold", "B) Natural Gas", "C) Oil (Petroleum)", "D) Diamonds"],
    correct: 2
  },
  {
    question: "Q70: Punjab has how many GENERAL seats in the National Assembly of Pakistan?",
    options: ["A) 101 seats", "B) 121 seats", "C) 141 seats", "D) 161 seats"],
    correct: 2
  },
  {
    question: "Q71: Sindh was separated from the Bombay Presidency and made a separate province in which year?",
    options: ["A) 1919", "B) 1930", "C) 1936", "D) 1940"],
    correct: 2
  },
  {
    question: "Q72: 'King Khan' of Pakistan this title is associated with which celebrity?",
    options: ["A) Shah Rukh Khan", "B) Dr. Abdul Qadeer Khan", "C) Imran Khan", "D) Jahangir Khan"],
    correct: 2
  },
  {
    question: "Q73: Fatima Jinnah wrote a book about her brother Quaid-e-Azam titled?",
    options: ["A) My Leader", "B) My Father", "C) My Brother", "D) Our Quaid"],
    correct: 2
  },
  {
    question: "Q74: Quaid-e-Azam Muhammad Ali Jinnah received the title 'Quaid-e-Azam' officially in which year?",
    options: ["A) 1934", "B) 1936", "C) 1938", "D) 1940"],
    correct: 2
  },
  {
    question: "Q75: Pakistan held the UNSC Presidency in which month/year?",
    options: ["A) March 2024", "B) July 2024", "C) January 2025", "D) June 2025"],
    correct: 2
  },
  {
    question: "Q76: Which constitution was proposed/enacted in 1962?",
    options: ["A) Iskander Mirza", "B) Ayub Khan", "C) Yahya Khan", "D) Z.A. Bhutto"],
    correct: 1
  },
  {
    question: "Q77: What was the 'World War II' mainly caused by?",
    options: ["A) Assassination of Archduke Franz Ferdinand", "B) Japanese attack on Pearl Harbor", "C) Germany's invasion of Poland + Hitler's expansionism", "D) Sinking of Lusitania"],
    correct: 2
  },
  {
    question: "Q78: 'Ababeel missile' is Pakistan's response to India's development of what technology?",
    options: ["A) Laser weapons", "B) Ballistic Missile Defence (BMD) System", "C) Nuclear submarines", "D) Hypersonic missiles"],
    correct: 1
  },
  {
    question: "Q79: 'Hindi-Urdu Controversy' started in which year?",
    options: ["A) 1857", "B) 1867", "C) 1875", "D) 1885"],
    correct: 1
  },
  {
    question: "Q80: What is the 2nd Round Table Conference year and who attended from India's Congress?",
    options: ["A) 1930 - Nehru attended", "B) 1931 - Gandhi attended", "C) 1932 - Jinnah attended", "D) 1929 - Congress boycotted"],
    correct: 1
  },
  {
    question: "Q81: What is the full form of 'NFC' in Pakistan's constitutional context?",
    options: ["A) National Fiscal Committee", "B) National Finance Corporation", "C) National Finance Commission", "D) National Federal Council"],
    correct:2
  },
  {
    question: "Q82: 'Operation Zarb-e-Azb' (2014) was launched by Pakistan against whom?",
    options: ["A) India", "B) Afghanistan", "C) TTP terrorists in FATA (North Waziristan)", "D) Iran"],
    correct: 2
  },
  {
    question: "Q83: 'SAARC Development Fund' HQ is located in which city?",
    options: ["A) Kathmandu", "B) New Delhi", "C) Dhaka", "D) Thimphu"],
    correct: 3
  },
  {
    question: "Q84: What is the term length for the UN Secretary-General?",
    options: ["A) 3 years", "B) 4 years", "C) 5 years, renewable (max 2 terms = 10 years)", "D) 6 years"],
    correct: 2
  },
];