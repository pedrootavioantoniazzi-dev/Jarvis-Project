# Jarvis (site)

Versão do Jarvis que roda direto no navegador, sem Linux: núcleo animado,
voz (Chrome ou Edge), modo conversa, pendências, memória, calendário e
comandos rápidos. O cérebro é o [Ollama](https://ollama.com/download)
rodando no seu computador.

## Usar no Windows

1. Instale o Ollama: <https://ollama.com/download>.
2. No Prompt de Comando, baixe o modelo e libere o site:

   ```
   ollama pull qwen3.5:2b
   setx OLLAMA_ORIGINS *
   ```

3. Feche o Ollama (ícone perto do relógio → Quit) e abra de novo.
4. Abra o site no Chrome ou no Edge e permita o microfone.

Pendências, memória, hora e data funcionam mesmo sem o Ollama. Tudo fica
salvo só no seu navegador.

## O que ele faz

- Mãos livres: ouve até você fazer uma pausa; em espera (vermelho) depois de
  1 minuto ou quando você diz "desligar"; duas palmas ligam de novo.
- 228 hologramas 3D que aparecem sozinhos conforme o assunto (arraste para girar).
- Lembretes, alarmes e cronômetro; calculadora; previsão do tempo
  (Open-Meteo); cotação de moedas (Frankfurter); resumos da Wikipédia.
- Abre sites por voz (YouTube, TikTok, Instagram, WhatsApp…) e toca música no YouTube.
- Realidade virtual: sala holográfica em 3D no PC, no celular (Cardboard) e em
  óculos de VR/AR (WebXR), com cenários de espaço, cidade, oceano, montanhas,
  aurora boreal e chuva digital; piano, desenho no ar, jogo das bolhas e fogos.
- Jogos: jogo da velha, forca, cobrinha, sequência de cores, quiz e adivinhação.
- Ferramentas: quadro de desenho, piano, visualizador de som, QR code, gravar a
  tela, ler/traduzir o que foi copiado, leitura rápida, treino e meditação guiados.
- Dados ao vivo: fase da lua, Estação Espacial, terremotos, aconteceu neste dia,
  qualidade do ar, teste de internet, bitcoin, feriados, CEP.
- Vida pessoal: gastos e orçamento, aniversários, contatos (mensagem pronta no
  WhatsApp e e-mail no Gmail), sono, hábitos, diário, agenda e listas.
- Backup: "faz um backup" baixa os dados do Jarvis; "restaura o backup" traz de volta.
- Tudo roda no navegador: nada é instalado nem acessado no computador.
- Pode ser instalado como aplicativo e abre sem internet.
- Diga "o que você sabe fazer" para ver tudo.
