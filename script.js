function myFunction() {
    document.getElementById("myDropdown").classList.toggle("show");
}
  
const lang = new Array();
const counting = {};
getRepos();
musicLast();
// Close the dropdown if the user clicks outside of it
window.onclick = function(event) {
  if (!event.target.matches('.dropbtn')) {
    var dropdowns = document.getElementsByClassName("dropdown-content");
    var i;
    for (i = 0; i < dropdowns.length; i++) {
      var openDropdown = dropdowns[i];
      if (openDropdown.classList.contains('show')) {
        openDropdown.classList.remove('show');
      }
    }
  }
}

const key = `jyiCm23PjoENfrBiEkh67A==REOClMIC8aC6AY69`;
const url1 = `https://api.api-ninjas.com/v2/quoteoftheday`;
let quoteEl = document.getElementById("quote");
let authorEl = document.getElementById("author");

fetch(url1, {
    headers: {
        'Content-Type': 'application/json',
        'X-Api-Key': key
    }
}).then(res =>res.json().then(data=> {
    quote.textContent = data[0].quote, 
    author.textContent = data[0].author
}))

async function getRepos(){
    const xValues = new Array(); //array of names;
    const yValues = new Array();//array of percentages

    const url2 = "https://api.github.com/users/AbbyGamboa/repos"
    const response = await fetch(url2);
    const result = await response.json();
    result.forEach(element => {
        lang.push(element.language);
    });

    lang.forEach(ele=> {counting[ele] = (counting[ele] || 0) + 1});

    for (const property in counting){
        xValues.push(property)
        const percentage = ((counting[property]/lang.length) *100).toFixed(2);
        console.log(percentage);
        yValues.push(percentage);
    }
    console.log(yValues);
    //start of chart
    const myChart = new Chart('myChart', {
        type:'doughnut', 
        data: {
            labels: xValues,
            datasets:[{
                label: 'language',
                backgroundColor: [
                'rgba(255, 99, 132, 0.8)',
                'rgba(255, 159, 64, 0.8)',
                'rgba(255, 205, 86, 0.8)',
                'rgba(75, 192, 192, 0.8)',
                'rgba(54, 162, 235, 0.8)',
                'rgba(153, 102, 255, 0.8)',
                'rgba(201, 203, 207, 0.8)'
                ],
                data: yValues
            },
        ]
        },
    });
    
}


async function musicLast(){
    const url3 = 'https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=avgamboa&api_key=39f5c182c42a3b87a72f8f6570cbae21&format=json';
    const response = await fetch(url3);
    const result = await response.json();

    let artistImg= document.createElement("img");
    artistImg.src = result.recenttracks.track[0].image[2]["#text"];
    artistImg.classList.add("albumCover");
    
    let artistName = document.createTextNode(`${result.recenttracks.track[0].artist["#text"]}`);
    let songName = document.createTextNode(`${result.recenttracks.track[0].name}`)

    document.getElementById("title").appendChild(songName);
    document.getElementById("artist").appendChild(artistName);
    
    document.getElementById("body").appendChild(artistImg);
 
}

function submitVote(){
    var vote = document.getElementById("vote").value;

    //store the vote
    localStorage.setItem(vote);
    alert("Your vote has been submitted. Thank you!");
    //updateResults();
}