class ListItem extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });

        const style = document.createElement('style');
        style.textContent = `
            .list-item {
                display: flex;
                align-items: center;
                margin: 5px 0;
                font-size: 16px;
            }
            .marker {
                width: 10px;
                height: 10px;
                background-color: #4CAF50;
                border-radius: 50%;
                margin-right: 10px;
            }
        `;

        const wrapper = document.createElement('div');
        wrapper.classList.add('list-item');

        const marker = document.createElement('div');
        marker.classList.add('marker');

        const slot = document.createElement('slot');

        wrapper.appendChild(marker);
        wrapper.appendChild(slot);
        shadow.appendChild(style);
        shadow.appendChild(wrapper);
    }
}

customElements.define('list-item', ListItem);