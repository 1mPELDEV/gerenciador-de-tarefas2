    const tasklist = [];
    let nome = localStorage.getItem("nome")

    if (!nome) {
        console.log(nome)
    }


    // console.log(nome)

    function addTask(){
        const taskValue = document.getElementById("in-value").value // pega o valor do input e salva na variavel taskvalue
        const bodyTask = document.createElement("div"); // representa uma div html que vai ser inserida no documento dinamicamente e salva na variavel bodytask
        bodyTask.classList.add("task", "limit"); // adiciona as html class nas novas divs
        bodyTask.innerHTML = `
        <h3>${taskValue}</h3>
        <button>check</button>
        <button class="btnDelClass">del</button>` // conteudo da nova div criada

        console.log(typeof(tasklist))
        const card = document.getElementById("mainCard"); // representa o elelmento pai das divs criadas onde sera exibido as divs
        card.appendChild(bodyTask); // "acrecentar filho" exibe a div no elemento pai

        const delBtn = bodyTask.querySelector(".btnDelClass"); // faz a busca na div bodytask pelo seletor .btnDelClass
        delBtn.addEventListener('click', () => { 
            bodyTask.remove() // apos o evento de clique remove a div bodytask
        })
        
}