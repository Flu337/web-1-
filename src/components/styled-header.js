class StyledHeader extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });
        const header = document.createElement('h1');
        header.textContent = this.getAttribute('text') || 'Default Header';
        header.style.color = 'blue';
        header.style.fontSize = '2em';
        header.style.textAlign = 'center';
        shadow.appendChild(header);
    }
}

customElements.define('styled-header', StyledHeader);