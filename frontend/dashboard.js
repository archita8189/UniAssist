// ================================
// UniAssist Dashboard
// ================================

// Greeting according to time

const heading = document.querySelector(".navbar h1");

const hour = new Date().getHours();

let greet = "";

if(hour < 12){

    greet = "🌞 Good Morning, <span>Archita 👋</span>";

}
else if(hour < 17){

    greet = "☀️ Good Afternoon, <span>Archita 👋</span>";

}
else{

    greet = "🌙 Good Evening, <span>Archita 👋</span>";

}

if(heading){

    heading.innerHTML = greet;

}



// ================================
// Search Box
// ================================

const search = document.querySelector(".search-box input");

if(search){

search.addEventListener("keyup",function(){

console.log("Searching :",this.value);

});

}



// ================================
// Sidebar Active Menu
// ================================

const menuItems = document.querySelectorAll(".menu li");

menuItems.forEach(item=>{

item.addEventListener("click",()=>{

menuItems.forEach(i=>i.classList.remove("active"));

item.classList.add("active");

});

});




// ================================
// Notification Button
// ================================

const bell=document.querySelector(".icon-btn");

if(bell){

bell.addEventListener("click",()=>{

showToast("🔔 No new notifications");

});

}



// ================================
// Hero Buttons
// ================================

const aiButton=document.querySelector(".primary-btn");

if(aiButton){

aiButton.addEventListener("click",()=>{

window.location.href="chatbot.html";

});

}

const timetableButton=document.querySelector(".secondary-btn");

if(timetableButton){

timetableButton.addEventListener("click",()=>{

document.querySelector(".dashboard-grid")
.scrollIntoView({

behavior:"smooth"

});

});

}



// ================================
// Feature Buttons
// ================================

document.querySelectorAll(".feature-card button")

.forEach(button=>{

button.addEventListener("click",()=>{

showToast(button.innerText);

});

});



// ================================
// Quick Action Cards
// ================================

document.querySelectorAll(".action-card")

.forEach(card=>{

card.addEventListener("click",()=>{

showToast(card.innerText);

});

});




// ================================
// Floating AI Button
// ================================

const floating=document.querySelector(".floating-chat");

if(floating){

floating.addEventListener("click",()=>{

window.location.href="chatbot.html";

});

}




// ================================
// Profile
// ================================

const profile = document.querySelector(".profile");
const profileModal = document.getElementById("profileModal");
const closeProfile = document.getElementById("closeProfile");

if (profile && profileModal) {

  profile.addEventListener("click", async () => {

    profileModal.style.display = "flex";

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login again!");
      window.location.href = "login.html";
      return;
    }

    try {

      const response = await fetch(
        "http://localhost:5000/api/students/profile",
        {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      const student = data.student;

      document.getElementById("profileName").innerText =
        student.userId.name;

      document.getElementById("profileEmail").innerText =
        student.userId.email;

      document.getElementById("profileRoll").innerText =
        student.rollNumber;

      document.getElementById("profileBranch").innerText =
        student.branch;

      document.getElementById("profileSemester").innerText =
        student.semester;

      document.getElementById("profilePhone").innerText =
        student.phone || "Not provided";

      document.getElementById("profileDOB").innerText =
        student.dateOfBirth
          ? new Date(student.dateOfBirth).toLocaleDateString()
          : "Not provided";

      document.getElementById("profileAddress").innerText =
        student.address || "Not provided";

    } catch (error) {

      console.error(error);
      alert("Unable to load profile!");

    }

  });

}

if (closeProfile) {

  closeProfile.addEventListener("click", () => {
    profileModal.style.display = "none";
  });

}

if (profileModal) {

  profileModal.addEventListener("click", (e) => {

    if (e.target === profileModal) {
      profileModal.style.display = "none";
    }

  });

}




// ================================
// Animated Numbers
// ================================

const numbers=document.querySelectorAll(".stat-card h2");

numbers.forEach(number=>{

const text=number.innerText;

const target=parseInt(text);

if(isNaN(target)) return;

let count=0;

const speed=Math.max(10,Math.floor(target/2));

const interval=setInterval(()=>{

count++;

number.innerText=count;

if(count>=target){

clearInterval(interval);

number.innerText=text;

}

},speed);

});




// ================================
// Toast Message
// ================================

function showToast(message){

const toast=document.createElement("div");

toast.className="toast";

toast.innerHTML=message;

document.body.appendChild(toast);

setTimeout(()=>{

toast.classList.add("show");

},100);

setTimeout(()=>{

toast.classList.remove("show");

setTimeout(()=>{

toast.remove();

},300);

},2500);

}




// ================================
// Dashboard Loaded
// ================================

window.addEventListener("load",()=>{

console.log("UniAssist Dashboard Loaded Successfully 🚀");

});