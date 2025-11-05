class ProfileCard extends HTMLElement{
    constructor(){
        super();

        const shadow = this.attachShadow({mode:'open'});


        const template = document.createElement('template');


        template.innerHTML = `
            <link rel="stylesheet" href="styles.css">
            <div class="profile-card">
            <h3>${this.getAttribute('username')}</h3>
            <img class="img-profile" src="${this.getAttribute('profile-image')}" alt="${this.getAttribute('username')}">
            <h5>${this.getAttribute('Description')}</h5>
            <button class="btn">${this.getAttribute('following') === 'true' ? 'Dejar de Seguir': 'Seguir'}</button>
            </div>
        `

        shadow.appendChild(template.content.cloneNode(true));

        const button = shadow.querySelector('button');
        button.addEventListener('click', ()=>{
            if(button.textContent === 'Seguir'){
                button.textContent = 'Dejar de Seguir'
            } else {
                button.textContent = 'Seguir'
            }
        })
    }
}

customElements.define('profile-card', ProfileCard);