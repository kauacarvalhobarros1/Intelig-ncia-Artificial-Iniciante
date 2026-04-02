let botao = document.querySelector(".botao-gerar");

let chave = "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";
let endereco = "https://api.groq.com/openai/v1/chat/completions";

async function gerarCodigo() {
    let textoUsuario = document.querySelector(".caixa-texto").value;
    let iframe = document.querySelector(".resultado-codigo");

    try {
        let resposta = await fetch(endereco, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${chave}`
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [
                    {
                        role: "system",
                        content: "Você é um gerador de código de HTML e CSS. Responda somente com código puro. NUNCA use crases, markdown ou explicações. Formato: primeiro <style> com o CSS, depois o HTML."
                    },
                    {
                        role: "user",
                        content: textoUsuario
                    }
                ]
            })
        });

        if (!resposta.ok) {
            throw new Error("Erro na requisição: " + resposta.status);
        }

        let dados = await resposta.json();

        if (!dados.choices) {
            throw new Error("Resposta inválida da API");
        }

        let resultado = dados.choices[0].message.content;

        iframe.srcdoc = resultado;

        console.log(dados);
    } catch (erro) {
        console.error("Deu ruim:", erro);
    }
}

botao.addEventListener("click", gerarCodigo);

