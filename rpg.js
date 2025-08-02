function rolarDado(lados) {
    return Math.floor(Math.random() * lados) + 1;
}

function atualizarPontosRestantes() {
    const total =
        Number(document.getElementById("forca").value) +
        Number(document.getElementById("destreza").value) +
        Number(document.getElementById("moral").value) +
        Number(document.getElementById("inteligencia").value) +
        Number(document.getElementById("sabedoria").value) +
        Number(document.getElementById("carisma").value);
    const restantes = 15 - total;
    document.getElementById("pontos-restantes").innerText = restantes;
    document.getElementById("pontos-restantes").style.color = restantes !== 0 ? "red" : "limegreen";
}

document.addEventListener("DOMContentLoaded", function() {
    ["forca", "destreza", "moral", "inteligencia", "sabedoria", "carisma"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener("input", atualizarPontosRestantes);
    });
    atualizarPontosRestantes();
});

// Frases de efeito nerds
const frasesCritico = [
    "⚔️ Você desferiu um golpe crítico!",
    "🔥 Ataque devastador! O inimigo sentiu o drama.",
    "💥 CRÍTICO! O mestre ficou impressionado.",
    "✨ Magia suprema! O universo tremeu.",
    "🧙‍♂️ Você canalizou todo seu poder!"
];
const frasesFracasso = [
    "💀 Errou feio, errou rude...",
    "😵 Você tropeçou e caiu!",
    "🙈 O inimigo riu da sua tentativa.",
    "🦶 Você acertou o próprio pé.",
    "😬 O mestre anotou sua vergonha."
];

// Modo aleatório nerd
function modoAleatorio() {
    const nomes = ["Gandalfinho", "Frodrigo", "Bardock", "Lulfo", "Zeldão", "Chadriel", "Birobaggins", "Trollson", "Mestre dos Magos", "Bardolino"];
    const racas = ["Orc", "Elfo", "Fada", "Humano", "Channer", "Híbrido"];
    const classes = ["Ladino", "Mago", "Guerreiro", "Tanque", "Clérigo", "Conjurador", "Anão"];
    const armas = ["Espada curta", "Cajado de madeira", "Adaga enferrujada", "Livro antigo", "Porrete de osso", "Computador"];
    document.getElementById("nome").value = nomes[rolarDado(nomes.length) - 1] + ", o " + racas[rolarDado(racas.length) - 1] + " " + classes[rolarDado(classes.length) - 1];
    document.getElementById("raca").value = racas[rolarDado(racas.length) - 1];
    document.getElementById("classe").value = classes[rolarDado(classes.length) - 1];
    document.getElementById("arma").value = armas[rolarDado(armas.length) - 1];
    // Distribui pontos aleatórios (podem ser negativos)
    let pontos = 15;
    let atributos = ["forca", "destreza", "moral", "inteligencia", "sabedoria", "carisma"];
    atributos.forEach(id => document.getElementById(id).value = 0);
    while (pontos !== 0) {
        let id = atributos[rolarDado(atributos.length) - 1];
        let atual = Number(document.getElementById(id).value);
        let delta = (pontos > 0) ? 1 : -1;
        if (atual + delta <= 15 && atual + delta >= -15) {
            document.getElementById(id).value = atual + delta;
            pontos -= delta;
        }
    }
    atualizarPontosRestantes();
}

// Criação de personagem
function criarPersonagem() {
    const nome = document.getElementById("nome").value;
    if (!nome.trim()) {
        alert("Digite um nome para o personagem!");
        return;
    }
    const raca = document.getElementById("raca").value;
    const classe = document.getElementById("classe").value;
    const arma = document.getElementById("arma").value;

    const atributos = {
        Força: Number(document.getElementById("forca").value),
        Destreza: Number(document.getElementById("destreza").value),
        Moral: Number(document.getElementById("moral").value),
        Inteligência: Number(document.getElementById("inteligencia").value),
        Sabedoria: Number(document.getElementById("sabedoria").value),
        Carisma: Number(document.getElementById("carisma").value)
    };

    const total = Object.values(atributos).reduce((a, b) => a + b, 0);
    const restantes = 15 - total;

    // HP e MP distribuídos proporcionalmente aos pontos de atributos
    const hp = Math.max(1, 20 + atributos.Força * 2 + atributos.Moral + atributos.Destreza);
    const mp = Math.max(1, 10 + atributos.Inteligência * 2 + atributos.Sabedoria + atributos.Carisma);

    const level = 1;
    const xp = 0;

    let ficha = `🧙 Nome: ${nome}\n🧬 Raça: ${raca}\n🛡️ Classe: ${classe}\n\n🎲 Atributos:\n`;
    for (let chave in atributos) {
        ficha += `${chave}: ${atributos[chave]}\n`;
    }

    ficha += `\n❤️ Vida (HP): ${hp}\n🔷 Mana (MP): ${mp}\n`;
    ficha += `\n🗡️ Arma inicial: ${arma}\n`;
    ficha += `\n⭐ Level: ${level}\n📈 XP: ${xp}\n`;

    if (restantes > 0) {
        ficha += `\n⚠️ Você ainda tem ${restantes} ponto(s) para distribuir!`;
    }

    const fichaEl = document.getElementById("ficha");
    fichaEl.innerText = ficha;
    fichaEl.classList.remove("efeito");
    setTimeout(() => fichaEl.classList.add("efeito"), 50);
}

// Dados clássicos
function rolarDadoSimples(lados) {
    const resultado = rolarDado(lados);
    document.getElementById("resultado-dado").innerText = `🎲 D${lados} rolado: ${resultado}`;
}

// Ações básicas usando atributos
function acaoBasica(tipo) {
    const forca = Number(document.getElementById("forca").value) || 0;
    const destreza = Number(document.getElementById("destreza").value) || 0;
    const inteligencia = Number(document.getElementById("inteligencia").value) || 0;
    const carisma = Number(document.getElementById("carisma").value) || 0;

    let resultadoD20 = rolarDado(20);
    let total = resultadoD20;
    let texto = "";

    if (tipo === "atacar") {
        total += forca;
        texto = `🗡️ Atacar: D20 (${resultadoD20}) + Força (${forca}) = ${total}`;
        if (resultadoD20 === 20) texto += "\n" + frasesCritico[rolarDado(frasesCritico.length) - 1];
        if (resultadoD20 === 1) texto += "\n" + frasesFracasso[rolarDado(frasesFracasso.length) - 1];
    } else if (tipo === "magia") {
        total += inteligencia;
        texto = `✨ Usar Magia: D20 (${resultadoD20}) + Inteligência (${inteligencia}) = ${total}`;
        if (resultadoD20 === 20) texto += "\n" + frasesCritico[rolarDado(frasesCritico.length) - 1];
        if (resultadoD20 === 1) texto += "\n" + frasesFracasso[rolarDado(frasesFracasso.length) - 1];
    } else if (tipo === "furtividade") {
        total += destreza;
        texto = `🕵️ Furtividade: D20 (${resultadoD20}) + Destreza (${destreza}) = ${total}`;
        if (resultadoD20 === 20) texto += "\n" + frasesCritico[rolarDado(frasesCritico.length) - 1];
        if (resultadoD20 === 1) texto += "\n" + frasesFracasso[rolarDado(frasesFracasso.length) - 1];
    } else if (tipo === "npc") {
        total += carisma;
        texto = `💬 Falar com NPC: D20 (${resultadoD20}) + Carisma (${carisma}) = ${total}`;
        if (resultadoD20 === 20) texto += "\n" + frasesCritico[rolarDado(frasesCritico.length) - 1];
        if (resultadoD20 === 1) texto += "\n" + frasesFracasso[rolarDado(frasesFracasso.length) - 1];
    }

    document.getElementById("resultado-acao").innerText = texto;
}

// ----------------- INIMIGOS E SISTEMA DE TURNO -----------------

let inimigoAtual = null;
let hpJogador = 0;
let hpInimigo = 0;
let turnoJogador = true;

function criarInimigo() {
    const nomes = ["Goblin", "Troll", "Dragão", "Esqueleto", "Orc", "Slime", "Bandido", "Necromante", "Cavaleiro Negro"];
    const tipos = ["Guerreiro", "Mago", "Ladino", "Tanque"];
    const nome = nomes[rolarDado(nomes.length) - 1];
    const tipo = tipos[rolarDado(tipos.length) - 1];
    const atributos = {
        Força: rolarDado(6) + rolarDado(6) - 2,
        Destreza: rolarDado(6) + rolarDado(6) - 2,
        Moral: rolarDado(6) + rolarDado(6) - 2,
        Inteligência: rolarDado(6) + rolarDado(6) - 2,
        Sabedoria: rolarDado(6) + rolarDado(6) - 2,
        Carisma: rolarDado(6) + rolarDado(6) - 2
    };
    hpInimigo = Math.max(1, 20 + atributos.Força * 2 + atributos.Moral + atributos.Destreza);
    inimigoAtual = {
        nome: nome,
        tipo: tipo,
        atributos: atributos,
        hp: hpInimigo
    };
    mostrarInimigo();
    resetarLuta();
}

function mostrarInimigo() {
    let ficha = `🐲 Nome: ${inimigoAtual.nome}\n`;
    ficha += `🏷️ Tipo: ${inimigoAtual.tipo}\n\n`;
    ficha += `🎲 Atributos:\n`;
    for (let chave in inimigoAtual.atributos) {
        ficha += `${chave}: ${inimigoAtual.atributos[chave]}\n`;
    }
    ficha += `\n❤️ Vida (HP): ${inimigoAtual.hp}`;
    document.getElementById("inimigo-ficha").innerText = ficha;
}

function resetarLuta() {
    // HP do jogador é recalculado ao criar inimigo
    const atributos = {
        Força: Number(document.getElementById("forca").value),
        Destreza: Number(document.getElementById("destreza").value),
        Moral: Number(document.getElementById("moral").value)
    };
    hpJogador = Math.max(1, 20 + atributos.Força * 2 + atributos.Moral + atributos.Destreza);
    turnoJogador = true;
    document.getElementById("resultado-luta").innerText = "Clique em Lutar!";
    document.getElementById("resultado-luta").classList.remove("efeito");
}

function lutar() {
    if (!inimigoAtual) {
        document.getElementById("resultado-luta").innerText = "Crie um inimigo primeiro!";
        return;
    }
    if (hpJogador <= 0 || inimigoAtual.hp <= 0) {
        document.getElementById("resultado-luta").innerText = "A luta acabou! Crie um novo inimigo.";
        return;
    }

    let texto = "";
    if (turnoJogador) {
        // Ataque do jogador
        const forca = Number(document.getElementById("forca").value) || 0;
        let ataque = rolarDado(20) + forca;
        let defesa = rolarDado(20) + inimigoAtual.atributos.Destreza;
        texto += `🧙 Você ataca! (D20 + Força = ${ataque})\n`;
        texto += `🛡️ Inimigo defende! (D20 + Destreza = ${defesa})\n`;
        if (ataque > defesa) {
            let dano = rolarDado(6) + Math.max(0, forca);
            inimigoAtual.hp -= dano;
            texto += frasesCritico[rolarDado(frasesCritico.length) - 1] + `\nVocê causou ${dano} de dano!`;
        } else if (ataque === defesa) {
            texto += "Empate! Ninguém se machuca.";
        } else {
            texto += frasesFracasso[rolarDado(frasesFracasso.length) - 1] + "\nO inimigo se esquivou!";
        }
        turnoJogador = false;
    } else {
        // Ataque do inimigo
        let ataque = rolarDado(20) + inimigoAtual.atributos.Força;
        let defesa = rolarDado(20) + (Number(document.getElementById("destreza").value) || 0);
        texto += `🐲 Inimigo ataca! (D20 + Força = ${ataque})\n`;
        texto += `🛡️ Você defende! (D20 + Destreza = ${defesa})\n`;
        if (ataque > defesa) {
            let dano = rolarDado(6) + Math.max(0, inimigoAtual.atributos.Força);
            hpJogador -= dano;
            texto += frasesCritico[rolarDado(frasesCritico.length) - 1] + `\nVocê sofreu ${dano} de dano!`;
        } else if (ataque === defesa) {
            texto += "Empate! Ninguém se machuca.";
        } else {
            texto += frasesFracasso[rolarDado(frasesFracasso.length) - 1] + "\nVocê se esquivou!";
        }
        turnoJogador = true;
    }

    texto += `\n\n❤️ Seu HP: ${Math.max(0, hpJogador)} | 🐲 HP Inimigo: ${Math.max(0, inimigoAtual.hp)}`;

    // Checa fim de luta
    if (hpJogador <= 0 && inimigoAtual.hp <= 0) {
        texto += "\n🤝 Ambos caíram juntos! Empate!";
    } else if (hpJogador <= 0) {
        texto += "\n💀 Você foi derrotado!";
    } else if (inimigoAtual.hp <= 0) {
        texto += "\n🏆 Você venceu o inimigo!";
    } else {
        texto += `\n🔄 Próximo turno: ${turnoJogador ? "Jogador" : "Inimigo"}`;
    }

    const resEl = document.getElementById("resultado-luta");
    resEl.innerText = texto;
    resEl.classList.remove("efeito");
    setTimeout(() => resEl.classList.add("efeito"), 50);

    mostrarInimigo();
}