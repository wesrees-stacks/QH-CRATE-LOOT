// Loot pools for each tier
const lootPools = {
  1: ["Images/10.png",
"Images/100.png",
"Images/11.png",
"Images/12.png",
"Images/13.png",
"Images/14.png",
"Images/15.png",
"Images/16.png",
"Images/17.png",
"Images/18.png",
"Images/3.png",
"Images/4.png",
"Images/5.png",
"Images/6.png",
"Images/7.png",
"Images/71.png",
"Images/72.png",
"Images/73.png",
"Images/74.png",
"Images/75.png",
"Images/76.png",
"Images/8.png",
"Images/86.png",
"Images/87.png",
"Images/88.png",
"Images/89.png",
"Images/9.png",
"Images/90.png",],
  2: ["Images/101.png",
"Images/20.png",
"Images/21.png",
"Images/22.png",
"Images/23.png",
"Images/24.png",
"Images/25.png",
"Images/26.png",
"Images/27.png",
"Images/28.png",
"Images/29.png",
"Images/30.png",
"Images/31.png",
"Images/32.png",
"Images/33.png",
"Images/34.png",
"Images/35.png",
"Images/77.png",
"Images/78.png",
"Images/79.png",
"Images/80.png",
"Images/81.png",
"Images/82.png",
"Images/91.png",
"Images/92.png",
"Images/93.png",
"Images/94.png",],
  3: ["Images/102.png",
"Images/37.png",
"Images/38.png",
"Images/39.png",
"Images/40.png",
"Images/41.png",
"Images/42.png",
"Images/43.png",
"Images/44.png",
"Images/45.png",
"Images/46.png",
"Images/47.png",
"Images/48.png",
"Images/49.png",
"Images/50.png",
"Images/51.png",
"Images/52.png",
"Images/83.png",
"Images/84.png",
"Images/95.png",
"Images/96.png",
"Images/97.png",
"Images/98.png",],
  4: ["Images/103.png",
"Images/54.png",
"Images/55.png",
"Images/56.png",
"Images/57.png",
"Images/58.png",
"Images/59.png",
"Images/60.png",
"Images/61.png",
"Images/62.png",
"Images/63.png",
"Images/64.png",
"Images/65.png",
"Images/66.png",
"Images/67.png",
"Images/68.png",
"Images/69.png",],
  5: ["Images/16.png","Images/17.png","Images/18.png"]
};

const fullOverlay = document.getElementById("fullOverlay");
const fullLoot = document.getElementById("fullLoot");

// Add event listeners to each tier's button
document.querySelectorAll(".lootTier").forEach(tierDiv => {
  const tier = tierDiv.dataset.tier;
  const button = tierDiv.querySelector(".revealBtn");
  const lootArray = lootPools[tier];

  button.addEventListener("click", () => {
    // Pick the final loot first
    const chosenIndex = Math.floor(Math.random() * lootArray.length);

    let steps = 30 + Math.floor(Math.random() * 20); // number of shuffle steps
    let currentStep = 0;
    let speed = 50; // initial speed

    fullOverlay.style.display = "flex";
    fullLoot.style.transform = "scale(0)";

    function shuffleReveal() {
      let displayIndex;

      if (currentStep < steps - 1) {
        // Shuffle through random loot
        displayIndex = Math.floor(Math.random() * lootArray.length);
      } else {
        // Final loot
        displayIndex = chosenIndex;
      }

      fullLoot.src = lootArray[displayIndex];

      // Grow image toward screen, capped at max size
      const scale = 0.3 + (currentStep / steps) * 1; // grows from 0.3 → 1
      fullLoot.style.transform = `scale(${Math.min(scale, 1)})`;

      currentStep++;
      speed *= 1.05; // slow down toward the end

      if (currentStep <= steps) {
        setTimeout(shuffleReveal, speed);
      } else {
        fullLoot.style.transform = "scale(1)";
      }
    }

    shuffleReveal();
  });
});

// Close overlay on click
fullOverlay.addEventListener("click", () => {
  fullOverlay.style.display = "none";
});
