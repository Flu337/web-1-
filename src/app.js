const styledHeader = document.createElement('template');
styledHeader.innerHTML = `
  <style>
    h1 {
      color: #4CAF50;
      font-family: Arial, sans-serif;
      text-align: center;
    }
  </style>
  <h1><slot></slot></h1>
`;

class StyledHeader extends HTMLElement {
  constructor() {
    super();
    const template = styledHeader.content;
    const shadowRoot = this.attachShadow({ mode: 'open' }).appendChild(template.cloneNode(true));
  }
}

customElements.define('styled-header', StyledHeader);

const listItemTemplate = document.createElement('template');
listItemTemplate.innerHTML = `
  <style>
    .list-item {
      list-style: none;
      position: relative;
      padding-left: 20px;
    }
    .list-item::before {
      content: '•';
      position: absolute;
      left: 0;
      color: #4CAF50;
      font-size: 20px;
    }
  </style>
  <li class="list-item"><slot></slot></li>
`;

class ListItem extends HTMLElement {
  constructor() {
    super();
    const template = listItemTemplate.content;
    const shadowRoot = this.attachShadow({ mode: 'open' }).appendChild(template.cloneNode(true));
  }
}

customElements.define('list-item', ListItem);

const items = ['Первый пункт', 'Второй пункт', 'Третий пункт'];

document.addEventListener('DOMContentLoaded', () => {
  const list = document.createElement('ul');
  items.forEach(itemText => {
    const listItem = document.createElement('list-item');
    listItem.textContent = itemText;
    list.appendChild(listItem);
  });
  document.body.appendChild(list);
});