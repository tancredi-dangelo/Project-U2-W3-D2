
const deleteUserBtn = document.getElementById("deleteUser")
const deleteAllUsersBtn = document.getElementById("deleteAllUsers")
const outputSection = document.getElementById("outputSection")

const form = document.getElementById("registrationForm")


// DECLARE USER CLASS
class User {
    constructor(_name, _surname) {
        this.name = _name;
        this.surname = _surname;
    }
}


// CLEAR INPUTS
const clearInputs = () => {
    document.getElementById("name").value = "";
    document.getElementById("surname").value = "";
};


// DISPLAY OUTPUT
const displayOutput = function (messageText, bgcolor) {

    const output = document.createElement("div")
    output.classList.add("card", "d-flex", "align-items-center", "justify-content-center", bgcolor , "p-3");

    const message = document.createElement("h3")
    message.innerText = messageText

    output.appendChild(message)
    outputSection.appendChild(output)

    clearInputs()

    // remove after 3 seconds
    setTimeout(() => {
        output.remove();
    }, 3000);
    
    return;

}


// ADD USER
const addUser = function (e) {

    //prevent default on form submit
    e.preventDefault();

    // get user input
    const inputName = document.getElementById("name").value.trim()
    const inputSurname = document.getElementById("surname").value.trim()

    if (!inputName || !inputSurname) {
        alert("all fields are required!");
        return
    }

    // if no stored users exits, then default to empty array
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    // check if user exists
    const existingUser = storedUsers.find(
        (u) => u.name === inputName && u.surname === inputSurname
    );

    if (existingUser) {
        displayOutput("This user already exists!", "bg-warning");
        return;
    }

    // create new user
    const newUser = new User(inputName, inputSurname);

    // push into array
    storedUsers.push(newUser);

    // save updated array
    localStorage.setItem("users", JSON.stringify(storedUsers));

    // show output user added
    displayOutput("User succesfully added", "bg-success")
    
};

// DELETE USER
const deleteUser = function(e) {

    //prevent default on form submit
    e.preventDefault();

    // get user input
    const inputName = document.getElementById("name").value.trim();
    const inputSurname = document.getElementById("surname").value.trim();

    // alert fields are required
    if (!inputName || !inputSurname) {
        alert("all fields are required!");
    return;
}

    // if no stored users exists, then default to empty array
    let storedUsers = JSON.parse(localStorage.getItem("users")) || [];

    // check if user exists
    const existingUser = storedUsers.find(
    (u) => u.name === inputName && u.surname === inputSurname)

    if (existingUser) {
        // remove user from users array
        storedUsers = storedUsers.filter((u) => !(u.name === inputName && u.surname === inputSurname));
        // add to local storage updated array
        localStorage.setItem("users", JSON.stringify(storedUsers))

        // show output user deleted
        displayOutput("User deleted", "bg-danger")

    } else {

         // show output unexistig user
        displayOutput("Can't delete unexisting user", "bg-warning")

    }

}

// DELETE ALL USERS
const deleteAllUsers = function(e) {

    //prevent default on form submit
    e.preventDefault();

    // if no stored users exits, then default to empty array
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];


    if (storedUsers.length > 0) {

        localStorage.clear()

        // show output user added
        displayOutput("Every user deleted", "bg-success")

    } else {

        // show output user added
        displayOutput("There are no users in the database", "bg-warning")

    }

}

form.addEventListener("submit", addUser)

deleteUserBtn.addEventListener("click", deleteUser)
deleteAllUsersBtn.addEventListener("click", deleteAllUsers)

