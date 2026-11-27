const carReviews = [
  // ================= ROW 1: CAR REVIEWS (3 Boxes) =================
  {
    id: "polo",
    section: "Car Reviews",
    category: " Electric",
    title: "Pocket Rocket Just Got Serious: VW Unleashes The New Polo GTI Clubsport",
    specs: "Motor: VW APP550 | Power: 270 kW | Drivetrain: FWD",
    summary: "While it remains a concept ahead of its public debut at the Essen Motorshow one thing is clear: The future of GTI is fast and unaPOLOgetically Electric.",
    photos: ["images/pologt1.png", "images/pologt2.png", "images/pologt3.png", "images/pologt4.png"],
    mainPhoto: "images/pologt1.png",
    fullArticle: `
      <p>550 Nm of torque and a blistering 0-100km/hr in just 4.7 secs - VW just proved that the electric era won't tame the hot hatch. To celebrate 50yrs of GTI heritage, VW has ripped up the playbook and built its most radical compact EV yet : ID. Polo GTI Clubsport Concept.</p>
      <h3>Performance & Driving Experience</h3>
      <p>Volkswagen's engineers performed an audacious transplant, cramming the APP550 motor from the executive-sized ID.7 straight into the Polo’s front axle. Sending 367 PS and 550 Nm of instant electric torque through the front wheels alone sounds like a recipe for shredded tires, yet an electronically controlled differential lock and launch control hook it up for a blistering 4.7-second sprint to 100 km/h. With a 240 km/h top speed and ceramic brakes borrowed from the RS3 playbook, this is easily the most unhinged GTI badge-bearer of the electric era</p>
      <h3>Features</h3>
      <p>Electronic Front Differential Lock: Manages the massive 550 Nm of instant torque across the front wheels to eliminate wheelspin and pull the car out of tight corners<br>Circuit-Calibrated DCC Suspension: Features adaptive Dynamic Chassis Control dampers specifically retuned for racetrack stiffness and high-speed stability<br>High-Performance Ceramic Brakes: Uses a specialized one-box ceramic braking system designed to resist fade under repeated heavy track braking</p>
      
    `
  },
  {
    id: "BYD V ROVER",
    section: "Car Reviews",
    category: "Dutch Beef",
    title: " Dutch Court Slams the Brakes on BYD’s 'Defender Clone' in Europe",
    specs: "Engine: 1.5L petrol turbo | Transmission: E-CVT  | Drivetrain: AWD",
    summary: "When BYD announced plans to bring its seven-seat Ti7—sold in China as the Fang Cheng Bao Tai 7—to the UK, Jaguar Land Rover didn't just frown; it went to war. One glance at the Ti7 explains why.",
    photos: [ "images/BL1.png", "images/BL2.png", "images/BL3.png", "images/BL4.png", ],
    mainPhoto: "images/BL1.png",
    fullArticle: `
      <p>A Dutch court just slapped BYD with an EU-wide sales and production ban on its Ti7 SUV, siding with Jaguar Land Rover in one of the wildest automotive design battles in recent memory.</p>
      <h3>The Lookalike That Sparked a War</h3>
      <p>When BYD announced plans to bring its seven-seat Ti7—sold in China as the Fang Cheng Bao Tai 7—to the UK, Jaguar Land Rover didn't just frown; it went to war. One glance at the Ti7 explains why. From its five-meter boxy silhouette and rounded wheel-arch corners to the signature solid panels behind the rear passenger windows, the Ti7 reads like a remix of the Land Rover Defender 110. On November 20, 2026, a judge at the District Court of The Hague agreed, ruling that BYD’s tweaks weren't enough to shake the unmistakable impression of JLR’s flagship off-roader.</p>
      <h3>How the Ti7 Stacks Up on Paper</h3>
      <p>Part of what makes JLR so nervous isn't just how the Ti7 looks—it's what it offers for the money.<br>
• Price tag: Confirmed at £47,995 in the UK, undercutting the entry-level Defender 110 by nearly £20,000.<br>
• Powertrain: A 1.5-liter turbo petrol engine paired with dual electric motors and a 35.6 kWh battery.<br>
• Performance: Hits 0–62 mph in 4.8 seconds—just half a second shy of the V8-powered Defender Octa—while offering 79 miles of electric-only range.</p>`
  }, 

  {
    id: "296 Challenge Stradale",
    section: "Car Reviews",
    category: "Track Car",
    title: "Challenge Accepted: Non-Hybrid 670BHP Ferrari 296 Challenge Stradale",
    specs: "Engine: 3.0-liter / twin-turbocharged V6 engine | Transmission: 8-speed DCT | Drivetrain: RWD",
    summary: "Ferrari’s new 296 Challenge Stradale ditches its hybrid system to deliver a raw, 670-hp, 1,330 kg dry-weight road car that acts as a street-legal twin to the track-only 296 Challenge Evo.",
    photos: ["images/296p1.png", "images/296p2.png", "images/296p3.png", "images/296p4.png", "images/296p5.png", "images/296p6.png",],
    mainPhoto: "images/296p1.png",
    fullArticle: `
      <p>The 296 Challenge Stradale proves that chasing peak power isn’t the only way to build a thrill. By stripping out hybrid weight and dialing in race-bred aero and suspension, Ferrari made a 296 that feels more urgent, mechanical, and track-ready than ever.</p>
      <h3>Overview</h3>
      <p>While the 296 Speciale leaned into electrified muscle, Maranello took a scalpel to the 296 GTB for this one. Out went the electric motor and battery pack, cutting 140 kg of dry weight down to 1,330 kg. Less power on paper—670 hp at 8,000 rpm and 740 Nm of torque from the 3.0-liter twin-turbo V6—becomes a feature rather than a flaw when the car weighs almost nothing.</p>
      <h3>Stiff, Sharp, and Unapologetic</h3>
      <p>The chassis is built for commitment. Main springs are nearly twice as stiff—paired with helper springs and semi-active Magneride damping—slashing body roll by 68% compared to the 296 GTB.<br>
         • 0–100 km/h: 2.8 seconds<br>
         • 0–200 km/h: 7.9 seconds<br>
         • Fiorano lap: 1:18.5 (half a second quicker than the 296 Speciale)<br>
         • Gearbox: 8-speed F1 dual-clutch, with shifts as fast as 170 ms under high load</p>
         <h3>Aero That Means Business</h3>
         <p>This isn’t a subtle styling exercise. Developed alongside the 296 Challenge Evo, the Stradale wears serious motorsport hardware: a prominent fixed rear wing, a reworked front bumper and splitter, and vented bodywork that generates 617 kg of downforce at 250 km/h. That is 72% more downforce than the 296 GTB.</p>
    `
  },

  // ================= ROW 2: F1 MOTORSPORTS (3 Boxes) =================
  {
    id: "f1-new-regulations-2026",
    section: "F1 Motorsports",
    category: "Formula 1",
    title: "F1 New Rules Explained: Active Aero & 50/50 Hybrid Power Units",
    specs: "Series: Formula 1 | Technical Regulations",
    summary: "Formula 1's 2026 active aerodynamics system replaces traditional DRS by dynamically adjusting the angles of both the front and rear wings throughout a lap.",
    photos: ["images/aero1.png", "images/aero2.png", "images/aero3.png",],
    mainPhoto: "images/aero1.png",
    fullArticle: `
      <p>Formula 1's latest technical regulations introduced major changes to both aerodynamics and power unit architecture to promote closer overtaking.</p>
      <h3>Why Active Aero Was Introduced</h3>
      <p>• Power Unit Demands: The 2026 engines run on a near 50/50 split between internal combustion and electrical power. Slashing drag on the straights prevents the cars from running out of electrical energy before the end of long straights.<br>
• Aerodynamic Balance: Moving the front wing alongside the rear wing keeps the car's center of pressure balanced, avoiding sudden instability when the rear wing opens.<br>
• Overtaking Comes from "Overtake Mode": Because every driver uses Straight Mode on the straights, passing is instead aided by Overtake Mode (formerly called Manual Override)—a feature that gives a trailing driver within one second of the car ahead extra electrical deployment power at high speeds.</p>
    `
  },
  {
    id: "f1-race-highlights-recap",
    section: "F1 Motorsports",
    category: "Race Highlights",
    title: "Grand Prix Race Highlights: Late Pit-Stop Gamble Shakes Up the Podium",
    specs: "Series: Formula 1 | Weekend Recap",
    summary: "A late safety car triggered split tire strategies and a thrilling final-lap sprint for the race win.",
    photos: ["images/f1.png", "images/f2.png"],
    mainPhoto: "images/f1.png",
    fullArticle: `
      <p>What looked like a straightforward one-stop race turned into pure drama in the final fifteen laps after a midfield collision brought out the safety car.</p>
      <h3>Key Turning Points</h3>
      <p>Cars in third and fourth dove into the pits for fresh soft compounds—setting up a dramatic final-lap battle for the win.</p>
    `
  },
  {
    id: "f1",
    section: "F1 Motorsports",
    category: "F1 Motosports",
    title: "Mandatory Qatar Tyre Limits",
    specs: "Location: Qatar | FIA Championships",
    summary: "For this weekend's race at Lusail Qatar, Pirelli and the FIA have enforced a strict 27-lap maximum limit per tyre set. With the Grand Prix running 57 laps, all drivers are locked into at least a two-stop strategy",
    photos: ["images/tr1.png", "images/tr2.png", "images/tr3.png", ],
    mainPhoto: "images/tr1.png",
    fullArticle: `
      <p>Formula 1 tire limits cover both cumulative lap limits per set on high-stress tracks—such as the 27-lap limit per set at the 2026 Qatar Grand Prix—and weekend set allocations per driver</p>
      <h3>Qatar Grand Prix 27-Lap Rule</h3>
      <p>• Mandatory Two-Stop Race: Qatar runs for 57 laps, so a 27-lap cap forces every driver to make at least two pit stops.<br>
• Why It Exists: Lusail's 16 high-speed corners generate heavy lateral loads, high heat, and severe wear—especially on the front-left tire. Once tread wears all the way down, the tire's internal structure loses protection.<br>
• Why 27 Laps in 2026: The limit is up from 25 laps in 2025 due to reinforced tire construction and lower aerodynamic loads on the 2026 cars.
• How Laps Are Counted: Laps accumulate across all weekend sessions, including Safety Car and Virtual Safety Car laps. Any lap started in practice or qualifying counts as a full lap, and if a mixed set is assembled, the highest lap count on any single tire applies. Reconnaissance laps, formation laps, and post-race cool-down laps do not count.<br>
• Compounds & Allocation: Drivers receive 13 sets (2 C1 hard, 4 C2 medium, 7 C3 soft), using Pirelli's three hardest compounds</p> `
  },
    // ================= ROW 3: NEW SECTION =================
  {
    id: "new-car-1",
    section: "Gaming", // <-- New name automatically creates a new title row!
    category: "2026 Release",
    title: "Will Electric Cars Finally Take Over in GTA 6?",
    specs: "New EVs | Traditional V8s",
    summary: "In GTA 6, the EV vs. V8 clash comes down to two totally different driving styles and personalities: silent, instant-acceleration tech toys versus loud, dramatic, old-school muscle.",
    photos: ["images/gta1.jpg", "images/gta2.png", "images/gta3.png" ],
    mainPhoto: "images/gta1.jpg",
    fullArticle: `
    <h3>How EVs Play in the Game</h3>
    <p>• Rocket-ship launches: Just like real Teslas or Rimacs, in-game EVs (like the Coil brand) have instant torque. From a dead stop at a traffic light, they out-accelerate almost every petrol supercar.<br>
• Dead silence: There are no gear shifts and no engine roar—just a faint futuristic whir. That makes them feel stealthy and surgical, though a little less exciting during long highway runs.<br>
• Heavyweight tanks: Big electric trucks and SUVs (parodying the Hummer EV or Cybertruck) are ultra-heavy, meaning they plow through police roadblocks like battering rams—even if they don't corner as sharply.<br>
• Rockstar satire: Expect the game to poke fun at EV culture with jokes about self-driving glitches, range anxiety, and wealthy "tech bros" showing off on Ocean Drive.
</p>
<h3> How V8s Play in the Game</h3>
<p>• Pure drama and noise: Muscle cars (like the Bravado Gauntlet), lifted mud trucks, and classic cruisers bring loud exhaust crackles, supercharger whines, and tire smoke.<br>
• Higher top-end speed & sliding: While an EV wins the first 100 meters, V8s shine at high speeds on long causeways and are much easier to kick into big, smoky drifts around corners.<br>
• Deep customization: V8s are built for car-meet culture—letting you swap exhausts, add blowers sticking out of the hood, lift the suspension, or put massive "donk" rims on classic American sedans.</p>
<h3>Overview</h3>
<p>In short, EVs are the cheat code for quick city sprints and heavy-hitting getaways, while V8s deliver the sound, top-end speed, and custom car-meet soul that GTA is famous for.</p>

`

  },
  {
    id: "new-car-2",
    section: "Gaming", // <-- Must match exact spelling & capitalization
    category: "2026 release",
    title: "5th Son of Sony Gets a Share of BeamNg.Drive",
    specs: "BeamNg.Drive releases Ps5 Version",
    summary: "Console players are seeing strong momentum from BeamNG.drive's PS5 release, featuring soft-body crash physics, career progression, and crossplay / local split-screen support.",
    photos: ["images/beam1.png", "images/beam2.png",],
    mainPhoto: "images/beam1.png",
    fullArticle: `
    <p>Console players are seeing strong momentum from BeamNG.drive's PS5 release, featuring soft-body crash physics, career progression, and crossplay/local split-screen support.</p>
    <h3>BeamNg.Drive</h3>
    <p>BeamNG.drive is a sandbox vehicle simulation video game developed and published by Bremen-based video game developer BeamNG GmbH for Windows, Linux, and PlayStation 5. The game features soft-body physics to simulate realistic handling and damage to vehicles.</p>
    `
  },
  {
    id: "new-car-3",
    section: "Gaming",
    category: "Concept",
    title: "IRacing launching a Career Mode in December 2026",
    specs: "Engine: 3.0L Twin-Turbo | Drivetrain: RWD",
    summary: "Launches in December 2026 for free with an active membership. It spans disciplines like NASCAR, INDYCAR, Prototype, Formula, Sports Car, Touring Car, and Short Track with customizable schedules.",
    photos: ["images/ir2.png", "images/ir3.png", "images/ir4.png"],
    mainPhoto: "images/ir1.png",
    fullArticle: `
    <h3>Iracing Game</h3>
    <p>iRacing is a subscription-based online sim racing video game developed and published by iRacing Studios in 2008. All in-game sessions are hosted on the publisher's servers. The game simulates real world cars, tracks, and racing events, and enforces rules of conduct modeled on real auto racing events.</p> 
    
    `
  },
    // ================= ROW 4: NEW SECTION =================
  {
    id: "lg1",
    section: "Local Gossip", // <-- New name automatically creates a new title row!
    category: "Events",
    title: "Rupal’s Tuned Subaru Outran a twin turbo Audi R8",
    specs: "Built Not Bought",
    summary: "Karan Rupal justifies the Saying 'Built Not Bought' by JUST beating the twin turbo V10 Audi r8 at ICD Drag to secure a statement victory.",
    photos: ["images/rr1.png", "images/rr2.png", "images/rr3.png"],
    mainPhoto: "images/rr1.png",
    fullArticle: `
    <h3>Built Not Bought</h3>
    <p> As crowds lined the barriers at ICD Nairobi, the sight of a four-cylinder, manual-transmission tuner car gapping a twin-turbo V10 supercar sent the local motorsport scene into a frenzy.<br>
    <br>Built in-house by Rupal Racing in Nairobi, the GC8 Coupe isn't your average weekend Subie. Stripped down to roughly 1,200 kilograms and running on E85 ethanol fuel, its forged EJ25 2.5-liter flat-four pushes an eye-watering 45 psi of boost to churn out around 900 brake horsepower.<br>
   <br> Though the Audi R8 showed its top-end pedigree in subsequent runs—even reclaiming a win in a dramatic comeback pass—Rupal’s victory remains the defining moment of the weekend. It proved once again that on Nairobi’s tarmac, pedigree and price tags mean nothing when a "one-eyed" GC8 builds full boost.
    </p>
    
    `
  },
  {
    id: "lg2",
    section: "Local Gossip", // <-- Must match exact spelling & capitalization
    category: "NTSA",
    title: "'Msimu Bila Ajali'; 300,000 Licence Suspensions ",
    specs: " 'Msimu Bila Ajali'",
    summary: " NTSA plans to suspend at least 300,000 driving licences within the next week as part of a festive season road safety push.",
    photos: ["images/ntsa1.png", "images/ntsa2.png"],
    mainPhoto: "images/ntsa2.png",
    fullArticle: `<p>Teaming up with the National Police Service, NTSA has officially rolled out Msimu Bila Ajali (A Season Without Accidents)—an aggressive, multi-agency enforcement operation designed to restore sanity on Kenyan roads through Christmas and into the new year.</p>
    <p>• Already in Motion: The purge has already begun, with 15,000 licences stripped so far and another 15,000 drivers currently in the crosshairs.<br>
• Heavy Highway Presence: Expect heightened scrutiny along major transit corridors, including active vehicle checks at key weighbridges like Mlolongo.<br>
• Top Targets: Speeding motorists and non-compliant Public Service Vehicles (PSVs) are squarely at the center of the sting.</p>
<p>For everyday commuters and long-distance travellers, the message is clear: compliance is no longer optional. As thousands of Kenyans prepare to travel upcountry for the holidays, NTSA’s digital dragnet means past infractions are catching up fast—and for 300,000 drivers, the festive season could start without the keys to their vehicles.</p>
    `
  },
  {
    id: "lg3",
    section: "Local Gossip",
    category: "NTSA",
    title: "Only Used Vehicles 1ST reg in 2020 plus will be allowed into KE",
    specs: "KEBS | NTSA | IMPORTS",
    summary: "If you have been eyeing a 2019-model car from overseas, the clock is officially ticking.",
    photos: ["images/imp1.png", "images/imp2.png", ],
    mainPhoto: "images/imp1.png",
    fullArticle: `
    <p>If you have been eyeing a 2019-model car from overseas, the clock is officially ticking. In a major regulatory update ahead of the new year, the Kenya Bureau of Standards (KEBS) has rolled out strict new rules banning the importation of used vehicles first registered before January 1, 2020, tightening compliance across the board before cars even reach National Transport and Safety Authority (NTSA) registration systems</p>
    <h3>Import Changes</h3>
    <p>The public notice, issued on November 24, 2026, leaves zero wiggle room for dealers, individual buyers, returning residents, or even diplomatic staff. Here is what importers need to navigate:<br>
    • The 2020 Cutoff: Only Right-Hand Drive (RHD) vehicles whose Year of First Registration is January 1, 2020, or later will be cleared for entry starting January 1, 2027.<br>
• Hard Expiry on Certificates: Any Certificates of Roadworthiness (CoR) already issued for 2019-registered vehicles will expire on December 31, 2026, rendering them invalid for customs clearance or NTSA registration.<br>
• Mandatory Pre-Shipment Checks: Cars shipped from five major source markets—Japan, the UAE, the United Kingdom, Thailand, and South Africa—must carry a valid CoR issued by Quality Inspection Services Inc. Japan (QISJ) on behalf of KEBS<br>
    </p>
    
    `
  }


];

const reviewsGrid = document.getElementById("reviews-grid");
const modal = document.getElementById("fullscreen-review-modal");
const closeModalBtn = document.getElementById("close-fs-modal");

// 1. Render section headings + 3 boxes per row directly inside .reviews-grid
function renderCards() {
  const sections = [...new Set(carReviews.map(item => item.section))];

  reviewsGrid.innerHTML = sections.map(sectionTitle => {
    const sectionItems = carReviews.filter(item => item.section === sectionTitle);

    const cardsHTML = sectionItems.map(car => `
      <article class="review-card">
        <img src="${car.mainPhoto || car.photos}" alt="${car.title}">
        <div class="review-card-body">
          <span class="badge">${car.category}</span>
          <h3>${car.title}</h3>
          <p>${car.summary}</p>
          <button class="read-review-btn" data-id="${car.id}">Read Full Story</button>
        </div>
      </article>
    `).join("");

    return `
      <h2 class="section-heading">${sectionTitle}</h2>
      ${cardsHTML}
    `;
  }).join("");
}

// 2. Open modal with selected article
function openReview(carId) {
  const car = carReviews.find(item => item.id === carId);
  if (!car) return;

  document.getElementById("fs-badge").textContent = car.category;
  document.getElementById("fs-title").textContent = car.title;
  document.getElementById("fs-specs").textContent = car.specs;
  document.getElementById("fs-article-body").innerHTML = car.fullArticle;

  const mainImg = document.getElementById("fs-main-image");
  const thumbsContainer = document.getElementById("fs-thumbnails");

  mainImg.src = car.photos;
  thumbsContainer.innerHTML = car.photos.map((photo, index) => `
    <img src="${photo}" class="thumb ${index === 0 ? "active-thumb" : ""}" alt="Thumbnail">
  `).join("");

  thumbsContainer.querySelectorAll(".thumb").forEach(thumb => {
    thumb.addEventListener("click", () => {
      mainImg.src = thumb.src;
      thumbsContainer.querySelectorAll(".thumb").forEach(t => t.classList.remove("active-thumb"));
      thumb.classList.add("active-thumb");
    });
  });

  modal.style.display = "block";
  document.body.style.overflow = "hidden";
}

// Event listeners
reviewsGrid.addEventListener("click", (e) => {
  if (e.target.classList.contains("read-review-btn")) {
    openReview(e.target.dataset.id);
  }
});

closeModalBtn.addEventListener("click", () => {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
});

renderCards();
