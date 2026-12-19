
/* ============================= */
/* FLIP CARDS                    */
/* ============================= */

// Function that allows users to flip an innovation card
function flipCard(card) {

    // Toggle the "flipped" CSS class
    // If the card is not flipped, it becomes flipped
    // If it is already flipped, it returns to its original position
    card.classList.toggle("flipped");
}


/* ============================= */
/* INNOVATION QUIZ                */
/* ============================= */

// Store all 10 quiz questions inside an array
const questions = [

    {
        // The question that will be displayed
        question: "1. How does the internet travel across oceans?",

        // Four possible answers for the question
        answers: [
            "Through underwater fibre-optic cables",
            "Through underwater tunnels",
            "Through satellites only",
            "Through radio towers"
        ],

        // The index of the correct answer (starting from 0)
        correct: 0
    },

    {
        question: "2. What do solar panels use to generate electricity?",
        answers: [
            "Wind",
            "Sunlight",
            "Petrol",
            "Coal"
        ],
        correct: 1
    },

    {
        question: "3. What is artificial intelligence?",
        answers: [
            "A type of battery",
            "A computer screen",
            "Technology that can perform tasks requiring human-like intelligence",
            "A type of engine"
        ],
        correct: 2
    },

    {
        question: "4. What is the main purpose of recycling?",
        answers: [
            "To create more rubbish",
            "To waste resources",
            "To increase pollution",
            "To reuse materials and reduce waste"
        ],
        correct: 3
    },

    {
        question: "5. Which technology uses wind to generate electricity?",
        answers: [
            "Wind turbines",
            "Solar panels",
            "Electric cars",
            "Water filters"
        ],
        correct: 0
    },

    {
        question: "6. What does a robot help factories do?",
        answers: [
            "Create more pollution",
            "Perform tasks with speed and precision",
            "Use more raw materials",
            "Stop all production"
        ],
        correct: 1
    },

    {
        question: "7. What is a smart home?",
        answers: [
            "A house made entirely of glass",
            "A house without electricity",
            "A home that uses connected technology to automate tasks",
            "A house built underground"
        ],
        correct: 2
    },

    {
        question: "8. Which vehicle produces no exhaust emissions while driving?",
        answers: [
            "Diesel truck",
            "Petrol car",
            "Motorcycle",
            "Battery-electric car"
        ],
        correct: 3
    },

    {
        question: "9. What is 3D printing used for?",
        answers: [
            "Creating physical objects layer by layer",
            "Generating sunlight",
            "Producing wind",
            "Cleaning oceans"
        ],
        correct: 0
    },

    {
        question: "10. Why are energy-efficient machines useful?",
        answers: [
            "They use more electricity",
            "They reduce energy consumption",
            "They create more waste",
            "They require more fuel"
        ],
        correct: 1
    }

];


/* ============================= */
/* QUIZ VARIABLES                 */
/* ============================= */

// Stores the position of the current question in the array
// Starts at 0 because JavaScript uses zero-based indexing
let currentQuestion = 0;

// Keeps track of the number of correctly answered questions
// Starts at 0 because the user has not answered anything yet
let score = 0;

// Tracks whether the user has answered the current question
// false = not answered
// true = already answered
let answered = false;


/* ============================= */
/* START THE QUIZ                 */
/* ============================= */

// Function that starts or restarts the innovation quiz
function startQuiz() {

    // Make the quiz section visible on the webpage
    document.getElementById("quiz").style.display = "block";

    // Reset the question counter to the first question
    currentQuestion = 0;

    // Reset the user's score to 0
    score = 0;

    // Display the first question and its answer buttons
    showQuestion();

    // Automatically scroll the webpage down to the quiz section
    // "smooth" makes the scrolling animation gradual
    document.getElementById("quiz").scrollIntoView({
        behavior: "smooth"
    });

}




/* ============================= */
/* DISPLAY THE QUIZ QUESTION     */
/* ============================= */

function showQuestion() {

    // Reset the answer status for the new question
    answered = false;

    // Get the current question from the questions array
    const question = questions[currentQuestion];

    // Display the current question on the webpage
    document.getElementById("question").textContent =
        question.question;

    // Find the HTML container where the answer buttons will appear
    const answerButtons =
        document.getElementById("answer-buttons");

    // Remove the previous question's answer buttons
    answerButtons.innerHTML = "";

    // Clear the feedback message from the previous question
    document.getElementById("quiz-feedback").textContent = "";

    // Hide the Next button until the user answers
    document.getElementById("next-button").style.display = "none";

    // Go through each answer in the current question
    // answer = the answer text
    // index = the answer's position in the array (starting from 0)
    question.answers.forEach((answer, index) => {

        // Create a new HTML button for each answer
        const button = document.createElement("button");

        // Display the answer text inside the button
        button.textContent = answer;

        // Add a CSS class so the button can be styled
        button.classList.add("answer-button");

        // When the user clicks the button, check their selected answer
        // Pass the answer's index and the button itself to selectAnswer()
        button.onclick = function() {
            selectAnswer(index, button);
        };

        // Add the newly created button to the webpage
        answerButtons.appendChild(button);

    });

}


/* ============================= */
/* CHECK THE SELECTED ANSWER     */
/* ============================= */

function selectAnswer(selected, selectedButton) {

    // Check whether the user has already answered this question
    if (answered) {

        // Stop the function to prevent multiple answers
        return;
    }

    // Mark the question as answered
    answered = true;

    // Retrieve the index of the correct answer from the questions array
    const correctAnswer = questions[currentQuestion].correct;

    // Find all answer buttons currently displayed on the webpage
    const buttons = document.querySelectorAll(".answer-button");

    // Go through every answer button
    buttons.forEach((button, index) => {

        // Disable all buttons so the user cannot select another answer
        button.disabled = true;

        // Check whether this button represents the correct answer
        if (index === correctAnswer) {

            // Add the "correct" CSS class to highlight the correct answer
            button.classList.add("correct");
        }

    });

    // Compare the user's selected answer with the correct answer
    if (selected === correctAnswer) {

        // Increase the user's score by 1 for a correct answer
        score++;

        // Display a positive feedback message
        document.getElementById("quiz-feedback").textContent =
            "Correct! Well done!";

    } else {

        // Highlight the button selected by the user as incorrect
        selectedButton.classList.add("wrong");

        // Inform the user that their answer was incorrect
        // The correct answer is already highlighted above
        document.getElementById("quiz-feedback").textContent =
            "Not quite! The correct answer is highlighted.";

    }

    // Display the Next button so the user can continue the quiz
    document.getElementById("next-button").style.display = "inline-block";

}




/* ============================= */
/* MOVE TO THE NEXT QUESTION      */
/* ============================= */

// Function that moves the quiz to the next question
function nextQuestion() {

    // Increase the current question number by 1
    currentQuestion++;

    // Check whether there are still questions remaining
    // questions.length tells us the total number of questions
    if (currentQuestion < questions.length) {

        // If there are more questions, display the next one
        showQuestion();

    } else {

        // If all questions have been answered, display the final results
        showResults();

    }

}


/* ============================= */
/* DISPLAY FINAL SCORE           */
/* ============================= */

// Function that displays the user's final quiz results
function showResults() {

    // Change the question heading to show that the quiz is completed
    document.getElementById("question").textContent =
        "Quiz Completed!";

    // Remove all answer buttons from the webpage
    document.getElementById("answer-buttons").innerHTML = "";

    // Display the user's final score out of 10
    // Combines the score variable with the text
    document.getElementById("quiz-feedback").textContent =
        "You scored " + score + " out of 10!";

    // Change the Next button's text to "Try Again"
    document.getElementById("next-button").textContent =
        "Try Again";

    // Make the button visible so the user can restart the quiz
    document.getElementById("next-button").style.display =
        "inline-block";

    // Set up what happens when the user clicks "Try Again"
    document.getElementById("next-button").onclick = function() {

        // Change the button's text back to "Next Question →"
        document.getElementById("next-button").textContent =
            "Next Question →";

        // Restore the button's original function
        // Clicking it will now move to the next question
        document.getElementById("next-button").onclick =
            nextQuestion;

        // Restart the quiz from the first question
        // Also resets the user's score to 0
        startQuiz();

    };

}



/* ============================= */
/* DID YOU KNOW FACTS */
/* ============================= */

const facts = [

    {
        icon: "🌊",
        title: "The Internet Travels Under the Ocean!",
        text: "Submarine fibre-optic cables connect countries and continents, carrying enormous amounts of data across the world!"
    },

    {
        icon: "☀️",
        title: "Solar Power Is Powerful!",
        text: "Solar panels convert sunlight into electricity, helping industries reduce their reliance on fossil fuels."
    },

    {
        icon: "🌬️",
        title: "Wind Energy Creates Electricity!",
        text: "Wind turbines turn the movement of air into electricity without burning fuel during operation."
    },

    {
        icon: "🤖",
        title: "Robots Help Build Products!",
        text: "Industrial robots can perform repetitive tasks accurately, helping factories improve productivity and reduce material waste."
    },

    {
        icon: "♻️",
        title: "Recycling Saves Resources!",
        text: "Recycling metals can reduce the need to extract and process new raw materials, saving energy and resources."
    },

    {
        icon: "🚗",
        title: "Electric Cars Are Different!",
        text: "Battery-electric cars do not produce exhaust emissions while driving, unlike traditional petrol and diesel cars."
    },

    {
        icon: "🏭",
        title: "Factories Can Become Greener!",
        text: "Factories can install energy-efficient lighting and machinery to reduce electricity use and operating costs."
    },

    {
        icon: "💡",
        title: "LED Lights Save Energy!",
        text: "LED lights generally use much less electricity than traditional incandescent bulbs while producing similar amounts of light."
    },

    {
        icon: "🌳",
        title: "Green Buildings Help the Planet!",
        text: "Green buildings can use natural lighting, better insulation and efficient cooling systems to reduce energy consumption."
    },

    {
        icon: "💧",
        title: "Water Can Be Reused!",
        text: "Some factories treat and reuse wastewater for suitable industrial processes, helping reduce freshwater demand."
    }

];



/* ============================= */
/* DISPLAY THE THREE FACTS       */
/* ============================= */

// Stores the position of the first fact currently being displayed
// Starts at 0, which represents the first fact in the array
let factIndex = 0;


// Function that displays three fact cards on the webpage
function displayFacts() {

    // Find the HTML container where the fact cards will appear
    const container =
        document.getElementById("facts-container");


    // Stop if this page does not have the facts section
    // This prevents JavaScript errors on other pages
    if (!container) {

        // Exit the function if the container cannot be found
        return;
    }

    // Clear the previous three fact cards before displaying new ones
    container.innerHTML = "";

    // Keep the rest of your existing code here


    // Repeat the code three times to display three fact cards
    for (let i = 0; i < 3; i++) {

        // Get the current fact from the facts array
        // factIndex determines the starting fact
        // + i moves to the next fact
        // % facts.length allows the slider to loop back to the beginning
        const fact = facts[(factIndex + i) % facts.length];

        // Create a new HTML div element for the fact card
        const card = document.createElement("div");

        // Add a CSS class to style the fact card
        card.classList.add("fact-card");

        // Add the fact's icon, title and description inside the card
        // Template literals (`) allow us to insert variables using ${}
        card.innerHTML = `
            <div class="fact-icon">${fact.icon}</div>
            <h3>${fact.title}</h3>
            <p>${fact.text}</p>
        `;

        // Add the completed fact card to the facts container
        container.appendChild(card);

    }

}


/* ============================= */
/* MOVE THE CONVEYOR BELT        */
/* ============================= */

// Function that moves the fact slider forwards or backwards
function moveFacts(direction) {

    // Update the starting fact position
    // direction = 1 moves forward
    // direction = -1 moves backwards
    // % facts.length makes the slider loop continuously
    factIndex = (factIndex + direction + facts.length)
                % facts.length;

    // Refresh the three displayed fact cards
    displayFacts();

}


/* ============================= */
/* LOAD FACTS WHEN PAGE OPENS    */
/* ============================= */

// Automatically display the first three facts when the page loads
displayFacts();




/* ================================= */
/* INFRASTRUCTURE MINI QUIZ          */
/* ================================= */

// Find all HTML elements containing an infrastructure quiz question
const infraQuestions = document.querySelectorAll(".infra-question");

// Stores the number of correctly answered questions
// Starts at 0
let infraScore = 0;

// Tracks how many questions the user has answered
// Starts at 0
let infraAnswered = 0;


/* ================================= */
/* CHECK THE SELECTED ANSWER         */
/* ================================= */

// Go through every question in the infrastructure quiz
infraQuestions.forEach(question => {

    // Find all answer buttons belonging to the current question
    const buttons = question.querySelectorAll(".infra-answer");

    // Go through each answer button
    buttons.forEach(button => {

        // Listen for a click on each answer button
        button.addEventListener("click", function() {

            // Prevent the user from answering the same question twice
            // dataset.answered stores whether the question has been answered
            if (question.dataset.answered === "true") {

                // Stop the function if the question was already answered
                return;
            }

            // Mark the current question as answered
            question.dataset.answered = "true";

            // Increase the number of questions answered by 1
            infraAnswered++;

            // Find the feedback area for the current question
            const feedback =
                question.querySelector(".infra-feedback");

            // Check whether the clicked button contains data-correct="true"
            // "this" refers to the button that the user clicked
            const isCorrect = this.dataset.correct === "true";

            // Check whether the selected answer is correct
            if (isCorrect) {

                // Increase the user's score by 1
                infraScore++;

                // Add the "correct" CSS class to highlight the selected answer
                this.classList.add("correct");

                // Display a positive feedback message
                feedback.textContent = "Correct! Great job!";

            } else {

                // Add the "wrong" CSS class to highlight the incorrect answer
                this.classList.add("wrong");

                // Inform the user that their answer was incorrect
                // The correct answer will also be highlighted below
                feedback.textContent =
                    "Not quite! The correct answer is highlighted.";

            }

            // Highlight the correct answer and disable all answer buttons
            buttons.forEach(answer => {

                // Prevent the user from clicking any more answers
                answer.disabled = true;

                // Check which answer is marked as correct in the HTML
                if (answer.dataset.correct === "true") {

                    // Add the "correct" CSS class to the correct answer
                    answer.classList.add("correct");
                }

            });


            /* ================================= */
            /* UPDATE THE QUIZ SCORE            */
            /* ================================= */

            // Update the progress and score displayed on the webpage
            // infraAnswered = number of questions answered
            // infraScore = number of correct answers
            document.getElementById("infra-score").textContent =
                "Your progress: " + infraAnswered +
                "/5 questions answered | Score: " +
                infraScore + "/5";


            /* ================================= */
            /* DISPLAY THE FINAL RESULT          */
            /* ================================= */

            // Check whether all 5 questions have been answered
            if (infraAnswered === 5) {

                // Replace the progress message with the final quiz result
                document.getElementById("infra-score").textContent =
                    "Quiz completed! You scored " +
                    infraScore + " out of 5!";

            }

        });

    });

});


/* ================================= */
/* INTERACTIVE CITY */
/* ================================= */


/* Information about each infrastructure */

const infraInformation = {

    "Houses": {
        title: "🏠 Houses – A Place to Call Home",
        text: "Houses provide people with safe places to live, rest and raise families. Well-planned housing gives communities access to essential services and helps create comfortable neighbourhoods."
    },

    "Buildings": {
        title: "🏢 Buildings – Spaces for Growth",
        text: "Buildings provide spaces for schools, hospitals, offices and businesses. They support education, healthcare, employment and economic development within a city."
    },

    "Roads": {
        title: "🛣️ Roads – Connecting Communities",
        text: "Roads allow people and goods to travel between different locations. Good road networks make transportation more efficient and help businesses deliver products."
    },

    "Power Plants": {
        title: "⚡ Power Plants – Keeping the City Running",
        text: "Power plants generate electricity for homes, hospitals, factories and other essential services. Renewable energy sources such as solar and wind can help reduce pollution and reliance on fossil fuels."
    },

    "Ports": {
        title: "🚢 Ports – Connecting the World",
        text: "Ports allow ships to transport goods and passengers between countries. They support international trade, create employment and help businesses access global markets."
    },

    "Airports": {
        title: "✈️ Airports – Bringing the World Closer",
        text: "Airports connect cities and countries through air travel. They support tourism, international business and the transportation of important goods."
    }

};



/* ================================= */
/* SELECT AN INFRASTRUCTURE          */
/* ================================= */

// Find all clickable infrastructure elements in the city illustration
const cityItems = document.querySelectorAll(".city-item");

// Go through each infrastructure element
cityItems.forEach(item => {

    // Listen for a click on each infrastructure element
    item.addEventListener("click", function() {

        // Remove the "selected" CSS class from all city elements
        // This ensures that only one infrastructure is highlighted at a time
        cityItems.forEach(cityItem => {

            cityItem.classList.remove("selected");

        });

        // Highlight the infrastructure element that the user clicked
        // "this" refers to the specific element that was clicked
        this.classList.add("selected");


        /* ================================= */
        /* GET THE SELECTED INFRASTRUCTURE   */
        /* ================================= */

        // Retrieve the name of the selected infrastructure from its HTML data attribute
        // For example, data-name="airport" gives us the value "airport"
        const name = this.dataset.name;

        // Find the information belonging to the selected infrastructure
        // Uses the name to access the matching entry in the infraInformation object
        const information = infraInformation[name];


        /* ================================= */
        /* DISPLAY INFRASTRUCTURE INFORMATION */
        /* ================================= */

        // Update the information panel's heading with the selected infrastructure's title
        document.getElementById("city-info-title").textContent =
            information.title;

        // Update the information panel's paragraph with its description
        document.getElementById("city-info-text").textContent =
            information.text;

    });

});




/* ================================= */
/* BE APART - FUTURE TIMELINE */
/* ================================= */
const timelineYears = [
    {
        year: "2026",
        title: "2026 - The Starting Point",
        image: "images/future-2026.jpg",
        description: "Factories increasingly adopt solar energy and efficient machinery. This helps reduce energy waste, lower emissions and make industrial production more sustainable."
    },

    {
        year: "2030",
        title: "2030 - A Greener World",
        image: "images/future-2030.jpg",
        description: "Cleaner public transport and renewable-powered buildings help reduce pollution. Cities become more environmentally friendly and easier to travel around."
    },

    {
        year: "2035",
        title: "2035 - Smarter Industries",
        image: "images/future-2035.jpg",
        description: "Robots and intelligent systems help factories produce goods more accurately. This improves productivity while reducing mistakes and unnecessary material waste."
    },

    {
        year: "2040",
        title: "2040 - Connected Infrastructure",
        image: "images/future-2040.jpg",
        description: "Connected transport and energy networks help cities manage resources more efficiently. Communities benefit from smoother transportation and more reliable services."
    },

    {
        year: "2045",
        title: "2045 - A New Era of Innovation",
        image: "images/future-2045.jpg",
        description: "Innovative construction materials and improved energy storage make buildings more sustainable. This helps communities reduce their environmental impact."
    },

    {
        year: "2050",
        title: "2050 - The World We Imagine",
        image: "images/future-2050.jpg",
        description: "Clean energy, smart infrastructure and sustainable industries work together. Communities enjoy cleaner surroundings, efficient services and more opportunities for future generations."
    }
];




// =================================
// FIND THE TIMELINE ELEMENTS
// =================================

// Find all the clickable year elements on the timeline
const timelineItems = document.querySelectorAll(".timeline-item");

// Find the heading that displays the selected year
const timelineHeading = document.getElementById("timeline-year");

// Find the image container that displays the timeline illustration
const timelineImage = document.querySelector(".timeline-image");

// Find the paragraph that displays the year description
const timelineDescription = document.getElementById("timeline-description");

// Find the Previous Year and Next Year buttons
const previousButton = document.getElementById("previous-year");
const nextButton = document.getElementById("next-year");

// Find the reflection section on the Be Apart page
const reflectionSection = document.getElementById("reflection-section");


// =================================
// CHECK IF THE TIMELINE EXISTS
// =================================

// Only run this code on the Be Apart page
// Check that all the required timeline elements exist
if (
    timelineItems.length > 0 &&
    timelineHeading &&
    timelineImage &&
    timelineDescription &&
    previousButton &&
    nextButton
) {

    // Stores the position of the currently selected year
    // Starts at 0, representing the first year (2026)
    let selectedYear = 0;


    // =================================
    // DISPLAY THE SELECTED YEAR
    // =================================

    // Function that updates the timeline when a year is selected
    function displayTimelineYear(index) {

        // Update the selected year using the given index
        selectedYear = index;

        // Retrieve the information for the selected year
        // Gets the matching information from the timelineYears array
        const yearData = timelineYears[selectedYear];

        // Find the main timeline content container
        const timelineContent = document.querySelector(".timeline-content");

        // Add a CSS class to start the transition effect
        // This allows the content to animate when changing years
        timelineContent.classList.add("changing");

        // Wait 200 milliseconds before updating the timeline content
        setTimeout(() => {

            // Update the heading to display the selected year's title
            timelineHeading.textContent = yearData.title;

            // Update the illustration symbol or image
            // Template literals allow us to insert the image path and year dynamically
            timelineImage.innerHTML = `
    <img src="${yearData.image}" alt="Future development in ${yearData.year}">
`;

            // Add the "final-image" CSS class only when the selected year is 2050
            // This allows the final timeline image to have different styling
            timelineImage.classList.toggle(
                "final-image",
                yearData.year === "2050"
            );

            // Update the description to explain what happens in the selected year
            timelineDescription.textContent = yearData.description;


            // =================================
            // SHOW OR HIDE THE REFLECTION
            // =================================

            // Check whether the reflection section exists
            if (reflectionSection) {

                // Display the reflection section only when the year is 2050
                // For all other years, keep it hidden
                reflectionSection.style.display =
                    yearData.year === "2050" ? "block" : "none";
            }


            // =================================
            // UPDATE THE SELECTED TIMELINE DOT
            // =================================

            // Go through every year on the timeline
            timelineItems.forEach((item, i) => {

                // Add the "active" CSS class to the selected year
                // Remove it from all other years
                item.classList.toggle("active", i === selectedYear);

            });


            // =================================
            // UPDATE BUTTON STATES
            // =================================

            // Disable the Previous button when the first year is selected
            previousButton.disabled = selectedYear === 0;

            // Disable the Next button when the final year is selected
            nextButton.disabled = selectedYear === timelineYears.length - 1;


            // =================================
            // CHANGE THE FINAL BUTTON TEXT
            // =================================

            // Check whether the final year has been selected
            if (selectedYear === timelineYears.length - 1) {

                // Change the button text when the visitor reaches the final year
                nextButton.textContent = "Final Year";

            } else {

                // Display the normal Next Year button text
                nextButton.textContent = "Next Year →";

            }

            // Remove the "changing" CSS class after the content has updated
            // This allows the transition effect to finish
            timelineContent.classList.remove("changing");

        }, 200);

    }


    // =================================
    // ALLOW VISITORS TO CLICK A YEAR
    // =================================

    // Go through every clickable year on the timeline
    timelineItems.forEach((item, index) => {

        // Listen for clicks on each timeline year
        item.addEventListener("click", function() {

            // Display the year that the visitor clicked
            // index represents the selected year's position in the array
            displayTimelineYear(index);

        });

    });


    // =================================
    // PREVIOUS YEAR BUTTON
    // =================================

    // Listen for clicks on the Previous Year button
    previousButton.addEventListener("click", function() {

        // Check that the visitor is not already at the first year
        if (selectedYear > 0) {

            // Move one position backwards in the timeline
            displayTimelineYear(selectedYear - 1);

        }

    });


    // =================================
    // NEXT YEAR BUTTON
    // =================================

    // Listen for clicks on the Next Year button
    nextButton.addEventListener("click", function() {

        // Check that the visitor has not reached the final year
        if (selectedYear < timelineYears.length - 1) {

            // Move one position forwards in the timeline
            displayTimelineYear(selectedYear + 1);

        }

    });


    // =================================
    // INITIALISE THE TIMELINE
    // =================================

    // Automatically display the first year (2026) when the page opens
    displayTimelineYear(0);

}




/* ================================= */
/* BE APART - INNOVATOR PERSONALITY QUIZ */
/* ================================= */

const innovatorQuestions = [

    {
        question: "Which activity would you enjoy most?",
        answers: [
            { text: "Creating eco-friendly solutions", type: "green", icon: "🌱" },
            { text: "Designing and building something", type: "engineer", icon: "⚙️" },
            { text: "Exploring new technologies", type: "technology", icon: "💡" },
            { text: "Improving how systems work", type: "systems", icon: "🧠" }
        ]
    },

    {
        question: "What problem would you most like to solve?",
        answers: [
            { text: "Reducing pollution and waste", type: "green", icon: "🌍" },
            { text: "Building stronger infrastructure", type: "engineer", icon: "🏗️" },
            { text: "Creating a new technological invention", type: "technology", icon: "🚀" },
            { text: "Making everyday processes more efficient", type: "systems", icon: "🔧" }
        ]
    },

    {
        question: "Which future development excites you most?",
        answers: [
            { text: "Cities powered by clean energy", type: "green", icon: "☀️" },
            { text: "Advanced bridges and buildings", type: "engineer", icon: "🌉" },
            { text: "Robots and artificial intelligence", type: "technology", icon: "🤖" },
            { text: "Smart cities where everything connects", type: "systems", icon: "🏙️" }
        ]
    },

    {
        question: "What would you bring to a team project?",
        answers: [
            { text: "Ideas that protect the environment", type: "green", icon: "🌿" },
            { text: "Practical designs and solutions", type: "engineer", icon: "📐" },
            { text: "Creative and experimental ideas", type: "technology", icon: "🔬" },
            { text: "Organisation and planning", type: "systems", icon: "📊" }
        ]
    },

    {
        question: "Which invention would you most like to create?",
        answers: [
            { text: "A machine that produces clean energy", type: "green", icon: "🌞" },
            { text: "A self-building construction machine", type: "engineer", icon: "🏗️" },
            { text: "A revolutionary digital device", type: "technology", icon: "📱" },
            { text: "A system that connects entire cities", type: "systems", icon: "🌐" }
        ]
    },

    {
        question: "What inspires you when thinking about the future?",
        answers: [
            { text: "A healthier planet for everyone", type: "green", icon: "🌎" },
            { text: "Amazing structures and engineering", type: "engineer", icon: "🏢" },
            { text: "Discoveries that change the world", type: "technology", icon: "✨" },
            { text: "A world that works more smoothly", type: "systems", icon: "⚡" }
        ]
    },

    {
        question: "Which challenge sounds most interesting?",
        answers: [
            { text: "Finding ways to reuse resources", type: "green", icon: "♻️" },
            { text: "Designing a solution to a structural problem", type: "engineer", icon: "🔩" },
            { text: "Experimenting with a new invention", type: "technology", icon: "🧪" },
            { text: "Connecting different technologies together", type: "systems", icon: "🔗" }
        ]
    },

    {
        question: "Which subject would you most enjoy exploring?",
        answers: [
            { text: "Environmental science", type: "green", icon: "🌱" },
            { text: "Engineering and architecture", type: "engineer", icon: "📏" },
            { text: "Computer science and robotics", type: "technology", icon: "💻" },
            { text: "Technology and systems design", type: "systems", icon: "🧩" }
        ]
    },

    {
        question: "What would make you feel most accomplished?",
        answers: [
            { text: "Making industries more sustainable", type: "green", icon: "🌳" },
            { text: "Building something that helps communities", type: "engineer", icon: "🏘️" },
            { text: "Inventing something never seen before", type: "technology", icon: "💡" },
            { text: "Making a complicated system work better", type: "systems", icon: "⚙️" }
        ]
    },

    {
        question: "If you could shape the world of 2050, what would you focus on?",
        answers: [
            { text: "A cleaner and greener planet", type: "green", icon: "🌿" },
            { text: "Stronger and smarter infrastructure", type: "engineer", icon: "🌉" },
            { text: "Groundbreaking inventions and technology", type: "technology", icon: "🚀" },
            { text: "Connected and efficient communities", type: "systems", icon: "🌐" }
        ]
    }

];




/* ================================= */
/* INNOVATOR QUIZ - QUESTION DISPLAY */
/* ================================= */

// Find the main HTML container for the innovator quiz
const quizContainer = document.getElementById("innovator-quiz-container");

// Stores the position of the current question
// Starts at 0, representing the first question
let innovatorCurrentQuestion = 0;

// Stores the personality type selected by the user
// null means that the user has not selected an answer yet
let innovatorSelectedAnswer = null;


// =================================
// INNOVATOR PERSONALITY SCORES
// =================================

// Stores the points for each of the four innovator personality types
// All scores start at 0
let innovatorScores = {
    green: 0,
    engineer: 0,
    technology: 0,
    systems: 0
};


// =================================
// CHECK IF THE QUIZ EXISTS
// =================================

// Only run this code if the innovator quiz container exists
// Prevents errors on other pages that do not contain this quiz
if (quizContainer) {


    // =================================
    // FIND THE HTML ELEMENTS
    // =================================

    // Find the heading where the current question will appear
    const questionHeading = document.getElementById("innovator-question");

    // Find the container where the answer buttons will appear
    const answersContainer = document.getElementById("innovator-answers");

    // Find the button used to move to the next question
    const nextButton = document.getElementById("innovator-next");

    // Find the element that displays the current question number
    const questionNumber = document.getElementById("quiz-question-number");

    // Find the element that displays the progress percentage
    const progressPercentage = document.getElementById("quiz-progress-percentage");

    // Find the visual progress bar that fills as the user progresses
    const progressFill = document.getElementById("quiz-progress-fill");


    // =================================
    // DISPLAY A QUESTION
    // =================================

    // Function that displays the current question and its answers
    function displayInnovatorQuestion() {

        // Retrieve the information for the current question
        // Uses innovatorCurrentQuestion to access the correct position in the array
        const questionData = innovatorQuestions[innovatorCurrentQuestion];

        // Reset the selected answer whenever a new question appears
        innovatorSelectedAnswer = null;

        // Display the current question's text
        questionHeading.textContent = questionData.question;


        // =================================
        // UPDATE QUESTION NUMBER
        // =================================

        // Display the current question number and total number of questions
        // +1 is used because array positions start at 0
        questionNumber.textContent =
            `Question ${innovatorCurrentQuestion + 1} of ${innovatorQuestions.length}`;


        // =================================
        // UPDATE QUIZ PROGRESS
        // =================================

        // Calculate the percentage of quiz progress completed
        // Divide the current question number by the total number of questions
        const progress = ((innovatorCurrentQuestion + 1) / innovatorQuestions.length) * 100;

        // Display the progress percentage as text
        progressPercentage.textContent = `${progress}%`;

        // Update the width of the progress bar
        // This visually shows how far the user has progressed
        progressFill.style.width = `${progress}%`;


        // =================================
        // CREATE THE ANSWER BUTTONS
        // =================================

        // Remove the previous question's answer buttons
        answersContainer.innerHTML = "";

        // Go through all the possible answers for the current question
        questionData.answers.forEach(answer => {

            // Create a new HTML button for each answer
            const answerButton = document.createElement("button");

            // Assign the CSS class used to style the answer button
            answerButton.className = "quiz-answer";

            // Insert the answer's icon and text into the button
            // Template literals allow variables to be inserted using ${}
            answerButton.innerHTML = `
                <span class="answer-icon">${answer.icon}</span>
                <span>${answer.text}</span>
            `;


            // =================================
            // HANDLE ANSWER SELECTION
            // =================================

            // Listen for clicks on the answer button
            answerButton.addEventListener("click", function() {

                // Remove the "selected" CSS class from all answer buttons
                // This ensures that only one answer is highlighted at a time
                document.querySelectorAll(".quiz-answer").forEach(button => {

                    button.classList.remove("selected");

                });

                // Highlight the answer button that the user clicked
                answerButton.classList.add("selected");

                // Store the personality type associated with the selected answer
                innovatorSelectedAnswer = answer.type;

                // Enable the Next button after an answer has been selected
                nextButton.disabled = false;

            });

            // Add the completed answer button to the webpage
            answersContainer.appendChild(answerButton);

        });


        // =================================
        // RESET THE NEXT BUTTON
        // =================================

        // Disable the Next button until the user selects an answer
        nextButton.disabled = true;

        // Check whether the current question is the final question
        if (innovatorCurrentQuestion === innovatorQuestions.length - 1) {

            // Change the button text to allow the user to view their personality result
            nextButton.textContent = "See My Result →";

        } else {

            // Display the normal Next Question button text
            nextButton.textContent = "Next Question →";

        }

    }


    // =================================
    // NEXT BUTTON
    // =================================

    // Listen for clicks on the Next Question button
    nextButton.addEventListener("click", function() {

        // Check whether the user has selected an answer
        if (innovatorSelectedAnswer === null) {

            // Stop the function if no answer has been selected
            return;
        }

        // Add one point to the personality type selected by the user
        // Uses the selected answer's type to update the correct score
        innovatorScores[innovatorSelectedAnswer]++;


        // =================================
        // MOVE TO THE NEXT QUESTION
        // =================================

        // Check whether there are more questions remaining
        if (innovatorCurrentQuestion < innovatorQuestions.length - 1) {

            // Increase the question counter by 1
            innovatorCurrentQuestion++;

            // Display the next question and its answers
            displayInnovatorQuestion();

        } else {

            // If all questions have been answered, display the personality results
            displayInnovatorResults();

        }

    });


    // =================================
    // START THE QUIZ
    // =================================

    // Automatically display the first question when the quiz loads
    displayInnovatorQuestion();

}



/* ================================= */
/* INNOVATOR QUIZ - PERSONALITY RESULTS */
/* ================================= */

const innovatorProfiles = {

    green: {
        title: "The Green Innovator",
        image: "images/green-innovator.jpg",
        description: "You care about creating a healthier planet. You look for ways to make industries more sustainable and protect the environment.",
        strengths: "Environmental awareness, sustainable thinking and resourcefulness.",
        future: "You could help create cleaner industries, expand renewable energy and develop solutions that reduce waste."
    },

    engineer: {
        title: "The Future Engineer",
        image: "images/future-engineer.jpg",
        description: "You enjoy designing, building and improving the world around you. You approach challenges with creativity and practical thinking.",
        strengths: "Creativity, practical thinking and problem-solving.",
        future: "You could help design stronger infrastructure, smarter buildings and innovative machines that improve everyday life."
    },

    technology: {
        title: "The Technology Pioneer",
        image: "images/technology-pioneer.jpg",
        description: "You are curious about what technology could achieve. You enjoy exploring new possibilities and imagining inventions that could change the world.",
        strengths: "Curiosity, imagination and technological exploration.",
        future: "You could introduce groundbreaking technologies, develop useful inventions and help industries embrace new discoveries."
    },

    systems: {
        title: "The Smart Systems Thinker",
        image: "images/smart-systems-thinker.jpg",
        description: "You enjoy connecting ideas and finding better ways for things to work together. You think about the bigger picture.",
        strengths: "Strategic thinking, organisation and efficiency.",
        future: "You could help create connected cities, improve transportation networks and make industries operate more efficiently."
    }

};



/* ================================= */
/* INNOVATOR QUIZ - RESULTS DISPLAY */
/* ================================= */

// Function that calculates and displays the user's quiz results
function displayInnovatorResults() {

    // Find the HTML elements needed to display the results
    const resultsSection = document.getElementById("innovator-results");
    const resultsContainer = document.getElementById("results-container");
    const quizContainer = document.getElementById("innovator-quiz-container");
    const progressContainer = document.querySelector(".quiz-progress");

    // Find the highest score among the four personality types
    // Object.values() gets all the scores from the innovatorScores object
    // Math.max() finds the largest score
    const highestScore = Math.max(...Object.values(innovatorScores));

    // Find every personality type that has the highest score
    // This allows the quiz to display multiple results if there is a tie
    const winningTypes = Object.keys(innovatorScores).filter(type => {
        return innovatorScores[type] === highestScore;
    });

    // Clear any previous results before displaying new ones
    resultsContainer.innerHTML = "";

    // Go through each winning personality type
    winningTypes.forEach(type => {

        // Find the information belonging to the winning personality
        const profile = innovatorProfiles[type];

        // Create a new HTML div to hold the result
        const resultCard = document.createElement("div");

        // Give the result card its CSS class for styling
        resultCard.className = "result-card";

        // Insert the personality image, title, description and information
        // Template literals allow JavaScript variables to be inserted using ${}
        resultCard.innerHTML = `
            <img src="${profile.image}" alt="${profile.title}">

            <div class="result-card-content">

                <h3>${profile.title}</h3>

                <p>${profile.description}</p>

                <h4>Your Strengths</h4>
                <p>${profile.strengths}</p>

                <h4>Your Contribution to the Future</h4>
                <p>${profile.future}</p>

            </div>
        `;

        // Add the completed result card to the results container
        resultsContainer.appendChild(resultCard);

    });

    // Hide the quiz questions after the user finishes
    quizContainer.style.display = "none";

    // Hide the quiz progress bar
    progressContainer.style.display = "none";

    // Make the results section visible
    resultsSection.style.display = "block";

    // Automatically scroll down to the results section
    resultsSection.scrollIntoView({
        behavior: "smooth", // Makes the scrolling smooth
        block: "start"      // Aligns the results section to the top
    });

}

// =================================
// RESTART THE INNOVATOR QUIZ
// =================================

// Find the restart button in the HTML
const restartQuizButton = document.getElementById("restart-innovator-quiz");

// Only add the click event if the restart button exists
if (restartQuizButton) {

    // Run this code when the user clicks the restart button
    restartQuizButton.addEventListener("click", function() {

        // Reset the quiz so it starts from the first question
        innovatorCurrentQuestion = 0;

        // Reset all personality scores back to zero
        innovatorScores = {
            green: 0,
            engineer: 0,
            technology: 0,
            systems: 0
        };

        // Hide the results section
        document.getElementById("innovator-results").style.display = "none";

        // Show the quiz questions again
        document.getElementById("innovator-quiz-container").style.display = "block";

        // Show the progress bar again
        document.querySelector(".quiz-progress").style.display = "block";

        // Display the first question and reset the progress bar
        displayInnovatorQuestion();

        // Smoothly scroll back to the quiz
        document.querySelector(".innovator-quiz").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

}




let money = 1000;
let games_score = 0;
let happiness = 50;
let population = 0;
let selectedBuilding = "house";

// Information about each building

const buildings = {

    // RESIDENTIAL
    house: {
    emoji: "🏠",
    description: "Provides homes for residents and increases population.",
    cost: 50,
    points: 10,
    happiness: 2,
    population: 10,
    income: 0
    },

    // TRANSPORTATION
    road: {
        emoji: "🛣️",
        description: "Connects buildings and supports city transportation.",
        cost: 10,
        points: 5,
        happiness: 1,
        population: 0,
        income: 0
    },

    port: {
        emoji: "⚓",
        description: "Supports maritime trade and the movement of goods.",
        cost: 200,
        points: 40,
        happiness: 4,
        population: 0,
        income: 80
    },

    airport: {
        emoji: "✈️",
        description: "Connects your city to international destinations.",
        cost: 300,
        points: 60,
        happiness: 8,
        population: 0,
        income: 120
    },

    trainStation: {
        emoji: "🚉",
        description: "Improves public transportation and city connectivity.",
        cost: 150,
        points: 30,
        happiness: 8,
        population: 0,
        income: 30
    },

    // PUBLIC SERVICES
    hospital: {
        emoji: "🏥",
        description: "Provides healthcare and improves citizens' well-being.",
        cost: 150,
        points: 30,
        happiness: 15,
        population: 0,
        income: 0
    },

    school: {
        emoji: "🏫",
        description: "Provides education and supports the future workforce.",
        cost: 100,
        points: 20,
        happiness: 10,
        population: 0,
        income: 0
    },

    park: {
        emoji: "🌳",
        description: "Creates green spaces and improves city happiness.",
        cost: 30,
        points: 10,
        happiness: 8,
        population: 0,
        income: 0
    },

    // INDUSTRY & ENERGY
    factory: {
        emoji: "🏭",
        description: "Produces goods and generates money for the city.",
        cost: 120,
        points: 25,
        happiness: -10,
        population: 0,
        income: 50
    },

    powerPlant: {
        emoji: "⚡",
        description: "Supplies energy to support city development.",
        cost: 200,
        points: 40,
        happiness: -5,
        population: 0,
        income: 70
    },

    // COMMERCE
    mall: {
        emoji: "🛍️",
        description: "Provides shopping and entertainment for residents.",
        cost: 180,
        points: 35,
        happiness: 10,
        population: 5,
        income: 60
    },

    office: {
        emoji: "🏢",
        description: "Supports businesses and creates employment opportunities.",
        cost: 120,
        points: 25,
        happiness: 5,
        population: 10,
        income: 40
    }
};



// =================================
// CREATE THE INTERACTIVE CITY MAP
// =================================

// Find the HTML element where the city map will be created
const gameMap = document.getElementById("game-map");

// Only run this code if the city map exists on the current page
if (gameMap) {

    // Store the tile numbers that should become water
    // These numbers represent the last row of the 8x8 map
    const waterTiles = [56, 57, 58, 59, 60, 61, 62, 63];

    // Create 64 tiles to form an 8x8 city map
    // The loop starts at 0 and stops before reaching 64
    for (let i = 0; i < 64; i++) {

        // Create a new HTML button for each map tile
        let tile = document.createElement("button");

        // Give the tile a CSS class so it can be styled
        tile.className = "tile";

        // Store the building information for this tile
        // An empty string means no building has been placed yet
        tile.dataset.building = "";

        // Set the default terrain type of each tile to grass
        tile.dataset.terrain = "grass";

        // Check whether the current tile number is in the waterTiles array
        // includes() returns true if the number is found in the array
        if (waterTiles.includes(i)) {

            // Add a CSS class to make this tile look like water
            tile.classList.add("terrain-water");

            // Change the tile's terrain information from grass to water
            tile.dataset.terrain = "water";
        }

        // Allow the user to interact with the tile by clicking it
        tile.onclick = function () {

            // Call placeBuilding() to handle placing a building on this tile
            // The tile itself is passed into the function
            placeBuilding(tile);
        };

        // Add the completed tile to the city map
        gameMap.appendChild(tile);
    }

}




/* ================================= */
/* SELECT A BUILDING */
/* ================================= */

// Function that runs when the user selects a building
function selectBuilding(building) {

    // Save the selected building in the selectedBuilding variable
    selectedBuilding = building;

    // Update the text on the page to show which building was selected
    document.getElementById("selected").innerText =
        "Selected: " + building;

    // Find all the building selection buttons
    let buttons = document.querySelectorAll(".buildings button");

    // Go through every building button
    buttons.forEach(function(button) {

        // Remove the active class from all buttons
        // This removes the highlight from the previously selected building
        button.classList.remove("active");
    });

    // Find the button that matches the building selected by the user
    // The template literal inserts the building name into the selector
    let selectedButton = document.querySelector(
        `.buildings button[onclick="selectBuilding('${building}')"]`
    );

    // Check whether the matching button exists
    if (selectedButton) {

        // Highlight the selected building using the active CSS class
        selectedButton.classList.add("active");
    }

    // Display information about the selected building
    showBuildingInfo(building);

}

/* ================================= */
/* DISPLAY BUILDING INFORMATION */
/* ================================= */

// Function that displays information about a selected building
function showBuildingInfo(buildingName) {

    // Find the information belonging to the selected building
    // The buildingName is used to look up the matching entry in the buildings object
    let building = buildings[buildingName];

    // Stop the function if the building does not exist
    // This prevents errors when information cannot be found
    if (!building) return;

    // Find the HTML container where building information will appear
    let info = document.getElementById("building-info");

    // Display the selected building's information using HTML
    // Template literals allow us to insert values from the buildings object
    info.innerHTML = `
        <h3>${building.emoji} ${buildingName}</h3>

        <p class="building-description">
            ${building.description}
        </p>

        <hr>

        <p>💰 Cost: $${building.cost}</p>
        <p>⭐ Points: +${building.points}</p>
        <p>😊 Happiness: ${building.happiness > 0 ? "+" : ""}${building.happiness}</p>
        <p>👥 Population: +${building.population}</p>
        <p>💵 Money earned: +$${building.income}</p>
    `;
}



// =================================
// PLACE OR REMOVE BUILDINGS
// =================================

// Function that runs when the user clicks a tile on the city map
function placeBuilding(tile) {

    // =================================
    // REMOVE A BUILDING
    // =================================

    // Check whether the user selected the remove option
    if (selectedBuilding === "remove") {

        // Find out which building is currently on the clicked tile
        let oldName = tile.dataset.building;

        // Check whether the tile is empty
        if (oldName === "") {

            // Display a message because there is nothing to remove
            showMessage("Nothing to remove!");
            return; // Stop the function
        }

        // Retrieve the information about the building being removed
        let old = buildings[oldName];

        // Refund half of the original building cost
        // Math.floor() rounds the result down to a whole number
        money += Math.floor(old.cost / 2);

        // Subtract the removed building's points from the total score
        games_score -= old.points;

        // Remove the building's emoji from the tile
        tile.innerText = "";

        // Clear the building information stored in the tile
        tile.dataset.building = "";

        // Recalculate the city's statistics after removing the building
        recalculateCity();

        // Update the statistics displayed on the screen
        updateStats();

        // Check whether the player has completed a mission
        checkMission();

        // Tell the user that the building was successfully removed
        showMessage("Building removed!");

        // Stop the function so the placement code does not run
        return;
    }


    // =================================
    // CHECK WHETHER THE TILE CAN BE USED
    // =================================

    // Prevent the user from placing buildings on water
    if (tile.dataset.terrain === "water") {
        showMessage("You cannot build on water!");
        return; // Stop if the tile is water
    }

    // Prevent normal buildings from being placed on reserved road tiles
    // Roads are only allowed on these tiles
    if (tile.dataset.terrain === "road" && selectedBuilding !== "road") {
        showMessage("This tile is reserved for roads!");
        return;
    }

    // Check whether the user is trying to place a road
    // on a tile that is already marked as road terrain
    if (tile.dataset.terrain === "road" && selectedBuilding === "road") {
        showMessage("This is already a road tile!");
        return;
    }


    // =================================
    // CHECK WHETHER THE TILE IS OCCUPIED
    // =================================

    // Check whether the tile already contains a building
    if (tile.dataset.building !== "") {
        showMessage("This square is occupied!");
        return; // Stop if another building is already there
    }

    // Find the information for the building selected by the user
    let building = buildings[selectedBuilding];


    // =================================
    // CHECK THE PLAYER'S MONEY
    // =================================

    // Check whether the player has enough money to afford the building
    if (money < building.cost) {
        showMessage("Not enough money!");
        return; // Stop if the player cannot afford it
    }


    // =================================
    // UPDATE MONEY AND SCORE
    // =================================

    // Subtract the building's cost from the player's money
    money -= building.cost;

    // Add the income earned from the building
    money += building.income;

    // Add the building's points to the player's total score
    games_score += building.points;


    // =================================
    // PLACE THE BUILDING
    // =================================

    // Display the building's emoji on the selected tile
    tile.innerText = building.emoji;

    // Store the building's name in the tile's dataset
    // This helps the game identify which building is on each tile
    tile.dataset.building = selectedBuilding;


    // =================================
    // UPDATE THE CITY
    // =================================

    // Recalculate the city's statistics after placing the building
    recalculateCity();

    // Refresh the statistics displayed on the screen
    updateStats();

    // Check whether the player has completed a mission
    checkMission();

    // Display a message confirming that the building was placed
    showMessage("You built a " + selectedBuilding + "!");
}


// =================================
// UPDATE CITY STATISTICS
// =================================

// Function that refreshes the player's statistics on the screen
function updateStats() {

    // Display the player's current amount of money
    document.getElementById("money").innerText = money;

    // Display the player's current game score
    document.getElementById("score").innerText = games_score;

    // Display the city's current happiness level
    document.getElementById("happiness").innerText = happiness;

    // Display the city's current population
    document.getElementById("population").innerText = population;


    // =================================
    // UPDATE HAPPINESS PROGRESS BAR
    // =================================

    // Find the happiness progress bar in the HTML
    let bar = document.getElementById("happiness-bar");

    // Change the width of the progress bar based on the happiness level
    // For example, 70 happiness means the bar will be 70% wide
    bar.style.width = happiness + "%";


    // Change the progress bar's colour depending on the happiness level

    // Green: Happiness is 80 or higher
    if (happiness >= 80) {
        bar.style.backgroundColor = "#4caf50";

    // Orange: Happiness is between 40 and 79
    } else if (happiness >= 40) {
        bar.style.backgroundColor = "#ff9800";

    // Red: Happiness is below 40
    } else {
        bar.style.backgroundColor = "#f44336";
    }


    // Update the building buttons based on the player's current game information
    updateBuildingButtons();
}



// =================================
// UPDATE BUILDING BUTTONS
// =================================

// Function that checks whether the player can afford each building
function updateBuildingButtons() {

    // Find all buttons inside the building categories
    // Only select buttons that use selectBuilding() in their onclick attribute
    let buttons = document.querySelectorAll(
        ".building-category button[onclick^='selectBuilding']"
    );

    // Go through every building selection button
    buttons.forEach(function(button) {

        // Read the button's onclick attribute and find the building name
        // The regular expression extracts the name from selectBuilding('name')
        let match = button.getAttribute("onclick").match(/selectBuilding\('(.+)'\)/);

        // If no building name is found, skip this button
        if (!match) return;

        // Store the extracted building name
        let buildingName = match[1];

        // Check whether this is the remove button
        if (buildingName === "remove") {

            // The remove button does not require money
            // Therefore, remove the unaffordable class if it exists
            button.classList.remove("unaffordable");

            // Skip the remaining checks for this button
            return;
        }

        // Retrieve the information about the current building
        let building = buildings[buildingName];

        // Stop checking this button if the building information does not exist
        if (!building) return;

        // Check whether the player's money is lower than the building's cost
        if (money < building.cost) {

            // Add the unaffordable class to visually indicate
            // that the player cannot currently afford this building
            button.classList.add("unaffordable");

        }
        else {

            // Remove the unaffordable class when the player has enough money
            // This allows the button to return to its normal appearance
            button.classList.remove("unaffordable");
        }

    });
}



// =================================
// DISPLAY GAME MESSAGES
// =================================

// Function that displays a message to the player
function showMessage(text) {

    // Find the message element in the HTML
    // Replace its current text with the new message
    document.getElementById("message").innerText = text;
}


// =================================
// RESET THE GAME
// =================================

// Function that restarts the city-building game
function resetGame() {

    // Reset the player's money to the starting amount
    money = 500;

    // Reset the player's score to zero
    games_score = 0;

    // Reset the city's happiness to 50
    happiness = 50;

    // Reset the city's population to zero
    population = 0;

    // Set the selected building back to house
    selectedBuilding = "house";


    // Find all the tiles on the city map
    let tiles = document.querySelectorAll(".tile");

    // Go through every tile on the map
    tiles.forEach(function (tile) {

        // Remove any building emoji displayed on the tile
        tile.innerText = "";

        // Clear the building information stored in the tile
        tile.dataset.building = "";
    });


    // Refresh the player's statistics
    updateStats();

    // Check the missions again after resetting the game
    checkMission();

    // Update the selected building text on the screen
    document.getElementById("selected").innerText =
        "Selected: house";

    // Display a message confirming that the game has restarted
    showMessage("Game restarted!");
}


// =================================
// RECALCULATE CITY STATISTICS
// =================================

// Function that recalculates the city's happiness and population
function recalculateCity() {

    // Start happiness at 50 before calculating building effects
    happiness = 50;

    // Reset population before counting the buildings again
    population = 0;


    // Find all the tiles on the city map
    let tiles = document.querySelectorAll(".tile");

    // Go through every tile to check whether it contains a building
    tiles.forEach(function (tile) {

        // Retrieve the name of the building stored on this tile
        let name = tile.dataset.building;

        // Check whether the tile contains a building
        if (name !== "") {

            // Add the building's happiness value to the city's happiness
            happiness += buildings[name].happiness;

            // Add the building's population value to the city's population
            population += buildings[name].population;
        }
    });


    // Keep happiness between 0 and 100
    // Math.min() prevents happiness from going above 100
    // Math.max() prevents happiness from going below 0
    happiness = Math.max(0, Math.min(100, happiness));
}


// =================================
// CHECK CITY MISSIONS
// =================================

// Function that checks whether the player has completed each mission
function checkMission() {

    // Assume the city does not have a hospital yet
    let hasHospital = false;

    // Assume the city does not have a school yet
    let hasSchool = false;


    // Find all the tiles on the city map
    let tiles = document.querySelectorAll(".tile");

    // Go through every tile to check which buildings have been placed
    tiles.forEach(function (tile) {

        // Check whether the current tile contains a hospital
        if (tile.dataset.building === "hospital") {

            // Change hasHospital to true if a hospital is found
            hasHospital = true;
        }

        // Check whether the current tile contains a school
        if (tile.dataset.building === "school") {

            // Change hasSchool to true if a school is found
            hasSchool = true;
        }
    });


    // =================================
    // UPDATE THE MISSION CHECKLIST
    // =================================

    // Check whether the city's happiness has reached at least 80
    // Display a tick if completed, otherwise display a cross
    document.getElementById("mission-happiness").innerText =
        (happiness >= 80 ? "✅" : "❌") +
        " Reach 80% Happiness";

    // Check whether the city's population has reached at least 50
    document.getElementById("mission-population").innerText =
        (population >= 50 ? "✅" : "❌") +
        " Reach 50 Population";

    // Check whether the player has built a hospital
    document.getElementById("mission-hospital").innerText =
        (hasHospital ? "✅" : "❌") +
        " Build a Hospital";

    // Check whether the player has built a school
    document.getElementById("mission-school").innerText =
        (hasSchool ? "✅" : "❌") +
        " Build a School";


    // =================================
    // CHECK THE WINNING CONDITION
    // =================================

    // The player wins only when ALL four conditions are true
    if (happiness >= 80 && population >= 50 &&
        hasHospital && hasSchool) {

        // Display a congratulatory message when every mission is completed
        showMessage("🎉 Congratulations! Your city is thriving!");
    }
}



// =============================
// GUESS THE INNOVATION
// =============================

const innovationQuestions = [

    {
        image: "🤖",
        question: "Which technology helps factories automate repetitive tasks?",
        options: [
            "A. Robotics",
            "B. Solar Energy",
            "C. Recycling"
        ],
        answer: 0,
        feedback: "Robotics allows factories to automate tasks and improve production efficiency."
    },

    {
        image: "☀️",
        question: "Which technology helps factories generate clean electricity?",
        options: [
            "A. Coal Machinery",
            "B. Solar Panels",
            "C. Diesel Engines"
        ],
        answer: 1,
        feedback: "Solar panels convert sunlight into renewable electricity."
    },

    {
        image: "♻️",
        question: "Which method helps factories reduce waste?",
        options: [
            "A. Producing more waste",
            "B. Throwing away reusable materials",
            "C. Recycling Materials"
        ],
        answer: 2,
        feedback: "Recycling allows materials to be reused instead of becoming waste."
    },

    {
        image: "🧠",
        question: "Which technology allows machines to learn from information?",
        options: [
            "A. Artificial Intelligence",
            "B. Traditional Machinery",
            "C. Solar Panels"
        ],
        answer: 0,
        feedback: "Artificial Intelligence helps machines analyse information and perform tasks intelligently."
    },

    {
        image: "⚡",
        question: "What can energy-efficient machinery help factories do?",
        options: [
            "A. Use more electricity",
            "B. Reduce energy consumption",
            "C. Increase pollution"
        ],
        answer: 1,
        feedback: "Energy-efficient machinery uses less electricity while helping factories operate effectively."
    }

];


// =================================
// INNOVATION QUIZ - QUESTION DISPLAY
// =================================

// Track which question the player is currently answering
// Starts at 0 because JavaScript arrays begin counting from 0
let innovationCurrentQuestion = 0;

// Store the player's total quiz score
let innovationScore = 0;

// Track whether the current question has already been answered
// false means the player has not answered yet
let innovationAnswered = false;


// =================================
// DISPLAY A QUESTION
// =================================

// Function that displays the current question and its answer options
function displayInnovationQuestion() {

    // Retrieve the question data using the current question number
    const question = innovationQuestions[innovationCurrentQuestion];

    // Display the current question number and the total number of questions
    // +1 is used because array positions start at 0, but questions start at 1
    document.getElementById("guess-progress").textContent =
        `QUESTION ${innovationCurrentQuestion + 1} OF 5`;

    // Display the image or emoji belonging to the current question
    document.getElementById("guess-image").textContent =
        question.image;

    // Display the current question's text
    document.getElementById("guess-question").textContent =
        question.question;


    // Find the HTML container where the answer buttons will appear
    const optionsContainer = document.getElementById("guess-options");

    // Clear the previous question's answer buttons
    optionsContainer.innerHTML = "";


    // Go through every answer option for the current question
    // index stores the position of each answer in the array
    question.options.forEach((option, index) => {

        // Create a new HTML button for each answer option
        const button = document.createElement("button");

        // Set the button's text to the current answer option
        button.textContent = option;

        // When the player clicks the button, check the selected answer
        // Pass the answer's index to the checking function
        button.onclick = function () {
            checkInnovationAnswer(index);
        };

        // Add the completed answer button to the options container
        optionsContainer.appendChild(button);

    });


    // Clear any feedback left over from the previous question
    document.getElementById("guess-feedback").textContent = "";

    // Hide the next button until the player answers the question
    document.getElementById("guess-next").hidden = true;

    // Allow the player to answer the newly displayed question
    innovationAnswered = false;

}



// =================================
// INNOVATION QUIZ - CHECK ANSWER
// =================================

// Function that checks whether the player's selected answer is correct
function checkInnovationAnswer(selectedAnswer) {

    // Prevent the player from answering the same question more than once
    // Stop the function if the question has already been answered
    if (innovationAnswered) return;

    // Mark the question as answered
    innovationAnswered = true;

    // Retrieve the information for the current question
    const question = innovationQuestions[innovationCurrentQuestion];

    // Find all answer buttons belonging to the current question
    const buttons = document.querySelectorAll("#guess-options button");

    // Go through every answer button
    buttons.forEach(button => {

        // Disable all answer buttons after an answer is selected
        // This prevents the player from changing their answer
        button.disabled = true;
    });


    // Find the HTML element where answer feedback will be displayed
    const feedback = document.getElementById("guess-feedback");


    // =================================
    // CHECK WHETHER THE ANSWER IS CORRECT
    // =================================

    // Compare the selected answer's index with the correct answer's index
    if (selectedAnswer === question.answer) {

        // Add one point to the player's score for a correct answer
        innovationScore++;

        // Display a congratulatory message and the question's explanation
        feedback.textContent = "✓ Correct! " + question.feedback;

        // Change the feedback text colour to green
        feedback.style.color = "#27632a";

        // Change the feedback background colour to light green
        feedback.style.backgroundColor = "#e5f5e5";

    } else {

        // Display an incorrect answer message and the explanation
        // No points are added for an incorrect answer
        feedback.textContent = "✗ Not quite! " + question.feedback;

        // Change the feedback text colour to a reddish-brown
        feedback.style.color = "#a34820";

        // Change the feedback background colour to light orange
        feedback.style.backgroundColor = "#fff0e5";

    }


    // =================================
    // STYLE THE FEEDBACK MESSAGE
    // =================================

    // Add space inside the feedback box around its text
    feedback.style.padding = "15px";

    // Round the corners of the feedback box
    feedback.style.borderRadius = "8px";


    // =================================
    // DISPLAY THE NEXT BUTTON
    // =================================

    // Find the button used to move to the next question
    const nextButton = document.getElementById("guess-next");

    // Make the next button visible after the player answers
    nextButton.hidden = false;

    // Change the button text depending on whether this is the final question
    // If the current question is number 4 (the fifth question),
    // display "View My Results" instead of "Next Question"
    nextButton.textContent =
        innovationCurrentQuestion === 4
            ? "View My Results →"
            : "Next Question →";

}



// Move to the next question
function nextInnovationQuestion() {

    // Increase the question number by 1
    innovationCurrentQuestion++;

    // Check if there are still questions remaining
    if (innovationCurrentQuestion < innovationQuestions.length) {

        // Display the next question
        displayInnovationQuestion();

    } else {

        // If there are no more questions, display the final results
        displayInnovationResults();

    }

}


// Display final results
function displayInnovationResults() {

    // Change the progress text to show that the quiz is completed
    document.getElementById("guess-progress").textContent =
        "CHALLENGE COMPLETED";

    // Replace the question image with a trophy emoji
    document.getElementById("guess-image").textContent = "🏆";

    // Display the player's final score out of 5
    document.getElementById("guess-question").textContent =
        `You scored ${innovationScore}/5!`;

    // Remove all the answer buttons because the quiz has ended
    document.getElementById("guess-options").innerHTML = "";

    // Create a variable to store the player's result message
    let message;

    // Give a different message depending on the player's score
    if (innovationScore === 5) {

        // Message for getting every question correct
        message = "Outstanding! You're an Innovation Expert!";

    } else if (innovationScore >= 3) {

        // Message for scoring 3 or 4 points
        message = "Well done! You have a good understanding of modern industry!";

    } else {

        // Message for scoring fewer than 3 points
        message = "Good effort! Keep exploring the technologies shaping our future!";

    }

    // Display the result message
    document.getElementById("guess-feedback").textContent = message;

    // Get the Next Question button
    const nextButton = document.getElementById("guess-next");

    // Change the button text so the player can restart the quiz
    nextButton.textContent = "Play Again ↻";

    // Make the button visible
    nextButton.hidden = false;

}



// Restart the game
function resetInnovationGame() {

    // Reset the question counter back to the first question
    innovationCurrentQuestion = 0;

    // Reset the player's score back to zero
    innovationScore = 0;

    // Display the first question again
    displayInnovationQuestion();

}


// Connect the buttons and start the game

// Find the Next Question button in the HTML
const innovationNextButton = document.getElementById("guess-next");

// Check whether the button exists before adding an event listener
if (innovationNextButton) {

    // Listen for a click on the Next Question button
    innovationNextButton.addEventListener("click", function () {

        // Check whether the player has reached the end of the quiz
        if (innovationCurrentQuestion >= innovationQuestions.length) {

            // Restart the game if all questions have been completed
            resetInnovationGame();

        } else {

            // Otherwise, move to the next question
            nextInnovationQuestion();

        }

    });

    // Display the first question when the game starts
    displayInnovationQuestion();

}
