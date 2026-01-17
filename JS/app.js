let form = document.getElementById("form");
let name = document.getElementById("name");
let phnNumber = document.getElementById("phnNumber");
let addContact = document.getElementById("addContact");
let display = document.getElementById("display");
let search = document.getElementById("search");

let editId = "";
let user;
let serachData = false;



const API_URL = "https://6968784869178471522a9155.mockapi.io/phonebook";


async function addToPhoneBook(e) {

    e.preventDefault();
    user = {
        name: name.value,
        phonenumber: phnNumber.value
    }
    try {
        if (phnNumber.value.length === 10) {
            if (editId != "") {
                console.log(editId);
                updateUser(user);

            }

            else {
                await fetch(API_URL, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(user)
                });
                console.log(user);
                displayAllUsers();
                form.reset();
            }




        }
        else {
            alert("please enter a valid phone number");
        }

    }
    catch (error) {
        alert(error);
    }




}
async function updateUser(user) {
    console.log(editId);
    try {
        await fetch(`${API_URL}/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        });
        editId = "";
        form.querySelector("button").innerText = "Add Contact";
        console.log("editId");
        form.reset();
        displayAllUsers();
    } catch (error) {
        alert(error);
    }

}


async function deleteUser(id) {
    console.log(id);
    try {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        displayAllUsers();
    } catch (error) {
        alert(error);
    }

}

async function editUser(id) {
    try {
        console.log(id);
        const res = await fetch(`${API_URL}/${id}`);
        const userData = await res.json();
        name.value = userData.name;
        phnNumber.value = userData.phonenumber;
        editId = id;
        form.querySelector("button").innerText = "Update";
    } catch (error) {
        alert(error);
    }


}

search.addEventListener("input", async () => {


    display.innerHTML = "";
    let result = [];

    let res = await fetch(API_URL);
    let userData = await res.json();
    console.log(userData.length);

    for (let i = 0; i < userData.length; i++) {
        console.log(userData[i].name);
        console.log(search.value);

        if (userData[i].name.toLowerCase().includes(search.value.toLowerCase()) || userData[i].phonenumber.includes(search.value)) {
            console.log(search.value);
            console.log(userData[i]);
            result.push(userData[i]);
            console.log(result);



        }
        else {

            console.log("No Such Contacts");
        }
        // search.value="";
    }
    console.log(result.length);

    if (result.length != 0) {
        display.innerHTML = "";
        console.log(result);
        for (let i = 0; i <= result.length; i++) {
            display.innerHTML += `
            
            <div class="userListDisplay">
            <div class="nameDisplay">${result[i].name}</div>
            <div class="nameDisplay">${result[i].phonenumber}</div>
            <button class="btn btn-outline-danger" onclick="deleteUser(${result[i].id})"><i class="bi bi-trash"></i></button>
            <button  class="btn btn-outline-warning"  onclick="editUser(${result[i].id})">edit</button>
            </div>
           
            `;
        }

    }
    else {
        display.innerHTML = `<p class="noResult">No Result Found</p>`;

    }





});



async function displayAllUsers() {
    display.innerHTML = "";
    search.value = "";
    console.log("inside display fn");
    try {
        let res = await fetch(API_URL);

        let userData = await res.json();
        console.log(userData);

        for (let i = 0; i < userData.length; i++) {


            display.innerHTML += `
            
            <div class="userListDisplay">
            <div class="nameDisplay">${userData[i].name}</div>
            <div class="nameDisplay">${userData[i].phonenumber}</div>
            <button class="btn btn-outline-danger" onclick="deleteUser(${userData[i].id})"><i class="bi bi-trash"></i></button>
            <button  class="btn btn-outline-warning"  onclick="editUser(${userData[i].id})">edit</button>
            </div>
           
            `;

        }

    } catch (error) {
        console.log(error);
    }

}

form.addEventListener("submit", addToPhoneBook);
displayAllUsers();


