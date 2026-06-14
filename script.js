// --- CONFIGURATION ---
const API_GEO = "https://geo.api.gouv.fr/communes?minPopulation=20000&fields=nom,code,population,centre&format=json";
const width = 800;
const height = 600;

// Projection cartographique centrée sur la France
const projection = d3.geoConicConformal()
    .center([2.454071, 46.279229]) // Centre de la France
    .scale(3000)
    .translate([width / 2, height / 2]);

// SVG pour la carte
const svgMap = d3.select("#d3-map")
    .append("svg")
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("preserveAspectRatio", "xMidYMid meet");

let allCities = [];

// --- 1. CHARGEMENT DES VILLES (API Géo) ---
d3.json(API_GEO).then(data => {
    allCities = data;
    
    // Trier alphabétiquement
    allCities.sort((a, b) => a.nom.localeCompare(b.nom));

    // Peupler les menus déroulants
    const select1 = d3.select("#select-city-1");
    const select2 = d3.select("#select-city-2");

    allCities.forEach(city => {
        select1.append("option").attr("value", city.code).text(city.nom);
        select2.append("option").attr("value", city.code).text(city.nom);
    });

    // DESSINER LA CARTE (Points)
    svgMap.selectAll("circle")
        .data(allCities)
        .enter()
        .append("circle")
        .attr("class", "city-point")
        .attr("id", d => `city-${d.code}`)
        .attr("cx", d => projection(d.centre.coordinates)[0])
        .attr("cy", d => projection(d.centre.coordinates)[1])
        .attr("r", 3)
        .append("title") // Tooltip natif simple au survol
        .text(d => `${d.nom} (${d.population} hab.)`);

    console.log("Villes chargées :", allCities.length);
});

// --- 2. LOGIQUE DE COMPARAISON ---
d3.select("#btn-compare").on("click", async () => {
    const code1 = d3.select("#select-city-1").node().value;
    const code2 = d3.select("#select-city-2").node().value;

    if (!code1 || !code2) {
        alert("Veuillez sélectionner deux villes !");
        return;
    }

    const city1 = allCities.find(c => c.code === code1);
    const city2 = allCities.find(c => c.code === code2);

    // Mise à jour visuelle de la carte (Points rouges)
    d3.selectAll(".city-point").attr("r", 3).classed("city-selected", false);
    d3.select(`#city-${code1}`).attr("r", 8).classed("city-selected", true);
    d3.select(`#city-${code2}`).attr("r", 8).classed("city-selected", true);

    // Afficher le dashboard
    d3.select("#dashboard").style("display", "block");

    // Remplir les infos textuelles
    fillCityInfo("#info-city-1", city1);
    fillCityInfo("#info-city-2", city2);

    // Récupérer Météo et dessiner le graphe
    await updateWeatherChart(city1, city2);
});

function fillCityInfo(selector, city) {
    d3.select(selector).html(`
        <h3>${city.nom}</h3>
        <p><strong>Code INSEE:</strong> ${city.code}</p>
        <p><strong>Population:</strong> ${city.population.toLocaleString()} hab.</p>
    `);
}

// --- 3. API MÉTÉO & GRAPHIQUE BARRES ---
async function updateWeatherChart(c1, c2) {
    // Appel API Open-Meteo pour les 2 villes
    const [w1, w2] = await Promise.all([
        fetchMeteo(c1.centre.coordinates),
        fetchMeteo(c2.centre.coordinates)
    ]);

    const dataMeteo = [
        { nom: c1.nom, temp: w1.current_weather.temperature },
        { nom: c2.nom, temp: w2.current_weather.temperature }
    ];

    drawBarChart(dataMeteo);
}

async function fetchMeteo(coords) {
    // coords est [lon, lat] -> API veut lat, lon
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords[1]}&longitude=${coords[0]}&current_weather=true`;
    const res = await fetch(url);
    return await res.json();
}

function drawBarChart(data) {
    d3.select("#chart-meteo").html(""); // Nettoyer
    
    const margin = {top: 20, right: 30, bottom: 40, left: 40};
    const w = 500 - margin.left - margin.right;
    const h = 300 - margin.top - margin.bottom;

    const svg = d3.select("#chart-meteo")
        .append("svg")
        .attr("width", w + margin.left + margin.right)
        .attr("height", h + margin.top + margin.bottom)
        .append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    // Axe X
    const x = d3.scaleBand()
        .range([0, w])
        .domain(data.map(d => d.nom))
        .padding(0.4);
    
    svg.append("g")
        .attr("transform", `translate(0,${h})`)
        .call(d3.axisBottom(x));

    // Axe Y
    const y = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.temp) + 5])
        .range([h, 0]);
        
    svg.append("g").call(d3.axisLeft(y));

    // Barres
    svg.selectAll("mybar")
        .data(data)
        .enter()
        .append("rect")
        .attr("x", d => x(d.nom))
        .attr("y", d => y(d.temp))
        .attr("width", x.bandwidth())
        .attr("height", d => h - y(d.temp))
        .attr("fill", "#69b3a2");
        
    // Labels
    svg.selectAll(".text")
        .data(data)
        .enter()
        .append("text")
        .attr("class", "label")
        .attr("x", (function(d) { return x(d.nom) + x.bandwidth() / 2; }  ))
        .attr("y", function(d) { return y(d.temp) - 5; })
        .attr("dy", ".75em")
        .text(function(d) { return d.temp + "°C"; })
        .attr("text-anchor", "middle");
}