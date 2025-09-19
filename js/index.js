const elementoTextoConselho = document.getElementById('conselho-text');
const botaoNovoConselho = document.getElementById('novo-conselho-btn');

const urlApiConselho = 'https://api.adviceslip.com/advice';

async function buscarConselhoTraduzido() {
    elementoTextoConselho.textContent = 'Buscando e traduzindo conselho...';
    botaoNovoConselho.disabled = true;

    try {
        //  Buscar conselho 
        const respostaConselho = await fetch(urlApiConselho);
        if (!respostaConselho.ok) {
            throw new Error('Falha ao buscar o conselho original.');
        }
        const dadosConselho = await respostaConselho.json();
        const conselhoIngles = dadosConselho.slip.advice;

        // --- Traduzir  português ---
        const urlApiTraducao = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(conselhoIngles)}&langpair=en|pt-br`;

        const respostaTraducao = await fetch(urlApiTraducao);
        if (!respostaTraducao.ok) {
            throw new Error('Falha ao traduzir o conselho.');
        }
        const dadosTraducao = await respostaTraducao.json();
        const conselhoTraduzido = dadosTraducao.responseData.translatedText;

        elementoTextoConselho.textContent = `"${conselhoTraduzido}"`;

    } catch (erro) {
        elementoTextoConselho.textContent = 'Desculpe, houve um erro. Tente novamente.';
        console.error('Erro no processo:', erro);
    } finally {
        botaoNovoConselho.disabled = false;
    }
}

botaoNovoConselho.addEventListener('click', buscarConselhoTraduzido);

buscarConselhoTraduzido();
