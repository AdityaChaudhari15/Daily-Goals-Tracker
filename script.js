// ======================
// Daily Goals Tracker - JavaScript Skeleton
// ======================

// 1. SELECT IMPORTANT ELEMENTS FROM THE DOM
// ----------------------------------------
// TODO: Use document.getElementById to select:
// - goalInput (text input)
// - prioritySelect (select box)
// - addGoalBtn (button)
// - goalList (ul where we will add <li>)
// - totalGoalsSpan (span showing total goals)
// - completedGoalsSpan (span showing completed goals)

const goalInput = document.getElementById("goal-input");
const prioritySelect = document.getElementById("priority-select");
const addGoalBtn = document.getElementById("add-goal-btn");
const goalList = document.getElementById("goal-list");
const totalGoalsSpan = document.getElementById("total-goals");
const completedGoalsSpan = document.getElementById("completed-goals");


// 2. ATTACH EVENT LISTENER TO THE "ADD GOAL" BUTTON
// -------------------------------------------------
// TODO: Add a "click" event listener on addGoalBtn.
// When the button is clicked, we will call handleAddGoal function.
if (addGoalBtn) {
    addGoalBtn.addEventListener("click", () => {
        handleAddGoal();
    });
}


// 3. HANDLE ADD GOAL
// ------------------
// This function will:
//  - Read the text and priority from the inputs
//  - Validate the input
//  - Create a new <li> element
//  - Add "Done" and "Delete" buttons
//  - Append the <li> to the list
//  - Clear the input
//  - Update stats

function handleAddGoal() {
    // 3.1 READ VALUES FROM INPUTS
    const goalText = goalInput.value.trim();
    const priority = prioritySelect.value;

    // 3.2 BASIC VALIDATION
    if (!goalText) {
        alert("Please enter a goal");
        return;
    }

    // 3.3 CREATE <li> ELEMENT FOR THE NEW GOAL
    const li = document.createElement("li");
    li.classList.add("goal-item");

    // 3.4 CREATE INNER STRUCTURE (TITLE + PRIORITY + BUTTONS)
    const mainDiv = document.createElement("div");
    mainDiv.classList.add("goal-main");

    const titleSpan = document.createElement("span");
    titleSpan.classList.add("goal-title");
    titleSpan.textContent = goalText;

    const tagSpan = document.createElement("span");
    tagSpan.classList.add("goal-tag");
    tagSpan.textContent = priority.charAt(0).toUpperCase() + priority.slice(1);

    if (priority === "low") {
        tagSpan.classList.add("goal-tag--low");
    } else if (priority === "medium") {
        tagSpan.classList.add("goal-tag--medium");
    } else {
        tagSpan.classList.add("goal-tag--high");
    }

    mainDiv.appendChild(titleSpan);
    mainDiv.appendChild(tagSpan);

    // 3.6 CREATE BUTTONS ("Done" and "Delete")
    const actionsDiv = document.createElement("div");
    actionsDiv.classList.add("goal-actions");

    const doneBtn = document.createElement("button");
    doneBtn.classList.add("goal-btn", "done-btn");
    doneBtn.textContent = "Done";

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("goal-btn", "delete-btn");
    deleteBtn.textContent = "Delete";

    // 3.7 ATTACH EVENT LISTENERS TO THE BUTTONS
    doneBtn.addEventListener("click", () => {
        li.classList.toggle("completed");
        updateStats();
    });

    deleteBtn.addEventListener("click", () => {
        li.remove();
        updateStats();
    });

    // 3.8 Put buttons inside actionsDiv
    actionsDiv.appendChild(doneBtn);
    actionsDiv.appendChild(deleteBtn);

    // 3.9 Put mainDiv and actionsDiv inside li
    li.appendChild(mainDiv);
    li.appendChild(actionsDiv);

    // 3.10 ADD li TO THE UL (goalList)
    if (goalList) {
        goalList.appendChild(li);
    }

    // 3.11 CLEAR THE INPUT AFTER ADDING
    goalInput.value = "";

    // 3.12 UPDATE STATS
    updateStats();
}


// 4. UPDATE STATS (Total and Completed counts)
// --------------------------------------------
// This function will:
//  - Count total goals (all li elements)
//  - Count completed goals (li elements with class "completed")
//  - Update the spans in the stats section

function updateStats() {
    // 4.1 GET ALL GOAL ITEMS
    const allItems = document.querySelectorAll(".goal-item");

    // 4.2 COUNT TOTAL GOALS
    const total = allItems.length;

    // 4.3 COUNT COMPLETED GOALS
    const completedCount = document.querySelectorAll(".goal-item.completed").length;

    // 4.4 UPDATE THE DOM
    totalGoalsSpan.textContent = total;
    completedGoalsSpan.textContent = completedCount;
}
