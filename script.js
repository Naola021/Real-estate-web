const locatio=[
    "Bole Atlas",
    "Piassa",
     "CMC"

];
const images = [
    "images/photo_1.jpg",
    "images/photo_4.jpg",
    "images/photo_3.jpg"
];

const descriptions = [
    "Located in Bole Atlas, this modern two-storey house was built in 2021 and includes 4 bedrooms, 3 bathrooms, a spacious living room, and a closed kitchen. The property sits on 250 square meters of land and is suitable for residential living or a guest house business. It also features a small garden, parking space for two cars, and a balcony facing the main road.",
    "This commercial property in Piassa was constructed in 2018 and contains 6 office rooms, 2 meeting halls, and 3 restrooms. The building is ideal for offices, a training center, or a private clinic. It has tiled floors, strong internet connectivity, and is located near banks and restaurants.",
    "This apartment in CMC has 3 bedrooms and modern kitchen..."
];

let index = 0;
const loc = document.getElementById("location");
const img = document.getElementById("projectImg");
const desc = document.getElementById("desc");
const next = document.getElementById("nextBtn");
const prev = document.getElementById("prevBtn");


prev.addEventListener("click",function() {
    index--;
    
    if (index<0) {
    index=images.length-1;
    }
     loc.textContent = locatio[index];
    img.src = images[index];           
    desc.textContent = descriptions[index];
    
})
next.addEventListener("click", function(){
    index++;
 
    if(index >= images.length){
       index=0;
    }
    
    loc.textContent = locatio[index];
    img.src = images[index];           
    desc.textContent = descriptions[index]; 
});

let more=document.querySelector(".Moreinfo");
const morebtn=document.getElementById("Viewmore");
morebtn.addEventListener("click",function(){
    if (more.innerHTML==="") {
         more.innerHTML=` <ul>
    <li>Name of Building</li>
     <li>Total Number of Rooms</li>
      <li>Total Number of Sold Rooms</li>
      <li>Total Number of Available Rooms</li>
      <li>Room Type
       <ul>
       <li>Residential Use</li>
       <li>Commercial Use</li>
       <li>Retail / Business Use</li>
        </ul>
        </li> 
        </ul>`
    } else {
        
        more.innerHTML="";
    }
   
})


const sbtn = document.getElementById("sendBtn");
const input = document.getElementById("feedbackInput");
const container = document.getElementById("feedbackContainer");

sbtn.addEventListener("click", function () {


    const feedbackDiv = document.createElement("div");
    feedbackDiv.className = "feedback";

 
    const nameDiv = document.createElement("div");
    nameDiv.className = "feedback_name";

    const img = document.createElement("img");
    img.src = "images/Customer.jpg";

    const username = document.createElement("p");
    username.className = "username";
    username.textContent = "Guest";

    nameDiv.appendChild(img);
    nameDiv.appendChild(username);


    const hr = document.createElement("hr");

    const text = document.createElement("p");
    text.textContent = input.value;

   
    feedbackDiv.appendChild(nameDiv);
    feedbackDiv.appendChild(hr);
    feedbackDiv.appendChild(text);

    container.appendChild(feedbackDiv);

    input.value = ""; 
});





const Submitbtn=document.getElementById("Submit");
const cname=document.getElementById("cname");
const output=document.querySelector(".submit_output");
Submitbtn.addEventListener("click",function(){
    output.textContent = `${cname.value}, thank you for your message. We will give you response as soon as possible`;
})






