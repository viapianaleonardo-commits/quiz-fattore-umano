const QUESTIONS = [
  {
    "id": "Q1",
    "num": 1,
    "q": "Accidents and engineering faults are",
    "opts": {
      "A": "declining but still notable.",
      "B": "significant and increasing.",
      "C": "stable and widely reported."
    },
    "ans": "B"
  },
  {
    "id": "Q2",
    "num": 2,
    "q": "Murphy's law is perpetuated mainly by",
    "opts": {
      "A": "inattention.",
      "B": "carelessness",
      "C": "complacency."
    },
    "ans": "C"
  },
  {
    "id": "Q3",
    "num": 3,
    "q": "Murphy's law can be regarded as the notion:",
    "opts": {
      "A": "If something can go wrong it will.",
      "B": "Errors are always due to neglect.",
      "C": "Blame rests with the last person."
    },
    "ans": "A"
  },
  {
    "id": "Q4",
    "num": 4,
    "q": "A company's safety policy should be defined in",
    "opts": {
      "A": "the Air Navigation Order documentation.",
      "B": "the approved Maintenance Planning Data.",
      "C": "the Maintenance Organization Exposition."
    },
    "ans": "C"
  },
  {
    "id": "Q5",
    "num": 5,
    "q": "Which of the following is least associated with the study of human factors?",
    "opts": {
      "A": "Clinical research.",
      "B": "Health and Safety.",
      "C": "Error assessments."
    },
    "ans": "A"
  },
  {
    "id": "Q6",
    "num": 6,
    "q": "The incident where a 737 lost oil from both engines is a direct result of",
    "opts": {
      "A": "poor design.",
      "B": "human error.",
      "C": "loose bolts."
    },
    "ans": "B"
  },
  {
    "id": "Q7",
    "num": 7,
    "q": "If a 737 had both engines serviced and lost oil from both engines in flight. This",
    "opts": {
      "A": "is a statistically expected coincidence.",
      "B": "would be a direct result of human error.",
      "C": "falls within accepted probability limits."
    },
    "ans": "B"
  },
  {
    "id": "Q8",
    "num": 8,
    "q": "What do you do when someone is hypothermic?",
    "opts": {
      "A": "Warm them up.",
      "B": "Hydrate them.",
      "C": "Give them alcohol to warm them."
    },
    "ans": "A"
  },
  {
    "id": "Q9",
    "num": 9,
    "q": "The percentage of accidents attributable to aircraft maintenance and inspection causes is",
    "opts": {
      "A": "declining steadily now.",
      "B": "significant and rising.",
      "C": "minor and declining now."
    },
    "ans": "B"
  },
  {
    "id": "Q10",
    "num": 10,
    "q": "What happened to contribute towards the incident in 1995 where a Boeing 737 lost oil pressure and had to divert?",
    "opts": {
      "A": "Both oil pressure warning systems were found to give erroneous readings due to a wiring fault.",
      "B": "The HP rotor drive covers of both engines had not been refitted after a boroscope inspection.",
      "C": "The boroscope inspection failed to detect critical wear on engine components during the review."
    },
    "ans": "B"
  },
  {
    "id": "Q11",
    "num": 11,
    "q": "What is the most common maintenance-related cause of in-flight engine shutdown?",
    "opts": {
      "A": "Incomplete installation.",
      "B": "Improper fault isolation.",
      "C": "Foreign object intrusion."
    },
    "ans": "A"
  },
  {
    "id": "Q12",
    "num": 12,
    "q": "Most engineering related incidents are due to",
    "opts": {
      "A": "fitting contaminated spare parts.",
      "B": "installing components incorrectly.",
      "C": "installing worn or old components."
    },
    "ans": "B"
  },
  {
    "id": "Q13",
    "num": 13,
    "q": "Which of these is most frequently cited as a contributing factor in aircraft accidents?",
    "opts": {
      "A": "System faults.",
      "B": "Communication.",
      "C": "ATC confusion."
    },
    "ans": "B"
  },
  {
    "id": "Q14",
    "num": 14,
    "q": "70 - 80% of the total focusing ability of the eye is carried out by the",
    "opts": {
      "A": "retina.",
      "B": "cornea.",
      "C": "macula."
    },
    "ans": "B"
  },
  {
    "id": "Q15",
    "num": 15,
    "q": "At what distance should a person without hearing difficulties be able to hear an average conversational voice in a quiet room?",
    "opts": {
      "A": "2 metres (6 feet).",
      "B": "3 metres (9 feet).",
      "C": "4 metres (13 feet)"
    },
    "ans": "A"
  },
  {
    "id": "Q16",
    "num": 16,
    "q": "A perforated ear drum could occur if",
    "opts": {
      "A": "you were exposed to intermittent noise above 25 kHz.",
      "B": "you frequently blew your nose with excessive force.",
      "C": "you were subjected to continuous noise below 8 kHz."
    },
    "ans": "B"
  },
  {
    "id": "Q17",
    "num": 17,
    "q": "How long is the short term memory good for remembering 7 items?",
    "opts": {
      "A": "30 to 60 seconds.",
      "B": "Up to 30 seconds.",
      "C": "Above 60 seconds."
    },
    "ans": "B"
  },
  {
    "id": "Q18",
    "num": 18,
    "q": "What is white finger?",
    "opts": {
      "A": "A disorder of the finger which may occur through continuous use of pneumatic tools because of reduced blood flow.",
      "B": "A condition where white blood cells deteriorate and cause progressive contamination of the finger tissue over time.",
      "C": "A chronic skin disorder that develops through prolonged and extensive exposure to industrial oils and solvents."
    },
    "ans": "A"
  },
  {
    "id": "Q19",
    "num": 19,
    "q": "When someone is working in an enclosed space (such a fuel tank), another person should be outside the space in constant communication",
    "opts": {
      "A": "to guide the tasks.",
      "B": "for audit purposes.",
      "C": "for safety reasons."
    },
    "ans": "C"
  },
  {
    "id": "Q20",
    "num": 20,
    "q": "The scientific study of measurements of the human body is known as",
    "opts": {
      "A": "biometric study.",
      "B": "applied physics.",
      "C": "anthropometrics."
    },
    "ans": "C"
  },
  {
    "id": "Q21",
    "num": 21,
    "q": "How long can the aural reflex protect the ear from loud noise?",
    "opts": {
      "A": "30 seconds.",
      "B": "45 seconds.",
      "C": "15 minutes."
    },
    "ans": "C"
  },
  {
    "id": "Q22",
    "num": 22,
    "q": "What part of the eye controls the amount of light that is allowed to enter the eye?",
    "opts": {
      "A": "The lens.",
      "B": "The iris.",
      "C": "The rods."
    },
    "ans": "B"
  },
  {
    "id": "Q23",
    "num": 23,
    "q": "Learning of a routine by repeated practice is known as",
    "opts": {
      "A": "reflex adaptation.",
      "B": "motor programming.",
      "C": "habitual encoding."
    },
    "ans": "B"
  },
  {
    "id": "Q24",
    "num": 24,
    "q": "The ear is used to detect",
    "opts": {
      "A": "air pressure.",
      "B": "sound levels.",
      "C": "acceleration."
    },
    "ans": "C"
  },
  {
    "id": "Q25",
    "num": 25,
    "q": "Light enters the eye through the",
    "opts": {
      "A": "cornea.",
      "B": "retina.",
      "C": "pupil."
    },
    "ans": "A"
  },
  {
    "id": "Q26",
    "num": 26,
    "q": "To focus on a near object, the lens of the eye must be",
    "opts": {
      "A": "elongated.",
      "B": "flattened.",
      "C": "thickened."
    },
    "ans": "C"
  },
  {
    "id": "Q27",
    "num": 27,
    "q": "Which type of memory is most susceptible to interference from external influences?",
    "opts": {
      "A": "Ultra long.",
      "B": "Long term.",
      "C": "Short term."
    },
    "ans": "C"
  },
  {
    "id": "Q28",
    "num": 28,
    "q": "Peripheral vision is detected by the",
    "opts": {
      "A": "lens.",
      "B": "iris.",
      "C": "rods."
    },
    "ans": "C"
  },
  {
    "id": "Q29",
    "num": 29,
    "q": "Extreme discomfort experienced by a maintenance engineer due to working in a confined space is known as",
    "opts": {
      "A": "claustrophobia.",
      "B": "social anxiety.",
      "C": "spatial stress."
    },
    "ans": "A"
  },
  {
    "id": "Q30",
    "num": 30,
    "q": "Which light-sensitive cells in the retina of the eye provide colour vision?",
    "opts": {
      "A": "The rods.",
      "B": "The cones.",
      "C": "Both the rods and the cones."
    },
    "ans": "B"
  },
  {
    "id": "Q31",
    "num": 31,
    "q": "What type of lens is used to overcome short sightedness?",
    "opts": {
      "A": "Concave.",
      "B": "Bifocal.",
      "C": "Convex."
    },
    "ans": "A"
  },
  {
    "id": "Q32",
    "num": 32,
    "q": "The type of memory which is most easily influenced by a person's expectations of what should have happened is the",
    "opts": {
      "A": "echoic memories.",
      "B": "semantic memory.",
      "C": "episodic memory."
    },
    "ans": "C"
  },
  {
    "id": "Q33",
    "num": 33,
    "q": "The inability for the eyes to accommodate sufficiently is known as",
    "opts": {
      "A": "presbyopia.",
      "B": "strabismus.",
      "C": "astigmatism."
    },
    "ans": "A"
  },
  {
    "id": "Q34",
    "num": 34,
    "q": "An aircraft maintenance engineer who wears glasses or contact lenses should",
    "opts": {
      "A": "not require their duties to be restricted providing they wear their glasses/contact lenses at all times they carry out their duties.",
      "B": "have their duties restricted to non-critical maintenance tasks unless they can demonstrate adequate corrected vision during annual review.",
      "C": "not require their duties to be restricted providing they have frequent checks to ensure the adequacy of their glasses/ contact lenses."
    },
    "ans": "C"
  },
  {
    "id": "Q35",
    "num": 35,
    "q": "Ultra short term memory has a duration of about",
    "opts": {
      "A": "5 seconds.",
      "B": "8 seconds.",
      "C": "2 seconds."
    },
    "ans": "C"
  },
  {
    "id": "Q36",
    "num": 36,
    "q": "What type of lens is used to correct long sightedness?",
    "opts": {
      "A": "Planar.",
      "B": "Convex.",
      "C": "Tinted."
    },
    "ans": "B"
  },
  {
    "id": "Q37",
    "num": 37,
    "q": "Visual Acuity is the ability",
    "opts": {
      "A": "to distinguish between different colour wavelengths clearly.",
      "B": "to detect and track moving objects within the peripheral area.",
      "C": "of the eye to discriminate sharp detail at varying distances."
    },
    "ans": "C"
  },
  {
    "id": "Q38",
    "num": 38,
    "q": "The 'working memory' is",
    "opts": {
      "A": "semantic memories.",
      "B": "short term memory.",
      "C": "procedural memory."
    },
    "ans": "B"
  },
  {
    "id": "Q39",
    "num": 39,
    "q": "Colour defective vision affects",
    "opts": {
      "A": "almost 1 in 10 of men.",
      "B": "more women than males.",
      "C": "about 1 in 10 of women."
    },
    "ans": "A"
  },
  {
    "id": "Q40",
    "num": 40,
    "q": "At lower light levels, the visual sensing is performed mainly by the",
    "opts": {
      "A": "lens.",
      "B": "iris.",
      "C": "rods."
    },
    "ans": "C"
  },
  {
    "id": "Q41",
    "num": 41,
    "q": "If an image formed on the retina of the eye is inverted relative to the viewers normal perception of the image, the viewer will",
    "opts": {
      "A": "feel quite disoriented.",
      "B": "mentally correct images.",
      "C": "behave and feel normal."
    },
    "ans": "C"
  },
  {
    "id": "Q42",
    "num": 42,
    "q": "People with colour defective vision usually have difficulty differentiating between",
    "opts": {
      "A": "red and green.",
      "B": "blue and grey.",
      "C": "black and white."
    },
    "ans": "A"
  },
  {
    "id": "Q43",
    "num": 43,
    "q": "The 'cocktail party effect' is descriptive of",
    "opts": {
      "A": "selective attention.",
      "B": "sustained attention.",
      "C": "automatic attention."
    },
    "ans": "A"
  },
  {
    "id": "Q44",
    "num": 44,
    "q": "Hypermetropia is the medical name for",
    "opts": {
      "A": "colour blindness.",
      "B": "long sightedness.",
      "C": "tunnel blindness."
    },
    "ans": "B"
  },
  {
    "id": "Q45",
    "num": 45,
    "q": "What range of sound is usually impaired first with the onset of presbycusis?",
    "opts": {
      "A": "High pitch sound.",
      "B": "Low pitch sounds.",
      "C": "Mid range sounds."
    },
    "ans": "A"
  },
  {
    "id": "Q46",
    "num": 46,
    "q": "The amount of light which is allowed to enter the eye can vary by a factor of",
    "opts": {
      "A": "2:1.",
      "B": "5:1.",
      "C": "1:5."
    },
    "ans": "B"
  },
  {
    "id": "Q47",
    "num": 47,
    "q": "Presbyopia often effects the eyes of people after the age of",
    "opts": {
      "A": "55.",
      "B": "40.",
      "C": "70."
    },
    "ans": "B"
  },
  {
    "id": "Q48",
    "num": 48,
    "q": "From what age does hearing ability normally begin to decline?",
    "opts": {
      "A": "30.",
      "B": "40.",
      "C": "50."
    },
    "ans": "A"
  },
  {
    "id": "Q49",
    "num": 49,
    "q": "A person with 20/40 vision has",
    "opts": {
      "A": "worse eyesight as a person with 20/20 vision.",
      "B": "better eyesight than someone with 20/20 vision.",
      "C": "equal eyesight to a person with 20/20 vision."
    },
    "ans": "A"
  },
  {
    "id": "Q50",
    "num": 50,
    "q": "Long term memory capacity is usually",
    "opts": {
      "A": "unlimited.",
      "B": "4-8 years.",
      "C": "12 months."
    },
    "ans": "A"
  },
  {
    "id": "Q51",
    "num": 51,
    "q": "The memory can be aided by",
    "opts": {
      "A": "a checklist.",
      "B": "peer review.",
      "C": "task recall."
    },
    "ans": "A"
  },
  {
    "id": "Q52",
    "num": 52,
    "q": "In AWN 47 what is the recommended hearing test?",
    "opts": {
      "A": "The ability to hear an average conversation voice at a distance of 10 feet.",
      "B": "The ability to hear a specific calibrated tone at a distance of 8 feet.",
      "C": "The ability to hear an average conversation voice at a distance of 6 feet."
    },
    "ans": "C"
  },
  {
    "id": "Q53",
    "num": 53,
    "q": "Iconic memory",
    "opts": {
      "A": "stores auditory information and lasts up to 2 seconds.",
      "B": "stores visual information and lasts up to 1/2 second.",
      "C": "stores visual information and lasts up to 2 seconds."
    },
    "ans": "B"
  },
  {
    "id": "Q54",
    "num": 54,
    "q": "The first stage in information processing is",
    "opts": {
      "A": "evaluation.",
      "B": "memorizing.",
      "C": "perception."
    },
    "ans": "C"
  },
  {
    "id": "Q55",
    "num": 55,
    "q": "Information, if not rehearsed is lost in",
    "opts": {
      "A": "10 - 20 seconds.",
      "B": "40 - 60 seconds.",
      "C": "30 - 40 seconds."
    },
    "ans": "A"
  },
  {
    "id": "Q56",
    "num": 56,
    "q": "In AWN 47, what is the standard hearing test?",
    "opts": {
      "A": "The ability to hear a conversation in a quiet room at 2 metres.",
      "B": "The ability to hear a conversation in a quiet room at 10 metres.",
      "C": "The ability to hear a conversation in a noisy room at 2 metres."
    },
    "ans": "A"
  },
  {
    "id": "Q57",
    "num": 57,
    "q": "Information in the short term memory not rehearsed will be lost in",
    "opts": {
      "A": "10 - 20 seconds.",
      "B": "30 - 60 seconds.",
      "C": "50 - 90 seconds."
    },
    "ans": "A"
  },
  {
    "id": "Q58",
    "num": 58,
    "q": "What is the CAA standard for vision?",
    "opts": {
      "A": "Unaided satisfactory vision.",
      "B": "Acceptable corrected vision.",
      "C": "Minimum 20/40 vision rating."
    },
    "ans": "B"
  },
  {
    "id": "Q59",
    "num": 59,
    "q": "In the human eye most of the refraction required to bring an image into focus on the retina is accomplished by the",
    "opts": {
      "A": "retina.",
      "B": "sclera.",
      "C": "cornea."
    },
    "ans": "C"
  },
  {
    "id": "Q60",
    "num": 60,
    "q": "The average capacity of the working memory is about",
    "opts": {
      "A": "7 chunks of information.",
      "B": "4 chunks of information.",
      "C": "12 chunks of information."
    },
    "ans": "A"
  },
  {
    "id": "Q61",
    "num": 61,
    "q": "The retina is situated",
    "opts": {
      "A": "behind the iris adjacent to the lens tissue.",
      "B": "in front of the lens near the corneal layer.",
      "C": "at the back of the eye with the optic nerve."
    },
    "ans": "C"
  },
  {
    "id": "Q62",
    "num": 62,
    "q": "Motor programme refers to",
    "opts": {
      "A": "a structured computer software system designed to track maintenance actions.",
      "B": "a task that has been carried out so many times that it becomes automatic.",
      "C": "a task that has been encoded into the short term memory through repetition."
    },
    "ans": "B"
  },
  {
    "id": "Q63",
    "num": 63,
    "q": "Memory which can be influenced by a persons expectations of what should have happened is",
    "opts": {
      "A": "implicit.",
      "B": "semantic.",
      "C": "episodic."
    },
    "ans": "C"
  },
  {
    "id": "Q64",
    "num": 64,
    "q": "Information in the long term memory",
    "opts": {
      "A": "is rarely used.",
      "B": "is durable, and forgetting is usually a failure to retrieve it.",
      "C": "has a capacity of about seven items."
    },
    "ans": "B"
  },
  {
    "id": "Q65",
    "num": 65,
    "q": "How many things can be stored in the short term memory?",
    "opts": {
      "A": "0 - 5.",
      "B": "5 - 9.",
      "C": "10-15."
    },
    "ans": "B"
  },
  {
    "id": "Q66",
    "num": 66,
    "q": "In the eye, the cones are used mainly in",
    "opts": {
      "A": "bright light to give fine detail.",
      "B": "low light for colour contrast.",
      "C": "low light to detect edge movement."
    },
    "ans": "A"
  },
  {
    "id": "Q67",
    "num": 67,
    "q": "A person suffering from presbyopia would normally",
    "opts": {
      "A": "wear spectacles when reading or carrying out close detail work.",
      "B": "have impaired colour vision requiring restricted task assignments.",
      "C": "be unable to focus on distant objects without corrective lenses."
    },
    "ans": "A"
  },
  {
    "id": "Q68",
    "num": 68,
    "q": "Noise signals are carried to the brain by the",
    "opts": {
      "A": "somatic nerves.",
      "B": "auditory nerve.",
      "C": "vestibular nerve."
    },
    "ans": "B"
  },
  {
    "id": "Q69",
    "num": 69,
    "q": "Poking sharp objects into the ear should be avoided as it is likely to result in",
    "opts": {
      "A": "permanent cochlear distortion.",
      "B": "auditory nerve fibre severing.",
      "C": "tympanic membrane perforation."
    },
    "ans": "C"
  },
  {
    "id": "Q70",
    "num": 70,
    "q": "Attention Getters are designed to",
    "opts": {
      "A": "alert without task interruption.",
      "B": "direct focus onto the given task.",
      "C": "get the operators full attention."
    },
    "ans": "C"
  },
  {
    "id": "Q71",
    "num": 71,
    "q": "At what maximum frequency does the human ear hear?",
    "opts": {
      "A": "16 kHz.",
      "B": "10 kHz.",
      "C": "20 kHz."
    },
    "ans": "C"
  },
  {
    "id": "Q72",
    "num": 72,
    "q": "Motor programmes",
    "opts": {
      "A": "are automatic behavioural responses to stimuli.",
      "B": "require deliberate conscious effort to initiate.",
      "C": "are stored as working rules in long term memory."
    },
    "ans": "C"
  },
  {
    "id": "Q73",
    "num": 73,
    "q": "The pupil of the eye grows smaller",
    "opts": {
      "A": "when the cornea adjusts to light.",
      "B": "to assist the fovea in focusing.",
      "C": "in condition of increased light."
    },
    "ans": "C"
  },
  {
    "id": "Q74",
    "num": 74,
    "q": "Conductive deafness can be caused by damage to the",
    "opts": {
      "A": "cochlea.",
      "B": "otolith.",
      "C": "ossicle."
    },
    "ans": "C"
  },
  {
    "id": "Q75",
    "num": 75,
    "q": "Detail is best sensed by the ______ and movement best sensed by the ______.",
    "opts": {
      "A": "cones, periphery.",
      "B": "periphery, fovea.",
      "C": "fovea, periphery."
    },
    "ans": "C"
  },
  {
    "id": "Q76",
    "num": 76,
    "q": "If a person is colour blind, which colours would be most difficult to see?",
    "opts": {
      "A": "Red and green.",
      "B": "Blue and pink.",
      "C": "Grey and blue."
    },
    "ans": "A"
  },
  {
    "id": "Q77",
    "num": 77,
    "q": "Myopia is _______ and a ______ lens is needed to correct it.",
    "opts": {
      "A": "long sightedness, concave.",
      "B": "short sightedness, convex.",
      "C": "short sightedness, concave."
    },
    "ans": "C"
  },
  {
    "id": "Q78",
    "num": 78,
    "q": "The Otoliths detect",
    "opts": {
      "A": "angular acceleration.",
      "B": "linear acceleration.",
      "C": "rotational movement."
    },
    "ans": "B"
  },
  {
    "id": "Q79",
    "num": 79,
    "q": "The nose",
    "opts": {
      "A": "filters and cools the air before it enters the lungs.",
      "B": "filters, warms and moistens the air into the lungs.",
      "C": "filters, warms and dries air as it enters the lungs."
    },
    "ans": "B"
  },
  {
    "id": "Q80",
    "num": 80,
    "q": "The most common cause of myopia is",
    "opts": {
      "A": "weak lens refraction.",
      "B": "a flattened eye shape.",
      "C": "an elongated eyeball."
    },
    "ans": "C"
  },
  {
    "id": "Q81",
    "num": 81,
    "q": "What is peer group pressure?",
    "opts": {
      "A": "The authority that management exercises over its staff.",
      "B": "Our behaviour influenced by our friends and colleagues.",
      "C": "The influence an individual has over a group of people."
    },
    "ans": "B"
  },
  {
    "id": "Q82",
    "num": 82,
    "q": "A regular behaviour of an individual is known as",
    "opts": {
      "A": "trait.",
      "B": "habit.",
      "C": "ethic."
    },
    "ans": "B"
  },
  {
    "id": "Q83",
    "num": 83,
    "q": "In a discussion, the person who is most likely to be agreed with is",
    "opts": {
      "A": "the one who repeats a point often.",
      "B": "the person who argues most firmly.",
      "C": "the person with the highest status."
    },
    "ans": "C"
  },
  {
    "id": "Q84",
    "num": 84,
    "q": "An engineer who has developed his own way of performing a task",
    "opts": {
      "A": "is in regular violation.",
      "B": "is improving efficiency.",
      "C": "demonstrates initiative."
    },
    "ans": "A"
  },
  {
    "id": "Q85",
    "num": 85,
    "q": "The aim of a human factors programme within an organisation is",
    "opts": {
      "A": "to protect the health and safety of all maintenance personnel by systematically reducing the frequency of workplace accidents.",
      "B": "to optimize the relationship between maintenance personnel and systems with a view to improving safety, efficiency and well-being.",
      "C": "to reduce operational costs by systematically increasing efficiency, safety and quality while decreasing waste from human error."
    },
    "ans": "B"
  },
  {
    "id": "Q86",
    "num": 86,
    "q": "An aircraft engineer who has \"responsibility\"",
    "opts": {
      "A": "must hold a valid licence for the specific aircraft type and all associated components and systems.",
      "B": "are liable to be called to account as being in charge or control of, or answerable for something.",
      "C": "holds a senior management position within the organizational hierarchy and oversees all operations."
    },
    "ans": "B"
  },
  {
    "id": "Q87",
    "num": 87,
    "q": "The impact of human factors and human error is most important to",
    "opts": {
      "A": "technicians and engineers who carry out hands-on maintenance activities.",
      "B": "planners and managers who are responsible for scheduling maintenance work.",
      "C": "it is equally important to technicians, engineers, planners and managers."
    },
    "ans": "C"
  },
  {
    "id": "Q88",
    "num": 88,
    "q": "Diffusion of responsibility may occur",
    "opts": {
      "A": "to an individual working as a member of a team.",
      "B": "regardless of whether someone works alone or not.",
      "C": "to an individual who is working independently."
    },
    "ans": "A"
  },
  {
    "id": "Q89",
    "num": 89,
    "q": "Risky shift is",
    "opts": {
      "A": "the likelihood of being assigned to a maintenance task which carries some element of physical risk or potential danger.",
      "B": "the term used to describe an inadequate handover process between shift teams that leads to errors in maintenance work.",
      "C": "the tendency for a group of workers to arrive at a course of action which is riskier than that which any individual would have chosen alone."
    },
    "ans": "C"
  },
  {
    "id": "Q90",
    "num": 90,
    "q": "To ensure that a technician remains reasonably current on the aircraft types to which they hold authorizations, they are required that",
    "opts": {
      "A": "they have completed all required annual continuation and refresher training courses as specified by the competent authority for every aircraft type approved.",
      "B": "they are involved in at least 6 months of actual aircraft maintenance experience in any 2 year period without additional continuation or refresher required.",
      "C": "they are involved in at least 6 months of actual aircraft maintenance experience in any 2 year period and they have appropriate continuation/refresher training."
    },
    "ans": "C"
  },
  {
    "id": "Q91",
    "num": 91,
    "q": "The difference between what a person 'can' do and what he 'will' do is largely determined by his",
    "opts": {
      "A": "motivation.",
      "B": "experience.",
      "C": "competence."
    },
    "ans": "A"
  },
  {
    "id": "Q92",
    "num": 92,
    "q": "Whose responsibility is it that an engineer remains current on new technology and procedures?",
    "opts": {
      "A": "The employer`s.",
      "B": "His supervisor.",
      "C": "The engineer`s."
    },
    "ans": "C"
  },
  {
    "id": "Q93",
    "num": 93,
    "q": "According to Maslow, safety needs (protection from potentially dangerous objects or situations)",
    "opts": {
      "A": "is the final need fulfilled once all others have been satisfied.",
      "B": "is second only to physiological needs (food drink, oxygen etc.).",
      "C": "is the most fundamental and basic of all human physiological needs."
    },
    "ans": "B"
  },
  {
    "id": "Q94",
    "num": 94,
    "q": "The symptoms of de-motivation are very similar to the symptoms of",
    "opts": {
      "A": "stress.",
      "B": "apathy.",
      "C": "tedium."
    },
    "ans": "A"
  },
  {
    "id": "Q95",
    "num": 95,
    "q": "The desire of an individual to 'conform' to a group by allowing one's opinions, attitudes and actions to be affected by prevailing conditions is known as",
    "opts": {
      "A": "peer pressure.",
      "B": "social esteem.",
      "C": "group anxiety."
    },
    "ans": "A"
  },
  {
    "id": "Q96",
    "num": 96,
    "q": "Confirmation bias is",
    "opts": {
      "A": "a systematic error in work carried out by a supervisor who has also independently inspected and subsequently signed off on their own work.",
      "B": "a formal independent inspection of completed work carried out by a qualified inspector or supervisor to verify compliance with standards.",
      "C": "the subconscious attention to evidence which confirms an engineer's beliefs, and inattention to evidence which contradicts his beliefs."
    },
    "ans": "C"
  },
  {
    "id": "Q97",
    "num": 97,
    "q": "A person with low self-esteem is",
    "opts": {
      "A": "more likely to conform to peer pressure.",
      "B": "less likely to conform to peer pressure.",
      "C": "unaffected by peer pressure in decisions."
    },
    "ans": "A"
  },
  {
    "id": "Q98",
    "num": 98,
    "q": "Motivation is",
    "opts": {
      "A": "a system of incentives designed to cut errors.",
      "B": "a reward or penalty used to boost productivity.",
      "C": "the thing that drives someone to do something."
    },
    "ans": "C"
  },
  {
    "id": "Q99",
    "num": 99,
    "q": "Peer pressure is",
    "opts": {
      "A": "the perceived pressure to carry out a task in the same way your colleagues would.",
      "B": "the perceived pressure to conform to what you believe your colleagues expect of you.",
      "C": "the formal obligation to work according to published company guidelines and standards."
    },
    "ans": "B"
  },
  {
    "id": "Q100",
    "num": 100,
    "q": "The eyesight of an engineer is the responsibility of",
    "opts": {
      "A": "the employer.",
      "B": "the optician.",
      "C": "the engineer."
    },
    "ans": "C"
  },
  {
    "id": "Q101",
    "num": 101,
    "q": "A good team is one where every member has",
    "opts": {
      "A": "a leader.",
      "B": "an input.",
      "C": "one role."
    },
    "ans": "B"
  },
  {
    "id": "Q102",
    "num": 102,
    "q": "AWN 47 states that the engineer",
    "opts": {
      "A": "is accountable for all signed work.",
      "B": "must verify work before he signs.",
      "C": "does not report for work if unfit."
    },
    "ans": "C"
  },
  {
    "id": "Q103",
    "num": 103,
    "q": "An effective group work is when",
    "opts": {
      "A": "everyone contributes in some way.",
      "B": "all members share ideas and views.",
      "C": "everyone completes their own task."
    },
    "ans": "A"
  },
  {
    "id": "Q104",
    "num": 104,
    "q": "Which of the following defines a peer pressure situation?",
    "opts": {
      "A": "Your supervising manager pressuring you to complete the task on time.",
      "B": "Your partner insisting that you take time off to spend with family.",
      "C": "Your colleagues pressuring you to work faster so they can go home."
    },
    "ans": "C"
  },
  {
    "id": "Q105",
    "num": 105,
    "q": "Successful working teams have the following attributes:",
    "opts": {
      "A": "Members participate in team activities but retain their own individual requirements.",
      "B": "All team members participate equally in activities, discussions and decision making.",
      "C": "Members work independently and offer individual solutions to the same team problems."
    },
    "ans": "B"
  },
  {
    "id": "Q106",
    "num": 106,
    "q": "Good aircraft maintenance supervisory judgment is usually based upon",
    "opts": {
      "A": "knowledge and experience and reference to approved data.",
      "B": "the evidence available and forceful management ability.",
      "C": "knowledge and experience and reference to course notes."
    },
    "ans": "A"
  },
  {
    "id": "Q107",
    "num": 107,
    "q": "Organizational culture (whether good or bad) is best described as",
    "opts": {
      "A": "the way we do things around here.",
      "B": "published standard working rules.",
      "C": "formal team resource management."
    },
    "ans": "A"
  },
  {
    "id": "Q108",
    "num": 108,
    "q": "In an organization which practices human factors there is",
    "opts": {
      "A": "strict disciplinary action for all error types.",
      "B": "no blame for honest error, with accountability for wilful violation and recklessness.",
      "C": "a complete absence of blame for all incidents."
    },
    "ans": "B"
  },
  {
    "id": "Q109",
    "num": 109,
    "q": "A person can be said to be motivated if",
    "opts": {
      "A": "they cut corners to get the job done quickly.",
      "B": "they are working under a performance bonus.",
      "C": "they are taking action to achieve something."
    },
    "ans": "C"
  },
  {
    "id": "Q110",
    "num": 110,
    "q": "Group polarisation can result in",
    "opts": {
      "A": "a group making a more cautious or extreme decision.",
      "B": "a group making a better decision than the individual.",
      "C": "group members choosing not to talk to each other."
    },
    "ans": "A"
  },
  {
    "id": "Q111",
    "num": 111,
    "q": "Who is most likely to deviate from standard procedure?",
    "opts": {
      "A": "Young, inexperienced man.",
      "B": "Over confident, young man.",
      "C": "Fatigued, experienced man."
    },
    "ans": "B"
  },
  {
    "id": "Q112",
    "num": 112,
    "q": "The ideal behavior of a professional aircraft engineer is",
    "opts": {
      "A": "goal directed not person based.",
      "B": "both person and goal directed.",
      "C": "neither person or goal driven."
    },
    "ans": "B"
  },
  {
    "id": "Q113",
    "num": 113,
    "q": "Information on drugs and alcohol can be found in",
    "opts": {
      "A": "CAP 19.",
      "B": "AWN 47.",
      "C": "JAR 25."
    },
    "ans": "B"
  },
  {
    "id": "Q114",
    "num": 114,
    "q": "If you have been prescribed new medicine by your doctor you should",
    "opts": {
      "A": "continue with your normal shift pattern.",
      "B": "stay off work for three days to test it.",
      "C": "give the new medication a 24 hour trial."
    },
    "ans": "C"
  },
  {
    "id": "Q115",
    "num": 115,
    "q": "After a general anaesthetic you should",
    "opts": {
      "A": "return to work as soon as you feel well enough to perform your normal duties.",
      "B": "not return to work for at least 24 to 48 hours (depending on the individual).",
      "C": "take at least 7 full days away from all work before resuming normal duties."
    },
    "ans": "B"
  },
  {
    "id": "Q116",
    "num": 116,
    "q": "Your doctor has prescribed you tranquillizers as you are suffering from depression. You should",
    "opts": {
      "A": "keep it from your employer and work normally.",
      "B": "tell your employer and carry on work as normal.",
      "C": "not work at all when taking the tranquillizers."
    },
    "ans": "C"
  },
  {
    "id": "Q117",
    "num": 117,
    "q": "The use of 'pep' pills by an aircraft engineer",
    "opts": {
      "A": "is acceptable when working extended hours or overnight shifts to help maintain alertness.",
      "B": "is beneficial as they sharpen the senses and reduce the risk of making an error at work.",
      "C": "should never be done unless the medication is prescribed by your doctor."
    },
    "ans": "C"
  },
  {
    "id": "Q118",
    "num": 118,
    "q": "You are taking Sudafed to relieve nasal congestion. You should",
    "opts": {
      "A": "remain away from work until the course of medication is finished.",
      "B": "continue to take them at work because SUDAFED has no side effects.",
      "C": "avoid making engineering decisions or performing licensed duties."
    },
    "ans": "C"
  },
  {
    "id": "Q119",
    "num": 119,
    "q": "What is slow wave sleep?",
    "opts": {
      "A": "Paradoxical sleep.",
      "B": "Stage 2 - 4 sleep.",
      "C": "Stage 1 - 2 sleep."
    },
    "ans": "B"
  },
  {
    "id": "Q120",
    "num": 120,
    "q": "Phase 3/4 sleep",
    "opts": {
      "A": "can be reliably induced by moderate alcohol.",
      "B": "occurs only during the first cycle of sleep.",
      "C": "is most beneficial for the body's restoration."
    },
    "ans": "C"
  },
  {
    "id": "Q121",
    "num": 121,
    "q": "Human error can be caused by",
    "opts": {
      "A": "high body temperature.",
      "B": "normal body condition.",
      "C": "low body temperature."
    },
    "ans": "C"
  },
  {
    "id": "Q122",
    "num": 122,
    "q": "What meal is most recommended after a long shift?",
    "opts": {
      "A": "High carbohydrates.",
      "B": "High protein foods.",
      "C": "High fat foods."
    },
    "ans": "A"
  },
  {
    "id": "Q123",
    "num": 123,
    "q": "The circadian cycle body temperature",
    "opts": {
      "A": "remains constant always.",
      "B": "varies by 1.5 degrees C.",
      "C": "varies by 1.5 degrees F."
    },
    "ans": "C"
  },
  {
    "id": "Q124",
    "num": 124,
    "q": "Acute stress is",
    "opts": {
      "A": "persistent intense stress of long period.",
      "B": "typically intense but of short duration.",
      "C": "a recurring stress lasting extended weeks."
    },
    "ans": "B"
  },
  {
    "id": "Q125",
    "num": 125,
    "q": "Chronic stress is",
    "opts": {
      "A": "a frequently reoccurring stress or of long duration.",
      "B": "a typically intense but brief stress reaction period.",
      "C": "an extreme single-event stress of extended duration."
    },
    "ans": "A"
  },
  {
    "id": "Q126",
    "num": 126,
    "q": "Smoking cannabis",
    "opts": {
      "A": "subtly impairs performance for up to 24 hours.",
      "B": "has only a short term affect upon performance.",
      "C": "visibly affects behaviour for up to 24 hours."
    },
    "ans": "A"
  },
  {
    "id": "Q127",
    "num": 127,
    "q": "Performance is",
    "opts": {
      "A": "inversely proportional to arousal levels meaning higher arousal always leads to lower performance.",
      "B": "directly proportional to arousal levels meaning that higher arousal always improves task outcomes.",
      "C": "greatest only at one optimum level of arousal but diminishes as arousal decreases or increases."
    },
    "ans": "C"
  },
  {
    "id": "Q128",
    "num": 128,
    "q": "Missing a break in an effort to get a job done within a certain time frame",
    "opts": {
      "A": "is acceptable for those performing the task provided that supervisory staff continue to take breaks.",
      "B": "can be counterproductive, as fatigue diminishes motor skills, perception, awareness and standards.",
      "C": "is permissible when sufficient rest time is scheduled and available at the conclusion of the shift."
    },
    "ans": "B"
  },
  {
    "id": "Q129",
    "num": 129,
    "q": "Tiredness causes visual acuity to",
    "opts": {
      "A": "decrease.",
      "B": "increase.",
      "C": "heighten."
    },
    "ans": "A"
  },
  {
    "id": "Q130",
    "num": 130,
    "q": "Narrowing of attention occurs at",
    "opts": {
      "A": "low levels of arousal.",
      "B": "all levels of alertness.",
      "C": "high levels of arousal."
    },
    "ans": "C"
  },
  {
    "id": "Q131",
    "num": 131,
    "q": "The blood/alcohol limit is",
    "opts": {
      "A": "40 milligrams of alcohol per 100 millilitres of blood as the single universal limit applying equally to commercial aircrew, air traffic controllers and all maintenance engineers.",
      "B": "20 milligrams of alcohol per 100 millilitres of blood as the single uniform limit for commercial aircrew, air traffic controllers and licensed aircraft maintenance engineers alike.",
      "C": "20 milligrams of alcohol per 100 millilitres of blood for commercial aircrew, air traffic controllers and 80 milligrams of alcohol per 100 millilitres of blood for maintenance engineers."
    },
    "ans": "C"
  },
  {
    "id": "Q132",
    "num": 132,
    "q": "Paradoxical sleep is also known as",
    "opts": {
      "A": "deep naps.",
      "B": "Stage two.",
      "C": "REM sleep."
    },
    "ans": "C"
  },
  {
    "id": "Q133",
    "num": 133,
    "q": "When taking medicine for the first time",
    "opts": {
      "A": "take the first dose at least 24 hours before any duty to ensure that it does not have any adverse effects.",
      "B": "refrain from attending work for the full duration of the medicine course to avoid any possible side effects.",
      "C": "seek advice from a doctor before you perform any duties to confirm that the prescribed medication is safe."
    },
    "ans": "A"
  },
  {
    "id": "Q134",
    "num": 134,
    "q": "For a man to maintain his fitness and health the conducive maximum recommended alcohol intake is",
    "opts": {
      "A": "14 units per week.",
      "B": "28 units per week.",
      "C": "28 units per month"
    },
    "ans": "B"
  },
  {
    "id": "Q135",
    "num": 135,
    "q": "Human Circadian rhythms cycle on a",
    "opts": {
      "A": "25 hour timescale.",
      "B": "12 hour timescale.",
      "C": "24 hour timescale."
    },
    "ans": "A"
  },
  {
    "id": "Q136",
    "num": 136,
    "q": "Removal of alcohol from the blood stream",
    "opts": {
      "A": "is faster with sleep.",
      "B": "cannot be speeded up.",
      "C": "speeds up with coffee."
    },
    "ans": "B"
  },
  {
    "id": "Q137",
    "num": 137,
    "q": "For a person with normal Circadian rhythms, the body temperature will be lowest",
    "opts": {
      "A": "between 4 and 6 o'clock in the morning.",
      "B": "during the first hour after waking up.",
      "C": "at approximately midday during the day."
    },
    "ans": "A"
  },
  {
    "id": "Q138",
    "num": 138,
    "q": "If a maintenance engineer has a cold or flu he should",
    "opts": {
      "A": "take a cold remedy to suppress the symptoms and work his shift as normal.",
      "B": "stay off duty until he feels able to cope with the shift, even if symptoms remain.",
      "C": "absent himself from duty until fully recovered, regardless of other factors."
    },
    "ans": "C"
  },
  {
    "id": "Q139",
    "num": 139,
    "q": "Consumption of alcohol",
    "opts": {
      "A": "increases mental and physical reaction times.",
      "B": "does not change mental or physical reactions.",
      "C": "decreases mental and physical reaction times."
    },
    "ans": "A"
  },
  {
    "id": "Q140",
    "num": 140,
    "q": "Alertness and performance is reduced when the body temperature is",
    "opts": {
      "A": "above normal.",
      "B": "below normal.",
      "C": "not changing."
    },
    "ans": "B"
  },
  {
    "id": "Q141",
    "num": 141,
    "q": "A good rule of thumb for an adequate amount of sleep is",
    "opts": {
      "A": "one hour of high quality sleep is good for two hours of activity.",
      "B": "two hours of high quality sleep is good for one hour of activity.",
      "C": "one hour of high quality sleep is good for one hour of activity."
    },
    "ans": "A"
  },
  {
    "id": "Q142",
    "num": 142,
    "q": "Finding that familiar tasks (such as programming the video recorder) seems more complicated than usual, could be an early indication of",
    "opts": {
      "A": "acute tiredness.",
      "B": "chronic fatigue.",
      "C": "seasonal change."
    },
    "ans": "B"
  },
  {
    "id": "Q143",
    "num": 143,
    "q": "The only permitted stimulant is",
    "opts": {
      "A": "dextrose.",
      "B": "caffeine.",
      "C": "nicotine."
    },
    "ans": "B"
  },
  {
    "id": "Q144",
    "num": 144,
    "q": "Large amounts of caffeine can",
    "opts": {
      "A": "cause anxiety, headaches and stress.",
      "B": "safely reduce anxiety and tiredness.",
      "C": "improve alertness and reduce fatigue."
    },
    "ans": "A"
  },
  {
    "id": "Q145",
    "num": 145,
    "q": "The symptoms of stress are",
    "opts": {
      "A": "violence, increased sickness, frequent absence from work, drug and alcohol abuse.",
      "B": "sustained improvements in overall work performance, concentration and team morale.",
      "C": "irritability, forgetfulness, sickness, absence from work, drug and alcohol abuse."
    },
    "ans": "C"
  },
  {
    "id": "Q146",
    "num": 146,
    "q": "Sleeping tablets can",
    "opts": {
      "A": "slow reaction and dull the senses.",
      "B": "boost morning alertness and focus.",
      "C": "improve REM and circadian cycles."
    },
    "ans": "A"
  },
  {
    "id": "Q147",
    "num": 147,
    "q": "Information for certifying staff when medically unfit is found in",
    "opts": {
      "A": "CAP 19.",
      "B": "AWN 47.",
      "C": "JAR 66."
    },
    "ans": "B"
  },
  {
    "id": "Q148",
    "num": 148,
    "q": "What effect would the consumption of 3 - 5 units of alcohol?",
    "opts": {
      "A": "Loss of quality of sleep.",
      "B": "Heightened REM activity.",
      "C": "Enhanced deep sleep phase."
    },
    "ans": "A"
  },
  {
    "id": "Q149",
    "num": 149,
    "q": "Long shift work",
    "opts": {
      "A": "decreases the ability to recognize defects.",
      "B": "increases the ability to recognize defects.",
      "C": "does not change the ability to spot defects."
    },
    "ans": "A"
  },
  {
    "id": "Q150",
    "num": 150,
    "q": "Circadian Rhythms control",
    "opts": {
      "A": "body temperature.",
      "B": "metabolic output.",
      "C": "ambient humidity."
    },
    "ans": "A"
  },
  {
    "id": "Q151",
    "num": 151,
    "q": "A stimulant allowed to be taken without a doctor's prescription is",
    "opts": {
      "A": "nicotine.",
      "B": "caffeine.",
      "C": "dextrose."
    },
    "ans": "B"
  },
  {
    "id": "Q152",
    "num": 152,
    "q": "The conditions laid down in AWN 47 are applicable to aircraft engineers",
    "opts": {
      "A": "who operate aircraft in controlled airspace.",
      "B": "when under the influence of drink or drugs.",
      "C": "whenever they are performing scheduled work."
    },
    "ans": "B"
  },
  {
    "id": "Q153",
    "num": 153,
    "q": "Consumption of 3 - 4 units of alcohol before sleep can",
    "opts": {
      "A": "enhance the depth of REM sleep.",
      "B": "decrease the quality of sleep.",
      "C": "raise the body core heat level."
    },
    "ans": "B"
  },
  {
    "id": "Q154",
    "num": 154,
    "q": "The cycles of body temperature, sleep requirement and alertness are called",
    "opts": {
      "A": "ultradian rhythms.",
      "B": "circadian rhythms.",
      "C": "somatic responses."
    },
    "ans": "B"
  },
  {
    "id": "Q155",
    "num": 155,
    "q": "The intake of caffeine in moderate quantities can result in",
    "opts": {
      "A": "a noticeable increase in anxiety, headaches and reduced concentration during tasks.",
      "B": "disrupted sleep and a subsequent impairment of the normal circadian rhythm cycle.",
      "C": "a temporary increase in the ability to sustain vigilance and increased alertness."
    },
    "ans": "C"
  },
  {
    "id": "Q156",
    "num": 156,
    "q": "Working excessively long shifts during unsociable hours can lead to",
    "opts": {
      "A": "decreased ability to detect defects during aircraft maintenance.",
      "B": "an enhanced ability to remain focused during aircraft maintenance.",
      "C": "increased ability to detect defects during aircraft maintenance."
    },
    "ans": "A"
  },
  {
    "id": "Q157",
    "num": 157,
    "q": "In theory, human error is most likely to occur",
    "opts": {
      "A": "when the body temperature is at its lowest.",
      "B": "when the ambient temperature rises slightly.",
      "C": "when the body temperature is at its highest."
    },
    "ans": "A"
  },
  {
    "id": "Q158",
    "num": 158,
    "q": "An individual suffering from stress when confronted with a task within his capability is likely to think the task is",
    "opts": {
      "A": "well within his normal ability.",
      "B": "beyond his level of competence.",
      "C": "someone else's responsibility."
    },
    "ans": "C"
  },
  {
    "id": "Q159",
    "num": 159,
    "q": "AWN 47 does not mention",
    "opts": {
      "A": "anti-histamines.",
      "B": "sleeping tablets.",
      "C": "melatonin."
    },
    "ans": "C"
  },
  {
    "id": "Q160",
    "num": 160,
    "q": "3 - 4 units of alcohol taken before sleep reduces sleep",
    "opts": {
      "A": "quality.",
      "B": "time.",
      "C": "both."
    },
    "ans": "A"
  },
  {
    "id": "Q161",
    "num": 161,
    "q": "Which is important in sleep?",
    "opts": {
      "A": "Mood.",
      "B": "Rest.",
      "C": "Both."
    },
    "ans": "C"
  },
  {
    "id": "Q162",
    "num": 162,
    "q": "Stressors in the environment of noise and heat will cause",
    "opts": {
      "A": "no significant reduction in attention.",
      "B": "a slight improvement to concentration.",
      "C": "a loss of attention and a distraction."
    },
    "ans": "C"
  },
  {
    "id": "Q163",
    "num": 163,
    "q": "When going from day shift to night shift, efficiency",
    "opts": {
      "A": "will remain stable for the first weeks.",
      "B": "will improve over the first four weeks.",
      "C": "will drop off in the first four weeks."
    },
    "ans": "C"
  },
  {
    "id": "Q164",
    "num": 164,
    "q": "When working on aircraft, the consumption of alcohol",
    "opts": {
      "A": "is permissible as long as the blood alcohol level stays under the standard driving limit.",
      "B": "you cannot work on aircraft even 8 hours after consuming large quantities of alcohol.",
      "C": "is acceptable in small amounts before a shift as long as you feel fit to carry out tasks."
    },
    "ans": "B"
  },
  {
    "id": "Q165",
    "num": 165,
    "q": "Drinking 3 - 4 units of alcohol before sleeping results in",
    "opts": {
      "A": "loss of non-REM sleep.",
      "B": "loss of quality sleep.",
      "C": "improved night vision."
    },
    "ans": "B"
  },
  {
    "id": "Q166",
    "num": 166,
    "q": "What effect does alcohol have on sleep?",
    "opts": {
      "A": "Improves sleep depth and lengthens REM cycles.",
      "B": "Produces no measurable effect on sleep patterns.",
      "C": "Reduces REM sleep and disrupts sleep patterns."
    },
    "ans": "C"
  },
  {
    "id": "Q167",
    "num": 167,
    "q": "Narrowing of attention occurs in states of",
    "opts": {
      "A": "mild arousal.",
      "B": "calm arousal.",
      "C": "high arousal."
    },
    "ans": "C"
  },
  {
    "id": "Q168",
    "num": 168,
    "q": "Hypoxia can",
    "opts": {
      "A": "cause a person to become disorientated if they are not warmed up and treated promptly.",
      "B": "impair the sensitivity of the rods and hence have a detrimental effect on eyesight.",
      "C": "directly enhance the ability of the cones to function in low light environments."
    },
    "ans": "B"
  },
  {
    "id": "Q169",
    "num": 169,
    "q": "Which of the following is an acceptable substance, with regard to aircraft maintenance?",
    "opts": {
      "A": "Morphine.",
      "B": "Caffeine.",
      "C": "Diazepam."
    },
    "ans": "B"
  },
  {
    "id": "Q170",
    "num": 170,
    "q": "Circadian Rhythms have a cycle of",
    "opts": {
      "A": "25 Hours.",
      "B": "24 Hours.",
      "C": "23 Hours."
    },
    "ans": "A"
  },
  {
    "id": "Q171",
    "num": 171,
    "q": "After drinking alcohol, absorption is dependant on",
    "opts": {
      "A": "food.",
      "B": "mood.",
      "C": "time."
    },
    "ans": "A"
  },
  {
    "id": "Q172",
    "num": 172,
    "q": "An engineer has a body mass index of 28. This would normally be classed as",
    "opts": {
      "A": "a healthy weight with no serious risk of health issues.",
      "B": "underweight with little risk of developing health issues.",
      "C": "overweight and at a risk of developing health problems."
    },
    "ans": "C"
  },
  {
    "id": "Q173",
    "num": 173,
    "q": "If an average adult has consumed the equivalent of four units of alcohol, how long will it take for this level to drop to two units.",
    "opts": {
      "A": "Six hours.",
      "B": "Ten hours.",
      "C": "Two hours."
    },
    "ans": "C"
  },
  {
    "id": "Q174",
    "num": 174,
    "q": "How many stages of sleep are there?",
    "opts": {
      "A": "3",
      "B": "4",
      "C": "5"
    },
    "ans": "C"
  },
  {
    "id": "Q175",
    "num": 175,
    "q": "REM sleep can also be referred to as",
    "opts": {
      "A": "progressive sleep.",
      "B": "deep staged sleep.",
      "C": "paradoxical sleep."
    },
    "ans": "C"
  },
  {
    "id": "Q176",
    "num": 176,
    "q": "The presence of something damaging to ones health would be an example of a",
    "opts": {
      "A": "habitual stressor.",
      "B": "reactive stressor.",
      "C": "physical stressor."
    },
    "ans": "C"
  },
  {
    "id": "Q177",
    "num": 177,
    "q": "Aircraft engineers can take common sense steps to maintain their fitness and health. These are known as",
    "opts": {
      "A": "safety protocols.",
      "B": "medical referral.",
      "C": "positive measure."
    },
    "ans": "C"
  },
  {
    "id": "Q178",
    "num": 178,
    "q": "The amount of stress experienced with a particular task is dependent on",
    "opts": {
      "A": "the perceived demand and the actual ability.",
      "B": "the perceived demand and perceived ability.",
      "C": "the overall demand and the actual capability."
    },
    "ans": "B"
  },
  {
    "id": "Q179",
    "num": 179,
    "q": "Long shift work will",
    "opts": {
      "A": "increase your diagnostic and maintenance ability.",
      "B": "initially impair but then improve your abilities.",
      "C": "decrease your diagnostic and maintenance ability."
    },
    "ans": "C"
  },
  {
    "id": "Q180",
    "num": 180,
    "q": "Phase 3 and 4 sleep is",
    "opts": {
      "A": "only present during the first sleep cycle.",
      "B": "most beneficial for the bodies recovery.",
      "C": "easily disrupted by any external stimulus."
    },
    "ans": "B"
  },
  {
    "id": "Q181",
    "num": 181,
    "q": "Clinical insomnia can be caused by",
    "opts": {
      "A": "caffeine.",
      "B": "nicotine.",
      "C": "exercise."
    },
    "ans": "A"
  },
  {
    "id": "Q182",
    "num": 182,
    "q": "The normal recovery for Circadian dysrhythmia is",
    "opts": {
      "A": "at a rate 2.5 hours a day.",
      "B": "at a rate 1.5 hours a day.",
      "C": "at a rate of 2 hours a day."
    },
    "ans": "B"
  },
  {
    "id": "Q183",
    "num": 183,
    "q": "When comparing noise levels on Human Performance",
    "opts": {
      "A": "noise has a negligible effect on the total number of errors or the speed of performance of an individual.",
      "B": "an individual can easily adapt to sustained noise levels and still perform well on all tasks indefinitely.",
      "C": "noise increases the number of errors made and reduces the speed of performance of an individual."
    },
    "ans": "C"
  },
  {
    "id": "Q184",
    "num": 184,
    "q": "Environmental stresses are",
    "opts": {
      "A": "caused by noise, fumes, heat and vibration.",
      "B": "experienced equally by all maintenance staff.",
      "C": "not considered cumulative in their effects."
    },
    "ans": "A"
  },
  {
    "id": "Q185",
    "num": 185,
    "q": "Employers must provide their employees with personal ear protectors if the noise level reaches",
    "opts": {
      "A": "70 dB.",
      "B": "85 dB.",
      "C": "60 dB."
    },
    "ans": "B"
  },
  {
    "id": "Q186",
    "num": 186,
    "q": "The maximum allowable noise dose is",
    "opts": {
      "A": "a sustained noise level of exactly 85 dB for eight hours.",
      "B": "any combination of noise level and exposure time equivalent to 90 dB(A) averaged over eight hours.",
      "C": "a continuous noise exposure level of 70 dB for eight hours."
    },
    "ans": "B"
  },
  {
    "id": "Q187",
    "num": 187,
    "q": "Environmental capture is a type of error possible when an engineer does the same job repeatedly",
    "opts": {
      "A": "but on varied aircraft types.",
      "B": "on the same type of aircraft.",
      "C": "in varying weather conditions."
    },
    "ans": "B"
  },
  {
    "id": "Q188",
    "num": 188,
    "q": "Up to what proximity to an aircraft with engines running is the use of ear protection recommended for maintenance personnel?",
    "opts": {
      "A": "200 - 300 metres.",
      "B": "100 - 150 metres.",
      "C": "500 - 600 metres."
    },
    "ans": "A"
  },
  {
    "id": "Q189",
    "num": 189,
    "q": "Studies have shown that working outside in a temperature of 55 degrees F will have what effect on hand dexterity?",
    "opts": {
      "A": "Around 50% reduction.",
      "B": "Around 10% reduction.",
      "C": "Around 25% reduction."
    },
    "ans": "A"
  },
  {
    "id": "Q190",
    "num": 190,
    "q": "When working with bright lights consideration should be given to",
    "opts": {
      "A": "focus.",
      "B": "shade.",
      "C": "glare."
    },
    "ans": "C"
  },
  {
    "id": "Q191",
    "num": 191,
    "q": "Which of the following is true?",
    "opts": {
      "A": "Noise always affects the standard of work for every person.",
      "B": "Noise has absolutely no measurable impact on a person's work.",
      "C": "Noise does affect the standard of work with certain people."
    },
    "ans": "C"
  },
  {
    "id": "Q192",
    "num": 192,
    "q": "Excess noise in a working environment can.",
    "opts": {
      "A": "raise resistance to other stresses.",
      "B": "not produce any measurable effects.",
      "C": "lower resistance to other stresses."
    },
    "ans": "C"
  },
  {
    "id": "Q193",
    "num": 193,
    "q": "If the temperature is -15 degrees C and you are working on the line, you should",
    "opts": {
      "A": "rotate staff frequently and monitor their health.",
      "B": "carry on working but take regular warming breaks.",
      "C": "stop all maintenance until the weather improves."
    },
    "ans": "C"
  },
  {
    "id": "Q194",
    "num": 194,
    "q": "Cold stress can be influenced by",
    "opts": {
      "A": "a high calorie intake.",
      "B": "the UV radiation index.",
      "C": "the wind chill factor."
    },
    "ans": "C"
  },
  {
    "id": "Q195",
    "num": 195,
    "q": "Environmental stresses in an extreme high temperature and noisy environment causes",
    "opts": {
      "A": "attention to be disturbed and distributed.",
      "B": "no detectable loss of attention or focus.",
      "C": "complete and total loss of all attention."
    },
    "ans": "A"
  },
  {
    "id": "Q196",
    "num": 196,
    "q": "Which of the following environments is best suited to aircraft maintenance?",
    "opts": {
      "A": "Working on the ramp in low light night conditions.",
      "B": "Working outside in direct midday sunlight on apron.",
      "C": "Working inside in a well lit, comfortable hangar."
    },
    "ans": "C"
  },
  {
    "id": "Q197",
    "num": 197,
    "q": "Intense or loud noise may lead to",
    "opts": {
      "A": "vertigo.",
      "B": "fatigue.",
      "C": "fitness."
    },
    "ans": "B"
  },
  {
    "id": "Q198",
    "num": 198,
    "q": "Facility lighting in a hangar should be",
    "opts": {
      "A": "supplied by overhead units providing a general even illumination.",
      "B": "provided by fixed light units giving light to shadow ratio of 3:1.",
      "C": "adjustable to individual preference with dimmer controlled units."
    },
    "ans": "B"
  },
  {
    "id": "Q199",
    "num": 199,
    "q": "When tasks are being designed, the maximum mass an engineer should lift is",
    "opts": {
      "A": "32 kg.",
      "B": "23 kg.",
      "C": "50 kg."
    },
    "ans": "B"
  },
  {
    "id": "Q200",
    "num": 200,
    "q": "Sensing and perception errors are most likely to result from",
    "opts": {
      "A": "excessive time pressure.",
      "B": "poor lighting or noise.",
      "C": "poor tool calibration."
    },
    "ans": "B"
  },
  {
    "id": "Q201",
    "num": 201,
    "q": "Task lighting in a hangar is mainly",
    "opts": {
      "A": "supplied by overhead fixed fluorescent tube arrays.",
      "B": "directed from a single overhead lamp source only.",
      "C": "portable so that individual tasks may be well lit."
    },
    "ans": "C"
  },
  {
    "id": "Q202",
    "num": 202,
    "q": "When inspecting an airframe structure for small cracks, to avoid a crack being missed you should",
    "opts": {
      "A": "hold your gaze steady on each section for several seconds as the eye needs time to focus and detect fine surface cracks.",
      "B": "avoid using mirrors because they absorb and refract light in ways that could distort or hide the appearance of fine cracks.",
      "C": "constantly move the eye across and around the area of interest to avoid the crack falling into the eye's natural blind spot."
    },
    "ans": "C"
  },
  {
    "id": "Q203",
    "num": 203,
    "q": "When a person moves from a well lit area to a poorly lit area, what is the minimum time they should allow for the eyes to adapt?",
    "opts": {
      "A": "7 minutes.",
      "B": "7 seconds.",
      "C": "5 minutes."
    },
    "ans": "A"
  },
  {
    "id": "Q204",
    "num": 204,
    "q": "Itemized checklists should be dealt with",
    "opts": {
      "A": "in any order the engineer feels practical, if completed.",
      "B": "item by item, in order, to cover every step diligently.",
      "C": "from memory once familiar with the items on the list."
    },
    "ans": "B"
  },
  {
    "id": "Q205",
    "num": 205,
    "q": "The main disadvantage of carrying out critical inspections under very bright artificial light is",
    "opts": {
      "A": "glare.",
      "B": "bloom.",
      "C": "flare."
    },
    "ans": "A"
  },
  {
    "id": "Q206",
    "num": 206,
    "q": "When carrying out a visual inspection, an engineer is likely to make a parallax error when",
    "opts": {
      "A": "inspecting a component with a handheld magnifying glass at very close range.",
      "B": "using precision measuring instruments such as a vernier gauge or AVO meter.",
      "C": "reading a technical drawing to compare dimensions against the documented data."
    },
    "ans": "B"
  },
  {
    "id": "Q207",
    "num": 207,
    "q": "What constitutes a good work handover?",
    "opts": {
      "A": "A written and verbal account of the work done.",
      "B": "A verbal briefing in the doorway at shift end.",
      "C": "A completed work pack left for the next shift."
    },
    "ans": "A"
  },
  {
    "id": "Q208",
    "num": 208,
    "q": "A good shift handover should include details of",
    "opts": {
      "A": "tasks that have been completed; the names of personnel who carried out each task; tasks remaining to be carried out and general company and relevant technical information.",
      "B": "tasks that have been completed; tasks in progress, their status, any problems encountered etc.; tasks to be carried out and tools required to carry out the tasks.",
      "C": "tasks that have been completed; tasks in progress, their status, any problems encountered etc.; tasks to be carried out and general company and technical information."
    },
    "ans": "C"
  },
  {
    "id": "Q209",
    "num": 209,
    "q": "A good practice for a shift handover is for shifts to be specifically rostered so there is an overlap of",
    "opts": {
      "A": "45 - 60 seconds.",
      "B": "50 - 60 minutes.",
      "C": "20 - 30 minutes."
    },
    "ans": "C"
  },
  {
    "id": "Q210",
    "num": 210,
    "q": "Asynchronous communication includes",
    "opts": {
      "A": "technical manuals, memos, Advisory Circulars and Airworthiness Directives.",
      "B": "direct spoken dialogue between maintenance engineers during a shift handover.",
      "C": "real-time verbal discussions between shift crews during task briefings."
    },
    "ans": "A"
  },
  {
    "id": "Q211",
    "num": 211,
    "q": "The most effective form of communication is",
    "opts": {
      "A": "implicit communication.",
      "B": "written communication.",
      "C": "explicit communication."
    },
    "ans": "C"
  },
  {
    "id": "Q212",
    "num": 212,
    "q": "What is the most important means of communication in aircraft maintenance engineering?",
    "opts": {
      "A": "Written.",
      "B": "Implied.",
      "C": "Tactile."
    },
    "ans": "A"
  },
  {
    "id": "Q213",
    "num": 213,
    "q": "If you are given a task that you are unsure of you should",
    "opts": {
      "A": "consult the appropriate approved data.",
      "B": "ask a colleague who has done it before.",
      "C": "refer to your own training course note."
    },
    "ans": "A"
  },
  {
    "id": "Q214",
    "num": 214,
    "q": "The alerting system for an important system failure should be",
    "opts": {
      "A": "an aural warning.",
      "B": "a visual warning.",
      "C": "a tactile signal."
    },
    "ans": "A"
  },
  {
    "id": "Q215",
    "num": 215,
    "q": "The SHEL model of human factors takes into account",
    "opts": {
      "A": "Software, hardware, environment and liveware.",
      "B": "Software, hardware, efficiency and liveware.",
      "C": "Software, hardware, environment and location."
    },
    "ans": "A"
  },
  {
    "id": "Q216",
    "num": 216,
    "q": "What part of the SHEL model would the writing and interpretation of maintenance manuals fit into?",
    "opts": {
      "A": "Hardware.",
      "B": "Software.",
      "C": "Liveware."
    },
    "ans": "B"
  },
  {
    "id": "Q217",
    "num": 217,
    "q": "The 'error chain' theory refers to",
    "opts": {
      "A": "a chain of errors within an organisation can be studied, and similar errors avoided by identifying a common link.",
      "B": "an organisation is only as strong as its weakest employee, and removing that weak link from the chain stops errors.",
      "C": "errors are caused by a chain of linked events, and the breaking of one link in the chain will prevent the error."
    },
    "ans": "C"
  },
  {
    "id": "Q218",
    "num": 218,
    "q": "What part of the SHEL model would the aircraft design fit into?",
    "opts": {
      "A": "Liveware.",
      "B": "Hardware.",
      "C": "Software."
    },
    "ans": "B"
  },
  {
    "id": "Q219",
    "num": 219,
    "q": "Which part of the SHEL model is most difficult to protect from errors by 'designing out' or to 'work around'?",
    "opts": {
      "A": "Liveware.",
      "B": "Software.",
      "C": "Hardware."
    },
    "ans": "A"
  },
  {
    "id": "Q220",
    "num": 220,
    "q": "A violation in an aircraft maintenance procedure",
    "opts": {
      "A": "is usually carried out with the best intentions from a genuine desire to 'get the job done'.",
      "B": "is put right by retraining, because the engineer had not understood what the procedure required.",
      "C": "is no longer a violation once the engineer's own method has proved reliable over many jobs."
    },
    "ans": "A"
  },
  {
    "id": "Q221",
    "num": 221,
    "q": "Which type of human error is easiest to correct?",
    "opts": {
      "A": "Constant error.",
      "B": "Variable error.",
      "C": "Random error."
    },
    "ans": "A"
  },
  {
    "id": "Q222",
    "num": 222,
    "q": "In the 'slips, lapses and mistakes' definition of errors, forgetting to replace an engine cowling would be considered a",
    "opts": {
      "A": "error.",
      "B": "lapse.",
      "C": "fault."
    },
    "ans": "B"
  },
  {
    "id": "Q223",
    "num": 223,
    "q": "In the 'slips, lapses and mistakes' definition of errors, a mistake would typically occur at the",
    "opts": {
      "A": "response stage.",
      "B": "feedback stage.",
      "C": "planning stage."
    },
    "ans": "C"
  },
  {
    "id": "Q224",
    "num": 224,
    "q": "On a task that is complex, an engineer uses his own procedures due to pressure. This is legally termed",
    "opts": {
      "A": "deviation.",
      "B": "inversion.",
      "C": "violation."
    },
    "ans": "C"
  },
  {
    "id": "Q225",
    "num": 225,
    "q": "Visual inspection by an 'experienced' maintenance engineer is",
    "opts": {
      "A": "knowledge and rule base behaviour.",
      "B": "skill and knowledge base actions.",
      "C": "skill and rule base performances."
    },
    "ans": "C"
  },
  {
    "id": "Q226",
    "num": 226,
    "q": "Troubleshooting is",
    "opts": {
      "A": "rule based.",
      "B": "task based.",
      "C": "time based."
    },
    "ans": "A"
  },
  {
    "id": "Q227",
    "num": 227,
    "q": "A violation is",
    "opts": {
      "A": "an accidental error in task planning.",
      "B": "a deliberate departure from the rules.",
      "C": "a failure caused by a lack of training."
    },
    "ans": "B"
  },
  {
    "id": "Q228",
    "num": 228,
    "q": "Whilst working on an aircraft a spanner placed on the wing surface is kicked off and subsequently falls into an open engine cowl, breaking off a sensor connector. This is an example of",
    "opts": {
      "A": "a team error.",
      "B": "Murphy's law.",
      "C": "a rule lapse."
    },
    "ans": "B"
  },
  {
    "id": "Q229",
    "num": 229,
    "q": "An engineer is working on a wing and kicks a spanner off into an engine cowl and breaks a sensor. This is",
    "opts": {
      "A": "rule based errors.",
      "B": "skill based error.",
      "C": "a cognitive error."
    },
    "ans": "B"
  },
  {
    "id": "Q230",
    "num": 230,
    "q": "The difference between a mistake and a violation is",
    "opts": {
      "A": "a mistake can be fixed, but a violation is always severe.",
      "B": "a violation is unintentional and a mistake is deliberate.",
      "C": "a mistake is unintentional and a violation is deliberate."
    },
    "ans": "C"
  },
  {
    "id": "Q231",
    "num": 231,
    "q": "The hub of the SHELL model of human factors is",
    "opts": {
      "A": "hardware.",
      "B": "liveware.",
      "C": "software."
    },
    "ans": "B"
  },
  {
    "id": "Q232",
    "num": 232,
    "q": "A type 1 visual inspection error occurs when",
    "opts": {
      "A": "a defective component is overlooked during checks.",
      "B": "a good item is incorrectly identified as faulty.",
      "C": "an additional independent check is not performed."
    },
    "ans": "B"
  },
  {
    "id": "Q233",
    "num": 233,
    "q": "What is the difference between error and violation?",
    "opts": {
      "A": "Violation is deliberate, error is not.",
      "B": "Error is deliberate, violation is not.",
      "C": "Both are types of intentional errors."
    },
    "ans": "A"
  },
  {
    "id": "Q234",
    "num": 234,
    "q": "What is a latent failure?",
    "opts": {
      "A": "A mistake that has already been made, but has not yet caused an accident.",
      "B": "Receiving poor instruction from a manager out of touch with maintenance.",
      "C": "A failure in a component that could not have been predicted or anticipated."
    },
    "ans": "A"
  },
  {
    "id": "Q235",
    "num": 235,
    "q": "What happens when you break the \"chain of error\"?",
    "opts": {
      "A": "The accident still occurs.",
      "B": "The report gets submitted.",
      "C": "Accident does not happen."
    },
    "ans": "C"
  },
  {
    "id": "Q236",
    "num": 236,
    "q": "If an engineer forgets to fit a seal to an engine drain plug, he or she has",
    "opts": {
      "A": "committed an error of type.",
      "B": "committed a task violation.",
      "C": "made an error of omission."
    },
    "ans": "C"
  },
  {
    "id": "Q237",
    "num": 237,
    "q": "An engineer is performing a task in less than ideal conditions in order to meet an operational deadline is",
    "opts": {
      "A": "committing a routine type violation.",
      "B": "committing a situational violation.",
      "C": "making a knowledge based slippage."
    },
    "ans": "B"
  },
  {
    "id": "Q238",
    "num": 238,
    "q": "An engineer who has developed his or her own method of performing a complex task",
    "opts": {
      "A": "is showing personal initiative.",
      "B": "is performing rule based action.",
      "C": "is violating on a regular basis."
    },
    "ans": "C"
  },
  {
    "id": "Q239",
    "num": 239,
    "q": "Engineers often work on raised platforms, ladders etc. What dangers can this contribute to?",
    "opts": {
      "A": "Staging may be made from wood.",
      "B": "Ladder may slip and man falls.",
      "C": "Tools may fall off from above."
    },
    "ans": "B"
  },
  {
    "id": "Q240",
    "num": 240,
    "q": "Risk assessment and management is",
    "opts": {
      "A": "reduction of risks to a tolerable standard and monitoring the situation.",
      "B": "the total elimination of all risks and the ongoing monitoring of outcomes.",
      "C": "choosing a cheaper supplier or manufacturer for replacement aircraft parts."
    },
    "ans": "A"
  },
  {
    "id": "Q241",
    "num": 241,
    "q": "When carrying out a risk assessment",
    "opts": {
      "A": "all personnel should be wearing correct personal safety equipment.",
      "B": "it is necessary to identify where equipment/procedures might fail.",
      "C": "hazards should only be documented after an incident has occurred."
    },
    "ans": "B"
  },
  {
    "id": "Q242",
    "num": 242,
    "q": "Human factors in aviation maintenance is the study of:",
    "opts": {
      "A": "How aircraft structural design and materials respond to loads, covering mechanical strength, fatigue loading and material composition",
      "B": "How cockpit instruments and navigation systems perform, evaluated through pilot responses under various operational conditions",
      "C": "How human capabilities, limitations, behaviour and performance interact with the work environment and systems to affect safety"
    },
    "ans": "C"
  },
  {
    "id": "Q243",
    "num": 243,
    "q": "The primary reason for studying human factors in maintenance is:",
    "opts": {
      "A": "To replace practical training with theoretical computer-based instruction, which is quicker to deliver to staff",
      "B": "To reduce human error, which is a contributing factor in the majority of aviation accidents and incidents",
      "C": "To speed up task completion, which lets aircraft return to service sooner even if safety protocols are skipped"
    },
    "ans": "B"
  },
  {
    "id": "Q244",
    "num": 244,
    "q": "Research has shown that human error is a contributing factor in approximately:",
    "opts": {
      "A": "10% of aviation maintenance-related incidents and accidents",
      "B": "80% of aviation maintenance-related incidents and accidents",
      "C": "50% of aviation maintenance-related incidents and accidents"
    },
    "ans": "B"
  },
  {
    "id": "Q245",
    "num": 245,
    "q": "Murphy's law states:",
    "opts": {
      "A": "A given maintenance task is more likely to be carried out wrongly than correctly, so extra care taken over it changes little",
      "B": "If something can go wrong, it will go wrong, which highlights the need for error-proofing procedures and designs",
      "C": "Failures are a matter of chance that design changes do little to alter, so effort belongs in investigation afterwards"
    },
    "ans": "B"
  },
  {
    "id": "Q246",
    "num": 246,
    "q": "The application of Murphy's law in maintenance means:",
    "opts": {
      "A": "Accept that errors are inevitable, and log each one as it occurs rather than altering tasks or procedures",
      "B": "Hire experienced workers for critical tasks, and rely on their expertise to prevent errors instead of added checks",
      "C": "Design systems, procedures and checks that assume errors will occur, and build in defences to catch them"
    },
    "ans": "C"
  },
  {
    "id": "Q247",
    "num": 247,
    "q": "Human factors awareness helps maintenance personnel to:",
    "opts": {
      "A": "Recognise their own limitations, understand error-prone situations and take preventive actions",
      "B": "Transfer accountability for their own errors to supervisors, leaving management to answer for mistakes",
      "C": "Work at maximum pace, setting aside personal limitations and achieving the fastest task completion"
    },
    "ans": "A"
  },
  {
    "id": "Q248",
    "num": 248,
    "q": "The SHELL model in human factors describes:",
    "opts": {
      "A": "The interactions between Software (procedures), Hardware (equipment), Environment and Liveware (people), with the individual at the centre",
      "B": "The effects of physical conditions (temperature, noise and lighting) on the worker, with the working environment placed at the centre",
      "C": "A structural design method for fuselage construction (frames, stringers and skins), covering load distribution and fatigue resistance"
    },
    "ans": "A"
  },
  {
    "id": "Q249",
    "num": 249,
    "q": "In the SHELL model, the Liveware-Liveware interface represents:",
    "opts": {
      "A": "The link between pilots and controllers in flight, with maintenance staff covered by the Liveware-Hardware interface",
      "B": "The interaction between people and hardware, including tools, test equipment and aircraft parts used in maintenance work",
      "C": "The interaction between people, including communication, teamwork, supervision and interpersonal relationships"
    },
    "ans": "C"
  },
  {
    "id": "Q250",
    "num": 250,
    "q": "In the SHELL model, the Liveware-Hardware interface represents:",
    "opts": {
      "A": "The interaction between people and physical equipment, such as tool design, cockpit layout and control accessibility",
      "B": "The exchange of data between computer systems, such as digital maintenance records and electronic task management platforms",
      "C": "The programming of flight management software, together with the automated diagnostic systems used for structural tests"
    },
    "ans": "A"
  },
  {
    "id": "Q251",
    "num": 251,
    "q": "In the SHELL model, the Liveware-Software interface represents:",
    "opts": {
      "A": "The interaction between people and flight management computer hardware, such as control units and displays",
      "B": "The coding of software programs, such as those used for structural design analysis and component testing",
      "C": "The interaction between people and procedures, manuals, checklists, regulations and documentation"
    },
    "ans": "C"
  },
  {
    "id": "Q252",
    "num": 252,
    "q": "In the SHELL model, the Liveware-Environment interface represents:",
    "opts": {
      "A": "The interaction between people and physical conditions such as temperature, noise, lighting, vibration and workspace layout",
      "B": "How usable the maintenance data is for the person working from it, covering the clarity, accuracy and currency of manuals and task cards",
      "C": "The engineer's own physical and mental state, including fatigue, general health, eyesight and stress, as it varies through a shift"
    },
    "ans": "A"
  },
  {
    "id": "Q253",
    "num": 253,
    "q": "The Reason model (Swiss Cheese model) of accident causation:",
    "opts": {
      "A": "Shows how accidents result from multiple failures in different defence layers aligning like holes in slices of cheese, allowing hazards to pass through",
      "B": "Applies to errors committed by flight crew during operations, with maintenance personnel and ground handlers covered by a separate model",
      "C": "Shows how accidents result from one isolated failure, like a single hole in one slice of cheese, so that correcting that fault prevents future incidents"
    },
    "ans": "A"
  },
  {
    "id": "Q254",
    "num": 254,
    "q": "Active failures in the Reason model are:",
    "opts": {
      "A": "Unsafe acts committed by the person in direct contact with the system, such as errors or violations by maintenance technicians",
      "B": "Weaknesses created in a design office or a procedures department, which sit unnoticed until circumstances bring them into play",
      "C": "The most serious class of failure in the model, ranked above latent conditions because their effect on the aircraft is greater"
    },
    "ans": "A"
  },
  {
    "id": "Q255",
    "num": 255,
    "q": "Latent conditions in the Reason model are:",
    "opts": {
      "A": "Individual mistakes by front-line technicians (missed steps, wrong torque values, misread manuals) whose effect is felt immediately where the work was done",
      "B": "Pre-existing organisational conditions (poor procedures, inadequate training, time pressure, resource shortages) that can contribute to errors",
      "C": "Unforeseeable technical faults (random bearing, seal and electronic component failures) that lie dormant until an operational demand brings them to light"
    },
    "ans": "B"
  },
  {
    "id": "Q256",
    "num": 256,
    "q": "The purpose of defences in depth:",
    "opts": {
      "A": "To provide multiple barriers so that if one defence fails, others will catch the error before it leads to an accident",
      "B": "To slow down maintenance tasks deliberately, requiring extra paperwork and a separate approval stage at each step",
      "C": "To add layers of administrative oversight to the work process, which makes it more complicated and lowers productivity"
    },
    "ans": "A"
  },
  {
    "id": "Q257",
    "num": 257,
    "q": "Human factors training for maintenance personnel is:",
    "opts": {
      "A": "Required by EASA regulations and must be included in initial and recurrent training programmes",
      "B": "Required for certifying staff, who must complete it to sign a release, and optional for planners or stores",
      "C": "Required as a course that must be completed on joining an organisation, and then valid for a whole career"
    },
    "ans": "A"
  },
  {
    "id": "Q258",
    "num": 258,
    "q": "The goal of a human factors programme in a maintenance organisation:",
    "opts": {
      "A": "Is to find the individuals who make maintenance errors and discipline them formally, deterring repeat mistakes",
      "B": "Is to produce the paperwork regulators audit, treating the documents themselves as the safety improvement",
      "C": "Is to identify and manage human-error risks systematically, creating a safer working environment"
    },
    "ans": "C"
  },
  {
    "id": "Q259",
    "num": 259,
    "q": "Ergonomics in maintenance:",
    "opts": {
      "A": "Is replaced in aviation by automation, as modern aircraft systems are self-correcting and need few handson tasks",
      "B": "Is the provision of comfortable chairs and rest areas for staff, improving morale during breaks between tasks",
      "C": "Is the science of designing the workplace, tools and tasks to fit the worker, reducing fatigue and errors"
    },
    "ans": "C"
  },
  {
    "id": "Q260",
    "num": 260,
    "q": "The term 'human error' should be understood as:",
    "opts": {
      "A": "A symptom of deeper systemic issues, not simply personal failure, and errors are influenced by procedures, design, training and organisational factors",
      "B": "An avoidable lapse of attention or motivation, best answered by a re-brief, a poster campaign and closer supervision of the person concerned",
      "C": "The final link in the accident chain, and an inquiry is complete once the individual action immediately preceding the occurrence has been identified"
    },
    "ans": "A"
  },
  {
    "id": "Q261",
    "num": 261,
    "q": "Heinrich's triangle (accident pyramid) illustrates:",
    "opts": {
      "A": "The relationship between near-misses, minor incidents and major accidents, showing that for every major accident there are many more near-misses",
      "B": "The statistical analysis of fatal accident data from major airlines and operators, ranking every operator by its annual accident rate",
      "C": "The hierarchy of aviation regulatory authorities and their organisational structure, showing the reporting lines between agencies"
    },
    "ans": "A"
  },
  {
    "id": "Q262",
    "num": 262,
    "q": "A proactive approach to human factors means:",
    "opts": {
      "A": "Waiting for an accident or incident to happen, and then taking corrective action once the investigation has reported",
      "B": "Identifying and addressing hazards before they cause incidents, rather than only reacting after an event occurs",
      "C": "Conducting thorough investigations once serious incidents have occurred, so that all of their causes are found after the event"
    },
    "ans": "B"
  },
  {
    "id": "Q263",
    "num": 263,
    "q": "The PEAR model in human factors stands for:",
    "opts": {
      "A": "Pilots, Engineers, Administrators and Regulators, describing the organisational chain that runs through aviation",
      "B": "People, Environment, Actions and Resources, describing four factors that influence maintenance performance",
      "C": "Pressure, Errors, Accidents and Risks, describing the event sequence that leads to aviation incidents"
    },
    "ans": "B"
  },
  {
    "id": "Q264",
    "num": 264,
    "q": "Situation awareness in maintenance:",
    "opts": {
      "A": "Is a flight-deck skill for tracking aircraft position and traffic, so maintenance engineers can leave it to the crew who fly the aircraft",
      "B": "Is the perception and understanding of current conditions and the ability to anticipate future developments, and losing it can lead to errors",
      "C": "Is an automatic process that runs in the background of the mind, and it keeps itself up to date while attention is on the task"
    },
    "ans": "B"
  },
  {
    "id": "Q265",
    "num": 265,
    "q": "Complacency is particularly dangerous because:",
    "opts": {
      "A": "It mainly affects new employees who are unfamiliar with procedures, causing them to skip steps that experienced technicians would follow",
      "B": "It improves work speed and efficiency, enabling experienced technicians to rely on practised routines when performing familiar tasks",
      "C": "It leads to reduced vigilance and overconfidence in familiar tasks, causing experienced technicians to miss defects they would normally catch"
    },
    "ans": "C"
  },
  {
    "id": "Q266",
    "num": 266,
    "q": "A just culture in an organisation:",
    "opts": {
      "A": "Disciplines honest mistakes with the penalty set for deliberate violations, which means each reported error leads to formal action against the person",
      "B": "Encourages open reporting of errors and hazards without fear of blame for honest mistakes, while still holding individuals accountable for reckless behaviour",
      "C": "Extends its blame-free treatment of honest mistakes to reckless behaviour and deliberate violations, so that more occurrences get reported"
    },
    "ans": "B"
  },
  {
    "id": "Q267",
    "num": 267,
    "q": "The difference between an error and a violation:",
    "opts": {
      "A": "The two terms differ by outcome, and a deviation from rules, procedures or correct practice becomes a violation once it causes harm",
      "B": "An error is an unintentional deviation from correct practice, whereas a violation is a deliberate departure from rules, procedures or regulations",
      "C": "A violation is an accidental departure from procedures made without the person noticing, whereas an error is a deliberate short-cut"
    },
    "ans": "B"
  },
  {
    "id": "Q268",
    "num": 268,
    "q": "Routine violations occur when:",
    "opts": {
      "A": "The conditions on one particular job make the approved method impractical, so a technician departs from it for that job and returns to it afterwards",
      "B": "Individuals habitually deviate from procedures because they believe the rules are unnecessary or overly restrictive, and this becomes normalised behaviour",
      "C": "A technician meets an unusual situation outside the approved data and departs from procedure once, in circumstances unlikely to arise again"
    },
    "ans": "B"
  },
  {
    "id": "Q269",
    "num": 269,
    "q": "Situational violations occur when:",
    "opts": {
      "A": "Individuals follow the approved data exactly as written, including the specified torque values, sequence and inspection method",
      "B": "Individuals deviate from procedures due to specific circumstances such as time pressure, lack of resources or inadequate equipment",
      "C": "Management plans a departure from procedures in advance and issues it as company policy in order to meet deadlines or to reduce costs"
    },
    "ans": "B"
  },
  {
    "id": "Q270",
    "num": 270,
    "q": "Exceptional violations:",
    "opts": {
      "A": "Are eliminated from aviation by standard operating procedures, which give engineers an approved method for unusual situations",
      "B": "Are the most common, everyday departures from rules in maintenance, repeated on many tasks as a normal way of working",
      "C": "Are rare, one-time departures from rules under unusual circumstances, rather than routine or premeditated ones"
    },
    "ans": "C"
  },
  {
    "id": "Q271",
    "num": 271,
    "q": "The HFACS (Human Factors Analysis and Classification System):",
    "opts": {
      "A": "Is a framework used to systematically identify human-factors causes of accidents across four levels covering unsafe acts, preconditions, supervision and organisational influences",
      "B": "Is a scheme used to classify mechanical failures and structural defects found during scheduled inspections, grouping them by aircraft system, severity and repair category",
      "C": "Is a computer system used to plan flight routes and to manage crew and maintenance schedules for all the aircraft, bases and seasonal timetables of an operator"
    },
    "ans": "A"
  },
  {
    "id": "Q272",
    "num": 272,
    "q": "Human vision is limited because:",
    "opts": {
      "A": "The eye grows sharper with age and fatigue and adjusts at once to changing light, and its limit is set by the distance to the object being viewed",
      "B": "The limitation comes from colour blindness, which pre-employment screening detects, and staff who pass it can rely on unaided vision",
      "C": "The eye has a blind spot, adapts slowly to darkness, has limited peripheral detail and is affected by fatigue, age and lighting conditions"
    },
    "ans": "C"
  },
  {
    "id": "Q273",
    "num": 273,
    "q": "The fovea in the eye:",
    "opts": {
      "A": "Is the central area of the retina packed with rod cells, giving its sharpest detail and colour vision in dim light and at night",
      "B": "Is the small central area of the retina that provides the sharpest, most detailed vision over only about 2 degrees of the visual field",
      "C": "Is primarily responsible for peripheral vision and motion detection at the edges of the visual field rather than central detail"
    },
    "ans": "B"
  },
  {
    "id": "Q274",
    "num": 274,
    "q": "Dark adaptation:",
    "opts": {
      "A": "Takes less than 1 minute for the eyes to fully adjust to low light conditions, so engineers can move between bright and dark work areas without waiting",
      "B": "Happens at the moment the light level drops, and the adjusted state is kept even after a brief exposure to bright torch light",
      "C": "Takes approximately 20 to 30 minutes for the eyes to fully adjust to low light conditions, and it can be lost instantly by exposure to bright light"
    },
    "ans": "C"
  },
  {
    "id": "Q275",
    "num": 275,
    "q": "Visual acuity decreases with:",
    "opts": {
      "A": "Rest (short breaks during the shift), relaxation, a good night of sleep, and a calm environment away from time pressure",
      "B": "Brighter lighting (extra overhead lamps), which widens the pupils, and clean, correctly prescribed eyewear for all close work",
      "C": "Age (presbyopia), fatigue, low lighting, dirty or scratched eyewear, and environmental factors like dust or fumes"
    },
    "ans": "C"
  },
  {
    "id": "Q276",
    "num": 276,
    "q": "Colour vision deficiency (colour blindness):",
    "opts": {
      "A": "Is screened out of aviation maintenance before training begins, so licensed personnel can rely on their colour vision for coded wiring",
      "B": "Can affect the ability to identify colour-coded wires, components and warning lights, so affected individuals should be aware of their limitation",
      "C": "Affects mainly women, so it has little practical relevance to the predominantly male maintenance workforce and the tasks they perform"
    },
    "ans": "B"
  },
  {
    "id": "Q277",
    "num": 277,
    "q": "Depth perception:",
    "opts": {
      "A": "Works with one eye at a time, which lets people with sight in a single eye carry out riveting and drilling to depth as accurately as colleagues using both eyes",
      "B": "Is replaced by precision instruments in aircraft maintenance work, because they measure critical dimensions and make visual distance judgement unnecessary",
      "C": "Is the ability to judge distances, which requires binocular vision and is essential for tasks like riveting, drilling to depth and inspecting recesses"
    },
    "ans": "C"
  },
  {
    "id": "Q278",
    "num": 278,
    "q": "Peripheral vision:",
    "opts": {
      "A": "Detects movement and objects outside the central field of vision but with low detail, making it important for safety awareness in the work environment",
      "B": "Belongs to animals such as birds and horses, whereas people sense movement at the side by turning the head to bring it into central view",
      "C": "Provides sharper detail and higher resolution than central vision, making it the primary means of detecting small defects during inspection"
    },
    "ans": "A"
  },
  {
    "id": "Q279",
    "num": 279,
    "q": "Optical illusions:",
    "opts": {
      "A": "Disappear once hangar lighting and visual conditions are properly controlled, so technicians can trust what they see without checking",
      "B": "Affect pilots during flight, where speed and distance distort cues, rather than technicians working on aircraft in hangars or on the ramp",
      "C": "Can cause misinterpretation of what is seen, so maintenance technicians must be aware that visual perception is not always accurate"
    },
    "ans": "C"
  },
  {
    "id": "Q280",
    "num": 280,
    "q": "The human hearing range is approximately:",
    "opts": {
      "A": "1 Hz to 100,000 Hz, with sensitivity improving through adult life (even for very high-frequency sounds)",
      "B": "50 Hz to 5,000 Hz, with sensitivity falling as the ears age (mainly for the low-frequency sounds)",
      "C": "20 Hz to 20,000 Hz, with sensitivity decreasing with age (especially for high-frequency sounds)"
    },
    "ans": "C"
  },
  {
    "id": "Q281",
    "num": 281,
    "q": "Noise-induced hearing loss:",
    "opts": {
      "A": "Attacks the lowest frequencies first, making ordinary conversation grow quieter well before the higher everyday sounds are affected",
      "B": "Is permanent, cumulative and preventable, resulting from prolonged exposure to high noise levels without hearing protection",
      "C": "Can be corrected afterwards by a hearing aid, which restores the frequencies lost when the hair cells were damaged"
    },
    "ans": "B"
  },
  {
    "id": "Q282",
    "num": 282,
    "q": "Hearing protection must be worn when noise levels exceed:",
    "opts": {
      "A": "60 dB(A) for short exposures, since hearing damage can begin as soon as sound rises above normal conversation level",
      "B": "85 dB(A) for prolonged exposure, because above this level permanent hearing damage can occur over time",
      "C": "120 dB(A) for prolonged exposure, since hearing damage begins at the extreme levels found near running jet engines"
    },
    "ans": "B"
  },
  {
    "id": "Q283",
    "num": 283,
    "q": "Auditory masking occurs when:",
    "opts": {
      "A": "Hearing protection blocks sound evenly across the frequencies, preventing a person from telling important sounds apart from other noises",
      "B": "Background noise prevents a person from hearing important sounds such as warnings, spoken instructions or abnormal engine noises",
      "C": "Total silence in the environment leaves the ear without a reference sound, causing it to miss faint speech and warning signals"
    },
    "ans": "B"
  },
  {
    "id": "Q284",
    "num": 284,
    "q": "Information processing in humans:",
    "opts": {
      "A": "Is faster than a computer at processing information, so engineers can take on extra concurrent tasks and make fewer errors as the load grows",
      "B": "Is limited in capacity, meaning the brain can only process a finite amount of information at once, and overloading leads to errors",
      "C": "Expands to match the amount of information presented, and the brain can handle a heavier workload by processing more of it at once"
    },
    "ans": "B"
  },
  {
    "id": "Q285",
    "num": 285,
    "q": "The information processing model includes:",
    "opts": {
      "A": "Sensory input, perception, decision-making, and response, where each stage can be a source of error",
      "B": "Liveware, software, hardware and environment, where each interface with the engineer can be a source of error",
      "C": "Hazard identification, risk assessment, risk control and review, where each step can be a source of error"
    },
    "ans": "A"
  },
  {
    "id": "Q286",
    "num": 286,
    "q": "Divided attention:",
    "opts": {
      "A": "Is handled by the brain finishing each task before it starts the next, which keeps maintenance work in a strict sequential order",
      "B": "Is the ability to attend to multiple tasks simultaneously, but performance on each task degrades as the number of tasks increases",
      "C": "Improves performance on each task as more are added, with the brain working more efficiently when it handles several streams of information"
    },
    "ans": "B"
  },
  {
    "id": "Q287",
    "num": 287,
    "q": "Expectation bias:",
    "opts": {
      "A": "Makes people more alert to the unexpected, and an unusual defect then stands out more readily during a routine inspection",
      "B": "Is an optical effect of poor hangar lighting that distorts how a component looks, and this is a serious risk during night shift inspections",
      "C": "Causes people to see what they expect to see rather than what is actually there, and this is particularly dangerous during routine inspections"
    },
    "ans": "C"
  },
  {
    "id": "Q288",
    "num": 288,
    "q": "Confirmation bias:",
    "opts": {
      "A": "Is the tendency to seek and interpret information that confirms existing beliefs while ignoring contradictory evidence",
      "B": "Is removed by training, leaving licensed engineers to weigh each item of evidence objectively while diagnosing a fault",
      "C": "Is the pressure a technician feels to agree with the views of colleagues, and it shapes what gets reported during inspections"
    },
    "ans": "A"
  },
  {
    "id": "Q289",
    "num": 289,
    "q": "Perception is:",
    "opts": {
      "A": "The passive registration of a stimulus by the sense organs, which takes place in the eye or ear before the signal reaches the brain",
      "B": "A conscious checking stage carried out after decision making, at which a wrong interpretation is felt to be wrong by the person holding it",
      "C": "The process of interpreting sensory information to form a meaningful understanding, influenced by experience, expectations and context"
    },
    "ans": "C"
  },
  {
    "id": "Q290",
    "num": 290,
    "q": "Top-down processing:",
    "opts": {
      "A": "Is the transfer of rehearsed information from short-term into long-term memory, since that is how engineers store what the senses receive",
      "B": "Uses raw sensory data with prior knowledge set aside, which makes it driven by the physical stimulus rather than by expectation",
      "C": "Uses existing knowledge and expectations to interpret sensory information, which is efficient but can lead to errors when expectations are wrong"
    },
    "ans": "C"
  },
  {
    "id": "Q291",
    "num": 291,
    "q": "Bottom-up processing:",
    "opts": {
      "A": "Is the faster and less effortful of the two perceptual modes, which is why an experienced engineer recognises a familiar component at a glance",
      "B": "Is driven by the incoming sensory data itself, without reliance on prior knowledge, so it is important for detecting unexpected defects",
      "C": "Becomes the dominant mode as fatigue, time pressure and familiarity increase, because the observer falls back on the raw features actually present"
    },
    "ans": "B"
  },
  {
    "id": "Q292",
    "num": 292,
    "q": "Short-term (working) memory:",
    "opts": {
      "A": "Holds information for 6 to 8 hours without rehearsal or repetition, and it serves as a reliable long-term store for task details",
      "B": "Can hold approximately 5 to 9 items for about 20 to 30 seconds without rehearsal, and it is easily disrupted by distractions",
      "C": "Can hold a very large number of items for as long as needed, and an interruption or distraction makes the stored details easier to recall"
    },
    "ans": "B"
  },
  {
    "id": "Q293",
    "num": 293,
    "q": "Long-term memory:",
    "opts": {
      "A": "Stores information for extended periods through encoding and consolidation, but retrieval can be affected by interference, stress and time",
      "B": "Has a fixed capacity of around 100 items, and once the limit is reached new learning is blocked until some older items fade",
      "C": "Preserves each item exactly as it was encoded, and retrieval can give a faithful copy regardless of stress and the passage of time"
    },
    "ans": "A"
  },
  {
    "id": "Q294",
    "num": 294,
    "q": "Chunking in memory:",
    "opts": {
      "A": "Works by repeating each separate item aloud until it transfers into long-term memory, extending how long it is retained",
      "B": "Is the process of breaking down complex information into individual isolated units, which significantly reduces the working memory",
      "C": "Is the technique of grouping individual items into larger meaningful units, increasing the effective capacity of short-term memory"
    },
    "ans": "C"
  },
  {
    "id": "Q295",
    "num": 295,
    "q": "Procedural memory:",
    "opts": {
      "A": "Is the memory for skills and procedures (how to do things), which is resistant to forgetting and largely automatic once learned",
      "B": "Is the memory for facts and personal experiences (what is known), which is recalled consciously rather than used to perform actions",
      "C": "Holds recent episodes and events (such as the last shift) in a temporary store, which is highly susceptible to interference and rapid loss"
    },
    "ans": "A"
  },
  {
    "id": "Q296",
    "num": 296,
    "q": "Memory aids in maintenance include:",
    "opts": {
      "A": "Verbal reminders from supervisors, informal team briefings and personal experience, which serve as the primary memory supports on shift",
      "B": "Checklists, work cards, written notes, labels and systematic placement of parts, which reduce reliance on fallible human memory",
      "C": "Colour coding and automated digital alerts, which make written checklists and work cards unnecessary during routine tasks"
    },
    "ans": "B"
  },
  {
    "id": "Q297",
    "num": 297,
    "q": "Forgetting curves show that:",
    "opts": {
      "A": "Memory retention remains stable for the first several weeks after learning but then falls suddenly, and review helps most if delayed until the drop begins",
      "B": "Information entering long-term memory is stored permanently, and it is retrieved accurately however much time has passed since learning",
      "C": "Memory retention drops rapidly in the first few hours after learning, then levels off, and regular review and practice help retain information"
    },
    "ans": "C"
  },
  {
    "id": "Q298",
    "num": 298,
    "q": "Recency effect:",
    "opts": {
      "A": "Is the tendency to remember the most recently presented information best, meaning the last items in a series are recalled more easily",
      "B": "Is the tendency to recall the middle of a presented list most accurately, with the opening and closing items being the ones lost",
      "C": "Describes the tendency to remember information that confirms existing beliefs, while details which challenge those views are recalled less easily"
    },
    "ans": "A"
  },
  {
    "id": "Q299",
    "num": 299,
    "q": "Primacy effect:",
    "opts": {
      "A": "Is the tendency to recall the last items presented in a list best, and those items are still held in working memory when recall begins",
      "B": "Is the tendency to remember emotionally charged events in greater clarity and detail, while neutral events from that period fade from memory sooner",
      "C": "Is the tendency to remember the first items presented in a series best, and first impressions and initial information have a strong influence"
    },
    "ans": "C"
  },
  {
    "id": "Q300",
    "num": 300,
    "q": "Interference in memory:",
    "opts": {
      "A": "Occurs when similar material competes, giving proactive interference (new learning disrupting old) and retroactive interference (old disrupting new)",
      "B": "Occurs when similar information becomes confused, as in proactive interference (old disrupting new) and retroactive interference (new disrupting old)",
      "C": "Describes the fading of material that goes unused over time (a task last done years ago), which is why the forgetting curve falls most steeply in the hours after learning"
    },
    "ans": "B"
  },
  {
    "id": "Q301",
    "num": 301,
    "q": "Claustrophobia in maintenance:",
    "opts": {
      "A": "Is a fear triggered by working at height on aircraft structures, and it can affect work on the upper fuselage and tail",
      "B": "Is the fear of enclosed spaces, so it can affect work in confined areas such as fuel tanks, equipment bays and narrow access spaces",
      "C": "Is a mild unease linked to unfamiliar training exercises, but it typically resolves once the technician gains experience"
    },
    "ans": "B"
  },
  {
    "id": "Q302",
    "num": 302,
    "q": "Physical access limitations:",
    "opts": {
      "A": "Include body size, reach, flexibility and strength, so tasks must be designed considering the physical capabilities of the maintenance population",
      "B": "Are determined mainly by the aircraft type and model being maintained, and tasks must be designed around the airframe rather than the technician",
      "C": "Are overcome by specialised tooling and powered access equipment, stopping the size and reach of a technician from affecting task quality"
    },
    "ans": "A"
  },
  {
    "id": "Q303",
    "num": 303,
    "q": "The effect of ageing on human performance:",
    "opts": {
      "A": "Includes declining visual acuity, hearing loss, slower reaction time and reduced flexibility, but experience and knowledge often compensate",
      "B": "Brings faster reaction time, sharper hearing and greater flexibility, because accumulated experience helps train the body as well as the mind",
      "C": "Leaves visual acuity, hearing, reaction time and flexibility at their younger levels, with measured work performance staying level through a career"
    },
    "ans": "A"
  },
  {
    "id": "Q304",
    "num": 304,
    "q": "Situational awareness has three levels:",
    "opts": {
      "A": "Perception of elements in the environment (Level 1), comprehension of their meaning (Level 2), and projection of future status (Level 3)",
      "B": "Planning of the task (Level 1), execution of each step in turn (Level 2), and review of the completed work at the end (Level 3)",
      "C": "Awareness of the aircraft (Level 1), awareness of the team (Level 2), and awareness of the organisation (Level 3), each held independently"
    },
    "ans": "A"
  },
  {
    "id": "Q305",
    "num": 305,
    "q": "Loss of situational awareness occurs when:",
    "opts": {
      "A": "A person becomes fixated on one task, is distracted, fatigued or fails to monitor the broader environment",
      "B": "A technician is working alone on shift, without direct oversight from a supervisor or senior team member on site",
      "C": "The maintenance environment has adequate lighting, ventilation and tooling available for the given task"
    },
    "ans": "A"
  },
  {
    "id": "Q306",
    "num": 306,
    "q": "The vigilance decrement:",
    "opts": {
      "A": "Disappears with professional training and regular practice sessions, leaving experienced technicians able to hold full attention through long inspection tasks",
      "B": "Refers to a decline in attention that first appears after about 8 hours of unbroken monitoring (a full shift), and shorter inspections keep full detection performance",
      "C": "Is the decline in attention and detection ability during prolonged monitoring or repetitive tasks, with performance degrading after about 20 to 30 minutes"
    },
    "ans": "C"
  },
  {
    "id": "Q307",
    "num": 307,
    "q": "Cognitive tunnelling (attentional narrowing):",
    "opts": {
      "A": "Occurs under stress when attention focuses narrowly on a single issue, excluding other important information from awareness",
      "B": "Is a trained technique where experienced engineers deliberately narrow their focus on one fault, which helps them improve diagnostic accuracy",
      "C": "Arises as a normal response to declared emergency situations, and the familiarity of routine maintenance work protects technicians from it"
    },
    "ans": "A"
  },
  {
    "id": "Q308",
    "num": 308,
    "q": "Schema-driven errors:",
    "opts": {
      "A": "Are reliably detected and removed by standard checklists (used before and after each procedure), stopping them from reaching the aircraft",
      "B": "Mainly affect newly qualified technicians (who have yet to build well-practised routines), and they become rarer as experience grows",
      "C": "Occur when a familiar mental pattern (schema) is applied to a slightly different situation, causing the wrong action to be taken automatically"
    },
    "ans": "C"
  },
  {
    "id": "Q309",
    "num": 309,
    "q": "The cocktail party effect:",
    "opts": {
      "A": "Is a condition in which heavy background noise in the hangar overloads the auditory system, which then stops processing speech and warning sounds",
      "B": "Describes conversation at informal social gatherings outside the workplace, so it applies to leisure settings rather than to maintenance hangars",
      "C": "Is the ability to selectively attend to one conversation in a noisy environment, which demonstrates the power and limitations of selective attention"
    },
    "ans": "C"
  },
  {
    "id": "Q310",
    "num": 310,
    "q": "Motor skills in maintenance:",
    "opts": {
      "A": "Are largely inherited physical aptitudes (nimble fingers, fine dexterity), and selecting recruits for dexterity matters more than keeping engineers current",
      "B": "Are learned physical abilities (drilling, riveting, crimping) that become automatic with practice but can degrade with fatigue or long intervals without practice",
      "C": "Run from a fresh assessment of the situation on each repetition, so a small change to a familiar task interrupts the stored sequence before it completes"
    },
    "ans": "B"
  },
  {
    "id": "Q311",
    "num": 311,
    "q": "Mental models:",
    "opts": {
      "A": "Are formal written documents and approved diagrams held in the technical library, and they describe how each aircraft system is designed and wired",
      "B": "Are updated in real time by direct sensory feedback, so they can be relied on to match the current state of a system without first being checked",
      "C": "Are internal representations of how systems work, and accurate mental models support troubleshooting while inaccurate ones can lead to systematic errors"
    },
    "ans": "C"
  },
  {
    "id": "Q312",
    "num": 312,
    "q": "Skill-based performance:",
    "opts": {
      "A": "Is the most error-prone level once errors are counted against the opportunities for them, so it is kept for unfamiliar tasks",
      "B": "Is automatic, routine behaviour requiring minimal conscious attention, so errors at this level are typically slips and lapses",
      "C": "Requires continuous, deliberate concentration on each step of the task in hand, and its errors tend to be reasoning mistakes"
    },
    "ans": "B"
  },
  {
    "id": "Q313",
    "num": 313,
    "q": "Rule-based performance:",
    "opts": {
      "A": "Is following a written procedure step by step, and it removes the need to judge whether the procedure fits the situation in hand",
      "B": "Involves following learned rules and procedures for familiar situations, and errors occur when the wrong rule is applied",
      "C": "Involves reasoning out an unfamiliar problem from first principles, and errors occur when knowledge of the system is incomplete"
    },
    "ans": "B"
  },
  {
    "id": "Q314",
    "num": 314,
    "q": "Knowledge-based performance:",
    "opts": {
      "A": "Runs on well-practised habits with little conscious thought, making it the most automatic and least effortful of the three levels",
      "B": "Gives the most reliable human performance, because careful deliberate reasoning checks and catches each error before an action is taken",
      "C": "Is used in novel or unfamiliar situations where no learned rules apply, so it requires conscious reasoning and is the most error-prone level"
    },
    "ans": "C"
  },
  {
    "id": "Q315",
    "num": 315,
    "q": "A slip is:",
    "opts": {
      "A": "An unintentional error where the correct action is intended but the wrong action is performed, such as operating the wrong switch",
      "B": "A conscious decision to depart from an approved procedure to reduce workload, such as working from memory instead of using the manual",
      "C": "An error in planning where the wrong course of action is chosen from a poor assessment, such as selecting an unsuitable repair method"
    },
    "ans": "A"
  },
  {
    "id": "Q316",
    "num": 316,
    "q": "A lapse is:",
    "opts": {
      "A": "A deliberate choice where a required step is known but is bypassed, such as leaving out a check to get the aircraft back in service sooner",
      "B": "An execution failure where the step is remembered but carried out wrongly, such as fitting a part the wrong way round on reassembly",
      "C": "A memory failure where a step is forgotten or an action is omitted, such as forgetting to install a component or complete a check"
    },
    "ans": "C"
  },
  {
    "id": "Q317",
    "num": 317,
    "q": "A mistake is:",
    "opts": {
      "A": "A conscious and intentional decision to deviate from the required procedure, which is typically made under pressure to save time",
      "B": "An unintended physical action that strays from a correct plan, such as operating the wrong control or fitting a part in the wrong orientation",
      "C": "An error in planning or decision-making, in which the intended plan is wrong even though the actions are carried out as planned"
    },
    "ans": "C"
  },
  {
    "id": "Q318",
    "num": 318,
    "q": "Prospective memory:",
    "opts": {
      "A": "Is the ability to recall and describe events, facts and experiences from the past, which can be retrieved from long-term memory",
      "B": "Runs as an automatic process without conscious effort, and it reliably brings a deferred task back to mind after an interruption or a shift handover",
      "C": "Is remembering to do something in the future, and failures of prospective memory cause omissions such as forgetting to complete a deferred task"
    },
    "ans": "C"
  },
  {
    "id": "Q319",
    "num": 319,
    "q": "The limits of attention mean:",
    "opts": {
      "A": "Maintenance tasks requiring sustained concentration should include scheduled breaks, and task rotation helps maintain vigilance",
      "B": "A monotonous search is best done in one continuous run, since detection and accuracy tend to improve once an inspector has settled into the task",
      "C": "An inspector can tell when attention has faded, because the loss of concentration is felt before detection performance falls"
    },
    "ans": "A"
  },
  {
    "id": "Q320",
    "num": 320,
    "q": "Stereopsis:",
    "opts": {
      "A": "Is the perception of depth using the slightly different images from each eye, and it is important for precise manual tasks in maintenance",
      "B": "Is the ability to perceive visual information using only a single eye, and it provides adequate depth judgement for maintenance tasks",
      "C": "Matters mainly for judging the distance of far objects, and it often plays a larger part in flying than in close maintenance work"
    },
    "ans": "A"
  },
  {
    "id": "Q321",
    "num": 321,
    "q": "The vestibular system:",
    "opts": {
      "A": "Becomes active in flight, when aircraft accelerations stimulate the inner ear, and it stays dormant while a technician works on the ground",
      "B": "Forms part of the auditory system, and it processes sound frequencies so speech and warning tones can be heard in a noisy hangar",
      "C": "Detects balance and spatial orientation, and disorientation can occur in confined spaces or unusual body positions during maintenance"
    },
    "ans": "C"
  },
  {
    "id": "Q322",
    "num": 322,
    "q": "Sensory overload:",
    "opts": {
      "A": "Disappears in a well-designed maintenance environment, where hangar controls keep the sensory input below the brain's limit",
      "B": "Creates a beneficial state in which heightened stimulation keeps the brain engaged, resulting in improved accuracy and fewer errors",
      "C": "Occurs when the amount of sensory input exceeds the brain's processing capacity, leading to confusion, errors and poor decision-making"
    },
    "ans": "C"
  },
  {
    "id": "Q323",
    "num": 323,
    "q": "Sensory deprivation:",
    "opts": {
      "A": "Tends to enhance alertness by forcing the brain to search actively for stimuli, sharpening focus and the detection of defects",
      "B": "Can occur in monotonous environments with low stimulation, leading to reduced alertness, boredom and missed defects",
      "C": "Needs several days in a sealed isolation chamber before it develops, leading to a gradual loss of alertness and focus"
    },
    "ans": "B"
  },
  {
    "id": "Q324",
    "num": 324,
    "q": "Reaction time:",
    "opts": {
      "A": "Is the time taken to complete a task once work has started, and it is measured from the first step to the final sign-off",
      "B": "Is the time between perceiving a stimulus and responding, and it increases with fatigue, age, complexity and intoxication",
      "C": "Gets progressively shorter as a technician becomes fatigued, and the brain can compensate for tiredness by increasing its speed"
    },
    "ans": "B"
  },
  {
    "id": "Q325",
    "num": 325,
    "q": "The speed-accuracy trade-off:",
    "opts": {
      "A": "Means that the error rate falls as the pace rises, so a rushed task typically reaches a higher quality",
      "B": "Means that working faster typically increases the error rate, so quality and thoroughness require adequate time",
      "C": "Applies to repetitive manual assembly, so diagnostic work keeps its accuracy and quality when it is done at a faster pace"
    },
    "ans": "B"
  },
  {
    "id": "Q326",
    "num": 326,
    "q": "Decision-making under uncertainty:",
    "opts": {
      "A": "Is prone to biases, mental shortcuts (heuristics) and errors, so maintenance decisions should be supported by approved data rather than guesswork",
      "B": "Is removed from aviation maintenance by approved data (manuals and task cards), so a technician following the task card decides with complete certainty",
      "C": "Becomes bias-free with long experience (years on type), so senior technicians can rely on their own judgement in place of approved data"
    },
    "ans": "A"
  },
  {
    "id": "Q327",
    "num": 327,
    "q": "Heuristics in decision-making:",
    "opts": {
      "A": "Are formal analytical methods that work through each option in turn, and they give the correct outcome (the best choice) even in unusual situations",
      "B": "Are formally documented checklists (issued by the maintenance organisation), and they help ensure the diagnostic steps are performed in the order set by the manual",
      "C": "Are mental shortcuts that simplify complex decisions, and they are useful but can lead to systematic errors (biases) in unfamiliar or unusual situations"
    },
    "ans": "C"
  },
  {
    "id": "Q328",
    "num": 328,
    "q": "Anchoring bias:",
    "opts": {
      "A": "Is a weakness of inexperienced staff that disappears once an engineer has been trained in fault diagnosis",
      "B": "Is the tendency to rely too heavily on the first piece of information encountered when making decisions",
      "C": "Describes the tendency to give extra weight to the latest piece of information received when making decisions"
    },
    "ans": "B"
  },
  {
    "id": "Q329",
    "num": 329,
    "q": "The availability heuristic:",
    "opts": {
      "A": "Causes people to judge the likelihood of events based on how easily examples come to mind, so recent or dramatic events are overweighted",
      "B": "Is a management bias arising from reviewing operational reports, so it develops with promotion to a supervisory or planning role",
      "C": "Works as a reliable analytical method that counts how often events have actually occurred, and it gives accurate probability estimates"
    },
    "ans": "A"
  },
  {
    "id": "Q330",
    "num": 330,
    "q": "Risk perception:",
    "opts": {
      "A": "Is the structured likelihood-and-severity calculation usually recorded in the organisation's risk matrix, and it is completed before a task begins",
      "B": "Grows more accurate each time a task is repeated, so an engineer who has carried out a job many times judges its hazards reliably and consistently",
      "C": "Is subjective and influenced by experience, personality and recent events, and people tend to underestimate familiar risks and overestimate unfamiliar ones"
    },
    "ans": "C"
  },
  {
    "id": "Q331",
    "num": 331,
    "q": "Mental workload:",
    "opts": {
      "A": "Is a demand that trained professionals absorb with ease, and their error rate stays flat from light routine duties up to a peak workload",
      "B": "Is the cognitive demand placed on a person, where too high leads to errors from overload and too low leads to boredom and missed defects",
      "C": "Should be pushed to the highest possible level throughout a shift, where efficiency rises and all available resources are fully used"
    },
    "ans": "B"
  },
  {
    "id": "Q332",
    "num": 332,
    "q": "Attention residue:",
    "opts": {
      "A": "Is a theoretical concept that modern cognitive research has disproven, and task performance is found to be set by skill, experience and training",
      "B": "Occurs when thoughts about a previous task linger and interfere with concentration on the current task, especially after task switching",
      "C": "Actively enhances performance on the next task, as the mind is kept in a heightened state of readiness and does not drift"
    },
    "ans": "B"
  },
  {
    "id": "Q333",
    "num": 333,
    "q": "The Yerkes-Dodson law:",
    "opts": {
      "A": "States that performance is best at the lowest level of physiological arousal, and any rise in arousal above that causes it to fall",
      "B": "States that task performance increases in direct proportion to arousal, which means the highest stress level tends to give the best results",
      "C": "States that performance increases with arousal up to an optimum point, after which further arousal causes performance to decline"
    },
    "ans": "C"
  },
  {
    "id": "Q334",
    "num": 334,
    "q": "Cognitive fatigue:",
    "opts": {
      "A": "Reduces physical strength, stamina and manual dexterity, and it usually builds up from heavy lifting and awkward working postures",
      "B": "Reduces decision-making quality, attention span and ability to detect errors, and it accumulates over long shifts and complex tasks",
      "C": "Keeps attention, judgement and the ability to detect errors at their rested level, and it shows mainly as sleepiness after long shifts"
    },
    "ans": "B"
  },
  {
    "id": "Q335",
    "num": 335,
    "q": "Depth perception:",
    "opts": {
      "A": "Relies on binocular vision and monocular cues such as relative size, overlap and perspective, and it is essential for tasks requiring accurate distance judgement",
      "B": "Improves as viewing distance increases, and the difference between the images formed by the two eyes grows larger the further away an object lies",
      "C": "Continues to work through stereopsis when one eye is at a borescope, because the brain supplies the missing second view from memory of the component"
    },
    "ans": "A"
  },
  {
    "id": "Q336",
    "num": 336,
    "q": "The blind spot in the eye:",
    "opts": {
      "A": "Is where the optic nerve exits the retina and contains no photoreceptors, and the brain fills in the missing information so it is not normally noticed",
      "B": "Is located at the central point of the retina and contains the densest cone photoreceptors, and the brain relies on it so no fine detail is missed",
      "C": "Lies in a specialised region of the retina with an exceptionally high concentration of cone cells, and no other area is as good at colour detection"
    },
    "ans": "A"
  },
  {
    "id": "Q337",
    "num": 337,
    "q": "Conductive hearing loss:",
    "opts": {
      "A": "Arises from destroyed nerve fibres between the inner ear and the brain and usually leaves a permanent and untreatable hearing loss",
      "B": "Results from problems in the outer or middle ear that prevent sound waves from being properly transmitted to the inner ear",
      "C": "Is a hearing impairment that selectively affects high-frequency sounds and first shows up as difficulty hearing high-pitched alarms"
    },
    "ans": "B"
  },
  {
    "id": "Q338",
    "num": 338,
    "q": "Selective attention:",
    "opts": {
      "A": "Is the ability to focus on relevant information while filtering out distractions, and it can lead to missed cues when attention is too narrowly focused",
      "B": "Is a cognitive process that is triggered by a formally declared emergency, and it lies dormant while a technician carries out routine maintenance",
      "C": "Splits attention between two separate tasks at once, and it can let a technician read a manual while making a radio call on a busy shift"
    },
    "ans": "A"
  },
  {
    "id": "Q339",
    "num": 339,
    "q": "Prospective memory:",
    "opts": {
      "A": "Is a fixed cognitive ability set by natural memory capacity, and it works best when a technician relies on recall instead of written reminders or checklists",
      "B": "Is remembering to perform a planned action in the future, such as returning to complete an interrupted task, and it is highly vulnerable to distraction",
      "C": "Operates as part of the short-term memory system, and it holds a planned action by silent rehearsal until the moment comes to carry it out"
    },
    "ans": "B"
  },
  {
    "id": "Q340",
    "num": 340,
    "q": "Spatial disorientation:",
    "opts": {
      "A": "Affects pilots through the accelerations of instrument flight, so it is a concern ground personnel can disregard",
      "B": "Results mainly from bright overhead lighting in the hangar, causing glare and visual confusion about where components are located",
      "C": "Can occur when working in confined spaces or unusual positions, causing confusion about orientation and location of components"
    },
    "ans": "C"
  },
  {
    "id": "Q341",
    "num": 341,
    "q": "Individual responsibility in maintenance means:",
    "opts": {
      "A": "Each person is personally accountable for the quality and safety of the work they perform and certify",
      "B": "The shift lead answers for the quality of tasks they assign, which frees technicians from personal accountability",
      "C": "Responsibility is pooled across the team, and the group as a whole answers for the work in place of each individual"
    },
    "ans": "A"
  },
  {
    "id": "Q342",
    "num": 342,
    "q": "Group responsibility:",
    "opts": {
      "A": "Describes each person feeling less personally obliged to act as the team grows, with the result that a needed check is not carried out by anyone",
      "B": "Rests on the team as the accountable body, and the group rather than any individual can hold the certification for the work it has released",
      "C": "Means the entire team shares accountability for the overall outcome, but this should not dilute individual responsibility for personal actions"
    },
    "ans": "C"
  },
  {
    "id": "Q343",
    "num": 343,
    "q": "Social loafing occurs when:",
    "opts": {
      "A": "Individuals in a group put in less effort than they would working alone, assuming others will pick up the slack",
      "B": "Individuals within a team tend to raise their effort above their solo level, expecting colleagues to notice any shortfall",
      "C": "A group reaches twenty or more people on one task, with smaller teams keeping each member at their solo level of effort"
    },
    "ans": "A"
  },
  {
    "id": "Q344",
    "num": 344,
    "q": "Diffusion of responsibility:",
    "opts": {
      "A": "Causes each individual within a group to feel a heightened sense of personal accountability when other people are present, expecting to be observed",
      "B": "Arises during emergencies such as an engine fire, when the shock of the event slows each person's reactions, rather than on routine tasks",
      "C": "Is the tendency for individuals to feel less personal responsibility when others are present, assuming someone else will take action"
    },
    "ans": "C"
  },
  {
    "id": "Q345",
    "num": 345,
    "q": "Extrinsic motivation:",
    "opts": {
      "A": "Comes from external rewards or consequences such as pay, promotions, recognition, or fear of punishment",
      "B": "Comes from inner satisfaction with the task itself, such as pride, interest, enjoyment, or a sense of achievement",
      "C": "Outlasts intrinsic motivation as a long-term driver, with a pay rise, promotion or bonus keeping effort high for years"
    },
    "ans": "A"
  },
  {
    "id": "Q346",
    "num": 346,
    "q": "De-motivation in maintenance can result from:",
    "opts": {
      "A": "Unexpected recognition and specific feedback on a job done well, which shift the engineer's attention away from their own standards",
      "B": "Lack of recognition, poor working conditions, inadequate resources, unfair treatment, excessive pressure and poor management",
      "C": "Being trusted with a difficult job, being asked for an opinion on a colleague's problem and having a qualification acknowledged"
    },
    "ans": "B"
  },
  {
    "id": "Q347",
    "num": 347,
    "q": "Maslow's hierarchy of needs:",
    "opts": {
      "A": "Suggests that people are motivated by five levels of needs, namely physiological, safety, social, esteem and self-actualisation, and that lower needs must be met before higher ones motivate",
      "B": "Proposes that human motivation rests on two levels of need, namely physical survival and social acceptance, and that both levels must be met together before either one motivates",
      "C": "Is a theoretical framework intended for academic psychological research, and managers who try it at work find that its levels of need offer them little guidance"
    },
    "ans": "A"
  },
  {
    "id": "Q348",
    "num": 348,
    "q": "Herzberg's two-factor theory:",
    "opts": {
      "A": "Places satisfaction and dissatisfaction at opposite ends of a single scale, so each factor that lessens dissatisfaction also creates satisfaction",
      "B": "Ranks pay above achievement and recognition, which it treats as hygiene factors, making a rise in salary the thing that creates lasting satisfaction at work",
      "C": "Distinguishes between hygiene factors like pay and conditions, which prevent dissatisfaction, and motivators like achievement and recognition, which create satisfaction"
    },
    "ans": "C"
  },
  {
    "id": "Q349",
    "num": 349,
    "q": "Peer pressure in the workplace:",
    "opts": {
      "A": "Can influence behaviour both positively, by encouraging high standards, and negatively, through pressure to take shortcuts or deviate from procedures",
      "B": "Fades once staff become qualified professionals, whose training and expertise tend to make them resistant to the influence of colleagues",
      "C": "Tends to come from managers and supervisors pressing staff to meet targets, as distinct from the influence of colleagues of equal standing"
    },
    "ans": "A"
  },
  {
    "id": "Q350",
    "num": 350,
    "q": "Groupthink:",
    "opts": {
      "A": "Is a phenomenon where the desire for group harmony overrides realistic appraisal of alternatives, leading to poor decisions",
      "B": "Describes the pooling of ideas in a team, where open challenge between members produces better decisions than one person would reach",
      "C": "Is the breakdown of a divided team, whose members press competing solutions until the discussion reaches no decision"
    },
    "ans": "A"
  },
  {
    "id": "Q351",
    "num": 351,
    "q": "Conformity:",
    "opts": {
      "A": "Is a whole group agreeing itself into a decision that none of its members would defend alone, which can leave the dissenting views unspoken",
      "B": "Is the tendency to adjust behaviour to match group norms, and it can lead to individuals following unsafe practices because everyone else does",
      "C": "Describes an engineer acting against group norms to stand out, and it can lead to agreed safe practices being rejected as a show of independence"
    },
    "ans": "B"
  },
  {
    "id": "Q352",
    "num": 352,
    "q": "Assertiveness in maintenance means:",
    "opts": {
      "A": "Agreeing with the supervisor's assessment on all technical matters, keeping the team in harmony and avoiding delay to the job",
      "B": "Completing assigned work quickly and efficiently, carrying out instructions as written and holding safety queries until the task is finished",
      "C": "Speaking up about safety concerns, questioning unclear instructions and stopping work when something seems wrong, regardless of pressure"
    },
    "ans": "C"
  },
  {
    "id": "Q353",
    "num": 353,
    "q": "Lack of assertiveness can lead to:",
    "opts": {
      "A": "Failure to speak up about observed errors, safety concerns or unclear procedures, potentially allowing unsafe conditions to persist",
      "B": "Faster completion of tasks and a gain in safety, as technicians skip unnecessary discussion and go straight to the work",
      "C": "Improved error trapping, enhanced harmony and a cooperative working environment where members collaborate without unnecessary disagreement"
    },
    "ans": "A"
  },
  {
    "id": "Q354",
    "num": 354,
    "q": "Cultural differences in the workplace:",
    "opts": {
      "A": "Can affect communication styles, attitudes toward authority, concepts of time and approaches to safety, and awareness helps prevent misunderstandings",
      "B": "Show up in social customs at break and meal times, and they are set aside at work, where shared procedures tend to take over how people communicate",
      "C": "Were studied in mixed maintenance teams and found to cancel out, and those teams tend to match singleculture ones on safety, communication and error rates"
    },
    "ans": "A"
  },
  {
    "id": "Q355",
    "num": 355,
    "q": "National culture influences:",
    "opts": {
      "A": "Social customs (greetings and dress) and food preferences, with conduct at work set by company procedures rather than by national culture",
      "B": "Reaction time (speed of response to a signal), visual acuity, the range of hearing and the capacity of shortterm memory",
      "C": "Attitudes toward hierarchy (power distance), individual vs. group orientation, uncertainty avoidance and communication directness"
    },
    "ans": "C"
  },
  {
    "id": "Q356",
    "num": 356,
    "q": "Power distance in culture:",
    "opts": {
      "A": "Refers to the physical distance in metres between offices and workstations, and a large distance can delay reports reaching the supervisors' offices",
      "B": "Is the extent to which junior staff trust their seniors, and high power distance can make them more willing to question supervisors and report concerns",
      "C": "Is the extent to which less powerful members accept unequal power distribution, and high power distance can inhibit questioning of authority figures"
    },
    "ans": "C"
  },
  {
    "id": "Q357",
    "num": 357,
    "q": "Professional culture:",
    "opts": {
      "A": "Reflects the personal habits of each individual technician, and it follows their behaviour on the job rather than shaping how they act or decide",
      "B": "Consists of the official work clothing and dress code, and all staff who wear the company overalls take on its professional culture as a result",
      "C": "Is the shared values, attitudes and practices within a profession, and aviation maintenance culture should prioritise safety above all"
    },
    "ans": "C"
  },
  {
    "id": "Q358",
    "num": 358,
    "q": "Organisational culture:",
    "opts": {
      "A": "Is set by the published safety policy and the safety posters on display, and it changes as soon as the policy is rewritten and relaunched across the company",
      "B": "Is laid down by the aviation authority when it approves a company, with each hangar developing the practices written into that approval",
      "C": "Is the shared beliefs, values and practices that characterise a company, and a positive safety culture encourages reporting and learning from errors"
    },
    "ans": "C"
  },
  {
    "id": "Q359",
    "num": 359,
    "q": "Effective teamwork requires:",
    "opts": {
      "A": "Physical presence of the team members side by side in the hangar and on shift, which is usually enough by itself for the group to coordinate its work",
      "B": "Strict obedience to the team leader, fixed individual tasks and members who help by carrying out each instruction without question",
      "C": "Clear roles, open communication, mutual respect, shared goals, trust, leadership and the willingness to help and challenge each other"
    },
    "ans": "C"
  },
  {
    "id": "Q360",
    "num": 360,
    "q": "Team resource management (TRM) in maintenance:",
    "opts": {
      "A": "Applies crew resource management principles to maintenance teams, improving communication, decisionmaking and error management",
      "B": "Is a flight crew programme on cockpit coordination, workload sharing and threat management, taught to pilots rather than to hangar staff",
      "C": "Has been evaluated in hangars and found to add meetings, paperwork and delay, outweighing any gain in communication or error management"
    },
    "ans": "A"
  },
  {
    "id": "Q361",
    "num": 361,
    "q": "Synergy in teamwork:",
    "opts": {
      "A": "Means the team produces a better outcome than the sum of individual efforts, and effective collaboration enhances safety and quality",
      "B": "Means each person works independently on their own allocated tasks, and the team result is the total of those separate efforts",
      "C": "Arises in any group as soon as it forms, and it tends to grow with the size of the team whether or not the members coordinate"
    },
    "ans": "A"
  },
  {
    "id": "Q362",
    "num": 362,
    "q": "The role of leadership in maintenance:",
    "opts": {
      "A": "Is to set safety standards, provide resources, support the team, encourage reporting and create an environment where safety is the priority",
      "B": "Is to plan, schedule and control the work, while setting direction and influencing people belong instead to the supervisory role",
      "C": "Is best exercised by standing back and leaving the team to work, since minimal direction is what produces the strongest safety culture"
    },
    "ans": "A"
  },
  {
    "id": "Q363",
    "num": 363,
    "q": "Supervision in maintenance:",
    "opts": {
      "A": "Serves to catch and sanction staff who make errors, with the threat of discipline deterring others in the team from mistakes",
      "B": "Ensures work is performed correctly, provides guidance and support, and acts as a safety check on task completion",
      "C": "Exists mainly to monitor attendance and timekeeping, and it leaves the standard of the work to each technician to judge"
    },
    "ans": "B"
  },
  {
    "id": "Q364",
    "num": 364,
    "q": "Management failures in human factors:",
    "opts": {
      "A": "Include inadequate training, insufficient staffing, unrealistic deadlines, poor procedures and failure to address known safety issues",
      "B": "Are the unsafe acts committed at the aircraft itself, such as a missed step, a wrong part fitted or a fastener that was left untorqued",
      "C": "Transfer accountability for the release to service from the certifying engineer to the manager, whose decision created the conditions"
    },
    "ans": "A"
  },
  {
    "id": "Q365",
    "num": 365,
    "q": "The bystander effect:",
    "opts": {
      "A": "Is the phenomenon where individuals are less likely to offer help or intervene when other people are present",
      "B": "Is a deliberate decision by each person present to leave the problem to a colleague who is likely better placed to act",
      "C": "Disappears once the people present know one another, since a colleague's opinion tends to matter less than a stranger's"
    },
    "ans": "A"
  },
  {
    "id": "Q366",
    "num": 366,
    "q": "Authority gradient:",
    "opts": {
      "A": "Depends on job titles on the organisation chart, and a steeper gradient makes a junior member more willing to question a senior's decision",
      "B": "Is the perceived difference in authority between team members, and a steep gradient inhibits junior members from questioning senior members' decisions",
      "C": "Tends to give the fastest and safest decisions when kept as steep as possible, through a clear chain of authority within the organisation"
    },
    "ans": "B"
  },
  {
    "id": "Q367",
    "num": 367,
    "q": "A flat authority gradient:",
    "opts": {
      "A": "Encourages open communication and questioning between all team members regardless of rank, improving error detection",
      "B": "Discourages junior staff from questioning the decisions of senior engineers, and errors made higher up then pass without any challenge",
      "C": "Removes the leader's formal role, with decisions on a task taken by a vote among all the team members who are present"
    },
    "ans": "A"
  },
  {
    "id": "Q368",
    "num": 368,
    "q": "Social facilitation:",
    "opts": {
      "A": "Describes people performing simple tasks worse and complex tasks better when others are observing them",
      "B": "Makes people perform both simple and complex tasks better when they are observed, with the biggest gain on hard tasks",
      "C": "Is the tendency for people to perform simple tasks better and complex tasks worse when observed by others"
    },
    "ans": "C"
  },
  {
    "id": "Q369",
    "num": 369,
    "q": "Norms in a work group:",
    "opts": {
      "A": "Are unwritten rules of behaviour that develop over time, and they can support or undermine official safety procedures",
      "B": "Are informal expectations that tend to form while a group is new and are displaced by company procedure once the team is settled",
      "C": "Are the documented company standards a work group is required to follow, often expressed in the language the group itself uses"
    },
    "ans": "A"
  },
  {
    "id": "Q370",
    "num": 370,
    "q": "Deviant norms:",
    "opts": {
      "A": "Are reliably caught by regular auditing, since a check of the records will show where a shift has departed from the approved procedure",
      "B": "Are deliberate collective decisions to depart from the procedure, taken by a team that knows it is breaking the rules and conceals the practice",
      "C": "Are group behaviours that deviate from official procedures and become accepted practice, representing normalised deviance and increasing risk"
    },
    "ans": "C"
  },
  {
    "id": "Q371",
    "num": 371,
    "q": "Normalisation of deviance:",
    "opts": {
      "A": "Stems from individual indiscipline, and is corrected by identifying and disciplining the people found departing from the procedure",
      "B": "Is the gradual process by which unacceptable practice becomes acceptable as boundaries are pushed without immediately negative consequences",
      "C": "Is picked up by a review of the completed paperwork, which will show where the working practice has drifted away from the procedure"
    },
    "ans": "B"
  },
  {
    "id": "Q372",
    "num": 372,
    "q": "Trust between team members:",
    "opts": {
      "A": "Is granted at the moment people are assigned to a team, and a newly formed crew usually reaches full trust on its first shift together",
      "B": "Is essential for effective communication and safety, because without trust people are less likely to report concerns or admit mistakes",
      "C": "Matters for morale more than safety, and people tend to report concerns and admit mistakes more freely in a crew where trust is low"
    },
    "ans": "B"
  },
  {
    "id": "Q373",
    "num": 373,
    "q": "Conflict resolution in teams:",
    "opts": {
      "A": "Should be constructive, focusing on the issue rather than personal attacks, and should involve all parties in finding a solution",
      "B": "Is reached by splitting the difference between two positions, and this is how any disputed torque or clearance limit should be settled",
      "C": "Should be settled by moving one of the two people to another shift, which removes all the friction and closes the disagreement for good"
    },
    "ans": "A"
  },
  {
    "id": "Q374",
    "num": 374,
    "q": "The Hawthorne effect:",
    "opts": {
      "A": "Is a finding that describes the factory workers of the original studies rather than people working in modern aviation",
      "B": "Is the observation that people modify their behaviour when they know they are being observed or studied",
      "C": "States that workers raise their output and behaviour standards in response to better lighting and working conditions"
    },
    "ans": "B"
  },
  {
    "id": "Q375",
    "num": 375,
    "q": "Role ambiguity:",
    "opts": {
      "A": "Arises when a person faces two legitimate demands that conflict, such as a departure time set against a cure time",
      "B": "Describes holding too many roles at once, as when a working supervisor performs the task and supervises the bay",
      "C": "Occurs when team members are unclear about their responsibilities, leading to tasks being duplicated or omitted"
    },
    "ans": "C"
  },
  {
    "id": "Q376",
    "num": 376,
    "q": "Handover communication failures:",
    "opts": {
      "A": "Arise between separate maintenance organisations, and a handover between in-house shifts can be relied on to pass on the information the incoming team needs",
      "B": "Make a minor contribution to maintenance errors, and the task cards and logbook usually carry the essential information from one shift to the next",
      "C": "Are a major source of maintenance errors, and incomplete or unclear information transfer between shifts or teams can result in omitted or repeated work"
    },
    "ans": "C"
  },
  {
    "id": "Q377",
    "num": 377,
    "q": "Emotional intelligence:",
    "opts": {
      "A": "Is the ability to recognise, understand and manage one's own emotions and those of others, which supports better teamwork and conflict management",
      "B": "Belongs to office and sales management, and in aircraft maintenance it gives way to technical knowledge and the approved procedures",
      "C": "Is an inherited trait set by genetics, and the level a person has is decided by the genes passed down from their parents at birth"
    },
    "ans": "A"
  },
  {
    "id": "Q378",
    "num": 378,
    "q": "Crew Resource Management (CRM) principles applied to maintenance:",
    "opts": {
      "A": "Stay with flight crew on the flight deck where they began, and hangar teams follow a separate set of principles",
      "B": "Include situational awareness, communication, decision-making, leadership and threat and error management",
      "C": "Include automated monitoring, digital task tracking and system alerts, which can take the place of human input"
    },
    "ans": "B"
  },
  {
    "id": "Q379",
    "num": 379,
    "q": "Organisational justice:",
    "opts": {
      "A": "Is a matter of pay equity and financial compensation, which is settled in wage agreements apart from safety culture and reporting",
      "B": "Refers to the formal disciplinary code of the organisation, which is applied strictly and makes staff more willing to report out of fear",
      "C": "Is the perceived fairness of how decisions are made and people are treated, influencing willingness to report and engagement with safety"
    },
    "ans": "C"
  },
  {
    "id": "Q380",
    "num": 380,
    "q": "Social loafing:",
    "opts": {
      "A": "Is a tendency found among unskilled workers in large groups, and qualified professionals are kept free of it by their training and licence",
      "B": "Causes each team member to raise their personal effort when working as part of a group, where the others can see their contribution",
      "C": "Is the tendency for individuals to exert less effort when working in a group than when working alone, which can reduce overall team performance"
    },
    "ans": "C"
  },
  {
    "id": "Q381",
    "num": 381,
    "q": "Intrinsic motivation:",
    "opts": {
      "A": "Grows stronger when a tangible bonus is announced in advance for a task, and the reward adds to the satisfaction of doing it well",
      "B": "Comes from internal satisfaction, interest in the work itself, pride in craftsmanship and a sense of professional purpose",
      "C": "Is the drive produced by a bonus scheme or the prospect of promotion, which the individual then experiences as a personal standard"
    },
    "ans": "B"
  },
  {
    "id": "Q382",
    "num": 382,
    "q": "Hygiene factors in Herzberg's theory:",
    "opts": {
      "A": "Include pay, working conditions, company policy and supervision, and job satisfaction and dissatisfaction come mainly from a person's temperament and home life",
      "B": "Include pay, working conditions, company policy and supervision, and raising them is the most reliable way to motivate sustained performance",
      "C": "Include pay, working conditions, company policy and supervision, and their absence causes dissatisfaction but their presence alone does not motivate"
    },
    "ans": "C"
  },
  {
    "id": "Q383",
    "num": 383,
    "q": "Normative social influence:",
    "opts": {
      "A": "Is conforming because the individual believes the group knows better, which is common in unfamiliar or ambiguous situations",
      "B": "Is the pressure a supervisor applies through formal authority over an individual's work and standing in the company",
      "C": "Is conforming to group expectations to be accepted or avoid rejection, even when the individual believes the group is wrong"
    },
    "ans": "C"
  },
  {
    "id": "Q384",
    "num": 384,
    "q": "Power distance in organisational culture:",
    "opts": {
      "A": "Describes an acceptance of authority set by human nature, and differences between junior staff tend to follow personality and age more than national or company culture",
      "B": "Describes the extent to which less powerful members accept unequal power distribution, and high power distance can inhibit junior staff from speaking up about safety concerns",
      "C": "Describes the gap in grade and pay between managers and technicians, and a wide gap improves safety reporting by making lines of accountability clearer"
    },
    "ans": "B"
  },
  {
    "id": "Q385",
    "num": 385,
    "q": "Hofstede's cultural dimensions:",
    "opts": {
      "A": "Include lack of communication, complacency, lack of knowledge, distraction and fatigue, which are some of the preconditions for error on a maintenance task",
      "B": "Include power distance, individualism vs collectivism, uncertainty avoidance and masculinity vs femininity, which influence workplace communication and behaviour",
      "C": "Include power distance, individualism vs collectivism, uncertainty avoidance and masculinity vs femininity, a framework that later research has disproven"
    },
    "ans": "B"
  },
  {
    "id": "Q386",
    "num": 386,
    "q": "The forming-storming-norming-performing model:",
    "opts": {
      "A": "Suggests that newly assembled teams tend to reach their highest level of performance on the day they form, before conflict and norms develop",
      "B": "Applies to teams in their first weeks together, and established teams are explained instead by their written roles and procedures",
      "C": "Describes the stages teams go through, which are initial forming, conflict during storming, establishing norms and finally performing effectively"
    },
    "ans": "C"
  },
  {
    "id": "Q387",
    "num": 387,
    "q": "Democratic leadership style:",
    "opts": {
      "A": "Involves sharing decision-making with team members, encouraging participation and valuing input, which can improve morale and decision quality but may be slower",
      "B": "Means the leader sets the objective and then stands back, leaving an experienced team to decide how and when the work is done, and may step in when asked",
      "C": "Works through an explicit exchange with each team member, which sets out what counts as acceptable performance and what will typically follow from delivering it on time"
    },
    "ans": "A"
  },
  {
    "id": "Q388",
    "num": 388,
    "q": "Transformational leadership:",
    "opts": {
      "A": "Inspires and motivates followers to exceed expectations through vision, intellectual stimulation and individualised consideration",
      "B": "Is a leadership style that has been extensively studied and found to be ineffective in technical fields such as aircraft maintenance",
      "C": "Motivates followers to meet agreed targets through tangible rewards, formal punishments and close monitoring of their performance"
    },
    "ans": "A"
  },
  {
    "id": "Q389",
    "num": 389,
    "q": "Situational leadership:",
    "opts": {
      "A": "Was developed as a training programme for newly appointed managers, and experienced leaders in technical disciplines leave it behind once they have found their own style",
      "B": "Adapts the leader's style to the competence and commitment level of team members, recognising that different people and situations require different approaches",
      "C": "Applies the leader's own preferred style to team members, recognising that a predictable and decisive approach is fairer than adapting it to each person"
    },
    "ans": "B"
  },
  {
    "id": "Q390",
    "num": 390,
    "q": "Conflict resolution in maintenance teams:",
    "opts": {
      "A": "Requires one party to accept full responsibility for the disagreement and make formal concessions, restoring operational harmony within the team",
      "B": "Requires acknowledging the conflict, understanding different perspectives, focusing on the issue rather than personalities and seeking mutually acceptable solutions",
      "C": "Calls for separating the conflicting parties permanently, reassigning their roles and duties to avoid any further disagreements that might disrupt the working environment"
    },
    "ans": "B"
  },
  {
    "id": "Q391",
    "num": 391,
    "q": "The halo effect:",
    "opts": {
      "A": "Is a cognitive bias where a positive impression of a person in one area influences judgement in other unrelated areas, and it can affect supervision, assessments and team dynamics",
      "B": "Describes an occupational condition where individuals become overconfident in specific technical procedures, and it can lead them to bypass required inspection steps routinely",
      "C": "Is a visual effect where glare around a bright inspection lamp masks small defects near the light source, and it can reduce the accuracy of a visual inspection"
    },
    "ans": "A"
  },
  {
    "id": "Q392",
    "num": 392,
    "q": "Physical fitness affects maintenance performance because:",
    "opts": {
      "A": "Good health supports alertness, stamina, coordination and cognitive function, and illness or poor fitness degrades all of these",
      "B": "Physical conditioning sets how quickly a technician recovers from injuries and strains, and this recovery time is how fitness affects the work",
      "C": "Good physical fitness is a requirement of all heavy-equipment and ground support roles, with inspection staff relying on skill in its place"
    },
    "ans": "A"
  },
  {
    "id": "Q393",
    "num": 393,
    "q": "Medical conditions that can affect fitness to work include:",
    "opts": {
      "A": "Conditions limiting mobility and lifting, as a technician who can still handle heavy components is fit to work",
      "B": "Diabetes, cardiovascular disease, epilepsy, vision and hearing disorders, and respiratory conditions",
      "C": "Conditions needing a hospital stay, while those managed by daily medication, like diabetes, are a private matter"
    },
    "ans": "B"
  },
  {
    "id": "Q394",
    "num": 394,
    "q": "Medications can affect maintenance performance by:",
    "opts": {
      "A": "Causing drowsiness, impaired judgement, reduced coordination, blurred vision or slower reaction times, which applies even to over-the-counter medications",
      "B": "Sharpening cognitive focus, manual precision and hand steadiness through chemical interactions that help sustain performance on tasks",
      "C": "Relieving symptoms such as pain or congestion, and leaving judgement, coordination and reaction speed as they were before the dose"
    },
    "ans": "A"
  },
  {
    "id": "Q395",
    "num": 395,
    "q": "Stress is:",
    "opts": {
      "A": "The amount of demand a task carries in itself, and the stress a job will cause can be read from its task card by counting the steps and the time allowed",
      "B": "The body's physiological and psychological response to demands placed on it, and moderate stress can be motivating while excessive stress degrades performance",
      "C": "A response that clears as soon as the demanding period ends, with a person usually rested and back to normal the day after a long spell of pressure"
    },
    "ans": "B"
  },
  {
    "id": "Q396",
    "num": 396,
    "q": "Chronic stress:",
    "opts": {
      "A": "Is a beneficial adaptation to sustained workplace demands, which can strengthen resilience, focus and the capacity to manage high-pressure operations",
      "B": "Is a brief and temporary reaction to an immediate event, and it resolves quickly once the triggering situation has been fully addressed",
      "C": "Is prolonged exposure to stressors over time, which can lead to burnout, health problems, depression and significantly degraded work performance"
    },
    "ans": "C"
  },
  {
    "id": "Q397",
    "num": 397,
    "q": "Domestic (personal) stress:",
    "opts": {
      "A": "From bereavement, debt or relationship difficulty is removed by the employer's counselling and welfare provision, typically before the shift begins",
      "B": "Is set aside at the start of a shift by a trained professional, so the personal problem stops competing for attention during the task",
      "C": "From family problems, financial worries, bereavement or relationship issues can significantly affect concentration and performance at work"
    },
    "ans": "C"
  },
  {
    "id": "Q398",
    "num": 398,
    "q": "Work-related stress:",
    "opts": {
      "A": "Is a routine part of most maintenance roles, and its measurable impact on accuracy, efficiency and job performance is minimal",
      "B": "Can result from excessive workload, poor relationships, unclear roles, lack of control, inadequate resources and organisational change",
      "C": "Reflects a personal shortcoming of the individual, arising from poor management of their own time, workload and emotional responses at work"
    },
    "ans": "B"
  },
  {
    "id": "Q399",
    "num": 399,
    "q": "Signs of excessive stress include:",
    "opts": {
      "A": "Shift work, tight departure schedules, environmental strain (noise, poor lighting), heavy workload and personal worries brought in from home",
      "B": "Sharpened focus, quicker decisions and a faster working pace, the pattern seen as demand climbs steadily from a quiet shift towards a busy one",
      "C": "Irritability, difficulty concentrating, frequent errors, physical symptoms (headaches, stomach problems), withdrawal and changes in behaviour"
    },
    "ans": "C"
  },
  {
    "id": "Q400",
    "num": 400,
    "q": "Coping strategies for stress include:",
    "opts": {
      "A": "Prescribed anxiolytics, sedatives and sleeping tablets, usually supervised by an occupational health physician as the first-line treatment",
      "B": "Longer shifts, extra overtime, skipped breaks and pushing through the stress to clear the backlog of outstanding tasks",
      "C": "Exercise, adequate sleep, social support, time management, professional help and removing or reducing the source of stress"
    },
    "ans": "C"
  },
  {
    "id": "Q401",
    "num": 401,
    "q": "Time pressure is a major human-factors risk because:",
    "opts": {
      "A": "It affects junior technicians, whose time management skills are still developing, while experienced staff work through it safely and to standard",
      "B": "It acts as a motivating stimulus, driving faster completion of the work package, sharper attention to detail and fewer missed steps all round",
      "C": "It leads to shortcuts, skipped procedural steps, reduced inspections and rushed decision-making, all of which increase error risk"
    },
    "ans": "C"
  },
  {
    "id": "Q402",
    "num": 402,
    "q": "When facing time pressure, a technician should:",
    "opts": {
      "A": "Communicate the situation to supervision, prioritise safety over schedule, and never sign off work that has not been properly completed",
      "B": "Increase the pace of work, cut the time spent on each step and meet the required schedule without informing any supervisory staff",
      "C": "Identify the procedural steps on the task card that are not essential, defer all of them, and keep the aircraft release on schedule"
    },
    "ans": "A"
  },
  {
    "id": "Q403",
    "num": 403,
    "q": "Workload overload occurs when:",
    "opts": {
      "A": "The demands of the task exceed the person's capacity, leading to rushed work, missed steps and poor quality",
      "B": "An aircraft-on-ground event arises and adds work, however well that work fits within what the person can cope with",
      "C": "The assigned work matches the individual's skill level and capacity, allowing planned and controlled progress"
    },
    "ans": "A"
  },
  {
    "id": "Q404",
    "num": 404,
    "q": "Workload underload:",
    "opts": {
      "A": "Suits maintenance personnel best, because reduced demands allow a more thorough and careful inspection of each component",
      "B": "Has been shown by research to produce fewer procedural errors than moderate demand, making quiet shifts the most reliable",
      "C": "Can be as dangerous as overload, because low workload leads to boredom, reduced vigilance and complacency, causing errors of omission"
    },
    "ans": "C"
  },
  {
    "id": "Q405",
    "num": 405,
    "q": "Optimal workload:",
    "opts": {
      "A": "Is a moderate level that keeps the individual engaged and alert without being overwhelmed, which produces the best performance and fewest errors",
      "B": "Is achieved when task demands are reduced to the absolute minimum level, allowing the technician to perform each step slowly and at a relaxed pace",
      "C": "Is reached when the technician works continuously at maximum cognitive and physical capacity, which gets the most work done in a shift"
    },
    "ans": "A"
  },
  {
    "id": "Q406",
    "num": 406,
    "q": "Sleep is essential for:",
    "opts": {
      "A": "Restoration of physical energy and muscle repair, the mental and emotional recovery being provided instead by the rest breaks taken during a shift",
      "B": "Accumulating a set number of hours in bed, the quality of that sleep having little bearing on how alert the engineer is on the shift that follows",
      "C": "Physical recovery, memory consolidation, cognitive function, mood regulation and maintaining alertness, with insufficient sleep significantly degrading performance"
    },
    "ans": "C"
  },
  {
    "id": "Q407",
    "num": 407,
    "q": "Sleep debt (cumulative sleep deprivation):",
    "opts": {
      "A": "Accumulates when a person consistently gets less than the required 7 to 9 hours, a deficit that cannot be fully repaid by a single night of good sleep",
      "B": "Clears after one extended sleep of 12 hours or more on a rest day, after which full cognitive and physical performance returns in time for the next shift",
      "C": "Fades as the body adapts to the shorter sleep, with concentration and decision-making back to their normal level after 1 or 2 weeks"
    },
    "ans": "A"
  },
  {
    "id": "Q408",
    "num": 408,
    "q": "The circadian rhythm:",
    "opts": {
      "A": "Times the onset of sleep, while body temperature, hormone levels and alertness follow the daily pattern of activity and meals",
      "B": "Adapts readily to new rosters, and it resets fully to a switch from day to night shifts within 2 or 3 days",
      "C": "Is the body's internal 24-hour clock that regulates sleep-wake cycles, body temperature, hormone levels and alertness"
    },
    "ans": "C"
  },
  {
    "id": "Q409",
    "num": 409,
    "q": "Circadian low points:",
    "opts": {
      "A": "Have a minimal impact on task accuracy and decision quality in maintenance, as trained professionals can compensate for them through experience",
      "B": "Occur typically between 02:00 and 06:00 and again between 14:00 and 16:00, the periods when performance, alertness and decision-making are at their worst",
      "C": "Fall in a single band between 23:00 and 01:00, around midnight, with alertness typically reaching its daily peak in the early afternoon working period"
    },
    "ans": "B"
  },
  {
    "id": "Q410",
    "num": 410,
    "q": "Shift work affects performance because:",
    "opts": {
      "A": "It disrupts the circadian rhythm, reduces sleep quality and quantity, and can cause chronic fatigue, health problems and increased error rates",
      "B": "It unsettles sleep and alertness during an initial transition of a few days, after which the circadian system typically adjusts fully to the new schedule",
      "C": "It lowers morale and job satisfaction on the night shift, and it is this loss of morale, in place of sleep loss, that raises error rates"
    },
    "ans": "A"
  },
  {
    "id": "Q411",
    "num": 411,
    "q": "Fatigue in maintenance:",
    "opts": {
      "A": "Reduces attention, slows reaction time, impairs judgement, increases risk-taking and significantly increases the probability of errors",
      "B": "Reduces strength and stamina for heavy lifting and physically demanding work, while attention and judgement stay as sharp as at the start of the shift",
      "C": "Amounts to a subjective feeling that experienced technicians typically overcome through willpower, mental discipline and sustained concentration"
    },
    "ans": "A"
  },
  {
    "id": "Q412",
    "num": 412,
    "q": "Signs of fatigue include:",
    "opts": {
      "A": "Occasional yawning, boredom and restlessness, pointing to a dull task rather than to a drop in performance",
      "B": "Yawning, difficulty concentrating, microsleeps, irritability, slowed reactions, memory lapses and reduced motivation",
      "C": "Improved alertness, steadier hands, quicker reactions and sharper memory, developing as the hours on the shift build up"
    },
    "ans": "B"
  },
  {
    "id": "Q413",
    "num": 413,
    "q": "Fatigue risk management:",
    "opts": {
      "A": "Is a matter of scheduling extra breaks into the shift, since a technician given more frequent breaks can recover the alertness lost overnight",
      "B": "Includes adequate rest periods, limits on working hours, nap strategies, monitoring workload and education about sleep hygiene",
      "C": "Is satisfied by a roster that holds each shift within the permitted duty hours, and a compliant duty period leaves the engineer rested"
    },
    "ans": "B"
  },
  {
    "id": "Q414",
    "num": 414,
    "q": "Alcohol affects performance by:",
    "opts": {
      "A": "Reducing fine motor skill in the hands, with higher cognitive functions, visual acuity and decision-making holding at their sober level",
      "B": "Providing a mild sedative effect, reducing workplace anxiety and letting maintenance personnel perform repetitive tasks with greater consistency",
      "C": "Impairing judgement, coordination, reaction time, vision and decision-making, with the effects continuing well after blood alcohol returns to zero as a hangover effect"
    },
    "ans": "C"
  },
  {
    "id": "Q415",
    "num": 415,
    "q": "The legal blood alcohol limit for maintenance personnel:",
    "opts": {
      "A": "Is set at zero by international agreement for anyone holding a maintenance licence, so one drink the evening before bars an engineer from work",
      "B": "Varies by country and by role, so an engineer needs to know the figure for the work being done and for the country where it is done",
      "C": "Tends to be set higher for experienced engineers, as tolerance built up over years of drinking lets them keep judgement and coordination at a higher reading"
    },
    "ans": "B"
  },
  {
    "id": "Q416",
    "num": 416,
    "q": "The hangover effect:",
    "opts": {
      "A": "Means that the impairing effects of alcohol continue after measurable blood alcohol has reached zero, with cognitive and psychomotor performance remaining degraded",
      "B": "Describes the nausea, headache and stomach upset that last for most of the following morning, with cognitive and psychomotor performance restored by water, coffee and a painkiller",
      "C": "Has been disproved as an outdated idea by later research, which found that most alcohol is cleared overnight and its impairing effects end as blood alcohol reaches zero"
    },
    "ans": "A"
  },
  {
    "id": "Q417",
    "num": 417,
    "q": "Prescription and over-the-counter medications:",
    "opts": {
      "A": "Are cleared for use during maintenance work by their regulatory approval, because the approval process confirms that they can be used with concentration and reaction time fully preserved",
      "B": "Leave cognitive function, coordination and reaction speed as they were at the labelled dose, so following the label confirms that a technician can be considered fit for duty",
      "C": "Must be assessed for their potential effects on performance, because many common medications cause drowsiness, impaired cognition or other effects that can affect safety"
    },
    "ans": "C"
  },
  {
    "id": "Q418",
    "num": 418,
    "q": "Drug abuse affects maintenance safety by:",
    "opts": {
      "A": "Severely impairing cognitive function, judgement, coordination and reliability, which makes it incompatible with safety-critical maintenance work",
      "B": "Producing a brief impairment lasting as long as the obvious effects, and a technician who feels normal and alert again is fit to return to work",
      "C": "Making the impairment plain to supervisors and colleagues, with an affected technician spotted and taken off the task before signing"
    },
    "ans": "A"
  },
  {
    "id": "Q419",
    "num": 419,
    "q": "Self-medication:",
    "opts": {
      "A": "Is an accepted coping mechanism (such as energy drinks or pharmacy remedies taken around a night shift) for maintenance staff, and it resolves most fatigue and stress without the need for medical advice",
      "B": "Is the use of substances (including excessive caffeine, energy drinks or unprescribed medications) to manage fatigue, stress or health issues, and it can mask problems without addressing root causes",
      "C": "Counts as a safe practice for maintenance professionals, with the substances used (typically sold over the counter and tested for consumer safety) cleared by those tests for safety-critical work"
    },
    "ans": "B"
  },
  {
    "id": "Q420",
    "num": 420,
    "q": "Dehydration affects performance by:",
    "opts": {
      "A": "Producing thirst early in the fluid deficit, and an engineer drinks and corrects it before concentration or task performance has begun to fall",
      "B": "Reducing muscular strength and physical stamina, but concentration, memory and manual dexterity hold up until the fluid deficit is severe",
      "C": "Reducing concentration, increasing fatigue, causing headaches and impairing cognitive function, so adequate fluid intake is important during long shifts"
    },
    "ans": "C"
  },
  {
    "id": "Q421",
    "num": 421,
    "q": "Nutrition and performance:",
    "opts": {
      "A": "Diet is outweighed by training, and a skilled technician tends to work faster and more accurately when a meal is skipped during a shift",
      "B": "Good diet matters for people doing sustained heavy physical activity such as competitive sport, and its benefit to routine inspection work tends to be slight",
      "C": "Proper nutrition supports energy levels, concentration and physical capability, while skipping meals or eating poorly can impair performance"
    },
    "ans": "C"
  },
  {
    "id": "Q422",
    "num": 422,
    "q": "Exercise and performance:",
    "opts": {
      "A": "Regular physical exercise improves cardiovascular health, reduces stress, improves sleep quality and enhances cognitive function",
      "B": "A vigorous session just before sleep usually brings sleep on fastest, as the tiredness and warmth it produces shorten the time taken to fall asleep",
      "C": "Exercise taken after drinking can clear alcohol from the blood more quickly, and a hard workout is advised before reporting for an early shift"
    },
    "ans": "A"
  },
  {
    "id": "Q423",
    "num": 423,
    "q": "Smoking and performance:",
    "opts": {
      "A": "Keeps alertness and work quality at their usual standard, and smoke breaks help a technician keep track of a procedure",
      "B": "Provides a lasting lift in concentration through nicotine, and it helps smokers stay attentive through a long shift",
      "C": "Can reduce cardiovascular fitness and oxygen-carrying capacity, and smoke breaks can disrupt task continuity"
    },
    "ans": "C"
  },
  {
    "id": "Q424",
    "num": 424,
    "q": "Emotional state and performance:",
    "opts": {
      "A": "Anger, anxiety, grief and excitement can all impair concentration, judgement and decision-making, so selfawareness is important",
      "B": "Positive emotional states such as excitement and enthusiasm impair task quality, but anger and grief sharpen a technician's focus on the job",
      "C": "Training shields a technician's work from their emotional condition, and grief or anxiety at home leaves their output as consistent as ever"
    },
    "ans": "A"
  },
  {
    "id": "Q425",
    "num": 425,
    "q": "Personal fitness-for-duty assessment:",
    "opts": {
      "A": "Means the medical screening done at recruitment to settle a person's fitness for all the tasks their licence covers",
      "B": "Involves a supervisor testing each technician for alcohol or drugs with a breath test or screening kit as work begins",
      "C": "Requires each individual to honestly assess whether they are fit to perform safety-critical work before each shift"
    },
    "ans": "C"
  },
  {
    "id": "Q426",
    "num": 426,
    "q": "The IMSAFE checklist:",
    "opts": {
      "A": "Serves as a pre-flight/transit inspection checklist for maintenance teams, and a 'fail' against any item shows an aircraft system still needs servicing",
      "B": "Is a personal fitness assessment covering Illness, Medication, Stress, Alcohol, Fatigue and Emotion/Eating, and a 'yes' to any indicates reduced fitness",
      "C": "Is a Class 1/Class 2 medical assessment tool used by aviation medical examiners on pilots, and a 'yes' to any element leads to the medical certificate being suspended"
    },
    "ans": "B"
  },
  {
    "id": "Q427",
    "num": 427,
    "q": "Jet lag affects maintenance personnel who travel by:",
    "opts": {
      "A": "Shifting the body clock more quickly after an eastward flight than a westward one, so the westward leg is the harder of the two to recover from",
      "B": "Disrupting the circadian rhythm, causing fatigue, disorientation and impaired performance, with recovery taking approximately one day per time zone crossed",
      "C": "Accumulating with the hours spent in the air, so a 10-hour north-south sector inside one time zone disturbs the body clock as much as an east-west one"
    },
    "ans": "B"
  },
  {
    "id": "Q428",
    "num": 428,
    "q": "Micro-sleep:",
    "opts": {
      "A": "Is a planned rest of 10 to 20 minutes taken by a technician during a low-workload phase, restoring alertness before the safety-critical work resumes",
      "B": "Strikes during night shift work as the body clock passes through its early-morning low, leaving staff working a 12-hour day shift protected from it",
      "C": "Is a brief involuntary episode of sleep that lasts 1 to 30 seconds without the person being aware it occurred, creating extreme danger during safety-critical work"
    },
    "ans": "C"
  },
  {
    "id": "Q429",
    "num": 429,
    "q": "The effects of cold on performance:",
    "opts": {
      "A": "Consist of shivering and discomfort, and dexterity, reaction time and attention usually stay as good as in a warm hangar",
      "B": "Include sharper mental alertness, faster reaction time and steadier hands, as cold tends to stimulate the nervous system",
      "C": "Include reduced manual dexterity, impaired tactile sensitivity, slower reaction time and decreased attention"
    },
    "ans": "C"
  },
  {
    "id": "Q430",
    "num": 430,
    "q": "The effects of heat on performance:",
    "opts": {
      "A": "Produce sweating and mild discomfort, with concentration, alertness and decision-making sharpened by the warmth",
      "B": "Include heat stress, reduced concentration, increased fatigue, dehydration and impaired decision-making",
      "C": "Include warmer hands, better manual dexterity and finer tactile sensitivity from increased blood flow"
    },
    "ans": "B"
  },
  {
    "id": "Q431",
    "num": 431,
    "q": "Hypoxia:",
    "opts": {
      "A": "Follows from breathing toxic fume, and purging a compartment with an inert gas such as nitrogen or argon can make the space safe to enter and work in",
      "B": "Is the reduction of oxygen supply to the body, and it can occur in unpressurised areas, confined spaces and at high altitude, impairing cognition and judgement",
      "C": "Is corrected by fitting a filtering respirator, and the filter can restore the oxygen content of the air the wearer draws from an enclosed compartment"
    },
    "ans": "B"
  },
  {
    "id": "Q432",
    "num": 432,
    "q": "Hyperventilation:",
    "opts": {
      "A": "Is a lack of oxygen that can develop at altitude, and it lowers O2 levels in the blood, causing drowsiness, blue lips and impaired performance",
      "B": "Is rapid, shallow breathing often caused by anxiety, and it reduces CO2 levels, causing dizziness, tingling and impaired performance",
      "C": "Means fast breathing that heavy physical exertion brings on rather than anxiety, and it tends to raise CO2 levels, causing breathlessness and fatigue"
    },
    "ans": "B"
  },
  {
    "id": "Q433",
    "num": 433,
    "q": "Acute stress:",
    "opts": {
      "A": "Raises arousal in most technicians, and it sharpens fault diagnosis done to an aircraft-on-ground deadline more than it helps a well-practised panel removal",
      "B": "Is the accumulated pressure of understaffing, financial worry and long-running workplace difficulty, typically building up over several weeks rather than arising from one immediate event",
      "C": "Is a short-term response to an immediate threat or demand, and it triggers the fight-or-flight response and can temporarily improve performance but impairs complex decision-making"
    },
    "ans": "C"
  },
  {
    "id": "Q434",
    "num": 434,
    "q": "Chronic stress:",
    "opts": {
      "A": "Is prolonged exposure to stressors that exceeds an individual's coping resources, and it leads to burnout, health problems and sustained performance degradation",
      "B": "Becomes easier to bear as the body adapts to it, and it tends to build a natural resilience that leaves a person less harmed than by acute stress",
      "C": "Is a psychological strain that lowers mood and motivation, and its effects usually stay in the mind, with cardiovascular and immune function left untouched"
    },
    "ans": "A"
  },
  {
    "id": "Q435",
    "num": 435,
    "q": "Post-traumatic stress in maintenance:",
    "opts": {
      "A": "Is a condition of emergency service personnel attending casualties, and a technician who witnesses an aircraft incident recovers fully once the shift is over",
      "B": "Can occur after a technician is involved in or witnesses a serious incident, and it may cause flashbacks, hypervigilance, avoidance behaviour and impaired concentration",
      "C": "Reflects weak professional resilience in the individual, and it is put right by tougher emotional conditioning instead of being treated as a clinical response"
    },
    "ans": "B"
  },
  {
    "id": "Q436",
    "num": 436,
    "q": "Time pressure as a human factors risk:",
    "opts": {
      "A": "Causes technicians to take shortcuts, skip steps, reduce quality checks and rely on memory rather than documentation",
      "B": "Improves productivity by focusing technicians, who usually complete tasks with fewer steps missed and less rework",
      "C": "Holds error rates at their usual level, as technicians speed up and still work through the approved documentation step by step"
    },
    "ans": "A"
  },
  {
    "id": "Q437",
    "num": 437,
    "q": "The effects of schedule pressure on maintenance:",
    "opts": {
      "A": "Include rushing tasks, cutting corners on inspections, deferring non-critical items and reduced communication between shifts",
      "B": "Fall on newly qualified technicians, and experienced staff keep full inspection standards and thorough shift handovers under a tight deadline",
      "C": "Include tighter planning, better prioritisation of tasks, fewer deferred items and more focused handovers between shifts"
    },
    "ans": "A"
  },
  {
    "id": "Q438",
    "num": 438,
    "q": "Cognitive overload:",
    "opts": {
      "A": "Occurs when the demands on working memory exceed its capacity, typically 7 plus or minus 2 items, and it leads to errors, omissions and poor decision-making",
      "B": "Is a beneficial condition for professional development, with working memory pushed past 9 items strengthening neural pathways and typically improving future recall",
      "C": "Affects most trainees and newly licensed staff, but experienced technicians run 2 or 3 complex tasks at once and keep their error rate as low as on a single task"
    },
    "ans": "A"
  },
  {
    "id": "Q439",
    "num": 439,
    "q": "Cognitive underload:",
    "opts": {
      "A": "Occurs during routine low-demand tasks, sharpening vigilance and letting a technician use spare capacity to scan most inspection areas more closely",
      "B": "Occurs during monotonous or low-stimulation tasks, reducing vigilance and increasing the risk of missing critical defects during inspection",
      "C": "Indicates a technician working at peak efficiency, and each step of the task is completed promptly and accurately with time left over for checks"
    },
    "ans": "B"
  },
  {
    "id": "Q440",
    "num": 440,
    "q": "Sleep debt:",
    "opts": {
      "A": "Accumulates when a person consistently gets less sleep than needed, and it cannot be fully recovered with a single night of good sleep and progressively impairs performance",
      "B": "Is the acute impairment reached after a person stays awake for 48 consecutive hours, and it is measured by counting the hours from the moment the person last woke up",
      "C": "Is fully recovered by a single extended night of uninterrupted sleep, and cognitive and physical performance then returns to its normal baseline level"
    },
    "ans": "A"
  },
  {
    "id": "Q441",
    "num": 441,
    "q": "The effects of rotating shift patterns:",
    "opts": {
      "A": "Include a brief change in preferred sleep timing, corrected by the body clock within a day of each rotation, with health, digestion and error rates left at their usual pre-rotation levels",
      "B": "Are the preferred scheduling approach, as maintenance staff adapt to each change between days and nights within one rest day and report higher job satisfaction",
      "C": "Include disruption of circadian rhythm, cumulative fatigue, digestive problems and increased error rates, and forward rotation from day to evening to night is less disruptive"
    },
    "ans": "C"
  },
  {
    "id": "Q442",
    "num": 442,
    "q": "Fatigue Risk Management Systems (FRMS):",
    "opts": {
      "A": "Work from the hours a person spends off duty, and they count the whole of the time that is released from work as sleep obtained when a roster is built",
      "B": "Are data-driven systems that use science-based principles to manage fatigue through scheduling, monitoring, reporting and mitigation strategies",
      "C": "Consist of a fatigue reporting form that staff complete when they feel too tired to work, and the safety department reviews the forms each month"
    },
    "ans": "B"
  },
  {
    "id": "Q443",
    "num": 443,
    "q": "Over-the-counter medications:",
    "opts": {
      "A": "Can impair performance through side effects such as drowsiness, dizziness, blurred vision and reduced reaction time, and technicians should assess fitness before working",
      "B": "Are typically classed as safe for maintenance duties, having passed regulatory review and consumer safety testing before going on retail sale",
      "C": "Leave reaction time, visual acuity, concentration and manual dexterity at normal levels, and these usually hold when the medicine is combined with other common medications"
    },
    "ans": "A"
  },
  {
    "id": "Q444",
    "num": 444,
    "q": "Blood Alcohol Content (BAC) and aviation maintenance:",
    "opts": {
      "A": "Usually falls faster when the engineer drinks water and strong coffee and eats a substantial meal, making an early start on the morning after a heavy evening manageable",
      "B": "Regulations typically treat a reading below the ordinary road driving limit as proof of fitness, clearing an engineer to work on and to certify aircraft",
      "C": "Regulations typically require zero alcohol or very low BAC limits, and even small amounts impair fine motor skills, judgement, reaction time and risk assessment"
    },
    "ans": "C"
  },
  {
    "id": "Q445",
    "num": 445,
    "q": "The hangover effect:",
    "opts": {
      "A": "Typically ends once measurable blood alcohol has returned to zero, and the thinking and reaction times that were slowed are then back to normal for the working day",
      "B": "Can be fully eliminated by strong coffee and a substantial meal or by moderate physical exercise, measures which restore full capability before duty the next morning",
      "C": "Means that alcohol consumed the previous evening can still impair performance the next working day through dehydration, fatigue, reduced concentration and slowed reactions"
    },
    "ans": "C"
  },
  {
    "id": "Q446",
    "num": 446,
    "q": "Prescription medication and fitness for duty:",
    "opts": {
      "A": "Requires technicians to declare medications and verify with medical professionals that they will not impair performance, and some medications have disqualifying side effects",
      "B": "Is an aircrew medical rule that covers commercial pilots and cabin crew, and licensed maintenance engineers take prescribed medicines on duty without declaring them",
      "C": "Is met by taking the medicine exactly as prescribed by a physician and keeping to the dose, which holds a technician's safety-critical performance at its normal level"
    },
    "ans": "A"
  },
  {
    "id": "Q447",
    "num": 447,
    "q": "Domestic stress and its workplace impact:",
    "opts": {
      "A": "Can preoccupy a technician's mind, reducing concentration, increasing irritability and lowering the threshold for workplace errors",
      "B": "Leaves a technician's concentration, error rates and decision-making at the level they can reach on an ordinary untroubled day at work",
      "C": "Can be fully compartmentalised through training and experience, letting a technician leave it outside the workplace and keep task performance consistent"
    },
    "ans": "A"
  },
  {
    "id": "Q448",
    "num": 448,
    "q": "Burnout:",
    "opts": {
      "A": "Is a state of emotional, physical and mental exhaustion caused by prolonged stress, and its symptoms include cynicism, detachment, reduced professional efficacy and increased error rates",
      "B": "Is another term for the normal tiredness felt at the end of a demanding shift, and it is resolved by a single good night of sleep that is not interrupted",
      "C": "Is a reaction to the workload and decision-making burden of senior management posts, and hands-on technicians are protected from it by the practical nature of their work"
    },
    "ans": "A"
  },
  {
    "id": "Q449",
    "num": 449,
    "q": "The 'Swiss cheese' model of fatigue management:",
    "opts": {
      "A": "Recognises that no single barrier prevents fatigue-related errors, and that multiple layers including scheduling, individual responsibility, reporting and organisational support are needed",
      "B": "Relies on one robust barrier such as regulated shift length limits, which on its own is enough to prevent fatigue-related errors in line and base maintenance operations",
      "C": "Was developed for accident causation analysis, and it is used after an incident to name the individual technician that the investigation should hold responsible for the error"
    },
    "ans": "A"
  },
  {
    "id": "Q450",
    "num": 450,
    "q": "Dehydration effects on performance:",
    "opts": {
      "A": "Are reliably signalled by thirst and a dry mouth, making drinking whenever thirst is felt enough to keep fluid balance adequate through a long shift",
      "B": "Include reduced concentration, headaches, fatigue, impaired short-term memory and decreased physical dexterity, making adequate fluid intake essential during shifts",
      "C": "Appear once fluid loss is severe enough to cause dizziness, with a mild deficit acting as a stimulant and heightening concentration, short-term memory and manual dexterity"
    },
    "ans": "B"
  },
  {
    "id": "Q451",
    "num": 451,
    "q": "The SHELL model applied to individual performance:",
    "opts": {
      "A": "Rates the Hardware (tools, equipment and workstations) against the Environment (hangar layout), and it treats the technician as a fixed factor outside the model",
      "B": "Was developed for the software engineering industry to model how programmers (the users) work with computing systems (the hardware), and it was later adapted to aviation",
      "C": "Examines how the individual (Liveware) interacts with Software (procedures), Hardware (tools), Environment and other Liveware (people), and mismatches cause errors"
    },
    "ans": "C"
  },
  {
    "id": "Q452",
    "num": 452,
    "q": "Presenteeism:",
    "opts": {
      "A": "Is attending work while unwell, fatigued or unfit, and it reduces performance, increases error rates and can be more costly than absenteeism due to safety risks",
      "B": "Is offset by professional training and experience, as these usually keep an unwell or fatigued technician's performance and error rates at their normal level for the task",
      "C": "Is a mark of dedication for managers to reward, and it often lifts team performance by setting an example of strong work ethic among technicians"
    },
    "ans": "A"
  },
  {
    "id": "Q453",
    "num": 453,
    "q": "The window of circadian low:",
    "opts": {
      "A": "Occurs approximately between 11:00 and 14:00 when the circadian rhythm produces a natural dip, and alertness and concentration are most reduced in this period of the 24-hour cycle",
      "B": "Occurs approximately between 02:00 and 06:00 when the body's circadian rhythm reaches its lowest point, and performance, alertness and reaction time are most impaired during this period",
      "C": "Describes a flat stretch of the 24-hour cycle from 18:00 to 22:00, when the body clock pauses and cognitive performance, reaction time and alertness depend on workload in the most recent hours"
    },
    "ans": "B"
  },
  {
    "id": "Q454",
    "num": 454,
    "q": "Fitness-for-duty assessment:",
    "opts": {
      "A": "Is a medical examination carried out by the company doctor at set intervals, the individual reporting for duty as normal and leaving the judgement of fitness to its result",
      "B": "Treats a diagnosed chronic condition such as diabetes, epilepsy or asthma as disqualifying for maintenance work until the person is free of both the condition and its medication",
      "C": "Is an evaluation of whether a person is physically and mentally capable of performing their tasks safely, and it should consider illness, fatigue, medication, emotional state and substance use"
    },
    "ans": "C"
  },
  {
    "id": "Q455",
    "num": 455,
    "q": "Eustress versus distress:",
    "opts": {
      "A": "Eustress is positive, motivating stress that enhances performance and focus, while distress is negative stress that overwhelms coping resources and degrades performance",
      "B": "Eustress is a damaging form of stress that impairs concentration, reduces motivation and degrades task performance, while distress is a milder pressure that people cope with easily",
      "C": "Eustress gives a small lift to alertness and focus, while distress is a stronger stimulus that lifts task performance further as workplace demand grows"
    },
    "ans": "A"
  },
  {
    "id": "Q456",
    "num": 456,
    "q": "Excessive noise in the workplace:",
    "opts": {
      "A": "Can cause hearing damage, impair communication, increase stress, reduce concentration and mask warning signals",
      "B": "Damages the cochlear hair cells over time, while speech and warning signals stay clearly audible to people working nearby",
      "C": "Is removed as a safety concern once suitable hearing protection is issued to the team, fitted and worn correctly"
    },
    "ans": "A"
  },
  {
    "id": "Q457",
    "num": 457,
    "q": "Recommended noise levels for maintenance work areas:",
    "opts": {
      "A": "Should ideally be below 85 dB(A) for continuous exposure, and above this hearing protection and time limits are required",
      "B": "Stay acceptable up to 120 dB(A) for continuous exposure, and below this hearing protection and time limits are left to the individual worker",
      "C": "Are chosen by each organisation, as occupational health rules cover chemical hazards (such as solvents) and leave noise to local policy"
    },
    "ans": "A"
  },
  {
    "id": "Q458",
    "num": 458,
    "q": "Fumes and vapours in the workplace:",
    "opts": {
      "A": "Are harmless at the low concentrations typically met during routine maintenance and cleaning in a wellmanaged hangar, leaving ventilation a matter of comfort",
      "B": "Can cause health problems including respiratory damage, headaches, nausea and impaired cognitive function, making adequate ventilation essential",
      "C": "Harm people with pre-existing respiratory allergies and chemical sensitivities, while staff without such a record are usually protected by normal airway defences"
    },
    "ans": "B"
  },
  {
    "id": "Q459",
    "num": 459,
    "q": "Carbon monoxide hazard:",
    "opts": {
      "A": "Is given off by vehicle exhaust and can build up in enclosed vehicle bays, while combustion heaters and engine ground runs give off carbon dioxide instead",
      "B": "Is a colourless, odourless gas produced by incomplete combustion, and it is potentially fatal and can impair cognitive function at low concentrations",
      "C": "Has a sharp, distinctive odour, and maintenance staff can smell it well before it builds up to harmful levels in the working environment"
    },
    "ans": "B"
  },
  {
    "id": "Q460",
    "num": 460,
    "q": "Lighting requirements for maintenance tasks:",
    "opts": {
      "A": "Specify minimum illumination levels (typically 500 to 1,000 lux for detailed inspection work) to ensure defects can be detected",
      "B": "Treat the ambient light usually present in a hangar or on the ramp (whatever the time of day or weather) as adequate, even for detailed inspection work",
      "C": "Require natural daylight (let in through hangar doors or roof panels) for detailed inspection, with artificial lamps typically used at night"
    },
    "ans": "A"
  },
  {
    "id": "Q461",
    "num": 461,
    "q": "Glare in the workplace:",
    "opts": {
      "A": "Can reduce visibility, cause eye strain and mask defects, and both direct glare (from light sources) and reflected glare should be minimised",
      "B": "Can arise outdoors on the ramp, while the controlled lighting in an enclosed hangar (with fixed overhead lamps) keeps it from forming on panels and work surfaces",
      "C": "Tends to improve visual acuity (for crack and corrosion detection), as it raises the illumination level across the work surface and inspection area"
    },
    "ans": "A"
  },
  {
    "id": "Q462",
    "num": 462,
    "q": "Task lighting:",
    "opts": {
      "A": "Fully replaces the need for general area lighting in the hangar, provided it is positioned and angled correctly over the work surface",
      "B": "Provides focused illumination on the work area to supplement general lighting, especially for detailed inspection and precision tasks",
      "C": "Describes the overhead floodlights of the hangar, spread evenly across the bay to light the aircraft and the floor around it as a whole"
    },
    "ans": "B"
  },
  {
    "id": "Q463",
    "num": 463,
    "q": "Shadows in the inspection area:",
    "opts": {
      "A": "Are usually adapted to by the eye within seconds, so an inspector sees into shaded recesses and corners as clearly as lit areas",
      "B": "Tend to improve defect detection by adding depth and contour cues, so lighting should be arranged to cast strong shadows on the work surface",
      "C": "Can hide defects and create visual ambiguity, so the lighting should be arranged to minimise shadows on the work surface"
    },
    "ans": "C"
  },
  {
    "id": "Q464",
    "num": 464,
    "q": "Temperature extremes affect maintenance by:",
    "opts": {
      "A": "Reducing manual dexterity in cold, causing heat stress in hot conditions, and degrading concentration and decision-making in both extremes",
      "B": "Lowering the comfort of staff in cold and hot conditions, and leaving task quality, accuracy and decisionmaking as they are in mild weather",
      "C": "Slowing trainees in both extremes, with experienced, well-trained technicians focusing harder in harsh conditions and making fewer errors"
    },
    "ans": "A"
  },
  {
    "id": "Q465",
    "num": 465,
    "q": "The recommended temperature range for maintenance work:",
    "opts": {
      "A": "Is typically 30 to 40 degrees C (86 to 104 degrees F), giving the warmth needed for manual dexterity and sustained concentration",
      "B": "Is typically 18 to 24 degrees C (64 to 75 degrees F) for optimal performance, and outside this range performance progressively degrades",
      "C": "Is typically 10 to 35 degrees C (50 to 95 degrees F), and trained technicians keep their accuracy and concentration across the whole span"
    },
    "ans": "B"
  },
  {
    "id": "Q466",
    "num": 466,
    "q": "Vibration from power tools:",
    "opts": {
      "A": "Can bring on pins and needles in the fingers (a brief tingling), and grip, touch and circulation recover fully after each spell of use",
      "B": "Tends to tire the hands during use, and years of regular use leave the nerves, joints and blood vessels of the hand and arm healthy",
      "C": "Can cause hand-arm vibration syndrome (HAVS), reduce grip strength, impair tactile sensitivity and contribute to fatigue"
    },
    "ans": "C"
  },
  {
    "id": "Q467",
    "num": 467,
    "q": "Confined spaces in maintenance:",
    "opts": {
      "A": "Present hazards including restricted movement, poor ventilation, noise amplification, heat buildup and psychological stress (claustrophobia)",
      "B": "Are covered by the general hangar risk assessment, with the standard precautions and access procedures used for open floor areas",
      "C": "Provide comfortable, well-controlled working conditions, with the enclosure shielding personnel from wind, rain and outside temperature (heat and cold)"
    },
    "ans": "A"
  },
  {
    "id": "Q468",
    "num": 468,
    "q": "Working at heights:",
    "opts": {
      "A": "Becomes safe with harnesses that can remove the fall risk, leaving concentration and task quality at ground-level standard",
      "B": "Is rarely needed on modern aircraft, which may be serviced and inspected from the hangar floor as access points sit within reach",
      "C": "Introduces risks of falls, creates anxiety that can affect concentration, and requires safety equipment that may restrict movement"
    },
    "ans": "C"
  },
  {
    "id": "Q469",
    "num": 469,
    "q": "Hangar environment considerations:",
    "opts": {
      "A": "Are comfort matters for staff, and they affect how pleasant the hangar feels rather than task quality or safety",
      "B": "Concern how the hangar looks to regulatory auditors and visiting customers, and they are attended to before an inspection is due",
      "C": "Include ventilation, temperature control, lighting, noise levels, floor condition and movement of aircraft and vehicles"
    },
    "ans": "C"
  },
  {
    "id": "Q470",
    "num": 470,
    "q": "Weather effects on outdoor maintenance:",
    "opts": {
      "A": "Rain, wind, ice, heat and cold all make personnel uncomfortable, and task quality and accuracy stay at normal levels",
      "B": "Rain, wind, ice, extreme temperatures and poor visibility all degrade human performance and increase safety risks",
      "C": "Rain, wind, ice, heat and cold are all countered by correctly worn protective clothing, keeping performance at indoor levels"
    },
    "ans": "B"
  },
  {
    "id": "Q471",
    "num": 471,
    "q": "Wind effects on ramp operations:",
    "opts": {
      "A": "May trouble flight crews on take-off and landing, and the wind speed limits in force apply to flight operations rather than ground tasks",
      "B": "Can affect component handling, FOD risk, communication and personal safety, and wind speed limits exist for certain tasks",
      "C": "Can affect refuelling by carrying fuel vapour, and component handling, communication and panel work proceed as they would in still air"
    },
    "ans": "B"
  },
  {
    "id": "Q472",
    "num": 472,
    "q": "Ergonomic workplace design:",
    "opts": {
      "A": "Arranges the work environment to reduce physical strain, minimise awkward postures and optimise tool and component accessibility",
      "B": "Applies to the office furniture of planners and records staff, and leaves hangar-floor tasks to be arranged around the aircraft as it stands",
      "C": "Trades productivity for comfort, spacing out tools and components and lengthening the time taken to complete each task"
    },
    "ans": "A"
  },
  {
    "id": "Q473",
    "num": 473,
    "q": "Awkward body positions during maintenance:",
    "opts": {
      "A": "Increase physical fatigue, reduce tactile sensitivity, impair visual inspection and increase the likelihood of errors",
      "B": "Cost comfort and endurance, and sharpen tactile feel and fine motor control because a hand held clear of structure senses more freely",
      "C": "Slow the work without affecting the inspection, since a defect viewed one-eyed through a panel is as detectable as one seen directly"
    },
    "ans": "A"
  },
  {
    "id": "Q474",
    "num": 474,
    "q": "The effect of poor ventilation:",
    "opts": {
      "A": "Makes the air stale and stuffy, and this may be unpleasant but leaves cognitive function and work quality at normal levels",
      "B": "Allows buildup of fumes, heat and moisture, which can impair cognitive function, cause health issues and degrade work quality",
      "C": "Is adapted to by trained technicians within a shift, and their thinking and work quality can be relied on to stay at the usual standard"
    },
    "ans": "B"
  },
  {
    "id": "Q475",
    "num": 475,
    "q": "Ramp noise from aircraft engines:",
    "opts": {
      "A": "Stays below harmful levels during ground runs and taxi, as the engines direct their noise away from staff working on the ramp",
      "B": "Causes a temporary threshold shift, and this recovers in full within minutes, leaving hearing as it was before",
      "C": "Can exceed 130 dB near jet exhausts, and this causes immediate hearing damage and prevents verbal communication"
    },
    "ans": "C"
  },
  {
    "id": "Q476",
    "num": 476,
    "q": "Lighting colour temperature:",
    "opts": {
      "A": "Affects visual comfort and colour perception, and daylight-balanced lighting (5,000 to 6,500K) is preferred for inspection tasks requiring colour discrimination",
      "B": "Affects the mood of a workspace, and warm and cool lamps (3,000 to 6,500K) render colours and surface defects with equal accuracy during inspection",
      "C": "Affects visual comfort and eye strain, and warm lighting (about 2,700K) is preferred for inspection tasks, giving comfortable illumination over long shifts"
    },
    "ans": "A"
  },
  {
    "id": "Q477",
    "num": 477,
    "q": "Housekeeping in the work environment:",
    "opts": {
      "A": "Improves how the hangar looks, and error rates, FOD incidents and wrong-part fitting go up when tools and parts are stored away out of sight",
      "B": "Directly affects safety, and clean, organised workspaces reduce trip hazards, FOD risk and the chance of using wrong parts or tools",
      "C": "Is a presentation matter, with workspaces cleared and organised before regulatory audits and customer visits to impress"
    },
    "ans": "B"
  },
  {
    "id": "Q478",
    "num": 478,
    "q": "Chemical exposure limits (TLVs/OELs):",
    "opts": {
      "A": "Are set where a vapour or fume can first be detected by smell, so an atmosphere nobody notices is safe and within the limit",
      "B": "Define the maximum allowable concentration of airborne chemicals for a given exposure time, and exceeding these limits can cause health damage",
      "C": "Are met provided the eight-hour average stays below the published figure, so a brief high excursion during one task can be disregarded"
    },
    "ans": "B"
  },
  {
    "id": "Q479",
    "num": 479,
    "q": "Personal Protective Equipment (PPE) can:",
    "opts": {
      "A": "Protect the worker and preserve full dexterity, peripheral vision, hearing and comfort, and modern designs matched to maintenance tasks remove the trade-off",
      "B": "Both protect the worker and potentially impair performance by reducing dexterity, visibility, hearing and comfort, and proper selection minimises this trade-off",
      "C": "Protect the worker by removing the hazard at its source, letting ventilation, machine guarding and safe systems of work be set aside for the task"
    },
    "ans": "B"
  },
  {
    "id": "Q480",
    "num": 480,
    "q": "Air quality monitoring in confined spaces:",
    "opts": {
      "A": "Is left to natural ventilation through open access panels, keeping oxygen and fuel vapour at safe levels",
      "B": "Is mandatory before entry and during work to detect oxygen deficiency, toxic gases and explosive atmospheres",
      "C": "Takes place once before the first entry, and the reading then covers the rest of the work and later entries"
    },
    "ans": "B"
  },
  {
    "id": "Q481",
    "num": 481,
    "q": "Vibration exposure limits:",
    "opts": {
      "A": "Are regulated to prevent cumulative harm from repeated exposure, and exceeding daily exposure values requires risk assessment and health surveillance",
      "B": "Are worked out from the length of the shift and the hours a vibrating tool is carried, rather than from the running time of the tool in the hand",
      "C": "Are applied to each tool separately, and an engineer stays inside the daily value provided each tool is used within its own time"
    },
    "ans": "A"
  },
  {
    "id": "Q482",
    "num": 482,
    "q": "Break areas for maintenance personnel:",
    "opts": {
      "A": "Are a welfare perk offered to attract and keep staff, and they affect job satisfaction rather than task performance or error prevention",
      "B": "Should provide a clean, comfortable environment away from the work area for rest, meals and recovery from physical and mental demands",
      "C": "Should be located within the hangar workspace for maximum convenience, allowing technicians to return to work as quickly as possible"
    },
    "ans": "B"
  },
  {
    "id": "Q483",
    "num": 483,
    "q": "Seasonal affective disorder (SAD):",
    "opts": {
      "A": "Can affect maintenance personnel working in dark conditions during winter months, reducing motivation, energy and concentration",
      "B": "Can affect people above 60 degrees latitude, and staff at stations nearer the equator are shielded by longer winter days even on night shifts",
      "C": "Is a lay name for the ordinary low mood most people feel through the winter months, and fitness-for-duty assessments leave it out of account"
    },
    "ans": "A"
  },
  {
    "id": "Q484",
    "num": 484,
    "q": "Altitude effects on maintenance personnel:",
    "opts": {
      "A": "At cruising altitude, reduced cabin pressure and oxygen can cause fatigue and headaches for pilots and cabin crew, and ground staff at high airports keep normal performance",
      "B": "At airports at high elevation, the denser air carries more oxygen and can sharpen alertness, easing fatigue for workers who are new to the site",
      "C": "At airports at high elevation, reduced air pressure and oxygen can cause fatigue, headaches and impaired cognitive performance, especially for unacclimatised workers"
    },
    "ans": "C"
  },
  {
    "id": "Q485",
    "num": 485,
    "q": "Noise-induced hearing loss (NIHL):",
    "opts": {
      "A": "Is hearing damage starting once noise exceeds 140 dB, a level well beyond the noise met in routine aircraft maintenance on the ramp and in the hangar",
      "B": "Is permanent and irreversible damage to the hair cells of the cochlea caused by prolonged or excessive noise exposure, and hearing protection is essential above 85 dB",
      "C": "Is a temporary dulling of hearing sensitivity after exposure above 85 dB, and the ears return to normal within a few hours once the noise has ceased"
    },
    "ans": "B"
  },
  {
    "id": "Q486",
    "num": 486,
    "q": "Whole-body vibration:",
    "opts": {
      "A": "Is what produces vibration white finger, the blanching and numbness seen in engineers who spend long periods standing on vibrating platforms and staging",
      "B": "Keeps personnel on vibrating platforms, vehicles or near running engines more alert, as the rhythmic stimulation offsets fatigue and aids concentration",
      "C": "Affects personnel working on vibrating platforms, vehicles or near running engines, causing fatigue, back pain, reduced visual acuity and impaired concentration"
    },
    "ans": "C"
  },
  {
    "id": "Q487",
    "num": 487,
    "q": "Hand-arm vibration syndrome (HAVS):",
    "opts": {
      "A": "Is a circulatory condition primarily caused by prolonged exposure to cold and damp working environments rather than by the use of vibrating tools",
      "B": "Is caused by prolonged use of vibrating tools, leading to reduced grip strength, numbness, white fingers and loss of fine motor control",
      "C": "Is a reversible condition, with reduced grip strength, numbness and white finger clearing up within a day or two once the tools are put aside"
    },
    "ans": "B"
  },
  {
    "id": "Q488",
    "num": 488,
    "q": "Task lighting requirements for maintenance:",
    "opts": {
      "A": "Call for 200 lux over general areas, while close-up detailed inspections need a lower 100 lux to cut reflections, with overhead fluorescent panels lighting the aisles and hangar floor",
      "B": "Vary by task, and detailed inspections require 500 to 1,000 lux while general work areas need 300 to 500 lux, with shadow-free illumination for critical inspections",
      "C": "Apply to night-shift tasks, while during the day natural light through the open hangar doors gives enough illumination for detailed inspections and general work"
    },
    "ans": "B"
  },
  {
    "id": "Q489",
    "num": 489,
    "q": "Glare and its effects:",
    "opts": {
      "A": "Can be disabling (vision measurably impaired) or discomforting (aversion and eye strain), either of which can arise from a direct source or from a reflection, and both reduce visual performance and can cause errors during inspection",
      "B": "Is mainly caused by ultraviolet light (strong sunshine on the open ramp), which can tire the eyes of staff working outdoors, and it builds up through a shift as the eyes absorb more of that radiation",
      "C": "Can be useful (added light across polished skin) or harmless (a faint sparkle off painted panels), either of which can raise visual acuity and help technicians pick out defects during detailed inspections"
    },
    "ans": "A"
  },
  {
    "id": "Q490",
    "num": 490,
    "q": "Working in confined spaces:",
    "opts": {
      "A": "Is chiefly a lighting problem, so portable lamps positioned at the access points and inside the structure deal with the hazards and let work proceed as normal",
      "B": "Presents hazards including toxic atmospheres, limited access, claustrophobia, restricted movement and communication difficulties, so special procedures and permits are required",
      "C": "Follows the precautions used for open-area maintenance, with the aircraft ventilation clearing fuel vapour and fumes from tanks and ducts before anyone climbs inside"
    },
    "ans": "B"
  },
  {
    "id": "Q491",
    "num": 491,
    "q": "Wind chill effects on ramp workers:",
    "opts": {
      "A": "Lower the comfort of ground crew on a windy ramp, leaving manual dexterity, concentration and overall safety as they would be on a calm day",
      "B": "Are countered by current protective clothing standards for cold weather, keeping body heat, grip strength and concentration at their normal working levels",
      "C": "Combine cold temperature and wind speed to increase heat loss from the body, reducing dexterity, concentration and increasing the risk of hypothermia"
    },
    "ans": "C"
  },
  {
    "id": "Q492",
    "num": 492,
    "q": "Wet and slippery work surfaces:",
    "opts": {
      "A": "Increase the risk of slips, falls and drops, and they require appropriate footwear, surface treatment and extra care when handling tools and components",
      "B": "Are a winter hazard caused by ice and frost on ramp platforms and stands, and in warmer months spilt fluids and rain leave surfaces with their normal grip",
      "C": "Are compensated for by trained technicians, who adjust their footing and grip to keep slips, falls and dropped tools at the rates seen on dry floors"
    },
    "ans": "A"
  },
  {
    "id": "Q493",
    "num": 493,
    "q": "Fume exposure during maintenance tasks:",
    "opts": {
      "A": "Such as fuel vapours, sealant fumes, paint solvents and hydraulic fluid mist can act as a mild stimulant, raising alertness and helping staff stay focused",
      "B": "Such as fuel vapours, sealant fumes, paint solvents and hydraulic fluid mist can cause headaches, dizziness, nausea and impaired cognitive function",
      "C": "Such as fuel vapours, sealant fumes, paint solvents and hydraulic fluid mist can trouble staff with allergies, and healthy workers breathe them without symptoms"
    },
    "ans": "B"
  },
  {
    "id": "Q494",
    "num": 494,
    "q": "Noise exposure measurement:",
    "opts": {
      "A": "Uses the peak sound pressure level (the loudest instant recorded), and one reading at the noisiest point of an 8-hour shift sets the protection needed whatever the exposure time",
      "B": "Is carried out by hearing tests (audiograms) of each technician after an 8-hour shift, and the hearing loss found shows the noise dose received on the day",
      "C": "Uses the A-weighted decibel scale (dBA) and considers both intensity and duration, with continuous exposure above 85 dBA over an 8-hour shift requiring hearing protection"
    },
    "ans": "C"
  },
  {
    "id": "Q495",
    "num": 495,
    "q": "Physical work in maintenance:",
    "opts": {
      "A": "Requires strength, endurance and dexterity, and excessive physical demands increase fatigue and error rates",
      "B": "Tires workers over fifty, and younger technicians grow more alert during heavy work and make fewer errors",
      "C": "Has become light work, with modern tooling and better component access removing the strength and endurance once needed"
    },
    "ans": "A"
  },
  {
    "id": "Q496",
    "num": 496,
    "q": "Lifting technique:",
    "opts": {
      "A": "Should use back and shoulder strength (bent back, straight legs) for leverage, and heavy items should be held out at arm's length",
      "B": "Should use legs rather than back (straight back, bent knees) to prevent musculoskeletal injuries, and heavy items should use mechanical aids",
      "C": "Is of little concern in aircraft maintenance (line or base work), and routine components are light enough to lift in whatever posture suits"
    },
    "ans": "B"
  },
  {
    "id": "Q497",
    "num": 497,
    "q": "Repetitive strain injury (RSI):",
    "opts": {
      "A": "Is an informal label for the aches felt after a busy week, and occupational health professionals treat it as ordinary tiredness rather than an injury",
      "B": "Results from repeated movements causing damage to muscles, tendons and nerves, and maintenance tasks like riveting and wire crimping are risk factors",
      "C": "Is a condition of office and administrative staff doing long keyboard and mouse work, and hand tool use in the hangar varies the movement enough to avoid it"
    },
    "ans": "B"
  },
  {
    "id": "Q498",
    "num": 498,
    "q": "Repetitive tasks increase error risk because:",
    "opts": {
      "A": "Each repetition adds mental workload (the effort the task demands), and the engineer is likely to sit nearer to overload",
      "B": "Familiarity leads to complacency, reduced attention and automatic (skill-based) behaviour where errors are less likely to be caught",
      "C": "A well-practised task tends to be run under knowledge-based control (conscious reasoning and deliberate thought), where each step is worked out afresh"
    },
    "ans": "B"
  },
  {
    "id": "Q499",
    "num": 499,
    "q": "Strategies for managing repetitive task risks:",
    "opts": {
      "A": "Include task rotation, scheduled breaks, additional inspections, checklists and deliberate attention to each step",
      "B": "Rest on consistent practice, with familiarity making each step automatic and errors fading out without further measures",
      "C": "Include faster working to cut exposure time, quicker checklist completion and fewer pauses between steps to limit fatigue"
    },
    "ans": "A"
  },
  {
    "id": "Q500",
    "num": 500,
    "q": "Visual inspection effectiveness depends on:",
    "opts": {
      "A": "The inspector's eyesight and the light available (lamps or daylight), with distance and viewing angle mattering little in good light",
      "B": "Lighting, access, inspector training and experience, time allowed, expectation (knowing what to look for) and physical condition",
      "C": "The number of previous clean inspections of the area (the recorded history), and each one adds to the evidence of a sound structure"
    },
    "ans": "B"
  },
  {
    "id": "Q501",
    "num": 501,
    "q": "The probability of detecting a defect during visual inspection:",
    "opts": {
      "A": "Is typically below 50% even for obvious defects under good conditions, and it stays near this figure whatever the lighting, training or time allowed",
      "B": "Tends to reach 100% for trained and well-rested inspectors with good lighting, and it falls away as defects become smaller or more hidden",
      "C": "Is typically 80 to 90% for obvious defects under good conditions, and it decreases with fatigue, time pressure, poor lighting and small or hidden defects"
    },
    "ans": "C"
  },
  {
    "id": "Q502",
    "num": 502,
    "q": "Inspection reliability can be improved by:",
    "opts": {
      "A": "Accepting the detection rate set by the inherent perceptual limits of the human eye and brain (acuity, contrast sensitivity) as the ceiling for each check",
      "B": "Cutting the time allowed per area, making the eye sweep faster and giving attention less chance to drift during the check (shorter, quicker scans)",
      "C": "Better lighting, adequate time, training on expected defect types, reducing distractions, scheduled breaks and using aids (magnifiers, borescopes)"
    },
    "ans": "C"
  },
  {
    "id": "Q503",
    "num": 503,
    "q": "Complex systems:",
    "opts": {
      "A": "Are generally easier to maintain than simple systems, because built-in diagnostic and status monitoring features reduce the potential for errors",
      "B": "Can be maintained with the general procedures used on simple single-component items, making specialised documentation and systematic methods optional",
      "C": "Increase the potential for errors because of the many interactions, dependencies and failure modes, making systematic approaches and technical data essential"
    },
    "ans": "C"
  },
  {
    "id": "Q504",
    "num": 504,
    "q": "Task cards and work instructions:",
    "opts": {
      "A": "Should be reviewed once at the start of each new task, and they can then be set aside for the remaining procedure steps",
      "B": "Serve as optional reference guidance, and experienced maintenance technicians may consult them at their own discretion",
      "C": "Provide step-by-step guidance to ensure tasks are completed correctly and consistently, and deviations require engineering approval"
    },
    "ans": "C"
  },
  {
    "id": "Q505",
    "num": 505,
    "q": "Following procedures exactly:",
    "opts": {
      "A": "Is essential in aircraft maintenance, and even small deviations can have serious consequences due to the safety-critical nature of the work",
      "B": "Is essential on complex multi-step tasks, and straightforward routine jobs can allow small deviations, their consequences being minor",
      "C": "Is expected of newly qualified staff, and technicians with years of proven experience can be trusted to shorten the steps of familiar jobs"
    },
    "ans": "A"
  },
  {
    "id": "Q506",
    "num": 506,
    "q": "Task interruptions:",
    "opts": {
      "A": "Are a major cause of maintenance errors because they disrupt the sequence of work, causing steps to be omitted or repeated upon return",
      "B": "Are a minor factor in maintenance errors because trained technicians hold the sequence of work in memory, resuming at the right step on return",
      "C": "Are mainly a problem for newly qualified staff still learning the job, with experienced technicians keeping their place in the sequence on return"
    },
    "ans": "A"
  },
  {
    "id": "Q507",
    "num": 507,
    "q": "Managing task interruptions:",
    "opts": {
      "A": "Includes marking the last completed step, using bookmarks on work cards, informing colleagues and reviewing progress before resuming",
      "B": "Includes relying on memory to pick up where the work stopped, with experienced technicians resuming at the right step without marking it",
      "C": "Is handled by the supervising engineer, who logs where each job stopped and tells the technician the step to resume from on return"
    },
    "ans": "A"
  },
  {
    "id": "Q508",
    "num": 508,
    "q": "The Swiss cheese model applied to maintenance tasks:",
    "opts": {
      "A": "Traces an unsafe outcome to the single step where the error was made, and correcting that step can be relied on to stop a repeat",
      "B": "Shows that each procedural step is a defence layer, and errors in individual steps can align to allow an unsafe outcome",
      "C": "Treats the independent inspection as the one layer that matters, and a task carrying one can count as protected whatever happened earlier"
    },
    "ans": "B"
  },
  {
    "id": "Q509",
    "num": 509,
    "q": "Cognitive task analysis:",
    "opts": {
      "A": "Belongs to other engineering fields (nuclear power, process control), and aviation maintenance organisations tend to leave it to those industries",
      "B": "Breaks down tasks into their physical components (hand movements, body postures, reach distances) to identify where strain is most likely",
      "C": "Breaks down tasks into their mental components (decisions, assessments, memory requirements) to identify where errors are most likely"
    },
    "ans": "C"
  },
  {
    "id": "Q510",
    "num": 510,
    "q": "Error-proofing (poka-yoke) in maintenance:",
    "opts": {
      "A": "Designs tasks, tools and parts so that errors are impossible or immediately obvious, as with connectors that only fit one way",
      "B": "Requires specialised tooling and component redesigns that must be recertified, at a cost too high to be practical in aviation maintenance",
      "C": "Leaves error prevention to the individual, since all mistakes stem from cognitive and psychological factors lying beyond the reach of design"
    },
    "ans": "A"
  },
  {
    "id": "Q511",
    "num": 511,
    "q": "Standard operating procedures (SOPs):",
    "opts": {
      "A": "May be set aside by experienced technicians, who have proven their practical skill and proficiency on the aircraft type",
      "B": "Ensure consistency, quality and safety by providing a documented, approved method for performing each task",
      "C": "Are typically written for initial and recurrent training courses, with daily work following the practices of each shift"
    },
    "ans": "B"
  },
  {
    "id": "Q512",
    "num": 512,
    "q": "Job complexity affects error rate:",
    "opts": {
      "A": "Complex tasks tend to be given to the most experienced technicians, and their experience gives complex jobs a lower error rate than simple ones",
      "B": "More complex tasks usually produce fewer errors, with the added difficulty raising the technician's attention and care throughout the job",
      "C": "More complex tasks have more opportunities for error, and they require more time, better documentation and often additional inspections"
    },
    "ans": "C"
  },
  {
    "id": "Q513",
    "num": 513,
    "q": "The concept of 'red-line' tasks:",
    "opts": {
      "A": "Refers to critical tasks where an error could have catastrophic consequences, and these require additional checks, inspections or dual sign-off",
      "B": "Describes a work-pack convention where routine task cards are printed in red ink and filed at the front, making them easier to locate",
      "C": "Refers to the red limit marks on engine instruments, and the term belongs to the procedures flight crews follow when monitoring engines in flight"
    },
    "ans": "A"
  },
  {
    "id": "Q514",
    "num": 514,
    "q": "Physical access to components:",
    "opts": {
      "A": "Is resolved by the manufacturer during design certification, leaving technicians with clear access and a direct line of sight to each component they service",
      "B": "Affects maintenance quality, and difficult access increases physical strain, reduces visual inspection ability and increases the time and risk of errors",
      "C": "Becomes easier with training, and technicians who practise working by feel in tight spaces make fewer errors there than in open areas"
    },
    "ans": "B"
  },
  {
    "id": "Q515",
    "num": 515,
    "q": "Tool selection for the task:",
    "opts": {
      "A": "The tool a technician prefers is the best choice for the job, as a familiar personal tool gives a lower risk of damage and injury than the specified one",
      "B": "Using the correct tool for the job is essential, and using improvised tools or wrong-sized tools increases the risk of damage and injury",
      "C": "Using a substitute tool is acceptable once it physically fits the fastener, and a good fit shows it will apply the correct load and torque"
    },
    "ans": "B"
  },
  {
    "id": "Q516",
    "num": 516,
    "q": "Environmental factors during task execution:",
    "opts": {
      "A": "Temperature, lighting, noise and workspace layout all affect comfort, and mild discomfort keeps technicians alert and more accurate",
      "B": "Temperature, lighting, noise and workspace layout all stay stable through a shift, and they are checked once at the start of work",
      "C": "Temperature, lighting, noise and workspace layout all affect the quality and safety of maintenance task performance"
    },
    "ans": "C"
  },
  {
    "id": "Q517",
    "num": 517,
    "q": "Post-task inspection:",
    "opts": {
      "A": "Takes place at the aircraft's next scheduled check, when a separate team goes over all the earlier work and confirms that no tools were left behind",
      "B": "Is the designated inspector's task, and the technician's part ends once all parts are fitted and no steps remain open on the task card",
      "C": "Is a critical step to verify that the work has been completed correctly, all parts are installed and no tools or FOD remain"
    },
    "ans": "C"
  },
  {
    "id": "Q518",
    "num": 518,
    "q": "Risk assessment before starting a task:",
    "opts": {
      "A": "Lists the tools, parts and documents needed, estimates the man-hours for the job, and confirms the aircraft is available for the work",
      "B": "Identifies potential hazards, evaluates the likelihood and severity of harm, and determines the controls needed to mitigate risks",
      "C": "Identifies potential hazards and issues PPE as the first control, turning to changes in the task or equipment once PPE has proved insufficient"
    },
    "ans": "B"
  },
  {
    "id": "Q519",
    "num": 519,
    "q": "Human error probability increases when:",
    "opts": {
      "A": "Tasks are carried out from a clear and current task card, as reading each step splits attention between the card and the work",
      "B": "Tasks are performed with the technician well rested and alert, near the high point of their circadian cycle, with a moderate workload",
      "C": "Tasks are performed under time pressure, in poor conditions, with inadequate training, after interruptions or during circadian low points"
    },
    "ans": "C"
  },
  {
    "id": "Q520",
    "num": 520,
    "q": "The 'last chance' inspection:",
    "opts": {
      "A": "Is covered by earlier stage inspections signed off without findings, and the aircraft is then released on those records",
      "B": "Is the final opportunity to catch errors before the aircraft returns to service, and it should be thorough and unhurried",
      "C": "Takes place at the start of a heavy check, and it should record the condition of the aircraft before the first panels are opened"
    },
    "ans": "B"
  },
  {
    "id": "Q521",
    "num": 521,
    "q": "Maintenance task automation:",
    "opts": {
      "A": "Can reduce some human errors but introduces new risks such as complacency, skill degradation and failure to detect automation errors",
      "B": "Can be used for planning and records but stays out of hands-on aircraft work, where tasks are too varied for automated equipment",
      "C": "Can replace manual actions with reliable machine logic, and this removes the risks of complacency and skill degradation"
    },
    "ans": "A"
  },
  {
    "id": "Q522",
    "num": 522,
    "q": "Serialisation of tasks:",
    "opts": {
      "A": "Is an organisational preference, and experienced technicians can change the order of steps when they are confident in their task knowledge",
      "B": "Can matter when a system is being taken apart, and during reassembly the steps can be done in the order the parts come to hand",
      "C": "Performing tasks in the correct sequence is critical, and doing steps out of order can lead to missing prerequisites or creating unsafe conditions"
    },
    "ans": "C"
  },
  {
    "id": "Q523",
    "num": 523,
    "q": "Multi-tasking in maintenance:",
    "opts": {
      "A": "Improves the quality of each task as attention stays engaged, and where time is short several tasks should be run side by side",
      "B": "Saves time on safety-critical work as tasks overlap, and under schedule pressure the technician should keep two jobs open at once",
      "C": "Degrades the quality of each task as attention is divided, and where possible one task should be completed before starting another"
    },
    "ans": "C"
  },
  {
    "id": "Q524",
    "num": 524,
    "q": "Work packaging:",
    "opts": {
      "A": "Is the sorting of completed task cards into bundles for the records office, making the paperwork easier to archive after the check",
      "B": "Is the division of maintenance into manageable task packages with clear boundaries, reducing the risk of tasks being overlooked",
      "C": "Is a planning aid for the hangar office, with technicians setting the scope of each job from their own training and experience"
    },
    "ans": "B"
  },
  {
    "id": "Q525",
    "num": 525,
    "q": "Complex system troubleshooting:",
    "opts": {
      "A": "Is carried out from experienced intuition, with approved technical data and procedures consulted once the fault has been found and cleared",
      "B": "Becomes routine for technicians with years on the system, who fit the part known to have cured this symptom before and then release the aircraft",
      "C": "Requires systematic approaches, use of approved data, an understanding of system interactions and verification of each test step"
    },
    "ans": "C"
  },
  {
    "id": "Q526",
    "num": 526,
    "q": "The concept of 'error traps':",
    "opts": {
      "A": "Refers to careless personal habits that individual technicians are most likely to show, such as rushing, skipping steps and signing without checking",
      "B": "Refers to conditions in the workplace that make errors more likely, such as poor procedures, similar-looking parts, ambiguous labelling and time pressure",
      "C": "Refers to physical devices in aircraft systems that catch the errors most likely to occur, such as filters, chip detectors and fault recorders"
    },
    "ans": "B"
  },
  {
    "id": "Q527",
    "num": 527,
    "q": "Independent inspection requirements:",
    "opts": {
      "A": "Exist as an optional quality measure set by each organisation, and where one is chosen the inspector must sign the task card",
      "B": "Exist for critical tasks where an error could be catastrophic, and the inspector must verify the work independently rather than just observe",
      "C": "Apply to critical tasks, and the technician who did the work must recheck it personally and then sign the card as the inspector"
    },
    "ans": "B"
  },
  {
    "id": "Q528",
    "num": 528,
    "q": "Task design principles:",
    "opts": {
      "A": "Consist of adding cautions and warnings to the task card at the steps where an error has been made before, alerting the person at those points",
      "B": "Include simplifying tasks where possible, providing clear documentation, ensuring adequate access and lighting, and allowing sufficient time",
      "C": "Rest on selecting and training technicians to the standard the job demands, with the task's requirements fixed and the person expected to adapt"
    },
    "ans": "B"
  },
  {
    "id": "Q529",
    "num": 529,
    "q": "Effective communication in maintenance:",
    "opts": {
      "A": "Is a skill needed at formal shift handover, and during the shift informal hints and gestures are enough for safety",
      "B": "Relies mainly on the receiver deducing the intended meaning from context, and it keeps each message short and quick",
      "C": "Is clear, concise, unambiguous and confirmed as understood by the receiver, and it is essential for safety"
    },
    "ans": "C"
  },
  {
    "id": "Q530",
    "num": 530,
    "q": "The communication process involves:",
    "opts": {
      "A": "A sender encoding a message, transmitting it through a channel, and taking the receiver's silence as confirmation of understanding",
      "B": "A sender encoding a message, transmitting it through a channel, the receiver decoding it, and providing feedback to confirm understanding",
      "C": "A receiver encoding what they hear into meaning and a sender decoding their ideas into words, with the channel carrying the message between them"
    },
    "ans": "B"
  },
  {
    "id": "Q531",
    "num": 531,
    "q": "Barriers to effective communication include:",
    "opts": {
      "A": "Language differences, noise, jargon, assumptions, cultural differences, poor documentation, time pressure and emotional state",
      "B": "Wrong parts fitted, tasks repeated, incorrect torque applied and incidents following a misread instruction on the task card",
      "C": "Standardised terminology, read-back of the message, digit-by-digit reading of numbers and confirmation of understanding before parting"
    },
    "ans": "A"
  },
  {
    "id": "Q532",
    "num": 532,
    "q": "The '7% rule' of communication:",
    "opts": {
      "A": "Suggests that in face-to-face communication, words convey 7% of meaning, tone 38% and body language 55%, though this applies mainly to emotional content",
      "B": "Shows that written maintenance documents carry 93% of the intended meaning, and a spoken briefing adds the other 7% through tone and gesture",
      "C": "States that in a face-to-face conversation, words carry 55% of the meaning, body language 38% and tone 7%, making the spoken words the largest part"
    },
    "ans": "A"
  },
  {
    "id": "Q533",
    "num": 533,
    "q": "Non-verbal communication:",
    "opts": {
      "A": "Is the implicit end of the framing scale, and a spoken message can count as non-verbal when its meaning is left to be inferred",
      "B": "Includes body language, facial expressions, gestures and tone of voice, and it can reinforce or contradict verbal messages",
      "C": "Carries more detail than speech, and hand signals can be chosen over a radio call for marshalling on those grounds"
    },
    "ans": "B"
  },
  {
    "id": "Q534",
    "num": 534,
    "q": "Read-back and hear-back:",
    "opts": {
      "A": "Require a pilot to repeat a clearance and the controller to confirm it, and in maintenance a signature on the task card serves this purpose",
      "B": "Add more delay to each instruction than their safety value justifies, and this lowers overall task efficiency on a busy shift",
      "C": "Require the receiver to repeat the message back and the sender to confirm it was correctly understood, and this catches miscommunication"
    },
    "ans": "C"
  },
  {
    "id": "Q535",
    "num": 535,
    "q": "Shift handover communication:",
    "opts": {
      "A": "Must include a note left on the workbench listing outstanding work and any defects, and the outgoing technician leaves before the incoming shift arrives",
      "B": "Is complete once the outgoing technician has signed and dated all open work forms, as each signature shows the incoming shift where a task stands",
      "C": "Must include a comprehensive briefing on outstanding work, deferred defects, safety concerns, tool status and any abnormal conditions"
    },
    "ans": "C"
  },
  {
    "id": "Q536",
    "num": 536,
    "q": "Written communication (work logs, reports):",
    "opts": {
      "A": "Must be treated as secondary to verbal communication, and spoken instructions carry more weight as they are more easily recalled",
      "B": "Must be accurate, legible, complete and unambiguous, and they form legal records and are essential for continuity between shifts",
      "C": "Must record the completion time of each maintenance task, and further detail of the work is left out to keep entries short"
    },
    "ans": "B"
  },
  {
    "id": "Q537",
    "num": 537,
    "q": "Standardised terminology:",
    "opts": {
      "A": "Reduces ambiguity and misunderstanding by ensuring everyone uses the same words to mean the same things",
      "B": "Becomes unnecessary once technicians have gained experience on type and understand the technical terms in use",
      "C": "Belongs to radio calls between maintenance and air traffic units and gives way to plain speech in the hangar"
    },
    "ans": "A"
  },
  {
    "id": "Q538",
    "num": 538,
    "q": "Communication between maintenance and flight crew:",
    "opts": {
      "A": "Is essential for understanding reported defects, troubleshooting effectively and confirming that rectification actions are complete",
      "B": "Is replaced by the technical logbook entry once the crew have described the defect fully, and maintenance then works from the written report",
      "C": "Falls to the pilot, who diagnoses the fault from the flight deck, and maintenance staff carry out the repair the pilot has specified"
    },
    "ans": "A"
  },
  {
    "id": "Q539",
    "num": 539,
    "q": "Electronic communication (email, messaging):",
    "opts": {
      "A": "Can improve documentation and traceability but lacks non-verbal cues and may lead to misunderstandings, and critical safety information should be communicated verbally as well",
      "B": "Can take over from face-to-face discussion as the preferred method, and the written record it keeps of each exchange removes the need to confirm critical information verbally",
      "C": "May be used for personal messages between staff, but it is barred from maintenance work and regulators have yet to approve it for exchanging safety-critical information"
    },
    "ans": "A"
  },
  {
    "id": "Q540",
    "num": 540,
    "q": "Work logging and recording:",
    "opts": {
      "A": "Serves the auditors more than the aircraft, and all entries must be brought up to date before each scheduled regulatory or quality review",
      "B": "Is best left until the end of the shift, and experienced technicians recall all the work performed well enough to write it up from memory",
      "C": "Provides traceability of all maintenance actions, enables trend analysis and is a legal requirement, and entries must be timely and accurate"
    },
    "ans": "C"
  },
  {
    "id": "Q541",
    "num": 541,
    "q": "Keeping up to date (currency):",
    "opts": {
      "A": "Is kept up by on-the-job experience, with routine task exposure bringing new procedures, bulletins and rule changes to light",
      "B": "Falls to management and quality assurance departments, and individual staff leave the tracking of changes to them",
      "C": "Requires regular review of new procedures, service bulletins, airworthiness directives, techniques and regulatory changes"
    },
    "ans": "C"
  },
  {
    "id": "Q542",
    "num": 542,
    "q": "Dissemination of information:",
    "opts": {
      "A": "Must ensure that safety-critical information reaches all relevant personnel in a timely manner, and multiple channels may be needed",
      "B": "Is left to each technician, who must seek out all relevant safety information and may check the notices that go up at the start of each shift",
      "C": "Can be achieved effectively by a single notice on the department board, and all maintenance personnel may then read that notice at leisure"
    },
    "ans": "A"
  },
  {
    "id": "Q543",
    "num": 543,
    "q": "Language proficiency:",
    "opts": {
      "A": "Is essential for understanding technical documentation, communicating with colleagues and comprehending safety briefings, and language barriers increase error risk",
      "B": "Matters less than practical skill, and a technician able to perform the required tasks by hand makes up for misunderstood manuals or briefings through experience",
      "C": "Is a regulatory matter for work on foreign-registered aircraft during international operations, and staff maintaining home-registered aircraft are exempt from it"
    },
    "ans": "A"
  },
  {
    "id": "Q544",
    "num": 544,
    "q": "Ambiguous communication:",
    "opts": {
      "A": "Tends to stand out to the receiver, and a message with two meanings prompts a question before the work is started",
      "B": "Is prevented by the sender judging the message clear before sending, and the author is most likely to spot unclear wording",
      "C": "Occurs when a message can be interpreted in more than one way, and it is a significant source of errors in maintenance"
    },
    "ans": "C"
  },
  {
    "id": "Q545",
    "num": 545,
    "q": "The 'say again' principle:",
    "opts": {
      "A": "Should be avoided in maintenance environments, as asking for information to be repeated wastes time by delaying task progress",
      "B": "Is a formal phrase reserved for radio exchanges with air traffic control, set out in radiotelephony procedure for flight crew",
      "C": "Encourages people to ask for clarification whenever a message is unclear or uncertain, rather than guessing or assuming"
    },
    "ans": "C"
  },
  {
    "id": "Q546",
    "num": 546,
    "q": "Documentation errors:",
    "opts": {
      "A": "Include illegible handwriting, incomplete records, wrong part numbers, transposed digits and missing signatures, and all can lead to unsafe outcomes",
      "B": "Are trapped by the quality management system before release, and all can be corrected at the final records check before they affect the aircraft",
      "C": "Are corrected by modern digital documentation systems, and their entry checks can fix all common mistakes as each record is typed in"
    },
    "ans": "A"
  },
  {
    "id": "Q547",
    "num": 547,
    "q": "Pre-job briefings:",
    "opts": {
      "A": "Communicate the scope, sequence, safety considerations, tool requirements and expected outcomes of the task to all team members",
      "B": "Review with all team members what went well and what should change, using the completed work pack and the findings raised during the task",
      "C": "Replace the task card and all approved maintenance data, with the team then working to what was agreed at the briefing"
    },
    "ans": "A"
  },
  {
    "id": "Q548",
    "num": 548,
    "q": "Post-job debriefings:",
    "opts": {
      "A": "Are a post-incident procedure reserved for a safety event or maintenance error, and all routine jobs are closed without one",
      "B": "Review what went well and what could be improved, capture lessons learned and ensure all documentation is complete",
      "C": "Consume productive maintenance time, and all staff are better employed starting the next scheduled task or clearing backlog"
    },
    "ans": "B"
  },
  {
    "id": "Q549",
    "num": 549,
    "q": "Visual aids in communication:",
    "opts": {
      "A": "Diagrams, photographs, videos and marked-up drawings tend to confuse staff and add ambiguity in complex tasks",
      "B": "Diagrams, photographs, videos and marked-up drawings can improve understanding and reduce ambiguity in complex tasks",
      "C": "Diagrams, photographs, videos and marked-up drawings can serve classroom training but get in the way of live work on complex tasks"
    },
    "ans": "B"
  },
  {
    "id": "Q550",
    "num": 550,
    "q": "Communication in noisy environments:",
    "opts": {
      "A": "Works when the speaker raises their voice above the surrounding noise, and a louder message can then be heard and understood clearly",
      "B": "Uses the ordinary spoken methods of a quiet office, and training can prepare staff to hear speech clearly above engine and tooling noise",
      "C": "Requires hand signals, headsets, written notes or moving to a quieter location, and shouting is ineffective and can cause errors"
    },
    "ans": "C"
  },
  {
    "id": "Q551",
    "num": 551,
    "q": "Cross-cultural communication:",
    "opts": {
      "A": "Comes down to accurate translation of written and spoken words between languages, and styles, attitudes and gestures follow from the shared vocabulary",
      "B": "Was resolved in international aviation by adopting English as the common working language, and shared words remove the deeper cultural differences",
      "C": "Requires awareness of different communication styles, attitudes to authority, directness and non-verbal conventions to prevent misunderstanding"
    },
    "ans": "C"
  },
  {
    "id": "Q552",
    "num": 552,
    "q": "Information overload:",
    "opts": {
      "A": "Occurs when the volume of information exceeds a person's capacity to process it, leading to important items being missed or misunderstood",
      "B": "Occurs as long-term memory fills up over a career, pushing out older knowledge to make room for what each new type course adds",
      "C": "Is the under-arousal of a long, uneventful watch, when too little is coming in for the operator to stay engaged with the task"
    },
    "ans": "A"
  },
  {
    "id": "Q553",
    "num": 553,
    "q": "The importance of feedback in communication:",
    "opts": {
      "A": "Becomes redundant once the sender is satisfied that the message was stated clearly and precisely, closing the loop at sending",
      "B": "Allows the sender to verify that the message was received and understood correctly, closing the communication loop",
      "C": "Comes from the receiver signing a form, and that signature proves the message was understood as intended"
    },
    "ans": "B"
  },
  {
    "id": "Q554",
    "num": 554,
    "q": "Verbal orders for maintenance:",
    "opts": {
      "A": "Should be confirmed in writing or by read-back to prevent misunderstandings, and critical actions should not rely solely on verbal instructions",
      "B": "Are binding once they have been spoken, and the technician must start work at once and not hold up the job for a read-back or written note",
      "C": "Carry full authority on their own for a maintenance action, and a technician must begin the task even when the order has not been put in writing"
    },
    "ans": "A"
  },
  {
    "id": "Q555",
    "num": 555,
    "q": "Communication during emergencies:",
    "opts": {
      "A": "Must be clear, direct, prioritised and use established emergency procedures and terminology",
      "B": "Must be as detailed and lengthy as possible, conveying the full background to the situation",
      "C": "Must follow the routine protocols, procedures and terminology of normal daily operations"
    },
    "ans": "A"
  },
  {
    "id": "Q556",
    "num": 556,
    "q": "Information silos:",
    "opts": {
      "A": "Are beneficial structures, keeping each department focused on its own specialised work by not letting other teams distract it",
      "B": "Are a permanent result of dividing work into departments, leaving staff who do not share a team cut off even after cross-team meetings",
      "C": "Occur when departments or teams do not share relevant information with each other, potentially causing errors from incomplete knowledge"
    },
    "ans": "C"
  },
  {
    "id": "Q557",
    "num": 557,
    "q": "Digital documentation systems:",
    "opts": {
      "A": "Improve legibility, searchability and version control but require training, access and backup procedures to be reliable",
      "B": "Remove documentation error, as mandatory fields and automatic time stamps leave nothing that an engineer could get wrong",
      "C": "Overwrite the original entry when a value is corrected, discarding the earlier figure and the record that shows who changed it"
    },
    "ans": "A"
  },
  {
    "id": "Q558",
    "num": 558,
    "q": "The use of checklists in communication:",
    "opts": {
      "A": "Replaces verbal communication at shift handovers, briefings and task completion, with the written list carrying all details",
      "B": "Ensures all items are addressed during briefings, handovers and task completion, reducing the risk of omissions",
      "C": "Belongs to flight operations, where crews run them on the flight deck, and maintenance staff cover all task items from memory"
    },
    "ans": "B"
  },
  {
    "id": "Q559",
    "num": 559,
    "q": "Communication failures in maintenance incidents:",
    "opts": {
      "A": "Are most often traced to language barriers between staff with different native languages, and a shared language on shift prevents them",
      "B": "Are one of the most frequently cited contributing factors, and improving communication is a primary goal of human-factors programmes",
      "C": "Are seldom cited as a contributing factor in incident reports, and human-factors programmes tend to treat them as a minor concern"
    },
    "ans": "B"
  },
  {
    "id": "Q560",
    "num": 560,
    "q": "Two-challenge rule:",
    "opts": {
      "A": "Allows any person to voice a safety concern twice, and if the concern is not acknowledged, they should take appropriate action up the chain",
      "B": "Gives any person one chance to raise a safety concern, and if the supervisor overrules it, they should accept that decision and carry on with the task",
      "C": "Requires any critical task to be inspected twice, and all second inspections must be carried out by an independent certifying engineer"
    },
    "ans": "A"
  },
  {
    "id": "Q561",
    "num": 561,
    "q": "Reporting culture:",
    "opts": {
      "A": "Relies on managers to compile safety reports on behalf of maintenance workers, and this keeps all frontline staff out of the reporting process",
      "B": "Asks all personnel to hold back reports of hazards and near-misses until an incident is confirmed, and the reports are then filed together with it",
      "C": "Encourages all personnel to report hazards, errors and near-misses voluntarily, and this is essential for identifying and addressing systemic safety issues"
    },
    "ans": "C"
  },
  {
    "id": "Q562",
    "num": 562,
    "q": "The communication chain:",
    "opts": {
      "A": "Should carry instructions downward from senior management to front-line technicians, and reports from the hangar floor are kept out of the chain",
      "B": "Should ensure that information flows from the reporter to the relevant decision-maker without being lost, distorted or delayed",
      "C": "Should run correctly by itself once reporting lines, roles and responsibilities have been approved in a wellmanaged organisation"
    },
    "ans": "B"
  },
  {
    "id": "Q563",
    "num": 563,
    "q": "Active listening:",
    "opts": {
      "A": "Involves fully concentrating on the speaker, understanding the message, providing feedback and withholding judgement, and it reduces miscommunication in maintenance environments",
      "B": "Involves acknowledging the speaker with a nod at suitable intervals, and this signals attention while the listener carries on with their own task",
      "C": "Is the physiological act of hearing sounds clearly, and it happens automatically whenever the speaker is loud enough for the listener's ears to pick up the words above background noise"
    },
    "ans": "A"
  },
  {
    "id": "Q564",
    "num": 564,
    "q": "Non-verbal communication in maintenance:",
    "opts": {
      "A": "Tends to carry about 93 per cent of the meaning of a maintenance instruction, and the wording accounts for a small part of the transfer",
      "B": "Includes hand signals, body language, facial expressions and gestures, and it can convey urgency, agreement or concern, especially in noisy environments",
      "C": "Becomes more reliable the less it is standardised, and a spontaneous gesture tends to carry the sender's intent better than a fixed agreed signal"
    },
    "ans": "B"
  },
  {
    "id": "Q565",
    "num": 565,
    "q": "Technical publications management:",
    "opts": {
      "A": "Requires a system for receiving, distributing, updating and retiring technical documents to ensure maintenance personnel always use current, approved information",
      "B": "Requires a system for documents issued by the aircraft manufacturer, and all airline-generated publications are kept current by the technicians who use them",
      "C": "Is carried out by document control software that receives, updates and withdraws the manuals automatically, freeing staff from all checks on revision status"
    },
    "ans": "A"
  },
  {
    "id": "Q566",
    "num": 566,
    "q": "Pre-task briefing:",
    "opts": {
      "A": "Is a discussion that covers the scope and hazards of complex or non-routine tasks, and it is dropped for all straightforward routine work done by experienced and qualified staff",
      "B": "Takes up maintenance time that the crew would spend better on the actual work, and across all jobs the rework it saves is worth less than the time it consumes",
      "C": "Is a structured discussion before starting work that covers the task scope, hazards, roles, procedures and any concerns, and it reduces errors and improves team coordination"
    },
    "ans": "C"
  },
  {
    "id": "Q567",
    "num": 567,
    "q": "Post-task debrief:",
    "opts": {
      "A": "Reviews what went well, what problems occurred and what can be improved, and it captures lessons learned and supports continuous improvement of maintenance practices",
      "B": "Repeats the information given at the pre-task briefing, and the team can hear the scope, hazards and roles a second time before the job is signed off",
      "C": "Is reserved for tasks during which errors or significant problems occurred, as a job that went to plan tends to offer too little to learn from"
    },
    "ans": "A"
  },
  {
    "id": "Q568",
    "num": 568,
    "q": "Reason's classification of human error includes:",
    "opts": {
      "A": "Reporting (open disclosure), just (fair treatment), flexible (adapting to demands) and learning (acting on lessons) cultures",
      "B": "Complacency (reduced vigilance), distraction (attention diverted), fatigue (exhaustion) and pressure (imposed urgency)",
      "C": "Slips (action errors), lapses (memory failures), mistakes (planning errors) and violations (deliberate deviations)"
    },
    "ans": "C"
  },
  {
    "id": "Q569",
    "num": 569,
    "q": "The difference between active and latent failures:",
    "opts": {
      "A": "Active failures are immediate unsafe acts, while latent failures are systemic conditions (poor design, inadequate training) that exist before the event",
      "B": "Active failures are conditions built into the system (poor design, weak procedures), while latent failures are unsafe acts made at the moment of the event",
      "C": "Active failures cause the accident, while latent failures (dormant design flaws, training gaps) stay harmless inside the system until they are found"
    },
    "ans": "A"
  },
  {
    "id": "Q570",
    "num": 570,
    "q": "Error management recognises that:",
    "opts": {
      "A": "Errors are inevitable in human performance, and the goal is to reduce error frequency, detect errors early and mitigate their consequences",
      "B": "Errors in maintenance are the result of individual negligence, and the goal is to find the person responsible and apply disciplinary action",
      "C": "Errors are a sign of gaps in competence, and the goal is to remove them from maintenance work through comprehensive recurrent training programmes"
    },
    "ans": "A"
  },
  {
    "id": "Q571",
    "num": 571,
    "q": "Error-producing conditions include:",
    "opts": {
      "A": "Time pressure, distraction, fatigue, poor procedures, inadequate training, poor lighting, complexity and poor communication",
      "B": "Carelessness, a poor attitude and a lack of personal discipline on the part of the individual technician doing the work",
      "C": "Slips, lapses, mistakes and violations committed by the technician while the task is being carried out on the aircraft"
    },
    "ans": "A"
  },
  {
    "id": "Q572",
    "num": 572,
    "q": "A capture error occurs when:",
    "opts": {
      "A": "A frequently performed sequence of actions 'captures' a less frequent intended action, and the person does the habitual action instead of the intended one",
      "B": "The quality department 'captures' an error report submitted through the reporting system, and the report is formally recorded in the organisation's database",
      "C": "An inspector captures an error by identifying it at a later check, and the fault is corrected before it progresses through the system to cause an accident"
    },
    "ans": "A"
  },
  {
    "id": "Q573",
    "num": 573,
    "q": "Omission errors:",
    "opts": {
      "A": "Are failures to perform a required action, and they are among the most common maintenance errors, often caused by interruptions or memory failures",
      "B": "Are ruled out when a properly completed checklist is used, and they most often occur on tasks where the checklist was not followed",
      "C": "Are deliberate decisions to skip a required procedural step, and they are often made by technicians who choose a shortcut to save time"
    },
    "ans": "A"
  },
  {
    "id": "Q574",
    "num": 574,
    "q": "Commission errors:",
    "opts": {
      "A": "Are leaving out a required action, such as a skipped inspection step, a panel left unsecured, or a lockwire left off after an adjustment",
      "B": "Are knowing breaches of the approved procedure, such as a stage signed off early to meet a deadline, or a tooling check bypassed on the line",
      "C": "Are performing an action incorrectly, such as a wrong component installed, wrong torque applied, or actions performed in the wrong sequence"
    },
    "ans": "C"
  },
  {
    "id": "Q575",
    "num": 575,
    "q": "Substitution errors:",
    "opts": {
      "A": "Arise between items sharing a part number, rather than between look-alikes carrying different numbers in one tray",
      "B": "Involve using the wrong part, applying the wrong specification or selecting the wrong item that is similar to the correct one",
      "C": "Are caught at fitment, because a part of the wrong specification resists installation and the difference is felt before it seats"
    },
    "ans": "B"
  },
  {
    "id": "Q576",
    "num": 576,
    "q": "Reversal errors:",
    "opts": {
      "A": "Occur when something is installed backwards, connected in reverse or adjusted in the wrong direction",
      "B": "Occur when a similar-looking part of the wrong specification, size or rating is fitted to the aircraft by mistake",
      "C": "Are revealed by a static inspection of the finished installation, since a reversed fitting looks wrong"
    },
    "ans": "A"
  },
  {
    "id": "Q577",
    "num": 577,
    "q": "Timing errors:",
    "opts": {
      "A": "Involve performing the wrong action at the right time or at the right step within a procedure",
      "B": "Involve performing the correct action at the wrong time or in the wrong sequence within a procedure",
      "C": "Are a production planning term for late parts deliveries, and maintenance classes them as supply chain problems"
    },
    "ans": "B"
  },
  {
    "id": "Q578",
    "num": 578,
    "q": "The error chain:",
    "opts": {
      "A": "Is a single sudden failure of one system that leads to an accident, and it can strike at any point in a task without earlier warning signs",
      "B": "Is a sequence of linked failures that locks in after the first error, and any later corrective action can do little more than record how it ended",
      "C": "Is a sequence of events, each linked by a failure, that leads to an accident, and breaking any link in the chain can prevent the final outcome"
    },
    "ans": "C"
  },
  {
    "id": "Q579",
    "num": 579,
    "q": "Error tolerance:",
    "opts": {
      "A": "Is designing systems and procedures so that a single error does not lead directly to an unsafe outcome, with redundancy and checks providing tolerance",
      "B": "Is a permissive approach to errors, so that a mistake which did not cause harm is logged and closed without an investigation or corrective action",
      "C": "Is training technicians to a standard where errors do not occur, so that redundancy and duplicate checks are removed from the procedures"
    },
    "ans": "A"
  },
  {
    "id": "Q580",
    "num": 580,
    "q": "Error detection methods include:",
    "opts": {
      "A": "Recurrent training, fatigue management, adequate staffing, rest breaks, task rotation and good ergonomics",
      "B": "Self-checking, peer review, independent inspection, BITE, test procedures and warning systems",
      "C": "Stress, group norms, poor lighting, hangar noise, complex tasks and long duty periods"
    },
    "ans": "B"
  },
  {
    "id": "Q581",
    "num": 581,
    "q": "Learning from errors:",
    "opts": {
      "A": "Requires a reporting culture, investigation, root-cause analysis and implementation of corrective actions, and errors are valuable learning opportunities",
      "B": "Requires a confirmed safety incident before an investigation starts, and minor or low-consequence errors are set aside as too small to be worth the time and effort",
      "C": "Depends on identifying the technician responsible and taking formal disciplinary action, treating each error as a failure of personal discipline"
    },
    "ans": "A"
  },
  {
    "id": "Q582",
    "num": 582,
    "q": "Maintenance Error Decision Aid (MEDA):",
    "opts": {
      "A": "Is a structured process for investigating maintenance errors that focuses on contributing factors rather than individual blame",
      "B": "Is a Boeing design review tool for investigating component defects, and it focuses on hardware failures rather than human performance",
      "C": "Is a computerised scheduling programme used by maintenance planning departments to allocate resources and track work progress"
    },
    "ans": "A"
  },
  {
    "id": "Q583",
    "num": 583,
    "q": "MEDA investigation steps:",
    "opts": {
      "A": "Include naming the technician at fault, a licence review, a written warning and closure of the case, following a disciplinary format",
      "B": "Include the event, the error, contributing factors, preventive strategies and feedback, following a structured format",
      "C": "Include the error, the person responsible and the date, entered in a personnel file and closed once the individual is named"
    },
    "ans": "B"
  },
  {
    "id": "Q584",
    "num": 584,
    "q": "Root cause analysis:",
    "opts": {
      "A": "Serves mainly to assign individual blame for the error by deciding which technician should face disciplinary action",
      "B": "Investigates beyond the immediate error to identify the underlying systemic causes that allowed the error to occur",
      "C": "Concludes once the investigator has formally identified the individual maintenance technician that committed the error"
    },
    "ans": "B"
  },
  {
    "id": "Q585",
    "num": 585,
    "q": "Bow-tie analysis:",
    "opts": {
      "A": "Is a risk-assessment tool that shows the threat, barriers (preventive and recovery), consequences and escalation factors in a visual format",
      "B": "Is a planning method that maps out the operational workflow, resource needs (staff and tooling), scheduling details and personnel assignment in chart form",
      "C": "Is an evaluation framework that assesses training compliance, certification validity (licences and type ratings) and refresher needs of engineering staff"
    },
    "ans": "A"
  },
  {
    "id": "Q586",
    "num": 586,
    "q": "Threat and Error Management (TEM):",
    "opts": {
      "A": "Is a proactive approach that identifies threats, anticipates errors and applies countermeasures before unsafe outcomes occur",
      "B": "Documents past incidents, archives the reports and builds a historical reference that future audits will draw on",
      "C": "Is a training programme that teaches personnel how to write detailed reports, check them and submit them to the regulatory authority"
    },
    "ans": "A"
  },
  {
    "id": "Q587",
    "num": 587,
    "q": "The '5 Whys' technique:",
    "opts": {
      "A": "Asks 'why' repeatedly (typically five times) to drill down from a symptom to its root cause",
      "B": "Gathers five team members (usually from different shifts) to agree on the probable cause of a fault",
      "C": "Lists five candidate repairs (often ranked by cost) to select the cheapest plan for clearing a fault"
    },
    "ans": "A"
  },
  {
    "id": "Q588",
    "num": 588,
    "q": "Error recovery:",
    "opts": {
      "A": "Is the review of maintenance documentation and task cards after the aircraft has flown its scheduled sectors, forming a records audit",
      "B": "Covers identifying resource shortages and requesting trained support staff from other departments, making it a planning task",
      "C": "Is the process of detecting and correcting an error before it leads to an adverse consequence, and it is an essential defence"
    },
    "ans": "C"
  },
  {
    "id": "Q589",
    "num": 589,
    "q": "Unintended consequences of error prevention:",
    "opts": {
      "A": "Can include overly complex procedures, excessive paperwork, reduced efficiency and creation of new error opportunities",
      "B": "Can include the early-morning circadian low, the decline of night vision with age and the limited capacity of short-term memory",
      "C": "Can include noise-induced hearing loss, extremes of hangar temperature, glare from poor lighting and fumes from fuels and solvents"
    },
    "ans": "A"
  },
  {
    "id": "Q590",
    "num": 590,
    "q": "Error reporting systems should be:",
    "opts": {
      "A": "Compliance-driven, archive-based (records filed for the authority), reviewed at the annual audit and used to show regulators the records exist",
      "B": "Named, tied to individual performance metrics, supervised (errors logged per technician) and used to select staff for corrective action",
      "C": "Confidential, non-punitive for honest errors, accessible, responsive (feedback given) and used to drive systemic improvements"
    },
    "ans": "C"
  },
  {
    "id": "Q591",
    "num": 591,
    "q": "The iceberg model of safety:",
    "opts": {
      "A": "Shows that for every visible accident, there are many more near-misses and unsafe conditions below the surface that must be addressed",
      "B": "Demonstrates that for every accident, the financial losses from equipment damage and regulatory penalties are what must be reduced first",
      "C": "Suggests that the hidden part of every accident is a gap in automated inspection, and investment in monitoring systems must close it"
    },
    "ans": "A"
  },
  {
    "id": "Q592",
    "num": 592,
    "q": "Normalisation of deviance:",
    "opts": {
      "A": "Is a formal review procedure where a quality inspector re-examines a work order because a deviation from standard practice has not been approved",
      "B": "Is a documented audit finding where an auditor records a single failure to follow an approved procedure because a step was not completed",
      "C": "Is a gradual shift where non-standard practices become accepted as normal because they have not yet caused an obvious negative consequence"
    },
    "ans": "C"
  },
  {
    "id": "Q593",
    "num": 593,
    "q": "Preconditions for unsafe acts include:",
    "opts": {
      "A": "Organisational resource management (budgets, spares supply), procurement policy (tooling, equipment), manpower/facility planning",
      "B": "Supervisory scheduling failures (shift rostering, overtime allocation), poor leave management (holiday cover), duty/task planning",
      "C": "Adverse mental states (fatigue, stress, complacency), adverse physiological states (illness, intoxication), physical/mental limitations"
    },
    "ans": "C"
  },
  {
    "id": "Q594",
    "num": 594,
    "q": "Unsafe supervision includes:",
    "opts": {
      "A": "Providing technicians with updated approved maintenance data, current service bulletins and airworthiness directives",
      "B": "Inadequate oversight, planned inappropriate operations, failure to correct known problems and supervisory violations",
      "C": "Conducting regular safety audits, reviewing maintenance documentation, and verifying training records are up to date"
    },
    "ans": "B"
  },
  {
    "id": "Q595",
    "num": 595,
    "q": "Organisational influences on error:",
    "opts": {
      "A": "Include equipment technical specifications, component tolerances, test-set calibration and design standards that set the error rate of each task",
      "B": "Include individual technicians' decisions, personal work habits, attitudes to risk and task choices that lead to errors on the hangar floor",
      "C": "Include resource management, organisational climate, operational processes and company policies that indirectly create conditions for errors"
    },
    "ans": "C"
  },
  {
    "id": "Q596",
    "num": 596,
    "q": "Prospective memory failures:",
    "opts": {
      "A": "Are failing to recall technical data taught in classroom training, and they are common when a course is long or rushed",
      "B": "Involve confusing one aircraft type procedure with a similar one, and they are common when a technician holds several ratings",
      "C": "Are forgetting to complete an intended future action, and they are common when tasks are interrupted or deferred"
    },
    "ans": "C"
  },
  {
    "id": "Q597",
    "num": 597,
    "q": "Mode errors:",
    "opts": {
      "A": "Result from working to an out-of-date revision of the maintenance manual, and are resolved by checking the revision status before each task",
      "B": "Occur when fatigue on an extended night shift causes a person to omit a step they meant to perform, and are common after missed rest breaks",
      "C": "Occur when a person takes an action appropriate for one mode of operation but incorrect for the current mode, and are common in complex electronic systems"
    },
    "ans": "C"
  },
  {
    "id": "Q598",
    "num": 598,
    "q": "The Swiss cheese model emphasises:",
    "opts": {
      "A": "That accidents result from multiple failures in different defence layers aligning, and a single failure is usually insufficient to cause an accident",
      "B": "That accidents stem from poorly trained individual technicians, and better training usually prevents them with management playing a minor part",
      "C": "That one thorough quality inspection at the end of each maintenance task usually catches the defects, and further defence layers add little"
    },
    "ans": "A"
  },
  {
    "id": "Q599",
    "num": 599,
    "q": "Corrective actions from error investigations:",
    "opts": {
      "A": "Must focus on retraining the individual who made the error, and they should be recorded in the person's own performance file",
      "B": "Must address the root causes rather than just the symptoms, and they should be practical, sustainable and verified for effectiveness",
      "C": "Must centre on updating regulatory documentation, and they should be filed as incident reports with the competent authority"
    },
    "ans": "B"
  },
  {
    "id": "Q600",
    "num": 600,
    "q": "Human reliability analysis:",
    "opts": {
      "A": "Quantifies the probability of human error in specific tasks and conditions, helping to focus error-prevention efforts on high-risk areas",
      "B": "Checks the training records of maintenance staff against regulatory requirements, confirming completion of annual courses and refresher training",
      "C": "Ranks individual technicians by comparing their error rates and task times, helping managers to single out the weakest performers"
    },
    "ans": "A"
  },
  {
    "id": "Q601",
    "num": 601,
    "q": "Error-evident design:",
    "opts": {
      "A": "Makes errors immediately obvious so they can be detected and corrected, for example a component that stops short of full installation if incorrectly oriented",
      "B": "Presents procedures in clear step-by-step form so they can be read without misinterpretation, for example a task card that uses plain words and short sentences",
      "C": "Records maintenance actions on a computer system so they can be reviewed at a later audit, for example a database that stores and dates each signed task card"
    },
    "ans": "A"
  },
  {
    "id": "Q602",
    "num": 602,
    "q": "Generic Error Modelling System (GEMS):",
    "opts": {
      "A": "Is a framework by Reason that integrates skill-based, rule-based and knowledge-based errors into a single model explaining how different error types arise at different levels of performance",
      "B": "Is a regulatory compliance standard that defines minimum acceptable error rates for each maintenance task type, and specifies the corrective actions required when those rates are exceeded",
      "C": "Is an organisational management structure that assigns error-monitoring duties to designated personnel within each maintenance department, and requires a quarterly report from each"
    },
    "ans": "A"
  },
  {
    "id": "Q603",
    "num": 603,
    "q": "Latent conditions in error causation:",
    "opts": {
      "A": "Are immediate human errors that occur at the point of task execution, such as using the wrong torque value, installing a component in reverse orientation or failing to complete a required step",
      "B": "Are the direct, observable actions taken by frontline maintenance personnel that result in an immediate deviation from the approved procedure, causing a defect or non-conformance",
      "C": "Are pre-existing organisational weaknesses such as poor design, inadequate training or insufficient resources that lie dormant until combined with active failures to cause an incident"
    },
    "ans": "C"
  },
  {
    "id": "Q604",
    "num": 604,
    "q": "The person approach to human error:",
    "opts": {
      "A": "Blames the individual technician rather than examining systemic causes, and it is ineffective because replacing the person leaves in place the conditions that led to the error",
      "B": "Examines the organisational, environmental and procedural factors behind the error rather than the person, and it works because it leads to systemic improvements that prevent recurrence",
      "C": "Reviews supporting documentation, training records and environmental conditions rather than acting at once, and it is ineffective because that review delays the aircraft's return to service"
    },
    "ans": "A"
  },
  {
    "id": "Q605",
    "num": 605,
    "q": "Installation errors:",
    "opts": {
      "A": "Include incorrect orientation, reversed connections, wrong torque values, missing hardware and crossthreading, and they are among the most common maintenance errors",
      "B": "Are mostly cosmetic in their consequences, and a part found fitted the wrong way round can usually stay in service until the next scheduled check comes due",
      "C": "Include cross-threading, most often recovered at the time by applying more torque until the misaligned fastener pulls itself straight and into full engagement"
    },
    "ans": "A"
  },
  {
    "id": "Q606",
    "num": 606,
    "q": "Inspection errors:",
    "opts": {
      "A": "Include expired type ratings, lapsed inspector certification and out-of-scope authorisations, and they are resolved by auditing licences against the approved list",
      "B": "Include missed defects, false calls, incorrect measurements and documentation errors, and they are influenced by fatigue, lighting, time pressure and expectation bias",
      "C": "Include calibration drift in test sets, worn measuring gauges and sticking dial indicators, and they are resolved through a stricter tool calibration schedule"
    },
    "ans": "B"
  },
  {
    "id": "Q607",
    "num": 607,
    "q": "Omission errors:",
    "opts": {
      "A": "Involve failing to perform a required step, check or action, are the most common type of maintenance error and are often caused by interruptions, distractions or poor procedures",
      "B": "Involve carrying out a task using incorrect data or an outdated revision of the maintenance manual, lead to the wrong procedure being applied and are often traced to poor document control",
      "C": "Result from deliberately choosing to follow an unapproved method to complete a maintenance task, and they are typically driven by time pressure or a perceived efficiency gain"
    },
    "ans": "A"
  },
  {
    "id": "Q608",
    "num": 608,
    "q": "Error-tolerant design:",
    "opts": {
      "A": "Prevents errors from occurring through more frequent training, for example a recurrent course twice a year that keeps technical knowledge aligned with approved procedures",
      "B": "Allows errors to occur but minimises their consequences, for example through a system that degrades gracefully rather than failing catastrophically when a component is installed incorrectly",
      "C": "Tolerates errors within the organisation, for example through a policy under which minor mistakes are quietly overlooked instead of recorded, so that staff avoid blame"
    },
    "ans": "B"
  },
  {
    "id": "Q609",
    "num": 609,
    "q": "Error-proofing (poka-yoke):",
    "opts": {
      "A": "Depends on the engineer remembering the correct orientation of each part, such as a fitting sequence that can only be learned through repeated practice on the job",
      "B": "Relies on independent inspection after the task to find mistakes, such as a duplicate inspection that can only be signed by a second qualified person",
      "C": "Uses design features that make errors physically impossible or immediately detectable, such as asymmetric connectors that can only fit in the correct orientation"
    },
    "ans": "C"
  },
  {
    "id": "Q610",
    "num": 610,
    "q": "The error iceberg:",
    "opts": {
      "A": "Demonstrates that for every organisation, the accidents on record form the complete picture of safety risk, and digging beneath them wastes investigation resources",
      "B": "Indicates that for every serious accident, safety resources should go on investigating that accident, and minor incidents are background noise to filter out of the data",
      "C": "Illustrates that for every serious accident, there are many more minor incidents, near-misses and unsafe acts beneath the surface, and addressing the base prevents the top"
    },
    "ans": "C"
  },
  {
    "id": "Q611",
    "num": 611,
    "q": "Situational awareness and error:",
    "opts": {
      "A": "Loss of situational awareness, meaning not knowing where you are in a task, what has changed, or what is about to happen, is a major precursor to errors",
      "B": "Situational awareness, meaning a formal assessment completed during initial type rating training, is recorded once, then relied on to guard against errors in routine work",
      "C": "Good situational awareness, meaning recalling technical specifications for an aircraft type from memory, prevents errors by removing the need to consult data"
    },
    "ans": "A"
  },
  {
    "id": "Q612",
    "num": 612,
    "q": "Substitution errors:",
    "opts": {
      "A": "Occur when the correct action is performed on the wrong object, such as disconnecting the wrong hydraulic line or installing the correct part on the wrong aircraft",
      "B": "Occur when a technician deliberately departs from the approved manual instructions, such as taking an unapproved shortcut to save time under schedule pressure",
      "C": "Arise from weak quality control after the task is completed, such as a final inspection not picking up a defect until independent checks are made more frequent"
    },
    "ans": "A"
  },
  {
    "id": "Q613",
    "num": 613,
    "q": "A Safety Management System (SMS):",
    "opts": {
      "A": "Is a computerised maintenance database recording each maintenance action, tracking component life limits and generating automated scheduling alerts",
      "B": "Is a training programme for individual technicians, teaching error avoidance, personal checking habits and self-discipline on routine maintenance tasks",
      "C": "Is a formal, organisation-wide approach to managing safety risks through policy, risk management, safety assurance and safety promotion"
    },
    "ans": "C"
  },
  {
    "id": "Q614",
    "num": 614,
    "q": "The four pillars of SMS are:",
    "opts": {
      "A": "Safety training, equipment upkeep, regulatory compliance, and safety budgeting",
      "B": "Safety policy, safety risk management, safety assurance, and safety promotion",
      "C": "Safety reporting, individual certification, tool calibration, and record archiving"
    },
    "ans": "B"
  },
  {
    "id": "Q615",
    "num": 615,
    "q": "Safety risk management involves:",
    "opts": {
      "A": "Safety performance monitoring (indicators tracked against targets), internal audit, and confirmation of whether the controls in place still work",
      "B": "Hazard identification, risk assessment (probability and severity), and implementation of risk controls to reduce risk to an acceptable level",
      "C": "Training and safety communication (bulletins, toolbox talks), and the dissemination of hazard information across the whole organisation"
    },
    "ans": "B"
  },
  {
    "id": "Q616",
    "num": 616,
    "q": "A hazard is:",
    "opts": {
      "A": "A report, form or notification submitted to the competent authority after an incident occurs",
      "B": "A condition, object or activity with the potential to cause injury, damage or adverse effect",
      "C": "A record of findings, non-conformances or observations raised during a compliance audit"
    },
    "ans": "B"
  },
  {
    "id": "Q617",
    "num": 617,
    "q": "Risk is:",
    "opts": {
      "A": "The combination of the probability of a given consequence occurring and the severity of that consequence",
      "B": "A formal report of each safety occurrence and the follow-up action that the aviation authority requires after it",
      "C": "The record of non-conformances found at a compliance audit and the corrective actions for each finding not yet closed"
    },
    "ans": "A"
  },
  {
    "id": "Q618",
    "num": 618,
    "q": "The risk matrix:",
    "opts": {
      "A": "Plots technician error rates against shift length to grade individual staff as competent, marginal (under review) or failing",
      "B": "Plots probability against severity to classify risks as acceptable, tolerable (with mitigation) or unacceptable",
      "C": "Ranks maintenance tasks by fleet availability to schedule them as urgent, routine (at the next check) or deferred"
    },
    "ans": "B"
  },
  {
    "id": "Q619",
    "num": 619,
    "q": "Risk mitigation strategies include:",
    "opts": {
      "A": "Issuing personal protective equipment as the strongest control, because a worn item removes the hazard from the work area (top of the hierarchy)",
      "B": "Elimination, substitution, engineering controls, administrative controls and personal protective equipment (in order of effectiveness)",
      "C": "Recording each hazard and circulating an awareness notice, which reduces the risk at its source (ranking above engineering controls)"
    },
    "ans": "B"
  },
  {
    "id": "Q620",
    "num": 620,
    "q": "ALARP (As Low As Reasonably Practicable):",
    "opts": {
      "A": "Means reporting each identified hazard to the competent authority, and maintenance work does not begin until the authority has replied",
      "B": "Means assessing risk at initial aircraft certification, and hazards not seen until the aircraft is in service are covered by the original assessment",
      "C": "Means reducing risk until the cost of further reduction is grossly disproportionate to the benefit, and risk does not need to be zero"
    },
    "ans": "C"
  },
  {
    "id": "Q621",
    "num": 621,
    "q": "Occurrence reporting:",
    "opts": {
      "A": "Is a financial tracking system recording the costs of maintenance errors, component replacements and unscheduled repairs for budgetary analysis",
      "B": "Is the mandatory and voluntary reporting of incidents, accidents, defects, malfunctions and hazardous conditions to the aviation authority and the organisation",
      "C": "Covers the administrative updating of internal company databases with completed scheduled tasks, component changes and modification status"
    },
    "ans": "B"
  },
  {
    "id": "Q622",
    "num": 622,
    "q": "Mandatory Occurrence Reporting (MOR):",
    "opts": {
      "A": "Requires air transport operators to send a yearly summary of events (as compiled by their quality department) to the aviation authority",
      "B": "Invites personnel to suggest improvements (as part of an internal company initiative) to the maintenance procedures they use each day",
      "C": "Requires reporting specific categories of events (as defined by regulation) to the aviation authority within specified timeframes"
    },
    "ans": "C"
  },
  {
    "id": "Q623",
    "num": 623,
    "q": "Voluntary reporting:",
    "opts": {
      "A": "Is a scheme an organisation may choose to offer, and once it does, an engineer who does not report an occurrence they know of is then in breach of it",
      "B": "Encourages reporting of hazards, near-misses and safety concerns that may not meet mandatory reporting criteria, and it provides valuable safety data",
      "C": "Lets an organisation file events that meet the mandatory criteria through the voluntary scheme instead, which may mean the authority does not need to hear of them"
    },
    "ans": "B"
  },
  {
    "id": "Q624",
    "num": 624,
    "q": "Safety culture:",
    "opts": {
      "A": "Is the formal regulatory standard for tooling, equipment and facilities in an organisation, and it sets the minimum level each hangar has to meet",
      "B": "Is a structured training programme for new maintenance personnel, and it teaches the technical skills needed for basic aircraft inspection tasks",
      "C": "Is the shared values, attitudes and behaviours regarding safety in an organisation, and it determines how safety is prioritised in daily operations"
    },
    "ans": "C"
  },
  {
    "id": "Q625",
    "num": 625,
    "q": "A positive safety culture includes:",
    "opts": {
      "A": "Senior management decision making, a rigid chain of command, strict discipline for errors, top-down instruction and limited input from frontline technicians",
      "B": "Quality department ownership of safety reporting, audit-led compliance checks, error files kept by quality staff and minimal involvement of frontline staff",
      "C": "Management commitment, open communication, just treatment of errors, proactive hazard identification, continuous learning and employee involvement"
    },
    "ans": "C"
  },
  {
    "id": "Q626",
    "num": 626,
    "q": "Just culture:",
    "opts": {
      "A": "Fines the organisation for honest errors, which are logged by the regulator, and fines it more heavily for steps not signed off",
      "B": "Draws a clear line between honest errors, which are not punished, and reckless or negligent behaviour, which is held accountable",
      "C": "Tracks each maintenance action through an automated system, which logs each step, and raises an alert when a procedure is not followed"
    },
    "ans": "B"
  },
  {
    "id": "Q627",
    "num": 627,
    "q": "A blame culture:",
    "opts": {
      "A": "Finds the root causes of errors by investigating systemic and organisational factors, and this moves attention away from the individual technician",
      "B": "Discourages reporting by punishing individuals for errors, and this drives errors underground and prevents the organisation from learning",
      "C": "Encourages open discussion of errors and near-misses, and this lets the organisation learn from events and improve its safety performance"
    },
    "ans": "B"
  },
  {
    "id": "Q628",
    "num": 628,
    "q": "Safety promotion:",
    "opts": {
      "A": "Involves waiting until a serious incident occurs, investigating its causes, passing the findings to affected teams and closing the case file",
      "B": "Involves auditing maintenance documentation, checking compliance with minimum standards, recording findings and reporting results to the authority",
      "C": "Involves training, communication, dissemination of safety information and fostering a culture of safety awareness throughout the organisation"
    },
    "ans": "C"
  },
  {
    "id": "Q629",
    "num": 629,
    "q": "Safety assurance:",
    "opts": {
      "A": "Monitors the effectiveness of risk controls, audits compliance, investigates incidents and measures safety performance against targets",
      "B": "Develops new safety training courses, updates qualification requirements, schedules refresher sessions and follows up staff who have not attended",
      "C": "Distributes safety bulletins, circulates awareness posters, runs toolbox talks and publishes a newsletter for maintenance personnel on a set schedule"
    },
    "ans": "A"
  },
  {
    "id": "Q630",
    "num": 630,
    "q": "Key Performance Indicators (KPIs) for safety:",
    "opts": {
      "A": "Include supervisor impressions from hangar walkthroughs, comments on working attitude and general staff morale, and they help judge individual effort",
      "B": "Include occurrence rates, audit findings, training completion, reporting rates and maintenance error rates, and they help monitor safety trends",
      "C": "Include external audit checklists, regulatory compliance questions and approval conditions, and they help verify minimum compliance requirements"
    },
    "ans": "B"
  },
  {
    "id": "Q631",
    "num": 631,
    "q": "Leading indicators of safety:",
    "opts": {
      "A": "Are reactive measures (accident rates, incident counts) that record the outcomes of events that have already occurred",
      "B": "Are statistical summaries (error totals, repair costs) of past maintenance errors that are compiled once a year for the authority",
      "C": "Are proactive measures (training rates, hazard reports, audit compliance) that predict future safety performance"
    },
    "ans": "C"
  },
  {
    "id": "Q632",
    "num": 632,
    "q": "Lagging indicators:",
    "opts": {
      "A": "Are reactive measures (accident rates, incident counts) that show what has already happened, and they are important but insufficient alone",
      "B": "Are proactive measures (audit findings, hazard surveys) that identify hazards before an incident occurs, and they give early warning of trouble",
      "C": "Are personal appraisal scores (technician evaluations, annual assessments) that rate each individual engineer, and they track staff performance"
    },
    "ans": "A"
  },
  {
    "id": "Q633",
    "num": 633,
    "q": "Emergency response planning:",
    "opts": {
      "A": "Is a voluntary initiative (brochures, open days, sponsorships) adopted by organisations for marketing purposes and to demonstrate corporate social responsibility",
      "B": "Requires maintenance personnel to hold a formal engineering degree (mechanical, aeronautical, electrical) before being assigned to safety-critical inspection and repair tasks",
      "C": "Ensures the organisation is prepared to respond to emergencies (fire, evacuation, chemical spill, accident) with defined procedures and trained personnel"
    },
    "ans": "C"
  },
  {
    "id": "Q634",
    "num": 634,
    "q": "Dealing with emergencies:",
    "opts": {
      "A": "Requires remaining calm, following established procedures, communicating clearly, accounting for all personnel and preserving evidence",
      "B": "Requires calling in an external consultant, handing all decisions to them, suspending local action and preparing a detailed report for the authority",
      "C": "Requires photographing the scene, logging all visible damage, completing the evidence records and starting response actions once the records are finished"
    },
    "ans": "A"
  },
  {
    "id": "Q635",
    "num": 635,
    "q": "Safety investigation purpose:",
    "opts": {
      "A": "Is to identify the causes and contributing factors of an event to prevent recurrence rather than to assign blame",
      "B": "Is to document the financial impact of an event for insurance and liability purposes rather than to identify its causes",
      "C": "Is to establish who was at fault in an event and to suspend the licences of the personnel involved"
    },
    "ans": "A"
  },
  {
    "id": "Q636",
    "num": 636,
    "q": "The bow-tie model in risk management:",
    "opts": {
      "A": "Is a financial tool for calculating the monetary cost of potential maintenance errors, and it helps allocate budget for corrective actions",
      "B": "Visualises threats, preventive barriers, the hazardous event, recovery barriers and consequences, and it helps identify weaknesses in defences",
      "C": "Is a personnel management framework for assigning each hazard to a named individual, and it helps rank staff within the maintenance structure"
    },
    "ans": "B"
  },
  {
    "id": "Q637",
    "num": 637,
    "q": "Human factors organisational programme:",
    "opts": {
      "A": "Should be an annual compliance audit by the regulator, checking staff training attendance records and course certificates",
      "B": "Should include HF training, error investigation, feedback systems, workplace design, procedures review and management commitment",
      "C": "Is a computer database logging human factor incidents, sorting them by type and generating statistical reports for management"
    },
    "ans": "B"
  },
  {
    "id": "Q638",
    "num": 638,
    "q": "Safety meetings:",
    "opts": {
      "A": "Are formal disciplinary hearings for identifying non-compliance with procedures, questioning the staff involved and deciding sanctions",
      "B": "Provide a forum for discussing safety concerns, sharing lessons learned, reviewing incidents and communicating safety information",
      "C": "Are annual management presentations for reviewing financial performance, efficiency targets, departmental budgets and cost savings"
    },
    "ans": "B"
  },
  {
    "id": "Q639",
    "num": 639,
    "q": "Fatigue Risk Management System (FRMS):",
    "opts": {
      "A": "Is a fixed legal cap on daily working hours, covering overtime, shift extensions, call-outs and standby periods, applied to each technician",
      "B": "Uses data-driven methods to manage fatigue risks, including scheduling limits, fatigue reporting, monitoring and mitigation strategies",
      "C": "Manages fatigue through an individual health programme of medical examinations, blood pressure checks, eyesight tests and fitness assessments"
    },
    "ans": "B"
  },
  {
    "id": "Q640",
    "num": 640,
    "q": "Safety data analysis:",
    "opts": {
      "A": "Files occurrence reports, audit findings and other records in date order, keeping them ready for inspection by the authority during audits",
      "B": "Is an annual tally of maintenance errors by shift, station and aircraft type, presented once at the management review and then archived",
      "C": "Identifies trends, patterns and systemic issues from reported occurrences, audits and other data sources, driving targeted safety improvements"
    },
    "ans": "C"
  },
  {
    "id": "Q641",
    "num": 641,
    "q": "Confidential reporting systems:",
    "opts": {
      "A": "Require personnel to sign each safety report with their full name, allowing line managers to identify the person who raised each concern",
      "B": "Allow personnel to report safety concerns without their identity being disclosed beyond the report handler, encouraging reporting of sensitive issues",
      "C": "Record maintenance data entered from approved electronic terminals in the hangar, creating an automatic log of each completed task"
    },
    "ans": "B"
  },
  {
    "id": "Q642",
    "num": 642,
    "q": "The role of the safety manager:",
    "opts": {
      "A": "Is to complete regulatory paperwork, file returns with the authority, meet reporting deadlines and archive records, working as a clerk in the records office",
      "B": "Is to coordinate the SMS, analyse safety data, investigate occurrences, make recommendations and promote safety culture, but safety is everyone's responsibility",
      "C": "Is to approve task cards, inspect completed jobs, certify each repair and release aircraft to service, but accountability for safety rests with the safety manager personally"
    },
    "ans": "B"
  },
  {
    "id": "Q643",
    "num": 643,
    "q": "Mandatory Occurrence Reporting (MOR):",
    "opts": {
      "A": "Encourages personnel to report near misses such as slips, trips and minor tooling concerns to an internal company scheme on a voluntary and confidential basis",
      "B": "Requires organisations to report specified events such as structural failures, control system malfunctions and system failures to the competent authority within defined timeframes",
      "C": "Covers major accidents such as hull losses and fatal injuries, and serious structural damage found in maintenance is logged in company records instead of being reported"
    },
    "ans": "B"
  },
  {
    "id": "Q644",
    "num": 644,
    "q": "Voluntary occurrence reporting:",
    "opts": {
      "A": "Enforces mandatory reporting by fining organisations, suspending approvals and naming managers at firms that may not meet the reporting targets set by the authority",
      "B": "Supplements mandatory reporting by capturing events, hazards and observations that may not meet mandatory criteria but still provide valuable safety intelligence",
      "C": "Automates reporting by collecting real-time performance data from onboard sensors that can flag faults not yet seen by crews, and sending it to the maintenance centre"
    },
    "ans": "B"
  },
  {
    "id": "Q645",
    "num": 645,
    "q": "Risk matrix:",
    "opts": {
      "A": "Plots the severity of a hazard against its likelihood of occurrence to determine the overall risk level and whether it is acceptable, tolerable or unacceptable",
      "B": "Assigns one fixed risk rating to each aircraft type from its historical accident and incident record, graded as low, medium or high across the whole fleet",
      "C": "Ranks individual technicians by error frequency and experience to decide whether each is competent, needs retraining or should be supervised"
    },
    "ans": "A"
  },
  {
    "id": "Q646",
    "num": 646,
    "q": "Hazard identification methods:",
    "opts": {
      "A": "Are the reactive stage of the safety process, applied once an occurrence has been reported and used to stop that event recurring later",
      "B": "Include workplace inspections, safety audits, incident investigation, safety surveys, brainstorming sessions and analysis of operational data",
      "C": "Work best when an organisation picks one method, such as an audit programme, that it applies consistently across its hangars and stations"
    },
    "ans": "B"
  },
  {
    "id": "Q647",
    "num": 647,
    "q": "The hierarchy of risk controls:",
    "opts": {
      "A": "From most to least effective: elimination, substitution, engineering controls, administrative controls and personal protective equipment",
      "B": "From most to least effective: administrative controls, personal protective equipment, engineering controls, substitution and elimination",
      "C": "From most to least effective: an order set by each maintenance organisation, based on its own aircraft and operational needs"
    },
    "ans": "A"
  },
  {
    "id": "Q648",
    "num": 648,
    "q": "Proactive safety management:",
    "opts": {
      "A": "Is carried out by the safety department, with hazards found and raised by its surveyors rather than by the people doing the work",
      "B": "Identifies hazards and assesses risks before incidents occur through hazard reporting, safety assessments, audits and trend analysis",
      "C": "Replaces occurrence investigation, allowing a mature organisation to retire it once hazard reporting, audits and trend analysis run well"
    },
    "ans": "B"
  },
  {
    "id": "Q649",
    "num": 649,
    "q": "Just culture principles:",
    "opts": {
      "A": "Apply formal discipline to honest mistakes (written warnings), at-risk behaviour (suspension) and reckless behaviour (dismissal from post)",
      "B": "Replace error-prone manual tasks (inspections, torque checks) with automation and computerised monitoring (cameras, sensors) to eliminate human error",
      "C": "Distinguish between acceptable errors (honest mistakes), at-risk behaviour (requiring coaching) and reckless behaviour (requiring disciplinary action)"
    },
    "ans": "C"
  },
  {
    "id": "Q650",
    "num": 650,
    "q": "Management of Change (MOC):",
    "opts": {
      "A": "Is a reactive investigation process for analysing the causes, consequences and costs of maintenance errors after they have occurred, to develop corrective action plans",
      "B": "Is a structured process for assessing and managing the risks associated with changes to equipment, procedures, personnel or organisation before they are implemented",
      "C": "Is a voluntary best practice guideline for organisations with spare staff, budget and time, adopted when they have resources to manage the extra tasks"
    },
    "ans": "B"
  },
  {
    "id": "Q651",
    "num": 651,
    "q": "Safety performance monitoring:",
    "opts": {
      "A": "Continuously tracks safety metrics, analyses trends, compares against targets and triggers corrective actions when performance degrades, and it is a core SMS function",
      "B": "Measures safety metrics, records a baseline and sets targets when the SMS is first implemented, and it is a start-up task closed once the system goes live",
      "C": "Checks whether mandatory occurrence reports were submitted on time, logs the submission dates and files the results, and it is a clerical duty for the records office staff"
    },
    "ans": "A"
  },
  {
    "id": "Q652",
    "num": 652,
    "q": "The Dirty Dozen are:",
    "opts": {
      "A": "Twelve common procedural violations that lead to licence suspension, listed by the competent authority for use during regulatory audits",
      "B": "Twelve categories of aircraft structural defects that require reporting, published by the manufacturers for structural inspection programmes",
      "C": "Twelve common human factors that contribute to maintenance errors, originally identified by Gordon Dupont for Transport Canada"
    },
    "ans": "C"
  },
  {
    "id": "Q653",
    "num": 653,
    "q": "The twelve Dirty Dozen factors are:",
    "opts": {
      "A": "Poor documentation, lack of lighting, tool calibration errors, lack of protective equipment, outdated manuals, poor part labelling, noise, heat, clutter, lack of storage, cold, and poor ventilation",
      "B": "Late shift changes, lack of planning, short breaks, excess paperwork, slow procurement, lack of engineering support, overtime, low pay, absenteeism, lack of office space, staff turnover, and late work orders",
      "C": "Lack of communication, complacency, lack of knowledge, distraction, lack of teamwork, fatigue, lack of resources, pressure, lack of assertiveness, stress, lack of awareness, and norms"
    },
    "ans": "C"
  },
  {
    "id": "Q654",
    "num": 654,
    "q": "Lack of communication as a Dirty Dozen factor:",
    "opts": {
      "A": "Refers to delays in electronic messaging, and it is the most easily mitigated human factor, with modern systems removing misunderstandings",
      "B": "Refers to failure to transmit, receive or understand information, and it is the most frequently cited human factor in maintenance errors",
      "C": "Refers to technical documentation missing from the work pack, and it is most often solved by the technician obtaining replacement copies"
    },
    "ans": "B"
  },
  {
    "id": "Q655",
    "num": 655,
    "q": "Mitigation for lack of communication:",
    "opts": {
      "A": "Route handovers, briefings, queries and technical updates through one designated shift coordinator, who passes them on to technicians",
      "B": "Limit safety-critical messages, handover briefings and queries to senior licensed engineers, with other staff receiving instructions",
      "C": "Use logbooks, briefings, read-backs, standardised terminology, confirmation of understanding and proper shift handovers"
    },
    "ans": "C"
  },
  {
    "id": "Q656",
    "num": 656,
    "q": "Complacency as a Dirty Dozen factor:",
    "opts": {
      "A": "Is a deliberate and conscious decision to bypass a published procedure, made after judging that the risk involved is acceptably low",
      "B": "Is a state of self-satisfaction and reduced vigilance that develops with experience and routine, causing defects to be missed",
      "C": "Arises from a shortfall in initial training and knowledge, and a single induction course corrects it for the rest of a career"
    },
    "ans": "B"
  },
  {
    "id": "Q657",
    "num": 657,
    "q": "Mitigation for complacency:",
    "opts": {
      "A": "Increase regulatory oversight, schedule extra external audits, report the results to the authority and never let an audit finding run overdue",
      "B": "Always expect to find defects, use checklists, train for unexpected findings, rotate tasks and maintain a questioning attitude",
      "C": "Place a supervisor beside the technician, watch each task continuously, record all lapses and step in whenever attention drops"
    },
    "ans": "B"
  },
  {
    "id": "Q658",
    "num": 658,
    "q": "Lack of knowledge as a Dirty Dozen factor:",
    "opts": {
      "A": "Means a gap in training and data that experience on similar types closes, as repeated practice carries the procedure reliably",
      "B": "Is settled by holding the licence for the category, and the licence is the evidence of competence on this particular type and task",
      "C": "Means insufficient training, skills or information to perform the task correctly, leading to mistakes and improper procedures"
    },
    "ans": "C"
  },
  {
    "id": "Q659",
    "num": 659,
    "q": "Mitigation for lack of knowledge:",
    "opts": {
      "A": "Ask experienced colleagues for verbal guidance, watch their demonstrations, memorise the task steps and set all written data aside",
      "B": "Obtain proper training, use current approved data, ask questions when unsure, and never perform tasks beyond your competence",
      "C": "Draw on experience from similar types, apply familiar methods, skip the type course and treat any new task as already known"
    },
    "ans": "B"
  },
  {
    "id": "Q660",
    "num": 660,
    "q": "Distraction as a Dirty Dozen factor:",
    "opts": {
      "A": "Is anything that diverts attention from the task and is a leading cause of omission errors, especially when returning to a task after interruption",
      "B": "Is a leading cause of steps being carried out twice, and on returning to the job people resume a little behind the point that they had reached",
      "C": "Leaves the engineer aware that something has been missed, and asking the person to think back over the job recovers the step that was omitted"
    },
    "ans": "A"
  },
  {
    "id": "Q661",
    "num": 661,
    "q": "Mitigation for distraction:",
    "opts": {
      "A": "Keep the work area silent during tasks, prohibit conversation between personnel, remove telephones and radios, and discipline those who speak",
      "B": "Mark your place when interrupted, use checklists, complete the current step before responding to interruptions, and refocus consciously when returning",
      "C": "Assign an observer to each technician, watch them throughout the shift, log each lapse in attention, and report distractions to the supervisor"
    },
    "ans": "B"
  },
  {
    "id": "Q662",
    "num": 662,
    "q": "Lack of teamwork as a Dirty Dozen factor:",
    "opts": {
      "A": "Means failure to work together effectively, share information, support each other and coordinate activities",
      "B": "Is a clash of fixed personalities in the team, and clearer roles and procedures make it worse by forcing people together",
      "C": "Refers to staff being based at separate hangars and stations, and is resolved by housing the whole team in one building"
    },
    "ans": "A"
  },
  {
    "id": "Q663",
    "num": 663,
    "q": "Mitigation for lack of teamwork:",
    "opts": {
      "A": "Split tasks between technicians working alone, remove shared jobs, limit contact between staff and give each person a separate aircraft",
      "B": "Build trust, define roles clearly, communicate openly, support each other, debrief after tasks and address conflicts constructively",
      "C": "Set up a strict chain of command, route decisions through the shift supervisor, end group discussions and pass orders down the line"
    },
    "ans": "B"
  },
  {
    "id": "Q664",
    "num": 664,
    "q": "Fatigue as a Dirty Dozen factor:",
    "opts": {
      "A": "Is a night shift condition caused by working against the body clock, and daylight on day shifts keeps staff fully alert",
      "B": "Is caused mainly by poor nutrition and skipped meals, and it is resolved by eating regular balanced meals during each shift",
      "C": "Degrades attention, reaction time, decision-making and physical performance, and it is a major contributor to maintenance errors"
    },
    "ans": "C"
  },
  {
    "id": "Q665",
    "num": 665,
    "q": "Mitigation for fatigue:",
    "opts": {
      "A": "Introduce physical fitness testing, set minimum stamina standards for the role, run exercise programmes and retest staff each quarter",
      "B": "Schedule demanding tasks late in the shift, build working momentum, save critical inspections for the final hours and extend shifts",
      "C": "Get adequate sleep, follow duty time limitations, take breaks, report when fatigued, use strategic napping and maintain good sleep hygiene"
    },
    "ans": "C"
  },
  {
    "id": "Q666",
    "num": 666,
    "q": "Lack of resources as a Dirty Dozen factor:",
    "opts": {
      "A": "Describes a technician's personal lack of energy, motivation or confidence to complete the task properly",
      "B": "Is a deliberate cost-saving strategy, used by management to minimise inventory, staffing or overtime on the task",
      "C": "Includes insufficient tools, parts, personnel, documentation, time or facilities to complete the task properly"
    },
    "ans": "C"
  },
  {
    "id": "Q667",
    "num": 667,
    "q": "Mitigation for lack of resources:",
    "opts": {
      "A": "Keep to the original schedule, work around missing tools or parts, do not delay the aircraft, and log shortages at the end of the shift",
      "B": "Report resource shortages, use approved alternatives, do not improvise with unapproved tools or parts, and prioritise safety over schedule",
      "C": "Ask the regulator to supply missing tools or parts, do not raise orders through the organisation, and wait for the authority to deliver them"
    },
    "ans": "B"
  },
  {
    "id": "Q668",
    "num": 668,
    "q": "Pressure as a Dirty Dozen factor:",
    "opts": {
      "A": "Comes from management, customers, schedules, workload and self-imposed standards, and it leads to shortcuts and rushing",
      "B": "Raises the error rate in step with the urgency felt, and even mild urgency degrades performance below the unhurried standard",
      "C": "Describes urgency from management, customers and schedules, and an engineer's professional pride acts as a shield against it"
    },
    "ans": "A"
  },
  {
    "id": "Q669",
    "num": 669,
    "q": "Mitigation for pressure:",
    "opts": {
      "A": "Introduce mandatory overtime, lengthen the night shift, cut rest breaks and keep one crew working until all the backlog is cleared",
      "B": "Communicate schedule concerns, resist the urge to take shortcuts, prioritise safety, ask for help and never certify incomplete work",
      "C": "Accept schedule pressure as part of the job, raise personal working speed on the remaining tasks and meet all targets on time"
    },
    "ans": "B"
  },
  {
    "id": "Q670",
    "num": 670,
    "q": "Lack of assertiveness as a Dirty Dozen factor:",
    "opts": {
      "A": "Is a formal written complaint procedure, letting technicians raise concerns, grievances or disputes through the human resources department",
      "B": "Refers to a lack of physical strength to perform tasks, lift components or work at height due to fatigue or long shifts",
      "C": "Is the failure to speak up about safety concerns, voice disagreements or stop unsafe work due to fear of conflict or authority"
    },
    "ans": "C"
  },
  {
    "id": "Q671",
    "num": 671,
    "q": "Mitigation for lack of assertiveness:",
    "opts": {
      "A": "Use structured communication techniques (two-challenge rule, CUS words for Concerned, Uncomfortable, Safety), build a supportive team culture and encourage speaking up",
      "B": "Use an anonymous suggestion system (written slips, a locked box, monthly review), collect safety concerns in writing and avoid confronting colleagues directly",
      "C": "Apply a seniority order for raising concerns (senior licensed engineers, then supervisors), keep junior staff silent at briefings and defer to rank on safety matters"
    },
    "ans": "A"
  },
  {
    "id": "Q672",
    "num": 672,
    "q": "Stress as a Dirty Dozen factor:",
    "opts": {
      "A": "Is a state of heightened alertness that widens attention to take in more cues, and a stressed engineer makes fewer errors",
      "B": "Is the sleep debt that builds up over consecutive night shifts, and it clears after one long rest period",
      "C": "Reduces cognitive capacity, narrows attention, impairs decision-making and increases the likelihood of errors"
    },
    "ans": "C"
  },
  {
    "id": "Q673",
    "num": 673,
    "q": "Mitigation for stress:",
    "opts": {
      "A": "Work faster, skip breaks, finish the task ahead of time and treat getting the job done as the way to remove the source of stress",
      "B": "Keep the stress private, avoid telling supervisors or colleagues, carry on with safety-critical tasks and wait for the feelings to pass",
      "C": "Recognise stress symptoms, use stress management techniques, seek support, communicate with supervisors and address the source of stress"
    },
    "ans": "C"
  },
  {
    "id": "Q674",
    "num": 674,
    "q": "Lack of awareness as a Dirty Dozen factor:",
    "opts": {
      "A": "Is a formal regulatory category covering newly qualified engineers, and it applies during their first year of licensed practice on aircraft",
      "B": "Is a gap in knowledge of the aviation regulations, and a comprehensive awareness course resolves it permanently for each engineer who attends",
      "C": "Is failure to recognise the full situation, consider the consequences of actions, or appreciate hazards, and it is related to poor situational awareness"
    },
    "ans": "C"
  },
  {
    "id": "Q675",
    "num": 675,
    "q": "Mitigation for lack of awareness:",
    "opts": {
      "A": "Think about what could go wrong, consider the consequences of each action, stay alert to the broader environment and ask 'what if?'",
      "B": "Install automated monitoring, let sensors detect hazards in the hangar, act on their alarms and leave vigilance to the system",
      "C": "Take a fixed rest break each half hour, hand the task over at each break, and rely on those breaks to keep awareness up during the task"
    },
    "ans": "A"
  },
  {
    "id": "Q676",
    "num": 676,
    "q": "Norms as a Dirty Dozen factor:",
    "opts": {
      "A": "Are formal amendments that the competent authority issues, and when these are published, approved organisations adopt them at once",
      "B": "Are unwritten rules of behaviour that develop in workgroups, and when these deviate from official procedures, they become normalised deviance",
      "C": "Are personal preferences that each technician forms alone, and when these differ between people, the individuals keep to their own methods"
    },
    "ans": "B"
  },
  {
    "id": "Q677",
    "num": 677,
    "q": "Mitigation for norms:",
    "opts": {
      "A": "Add inspector sign-offs on the hangar floor, have the authority audit each shift, report deviations and leave compliance to external checks",
      "B": "Follow approved procedures regardless of local customs, challenge unsafe practices, lead by example and encourage a culture of compliance",
      "C": "Keep established working practices, trust local customs built up over years, pass them on to new staff and follow the habits of the hangar"
    },
    "ans": "B"
  },
  {
    "id": "Q678",
    "num": 678,
    "q": "Risk mitigation in maintenance:",
    "opts": {
      "A": "Puts protective equipment at the top: issue PPE, brief staff at the point of exposure, add administrative procedures and redesign the task last",
      "B": "Ranks controls by cost and speed of introduction: adopt the cheapest measures first, and treat an administrative measure as the equal of an engineered one",
      "C": "Uses a hierarchy of controls: eliminate the hazard, substitute with something safer, engineer controls, implement administrative procedures and use PPE"
    },
    "ans": "C"
  },
  {
    "id": "Q679",
    "num": 679,
    "q": "The 'STAR' technique for error prevention:",
    "opts": {
      "A": "Stop, Think, Act, Review, a regulatory requirement for a formal documented risk assessment and sign-off before each maintenance task begins",
      "B": "Stop, Think, Act, Review, a simple method for pausing to consider actions before performing them and checking afterwards",
      "C": "Stop, Think, Act, Review, a personnel evaluation framework for scoring technician performance on speed, accuracy and thoroughness"
    },
    "ans": "B"
  },
  {
    "id": "Q680",
    "num": 680,
    "q": "The 'three-way communication' technique:",
    "opts": {
      "A": "Involves the sender stating the message, the receiver repeating it back and the sender confirming, and this prevents miscommunication",
      "B": "Is complete once the receiver has repeated the message back, and the repetition itself shows the instruction was correctly received and understood",
      "C": "Involves three people, the sender, the receiver and a supervisor who witnesses the exchange, and this adds an independent check on the message"
    },
    "ans": "A"
  },
  {
    "id": "Q681",
    "num": 681,
    "q": "Personal minimums:",
    "opts": {
      "A": "Are self-imposed limits that a technician sets regarding when they will stop work due to fatigue, stress, uncertainty or other factors affecting performance",
      "B": "Are thresholds that the national aviation authority sets in regulation, defining when a licensed engineer ceases work due to fatigue, stress or illness",
      "C": "Are limits that the quality department sets for each technician regarding when they will stop work due to fatigue, stress, illness or workload"
    },
    "ans": "A"
  },
  {
    "id": "Q682",
    "num": 682,
    "q": "The 'just culture' algorithm:",
    "opts": {
      "A": "Helps apply one fixed disciplinary penalty to each reported error, whether the act involved an honest mistake, at-risk behaviour or reckless conduct",
      "B": "Helps determine the appropriate response to an error by considering whether the act was an honest mistake, at-risk behaviour or reckless conduct",
      "C": "Helps identify the person to blame for an error, with disciplinary action against the individual as the intended outcome of each case"
    },
    "ans": "B"
  },
  {
    "id": "Q683",
    "num": 683,
    "q": "Error wisdom:",
    "opts": {
      "A": "Is a management philosophy that treats errors as acceptable, and it leads organisations to tolerate them rather than analyse, investigate or correct them",
      "B": "Is the understanding that errors are normal, predictable and manageable, and it supports proactive error management rather than reactive blame",
      "C": "Is a regulatory framework that ensures identified maintenance errors are formally documented, indexed and stored in audit archives for later inspection"
    },
    "ans": "B"
  },
  {
    "id": "Q684",
    "num": 684,
    "q": "The 'five Ms' of error causation:",
    "opts": {
      "A": "Man, Machine, Media (environment), Method (procedure) and Maintenance, and they help record all the causes of a maintenance error",
      "B": "A ranking of the five causes of error (most frequent first), and it helps put all contributing factors to an error in order of importance",
      "C": "Man, Machine, Media (environment), Mission (task) and Management, and they help identify all contributing factors to an error"
    },
    "ans": "C"
  },
  {
    "id": "Q685",
    "num": 685,
    "q": "CRM/TRM skills applied to maintenance:",
    "opts": {
      "A": "Cover instrument flying, crosswind landings, fuel planning, autopilot handling, engine-out drills and flight path control",
      "B": "Include torque loading, wiring repair, control rigging, borescope inspection, non-destructive testing and component changes",
      "C": "Include communication, leadership, situational awareness, decision-making, workload management and teamwork"
    },
    "ans": "C"
  },
  {
    "id": "Q686",
    "num": 686,
    "q": "Personal responsibility for error prevention:",
    "opts": {
      "A": "Means each individual must actively apply human-factors knowledge, follow procedures, manage their own limitations and report concerns",
      "B": "Means management must apply human-factors knowledge, set procedures and manage staff limitations, and technicians carry out tasks as directed",
      "C": "Means licensed certifying staff must apply human-factors knowledge and report concerns, and mechanics and trainees are covered by their signature"
    },
    "ans": "A"
  },
  {
    "id": "Q687",
    "num": 687,
    "q": "The role of experience in error management:",
    "opts": {
      "A": "Experience can benefit newly qualified engineers (through learning and practice), and experienced personnel must then rely on established habits to prevent errors",
      "B": "Experience can make a technician error-proof (through accumulated knowledge and full familiarity), and long-serving staff must be trusted to work free of error",
      "C": "Experience can both help (through knowledge and skill) and hinder (through complacency and assumption), and experienced personnel must guard against complacency"
    },
    "ans": "C"
  },
  {
    "id": "Q688",
    "num": 688,
    "q": "The error continuum:",
    "opts": {
      "A": "Sets out to cut the number of errors made, and a mature organisation that gets all of its procedures, training and supervision right meets this goal in full",
      "B": "Ranges from inconsequential errors that are caught immediately to catastrophic errors that result in accidents, and the goal is to push all errors toward the inconsequential end",
      "C": "Treats a near-miss as an event that arises from conditions unlike those behind an accident, and all nearmisses are analysed under a framework of their own"
    },
    "ans": "B"
  },
  {
    "id": "Q689",
    "num": 689,
    "q": "Proactive error management strategies:",
    "opts": {
      "A": "Require major investment in equipment, staffing and new facilities, at a cost beyond the budgets of a typical maintenance organisation",
      "B": "Include accident investigation, incident analysis, root-cause reports and disciplinary action, each started after the event",
      "C": "Include training, procedural improvement, workplace design, monitoring, reporting and fostering a safety culture"
    },
    "ans": "C"
  },
  {
    "id": "Q690",
    "num": 690,
    "q": "A questioning attitude:",
    "opts": {
      "A": "Involves challenging assumptions, not accepting things at face value and verifying information, and it is a key defence against complacency and error",
      "B": "Involves disputing each instruction from supervisors and management as a matter of routine, and not starting work until the direction has been justified",
      "C": "Is a source of unnecessary delay in the maintenance workflow, and it reduces productivity and creates scheduling conflicts for little safety gain"
    },
    "ans": "A"
  },
  {
    "id": "Q691",
    "num": 691,
    "q": "Threat and Error Management (TEM) applied to maintenance:",
    "opts": {
      "A": "Treats an engineer's own slips and lapses as the threats, and counts external conditions (weather, a tight turnaround) as the undesired states they produce",
      "B": "Identifies anticipated and unanticipated threats (time pressure, weather, complex tasks), monitors for errors and applies countermeasures before consequences occur",
      "C": "Scores each hazard (probability, severity) on a risk matrix, records the residual risk in the organisation's hazard log and then releases the work"
    },
    "ans": "B"
  },
  {
    "id": "Q692",
    "num": 692,
    "q": "The role of procedures in error prevention:",
    "opts": {
      "A": "Procedures provide a complete, written method that covers each situation a technician meets, and following them removes the possibility of error",
      "B": "Procedures provide general, advisory guidance that each technician interprets and adapts to their own experience, and following them is a matter of personal preference",
      "C": "Procedures provide a standardised, approved method that reduces reliance on memory and individual judgement, and following them is a primary defence against error"
    },
    "ans": "C"
  },
  {
    "id": "Q693",
    "num": 693,
    "q": "Error chain interruption:",
    "opts": {
      "A": "Involves holding the authority to stop work and belongs with the supervisor or the quality department rather than the technician carrying out the task",
      "B": "Involves recognising when multiple small errors or conditions are building up toward an unsafe situation and taking action to break the chain before an accident occurs",
      "C": "Involves waiting for a single serious error to appear and treating a job with nothing worse than a run of small deviations as safe to continue"
    },
    "ans": "B"
  },
  {
    "id": "Q694",
    "num": 694,
    "q": "Self-monitoring:",
    "opts": {
      "A": "Is a team leader's formal observation of each technician's performance, work quality and fatigue level, and it takes the place of the technician's own checks",
      "B": "Is the conscious awareness of one's own performance, emotional state, fatigue level and potential for error, and it enables early corrective action",
      "C": "Is a trainee's review of their own performance, workload and progress, and it ends once licensing has demonstrated the engineer's competence"
    },
    "ans": "B"
  },
  {
    "id": "Q695",
    "num": 695,
    "q": "The relationship between the Dirty Dozen factors is best described as:",
    "opts": {
      "A": "These twelve factors fall into two separate groups, and a factor often feeds others in its own group (e.g., pressure feeds stress, which is kept apart from fatigue)",
      "B": "These twelve factors are interconnected, and one factor often leads to or amplifies others (e.g., fatigue leads to lack of awareness, which leads to errors)",
      "C": "These twelve factors are independent of one another, and each often needs its own countermeasure (e.g., fatigue slows reactions, which is a separate matter from awareness)"
    },
    "ans": "B"
  },
  {
    "id": "Q696",
    "num": 696,
    "q": "Practical risk mitigation in daily maintenance:",
    "opts": {
      "A": "Includes pre-task planning, following procedures, using checklists, managing distractions, taking breaks, communicating clearly and self-assessment",
      "B": "Takes place at the annual classroom course, where planning, checklists, distractions, breaks and communication are covered, and is complete until the next one",
      "C": "Includes pre-task planning, checklists, breaks and clear communication on unfamiliar or complex jobs, with routine tasks left to habit and experience"
    },
    "ans": "A"
  },
  {
    "id": "Q697",
    "num": 697,
    "q": "Lack of communication examples in maintenance:",
    "opts": {
      "A": "Include failing to pass on incomplete task information during shift handover, not documenting verbal instructions and not clarifying ambiguous maintenance data",
      "B": "Belong to the paper era, and digital platforms, standardised forms and electronic task cards have now eliminated these communication failures",
      "C": "Include not having the correct tooling, working without the required spares and lacking the staff needed to finish the task on time"
    },
    "ans": "A"
  },
  {
    "id": "Q698",
    "num": 698,
    "q": "Communication mitigation — shift handover procedures:",
    "opts": {
      "A": "Should be adapted to the team, with experienced crews picking up any open work and hazards by intuition, and a formal structured briefing kept for new starters",
      "B": "Should consist of written notes on work status, open tasks and any hazards left at the workstation, and the outgoing shift carries the responsibility for the exchange",
      "C": "Should include face-to-face briefing, written records of work status, incomplete tasks, deferred items and any hazards, and both outgoing and incoming teams share responsibility"
    },
    "ans": "C"
  },
  {
    "id": "Q699",
    "num": 699,
    "q": "Complacency risk factors:",
    "opts": {
      "A": "Are removed by one annual refresher session, and the technician's vigilance, focus and caution are then reset for the next twelve months",
      "B": "Increase with routine tasks, long experience, uneventful safety record and repetitive work, and the technician stops actively thinking about what could go wrong",
      "C": "Increase with inexperience, unfamiliar tasks, a short time in the job and new aircraft types, and they fade as the technician builds up experience"
    },
    "ans": "B"
  },
  {
    "id": "Q700",
    "num": 700,
    "q": "Complacency mitigation — expect to find errors:",
    "opts": {
      "A": "Train yourself to approach every inspection expecting to find problems rather than expecting everything to be satisfactory",
      "B": "Train yourself to expect a clean result on every inspection rather than hunting for faults, which mainly turns up false findings and delays",
      "C": "Train new staff to expect problems at every inspection, and let senior staff rely on experience rather than on this mindset"
    },
    "ans": "A"
  },
  {
    "id": "Q701",
    "num": 701,
    "q": "Lack of knowledge examples:",
    "opts": {
      "A": "Include vigilance dropping on a task done many times before, assuming a familiar job is sound and not registering a defect on a routine inspection",
      "B": "Include performing unfamiliar tasks without proper training, using outdated procedures, applying incorrect maintenance data and misidentifying components",
      "C": "Include leaving out a well-understood step to save time, not waiting for a required inspection and signing off early to meet a slipping departure"
    },
    "ans": "B"
  },
  {
    "id": "Q702",
    "num": 702,
    "q": "Knowledge mitigation — personal continuous learning:",
    "opts": {
      "A": "Involves maintaining currency through recurrent training, self-study, mentoring, attending safety seminars and actively seeking out new information",
      "B": "Rests with management and the training department, who keep each technician current, and individual engineers leave their learning to the company plan",
      "C": "Involves completing the initial type-rating course, passing its examinations and obtaining the type endorsement, and this keeps an engineer current for a whole career"
    },
    "ans": "A"
  },
  {
    "id": "Q703",
    "num": 703,
    "q": "Distraction categories:",
    "opts": {
      "A": "Include interruptions imposed from outside (noise, phone calls, a colleague's question), and a break the engineer chooses to take (fetching a tool) counts as a planned pause",
      "B": "Originate in the workplace (noise, lighting, visitors, phone use) rather than in the engineer's own mind, and facility design and workplace rules remove them",
      "C": "Include internal (thoughts, worries, daydreaming) and external (noise, conversations, phone calls, weather), both of which divert attention from the task at hand"
    },
    "ans": "C"
  },
  {
    "id": "Q704",
    "num": 704,
    "q": "Distraction mitigation — the 'go back three steps' rule:",
    "opts": {
      "A": "Going back three steps after each interruption adds more time than schedule pressure and aircraft availability allow, making it impractical in real maintenance work",
      "B": "After an interruption, return to a point three steps before where you stopped to verify work already done before continuing, catching errors made during the distraction",
      "C": "Pays off on complex and lengthy maintenance tasks, and on short routine inspections or simple replacements going back three steps costs more time than it saves"
    },
    "ans": "B"
  },
  {
    "id": "Q705",
    "num": 705,
    "q": "Lack of teamwork signs:",
    "opts": {
      "A": "Arise in large maintenance teams, and a crew of two or three technicians not planning together stays coordinated just by working side by side",
      "B": "Reflect healthy self-reliance and personal accountability, and a technician who does not ask colleagues for support is showing competence at assigned tasks",
      "C": "Include failure to share workload, not communicating progress, not coordinating tasks, individuals working in isolation and not supporting team members"
    },
    "ans": "C"
  },
  {
    "id": "Q706",
    "num": 706,
    "q": "Teamwork mitigation — clear role definition:",
    "opts": {
      "A": "Sets out responsibilities, authority and task boundaries when a new team forms, and becomes redundant once members have worked together long enough to coordinate informally",
      "B": "Fixes each technician to rigidly assigned tasks, duties and work areas, preventing them from adapting when circumstances on the shift change",
      "C": "Ensures each team member understands their responsibilities, authority and how their work interfaces with others, reducing duplication, gaps and conflict"
    },
    "ans": "C"
  },
  {
    "id": "Q707",
    "num": 707,
    "q": "Fatigue recognition signs:",
    "opts": {
      "A": "Are noticed by the fatigued engineer sooner than by colleagues working alongside them, and impairment is felt well before it shows in the work",
      "B": "Include difficulty concentrating, irritability, reduced motivation, impaired judgement, slower reactions, microsleeps and increased error rates",
      "C": "Are the signs of sleepiness, and a rested engineer feeling wide awake six hours into a complex troubleshooting task is free of fatigue"
    },
    "ans": "B"
  },
  {
    "id": "Q708",
    "num": 708,
    "q": "Fatigue mitigation — strategic napping:",
    "opts": {
      "A": "Continuous sleep of at least 2 hours is needed before a nap can improve alertness and reaction time, making the practice impractical within standard shift breaks",
      "B": "Short controlled naps of 20 to 30 minutes during breaks can significantly improve alertness and performance during extended shifts, when permitted by company policy",
      "C": "Is regarded as unprofessional conduct in aviation maintenance, and napping on a break can lead to disciplinary action even on a 12-hour shift where company policy permits it"
    },
    "ans": "B"
  },
  {
    "id": "Q709",
    "num": 709,
    "q": "Lack of resources examples:",
    "opts": {
      "A": "Include missing parts, unserviceable tools and incorrect data, with a shortage of time classed as a planning matter outside the resources a task consumes",
      "B": "Include a tool missing from the store, and the approved response is to use the nearest alternative of a suitable size, keeping the task on schedule",
      "C": "Include insufficient spare parts, inadequate tools, outdated technical data, insufficient staffing, poor facilities and lack of time for the task"
    },
    "ans": "C"
  },
  {
    "id": "Q710",
    "num": 710,
    "q": "Resource mitigation — do not accept compromised resources:",
    "opts": {
      "A": "Report resource deficiencies to management, do not attempt tasks without proper resources, and use the MEL/CDL process when appropriate rather than improvising",
      "B": "Report shortfalls in physical tooling and equipment to stores, and treat limits on time, staffing or technical data as normal working conditions to be managed rather than reported",
      "C": "Complete the task with the means available, and treat not finishing it for lack of resources as insubordination and a refusal to work, open to disciplinary action"
    },
    "ans": "A"
  },
  {
    "id": "Q711",
    "num": 711,
    "q": "Pressure types in maintenance:",
    "opts": {
      "A": "Include management pressure (directives, deadlines) and commercial pressure (schedules, targets), with peer expectations and personal standards counting as morale issues rather than pressure",
      "B": "Include time pressure (AOG, schedules), production pressure (commercial targets), peer pressure (team expectations) and self-imposed pressure (personal standards)",
      "C": "Serve as a spur to performance (sharper focus, faster pace) and accuracy (attention to detail), with each increase in pressure bringing a further gain in productivity"
    },
    "ans": "B"
  },
  {
    "id": "Q712",
    "num": 712,
    "q": "Pressure mitigation — communicate concerns:",
    "opts": {
      "A": "Express concerns about time pressure or unrealistic expectations clearly and early, and assertively state when safety is being compromised by schedule demands",
      "B": "Accept the timeline set by management and work to it, and raise resourcing questions through the shift report once the aircraft has departed",
      "C": "Leave schedule concerns for the shift supervisor to raise, and rely on the standing of the role to argue a departure time with operations control"
    },
    "ans": "A"
  },
  {
    "id": "Q713",
    "num": 713,
    "q": "Lack of assertiveness consequences:",
    "opts": {
      "A": "Include not speaking up about safety concerns, not questioning errors made by senior colleagues, not refusing unsafe practices and not insisting on proper procedures",
      "B": "Fall on the individual alone, and an engineer seeing a problem on the aircraft but not speaking up has still completed their own allocated task to the required standard",
      "C": "Show as open argument and friction within the team, and an engineer who will not let a senior colleague's error pass is behaving aggressively towards someone of higher rank"
    },
    "ans": "A"
  },
  {
    "id": "Q714",
    "num": 714,
    "q": "Assertiveness mitigation — use the 'PACE' model:",
    "opts": {
      "A": "Is an escalation framework reserved for managers and supervisors, with technicians who do not hold a supervisory role routing concerns through standard reporting channels",
      "B": "Probe for information, Alert the person to the concern, Challenge if not acknowledged, take Emergency action if necessary, forming a structured approach to raising safety issues",
      "C": "Directs maintenance personnel to accept the consensus opinion of the majority, even when an individual technician's genuine safety concern about the aircraft has not been acknowledged"
    },
    "ans": "B"
  },
  {
    "id": "Q715",
    "num": 715,
    "q": "Stress effects on maintenance performance:",
    "opts": {
      "A": "Are symptoms of pre-existing medical or psychological conditions, and they indicate an underlying illness in the maintenance technician showing them",
      "B": "Include sharper concentration, faster decision-making, better recall and improved work accuracy, and these gains grow steadily stronger as the pressure on a maintenance task rises",
      "C": "Include tunnel vision, impaired decision-making, reduced working memory, increased irritability and tendency to revert to familiar but potentially inappropriate actions"
    },
    "ans": "C"
  },
  {
    "id": "Q716",
    "num": 716,
    "q": "Stress mitigation — workload management:",
    "opts": {
      "A": "Is a scheduling duty of managers and supervisors, and technicians who do not set the shift plan leave prioritising and pacing their work to the shift lead",
      "B": "Involves raising working speed, clearing outstanding tasks sooner and thereby lowering overall stress levels across the shift",
      "C": "Involves prioritising tasks, delegating where possible, breaking complex work into manageable steps and recognising personal stress limits"
    },
    "ans": "C"
  },
  {
    "id": "Q717",
    "num": 717,
    "q": "Lack of awareness in practical terms:",
    "opts": {
      "A": "Means not recognising the implications of actions on other systems, not understanding how work on one component affects adjacent systems, and tunnel vision on the immediate task",
      "B": "Means knowledge not yet gained through classroom instruction and type training, and it disappears once the engineer has completed the formal courses for their licence and aircraft type",
      "C": "Is a fixed limit of individual cognitive ability set early in life, and organisations manage it by screening out applicants whose awareness does not meet the standard at recruitment"
    },
    "ans": "A"
  },
  {
    "id": "Q718",
    "num": 718,
    "q": "Awareness mitigation — big picture thinking:",
    "opts": {
      "A": "Belongs to complex structural modifications and major component replacements, and routine line maintenance inspections are better served by close focus on the task card",
      "B": "Adds unnecessary delay to routine maintenance tasks, and the extra mental processing it requires diverts attention from the immediate work at hand",
      "C": "Step back mentally to consider the broader context, think about how the current task relates to the overall aircraft system and what could go wrong beyond the immediate task"
    },
    "ans": "C"
  },
  {
    "id": "Q719",
    "num": 719,
    "q": "Negative norms examples:",
    "opts": {
      "A": "Improve efficiency and safety in maintenance organisations, as experienced technicians drop procedural steps they judge redundant instead of following the full card",
      "B": "Are longstanding customs, evolved naturally within the team, and a habit that has not led to an incident in years is harmless to aircraft safety and quality",
      "C": "Include not using torque wrenches when required, signing off work not personally witnessed, not wearing required PPE and using personal shortcuts instead of approved procedures"
    },
    "ans": "C"
  },
  {
    "id": "Q720",
    "num": 720,
    "q": "Norms mitigation — be a positive role model:",
    "opts": {
      "A": "Leave the setting of an example to managers and supervisors, whose authority shapes workplace culture, and follow the norms they establish for the technicians on each shift",
      "B": "Splits the team into compliant and non-compliant camps, weakens cohesion and turns colleagues against the engineer trying to set the example on the shift",
      "C": "Demonstrate correct practices consistently, challenge unsafe norms respectfully, report deviations from procedures and support a culture of compliance with approved standards"
    },
    "ans": "C"
  },
  {
    "id": "Q721",
    "num": 721,
    "q": "The 'Dirty Dozen' poster programme:",
    "opts": {
      "A": "Was created by the European Union Aviation Safety Agency within its regulatory framework for human factors training to address the most common European maintenance errors",
      "B": "Was originally developed by Gordon Dupont at Transport Canada to raise awareness of the twelve most common human factors contributing to maintenance errors",
      "C": "Was developed within Boeing Commercial Airplanes as part of its maintenance human factors research programme targeting the most frequent fleet errors"
    },
    "ans": "B"
  },
  {
    "id": "Q722",
    "num": 722,
    "q": "Cross-checking as a risk mitigation method:",
    "opts": {
      "A": "Involves the original technician verifying their own completed work against a personal checklist, catching steps not yet done before sign-off",
      "B": "Applies as a second-person check to critical engine maintenance tasks, with airframe work signed off by the technician who performed it",
      "C": "Involves independent verification of critical actions by a second qualified person who was not involved in the original work"
    },
    "ans": "C"
  },
  {
    "id": "Q723",
    "num": 723,
    "q": "Safety nets in error mitigation:",
    "opts": {
      "A": "Are physical barriers and engineered safeguards including guards, locks and interlocks, built into the aircraft design in place of procedures and inspections",
      "B": "Are successive layers of defence, each removing the risk left by the one before, and together they guarantee zero maintenance errors when properly implemented",
      "C": "Are multiple layers of defence including procedures, inspections, checks, tests and organisational controls that catch errors before they cause harm"
    },
    "ans": "C"
  },
  {
    "id": "Q724",
    "num": 724,
    "q": "Root cause analysis in maintenance:",
    "opts": {
      "A": "Goes beyond the immediate cause to identify underlying systemic factors such as training deficiencies, procedure gaps, design issues or organisational pressures",
      "B": "Establishes the immediate technical cause, such as a missed step or an incorrectly fitted part, closing the investigation once this immediate cause has been identified",
      "C": "Ends with retraining or disciplinary action for the individual concerned, treating the person who made the error as the part of the system to change"
    },
    "ans": "A"
  },
  {
    "id": "Q725",
    "num": 725,
    "q": "The role of training in Dirty Dozen mitigation:",
    "opts": {
      "A": "Initial and recurrent human factors training raises awareness, provides mitigation techniques and reinforces the importance of personal responsibility for error prevention",
      "B": "Serves to meet licensing and approval requirements, with engineers memorising the Dirty Dozen headings for the examination rather than changing how they work",
      "C": "Is covered by one classroom session in initial licence training, giving engineers the awareness and erroravoidance skills they need to carry through the rest of their careers"
    },
    "ans": "A"
  },
  {
    "id": "Q726",
    "num": 726,
    "q": "Documentation as error prevention:",
    "opts": {
      "A": "Is a commercial record of parts, labour hours and component serial numbers kept for warranty claims, invoicing and contracts, and it sits apart from the safety management system",
      "B": "Accurate, complete and timely recording of work performed, findings and component status creates a permanent record that supports handovers, audits and error investigation",
      "C": "Is an administrative burden, diverting technicians from productive hands-on work, as the repair itself makes the aircraft safe and the paperwork is a formality"
    },
    "ans": "B"
  }
];
