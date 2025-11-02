function generatePreview() {
  const name = document.getElementById('charName').value || 'Unnamed Sackboy';
  const outfit = document.getElementById('charOutfit').value;
  const skin = document.getElementById('charColor').value;
  const model = document.getElementById('kartModel').value;
  const paint = document.getElementById('kartColor').value;
  const wheels = document.getElementById('wheelType').value;

  // Map outfits to image URLs
  const outfitImages = {
    "Classic Sackboy": "images/sackboy.png",
    "Robot": "images/robot.png",
    "Pirate": "images/pirate.png",
    "Astronaut": "images/astronaut.png"
  };

  // Map kart models to image URLs
  const kartImages = {
    "Speedster": "images/speedster.png",
    "Monster Truck": "images/monster.png",
    "Hover Kart": "images/hoverkart.png",
    "Retro Racer": "images/retro.png"
  };

  document.getElementById('previewText').innerHTML = `
    <strong>Character:</strong> ${name} <br>
    Outfit: ${outfit} <br>
    Skin Color: <span style="background:${skin}; padding:2px 10px;"></span><br><br>
    <strong>Kart:</strong> ${model} <br>
    Paint Color: <span style="background:${paint}; padding:2px 10px;"></span><br>
    Wheels: ${wheels}
  `;

  document.getElementById('charImg').src = outfitImages[outfit];
  document.getElementById('kartImg').src = kartImages[model];
}
