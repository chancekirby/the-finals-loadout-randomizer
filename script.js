class EquipmentCard extends HTMLElement {
    connectedCallback() {
        const image = this.getAttribute('image');
        const name = this.getAttribute('name');
        const classes = this.getAttribute('class')
        
        this.innerHTML = `
            
            <img src="${image}" class="${classes}">
            <div class="equipment-label rounded-bottom">
                <p class="equipment-name">${name}</p>
            </div>
            
        `;
    }
}

customElements.define('equipment-card', EquipmentCard);