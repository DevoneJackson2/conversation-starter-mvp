export const LESSONS = [
    {
        id: 1,
        title: "Ordering at a Restaurant",

        //the program's lines
        lines: [
            "Hello! Welcome to our Restaurant. What can I get for you today?",
            "Sure thing! That will be coming right up.",
            "(Time passes while the food is prepared)",
            "Here is your food",
            "How was your meal?",
            "I'm glad to hear that! Would you like your check?",
            "Here is your check. Have a nice day!"
        ],

        //a list of keywords that the scorer will check for when the user answers
        keywords: [
            ["I", "would", "like", "please"],
            ["It", "was", "good", "enjoyed"],

        ],

        //1 indicates it's the user's turn to speak
        //2 indicates it's the program's turn
        order: [
            2,
            1,
            2,
            2,
            2,
            1,
            2,
            1,
            2,
            1,
            2
        ]
    }
]