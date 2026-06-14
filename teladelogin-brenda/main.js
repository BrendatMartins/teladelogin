let pagone = document.getElementById('login')
let pagetwo = document.getElementById('novasenha')
let pagethree = document.getElementById('registrar')
let senha_cadastrada = ''
let email_cadastrado = ''

function getMessage(page) {
    if (page === 'login') return pagone.querySelector('.message')
    if (page === 'registrar') return pagethree.querySelector('.message')
    if (page === 'novasenha') return pagetwo.querySelector('.message')
}

function logar() {
    let email = String(document.querySelector('#email').value).toLowerCase()
    let senha = String(document.querySelector('#senha').value).toLowerCase()
    let msgElement = getMessage('login')
    
    if (email == '' && senha == '') {
        msgElement.innerHTML = "Preencha os campos"
        msgElement.classList.remove('success')
    } else if (email == email_cadastrado && senha == senha_cadastrada) {
        msgElement.innerHTML = "✓ Login realizado com sucesso!"
        msgElement.classList.add('success')
    } else {
        msgElement.innerHTML = "E-mail ou senha incorretos!"
        msgElement.classList.remove('success')
    }
}

function registrar() {
    if (pagone.style.display != 'none') {
        pagone.style.display = 'none'
        pagethree.style.display = 'flex'
    } else {
        let email = String(document.querySelector('#email_novo').value).toLowerCase()
        let senha = String(document.querySelector('#senha_nova').value).toLowerCase()
        let senha_confirme = String(document.querySelector('#confirme_senha').value).toLowerCase()
        let msgElement = getMessage('registrar')

        if (email == '') {
            msgElement.innerHTML = "Cadastre um e-mail"
            msgElement.classList.remove('success')
        } else if (senha == '' || senha_confirme == '') {
            msgElement.innerHTML = "Cadastre uma senha"
            msgElement.classList.remove('success')
        } else if (senha != senha_confirme) {
            msgElement.innerHTML = "As senhas não conferem"
            msgElement.classList.remove('success')
        } else {
            senha_cadastrada = senha_confirme
            email_cadastrado = email
            msgElement.innerHTML = "✓ Conta criada com sucesso!"
            msgElement.classList.add('success')
            setTimeout(() => voltar('registrar'), 1000)
        }
    }
}

function trocarsenha() {
    if (pagone.style.display != 'none') {
        pagone.style.display = "none"
        pagetwo.style.display = 'flex'
    } else {
        let senha_ant = String(document.querySelector('#senha_ant').value).toLowerCase()
        let senha_nova = String(document.querySelector('#senhanova').value).toLowerCase()
        let msgElement = getMessage('novasenha')

        if (senha_ant == '') {
            msgElement.innerHTML = "Insira a senha atual"
            msgElement.classList.remove('success')
        } else if (senha_ant != senha_cadastrada) {
            msgElement.innerHTML = "Senha atual incorreta"
            msgElement.classList.remove('success')
        } else if (senha_nova == '') {
            msgElement.innerHTML = "Insira uma nova senha"
            msgElement.classList.remove('success')
        } else if (senha_nova == senha_cadastrada) {
            msgElement.innerHTML = "A nova senha não pode ser igual à antiga"
            msgElement.classList.remove('success')
        } else {
            senha_cadastrada = senha_nova
            msgElement.innerHTML = "✓ Senha alterada com sucesso!"
            msgElement.classList.add('success')
            
            document.querySelectorAll('input').forEach(input => {
                input.value = '';
            });

            setTimeout(() => voltar('novasenha'), 1000)
        }
    }
}

function voltar(id) {
    let volt = document.getElementById(id)
    volt.style.display = 'none'

    document.querySelectorAll('.message').forEach(msg => {
        msg.innerHTML = ''
        msg.classList.remove('success')
    })

    document.querySelectorAll('input').forEach(input => {
        input.value = '';
    });

    pagone.style.display = 'flex'
}