class EquipmentCard extends HTMLElement {
    connectedCallback() {
        const image = this.getAttribute('image');
        const name = this.getAttribute('name');
        
        this.innerHTML = `
            <div>
                <img src="${image}" class="equipment-image rounded-top">
                <div class="equipment-label rounded-bottom">
                    <p class="equipment-name">${name}</p>
                </div>
            </div>
        `;
    }
}

customElements.define('equipment-card', EquipmentCard);