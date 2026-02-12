class EquipmentCard extends HTMLElement {

    static get observedAttributes() {
        return ['image', 'name', 'class'];
    }

    connectedCallback() {
        this.render();
    }

    attributeChangedCallback(name, oldValue, newValue) {
        this.render();
    }

    render() {
        const image = this.getAttribute('image');
        const name = this.getAttribute('name');
        const classes = this.getAttribute('class');

        this.innerHTML = `
            <img src="${image}" class="${classes}">
            <div class="equipment-label rounded-bottom">
                <p class="equipment-name">${name}</p>
            </div>
        `;
    }
}

customElements.define('equipment-card', EquipmentCard);

const randomizeBtn = document.querySelector("#randomizeBtn")

let loudouts = {
  "heavy": {
    "gadgets": [
      "Anti-Gravity Cube.png",
      "Barricade.png",
      "C4.png",
      "Dome Shield.png",
      "Explosive Mine.png",
      "Flashbang.png",
      "Frag Grenade.png",
      "Gas Grenade.png",
      "Goo Grenade.png",
      "Healing Emitter.png",
      "Lockbolt.png",
      "Proximity Sensor.png",
      "Pyro Grenade.png",
      "Pyro Mine.png",
      "RPG-7.png",
      "Smoke Grenade.png"
    ],
    "specializations": [
      "Charge ‘N’ Slam.png",
      "Goo Gun.png",
      "Mesh Shield.png",
      "Winch Claw.png"
    ],
    "weapons": [
      "50 Akimbo.png",
      "BFR Titan.png",
      "Flamethrower.png",
      "KS-23.png",
      "Lewis Gun.png",
      "M134 Minigun.png",
      "M60.png",
      "MGL32.png",
      "SA1216.png",
      "ShAK-50.png",
      "Sledgehammer.png",
      "Spear.png"
    ]
  },
  "light": {
    "gadgets": [
      "Breach Charge.png",
      "Flashbang.png",
      "Frag Grenade.png",
      "Gas Grenade.png",
      "Gateway.png",
      "Glitch Grenade.png",
      "Goo Grenade.png",
      "Gravity Vortex.png",
      "Infuser.png",
      "Nullifier.png",
      "Pyro Grenade.png",
      "Smoke Grenade.png",
      "Sonar Grenade.png",
      "Thermal Bore.png",
      "Tracking Dart.png",
      "Vanishing Bomb.png"
    ],
    "specializations": [
      "Cloaking Device.png",
      "Evasive Dash.png",
      "Grappling Hook.png"
    ],
    "weapons": [
      "93R.png",
      "ARN-220.png",
      "Dagger.png",
      "LH1.png",
      "M11.png",
      "M26 Matter.png",
      "Recurve Bow.png",
      "SH1900.png",
      "SR-84.png",
      "Sword.png",
      "Throwing Knives.png",
      "V9S.png",
      "XP-54.png"
    ]
  },
  "medium": {
    "gadgets": [
      "APS Turret.png",
      "Breach Drill.png",
      "Data Reshaper.png",
      "Defibrillator.png",
      "Explosive Mine.png",
      "Flashbang.png",
      "Frag Grenade.png",
      "Gas Grenade.png",
      "Gas Mine.png",
      "Glitch Trap.png",
      "Goo Grenade.png",
      "Jump Pad.png",
      "Proximity Sensor.png",
      "Pyro Grenade.png",
      "Smoke Grenade.png",
      "Zipline.png"
    ],
    "specializations": [
      "Dematerializer.png",
      "Guardian Turret.png",
      "Healing Beam.png"
    ],
    "weapons": [
      "AKM.png",
      "CB-01 Repeater.png",
      "Cerberus 12GA.png",
      "CL-40.png",
      "Dual Blades.png",
      "FAMAS.png",
      "FCAR.png",
      "Model 1887.png",
      "P90.png",
      "Pike-556.png",
      "R.357.png",
      "Riot Shield.png"
    ]
  }
}


randomizeBtn.addEventListener("click", () => {
    const classes = Object.keys(loudouts)
    const classIndex = Math.floor(Math.random() * classes.length)
    const selectedClass = classes[classIndex]

    const specializations = loudouts[selectedClass]["specializations"]
    const specializationIndex = Math.floor(Math.random() * specializations.length)
    const selectedSpecialization = specializations[specializationIndex]

    const weapons = loudouts[selectedClass]["weapons"]
    const weaponIndex = Math.floor(Math.random() * weapons.length)
    const selectedWeapon = weapons[weaponIndex]

    const gadgets = [...loudouts[selectedClass]["gadgets"]] // make shallow copy becuase we are going to sample without replacement
    const selectedGadgets = [];
    for (let i = 0; i < 3; i++) { 
        const index = Math.floor(Math.random() * gadgets.length);
        selectedGadgets.push(gadgets[index]);
        gadgets.splice(index, 1);
    }

    const classDisplay = document.querySelector("#class")
    classDisplay.style.display = "block"
    classDisplay.textContent = `Class = ${selectedClass}`

    const specializationDisplay = document.querySelector("#specialization")
    specializationDisplay.setAttribute('image', `assets/${selectedClass}/specializations/${selectedSpecialization}`)
    specializationDisplay.setAttribute('name', selectedSpecialization.replace(/\.png/, "").toUpperCase())
    console.log(selectedSpecialization)

    const weaponDisplay = document.querySelector("#weapon")
    weaponDisplay.setAttribute('image', `assets/${selectedClass}/weapons/${selectedWeapon}`)
    weaponDisplay.setAttribute('name', selectedWeapon.replace(/\.png/, "").toUpperCase())
    console.log(weaponDisplay)

    for (let i = 0; i < 3; i++) {
        const gadgetDisplay = document.querySelector(`#gadget${i+1}`)
        gadgetDisplay.setAttribute('image', `assets/${selectedClass}/gadgets/${selectedGadgets[i]}`)
        gadgetDisplay.setAttribute('name', selectedGadgets[i].replace(/\.png/, "").toUpperCase())
    }

})