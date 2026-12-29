const places = [
  ["Marina Beach","Chennai","Beaches","🌊","One of the longest city beaches. Best at sunrise or evening."],
  ["Mahabalipuram","Chengalpattu","Heritage","🗿","Pallava rock-cut monuments and the Shore Temple, a UNESCO site."],
  ["Kanchipuram Temples","Kanchipuram","Temples","🛕","Ancient temples and famous silk sarees."],
  ["Arunachaleswarar Temple","Tiruvannamalai","Temples","🛕","A great Shiva temple below the Arunachala hill."],
  ["Brihadisvara Temple","Thanjavur","Temples","🏛️","A Chola masterpiece and part of a UNESCO site."],
  ["Ranganathaswamy Temple","Srirangam","Temples","🛕","A vast temple town on an island in the Kaveri."],
  ["Meenakshi Amman Temple","Madurai","Temples","🛕","Colourful towers in the heart of the city."],
  ["Ramanathaswamy Temple","Rameswaram","Temples","🛕","Known for its long pillared corridors."],
  ["Dhanushkodi","Rameswaram","Beaches","🏝️","A coastal place where land narrows into the sea."],
  ["Vivekananda Rock Memorial","Kanyakumari","Heritage","⛴️","Ferry ride, sunrise and sunset at India's southern tip."],
  ["Palani Murugan Temple","Dindigul","Temples","⛰️","Hill temple reached by steps, winch or ropeway."],
  ["Tiruchendur Murugan Temple","Thoothukudi","Temples","🌊","A Murugan temple beside the sea."],
  ["Ooty","Nilgiris","Hills","🌿","Tea gardens and the Nilgiri Mountain Railway."],
  ["Kodaikanal","Dindigul","Hills","🌲","Cool weather, a star-shaped lake and pine forests."],
  ["Yercaud","Salem","Hills","🍃","A calm hill station surrounded by greenery."],
  ["Courtallam","Tenkasi","Water","💧","Popular waterfalls, especially during the suitable season."],
  ["Hogenakkal Falls","Dharmapuri","Water","💦","Waterfalls on the Kaveri; activities depend on water conditions."],
  ["Chettinad","Sivaganga","Heritage","🏡","Grand mansions and well-known regional cuisine."],
  ["Bannari Amman Temple","Erode","Temples","🛕","A temple near the forest edge."],
  ["Kodiveri Dam","Erode","Water","🌊","A popular family picnic spot."],
  ["Mettur Dam","Salem","Water","🌉","A major dam on the Kaveri with a park."],
  ["Rockfort Temple","Tiruchirappalli","Temples","⛰️","Temples on an ancient rock with a city view."],
  ["Gangaikonda Cholapuram","Ariyalur","Heritage","🏛️","A grand temple built during the Chola period."],
  ["Airavatesvara Temple","Darasuram","Temples","🛕","Known for fine Chola stone carvings."],
  ["Velankanni Church","Nagapattinam","Heritage","⛪","A much-visited pilgrimage shrine by the sea."],
  ["Nagore Dargah","Nagapattinam","Heritage","☪️","A historic dargah welcoming people of all faiths."],
  ["Vellore Fort","Vellore","Heritage","🏰","A stone fort surrounded by a moat."],
  ["Gingee Fort","Villupuram","Heritage","🏰","Historic hilltop fortifications; plan for a climb."],
  ["Thirumalai Nayakkar Mahal","Madurai","Heritage","🏛️","A palace known for its giant pillars."],
  ["Tharangambadi","Mayiladuthurai","Heritage","🏖️","A Danish fort beside a quiet shore."],
  ["Poompuhar","Mayiladuthurai","Heritage","🌊","A coastal town linked to ancient Tamil literature."],
  ["Pichavaram","Cuddalore","Water","🛶","Boat rides through a mangrove forest."],
  ["Coonoor","Nilgiris","Hills","🍵","Tea estates and a quieter stay than Ooty."],
  ["Valparai","Coimbatore","Hills","🌱","Tea hills and wildlife along a winding road."],
  ["Kolli Hills","Namakkal","Hills","⛰️","A hill destination known for its winding roads."],
  ["Yelagiri","Tirupathur","Hills","🌳","A small hill station for a relaxed weekend."],
  ["Megamalai","Theni","Hills","☁️","Misty tea country and peaceful scenery."],
  ["Thirparappu Falls","Kanniyakumari","Water","💦","A broad waterfall popular with families."],
  ["Suruli Falls","Theni","Water","💧","A forest waterfall; access depends on the season."],
  ["Mudumalai Tiger Reserve","Nilgiris","Hills","🐘","A wildlife reserve; follow official visitor guidance."],
  ["Vedanthangal Bird Sanctuary","Chengalpattu","Water","🦩","A bird sanctuary known for migratory birds."]
];

const grid = document.getElementById("placeGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
let activeCategory = "All";

function renderPlaces() {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = places.filter(([name,district,category]) =>
    (activeCategory === "All" || category === activeCategory) &&
    (name.toLowerCase().includes(term) || district.toLowerCase().includes(term))
  );
  grid.innerHTML = filtered.map(([name,district,category,emoji,description]) => `
    <article class="place-card">
      <div class="card-art"><span>${emoji}</span><span>${category}</span></div>
      <div class="card-body">
        <h3>${name}</h3>
        <div class="district">${district}</div>
        <p>${description}</p>
      </div>
    </article>`).join("");
  emptyState.hidden = filtered.length !== 0;
}

document.getElementById("filterButtons").addEventListener("click", event => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".chip").forEach(chip => chip.classList.toggle("active", chip === button));
  renderPlaces();
});
searchInput.addEventListener("input", renderPlaces);
renderPlaces();
