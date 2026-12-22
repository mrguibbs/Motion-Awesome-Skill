<p align="center"><img src="docs/media/banner.webp" width="100%" alt="O ponto final das palavras Motion Awesome vira barra de busca, celular, etiqueta de preço e botão"></p>

# Motion Awesome

Transforme seu roteiro, prints e vídeos em comerciais narrados em que uma única forma vira tudo na tela, feitos pelo [Claude Code](https://claude.com/claude-code) e renderizados no seu computador com [Node.js](https://nodejs.org), [FFmpeg](https://ffmpeg.org) e [Google Chrome](https://www.google.com/chrome/).

[English](README.md) · **Português**

<table>
  <tr>
    <td align="center"><img src="docs/media/starter.webp" width="230" alt="Exemplo vertical em amarelo, em inglês"></td>
    <td align="center"><img src="docs/media/pt-br.webp" width="230" alt="Exemplo vertical em português com legendas, em verde"></td>
    <td align="center"><img src="docs/media/your-files.webp" width="420" alt="Exemplo horizontal com celular, imagem e vídeo, em coral"></td>
  </tr>
  <tr>
    <td align="center"><a href="examples/starter/video.json">Vertical, em inglês</a></td>
    <td align="center"><a href="examples/pt-br/video.json">Português, com legendas</a></td>
    <td align="center"><a href="examples/your-files/video.json">Seus arquivos, horizontal</a></td>
  </tr>
</table>

Todos os vídeos acima foram feitos com este repositório. Os arquivos estão em [`examples/`](examples).

## ✨ O que você ganha

- **Uma forma, o filme inteiro.** Ela começa como o ponto final do seu título e vira barra de busca, mensagem, celular, gráfico, etiqueta de preço e o botão do final. Nunca corta.
- **Uma voz.** Grave as frases no celular ou deixe o computador ler no rascunho. Cada cena dura o tempo da frase dela.
- **Dez cenas** para combinar, com as suas cores, palavras, prints, fotos, vídeos e idioma.
- **Som e legendas:** os efeitos e uma trilha são gerados para o seu vídeo, junto com um arquivo `captions.srt`. Você pode usar a sua música.
- **Nenhum serviço pago é necessário.** Tudo aqui renderiza no seu computador. O Claude Code precisa da conta dele.

## 🚀 Como instalar

### 1. Instale o que ele precisa

Você precisa do Node.js 22 ou mais novo, FFmpeg, Google Chrome, [Git](https://git-scm.com) e Claude Code.

**Mac**, com o [Homebrew](https://brew.sh):

```bash
brew install node ffmpeg git
```

**Windows**, no PowerShell:

```powershell
winget install OpenJS.NodeJS.LTS Gyan.FFmpeg Git.Git Google.Chrome
```

**Linux:** instale Node.js 22+, FFmpeg, Git e Chrome pelo gerenciador de pacotes.

> Testado em um Mac com chip Apple. Os comandos também foram escritos para Windows e Linux, mas ainda não foram testados neles.

### 2. Instale a skill

**Mac e Linux**

```bash
git clone https://github.com/mrguibbs/Motion-Awesome-Skill.git ~/.claude/skills/motion-awesome
```

**Windows (PowerShell)**

```powershell
git clone https://github.com/mrguibbs/Motion-Awesome-Skill.git "$HOME\.claude\skills\motion-awesome"
```

### 3. Confira se está tudo pronto

```bash
node ~/.claude/skills/motion-awesome/awesome.mjs check
```

### 4. Peça um vídeo

Abra o Claude Code em qualquer pasta, comece uma sessão nova e escreva o que você quer:

```text
Use a motion-awesome para fazer um vídeo vertical de 15 segundos sobre a minha
cafeteria. Minha cor é #00C2A8 e meu perfil é @minhacafeteria. Me mostre a prévia antes.
```

O Claude escreve o roteiro e as cenas, mostra uma imagem de prévia e entrega o `final.mp4`.

## 💬 Prompts para copiar

**Lançar algo**

```text
Use a motion-awesome para fazer um anúncio vertical de 20 segundos do meu app. Os
prints estão nesta pasta. Escreva o roteiro primeiro e me deixe mudar.
```

**Uma oferta**

```text
Use a motion-awesome. Meu curso era 200 e está 150 até sexta. Abra com uma dúvida
que as pessoas têm, responda, mostre o preço e termine com o botão "Quero entrar".
```

**Com a sua voz**

```text
Use a motion-awesome com as minhas gravações linha-1.m4a até linha-6.m4a, uma por
cena. Ligue as legendas e coloque uma música suave.
```

**Corrigir algo**

```text
A cena 3 está lenta. Encurte a frase e deixe o fundo escuro.
```

## 🎬 Como funciona

| Passo | O que acontece | Comando |
|---|---|---|
| 1. Escrever | Seu roteiro vira uma lista de cenas no `video.json` | `new meu-video` |
| 2. Falar | As suas gravações, ou a voz do computador, definem a duração de cada cena | automático |
| 3. Olhar | Uma imagem com todas as cenas. O `draft` faz um vídeo na metade do tamanho, para sentir o ritmo | `look meu-video` |
| 4. Finalizar | O vídeo final com som, `final.mp4`, e as legendas | `make meu-video` |

## 🛠️ Usar sem o Claude

Também funciona à mão. Na pasta da skill:

```bash
node awesome.mjs new meu-video
```

Abra `videos/meu-video/video.json` em qualquer editor de texto e troque as palavras. Depois:

```bash
node awesome.mjs look videos/meu-video
```

```bash
node awesome.mjs make videos/meu-video
```

## 🧩 As dez cenas

<p align="center"><img src="docs/media/scenes.jpg" width="100%" alt="Uma imagem de cada uma das dez cenas"></p>

| Cena | O que a forma vira |
|---|---|
| `hook` | O ponto final da sua primeira frase |
| `ask` | Uma barra de busca com uma pergunta |
| `message` | Um balão de conversa, com resposta |
| `app` | Um celular ou janela com o seu print |
| `number` | Um disco que conta até o número |
| `compare` | Uma barra num gráfico |
| `checklist` | Um cartão que se marca sozinho |
| `price` | Uma etiqueta de preço, antes e depois |
| `media` | Uma moldura para a sua foto ou vídeo |
| `end` | O botão, apertado |

Todas as opções estão em [docs/SCENES.md](docs/SCENES.md), em inglês. O movimento, as cores e os tempos estão em [docs/STYLE.md](docs/STYLE.md).

## 🎙️ A voz

| | Como | Bom para |
|---|---|---|
| **A sua voz** | Coloque `"voice": "linha-1.m4a"` na cena | Tudo, e com o melhor resultado |
| **A voz do computador** | Escreva a frase em `"say"` | Rascunho e ritmo |
| **Sem voz** | Não coloque nenhum dos dois | Vídeos só com texto |

Antes de publicar uma voz do computador, confira a licença dela. As vozes do sistema da Apple, por exemplo, são para uso pessoal e não comercial. Nenhuma voz vem neste repositório, e as prévias verticais acima, que tocam sem som, foram cronometradas com uma.

Para ver as vozes que você tem em um idioma:

```bash
node awesome.mjs voices pt-BR
```

## 🩹 Se algo der errado

| O que aparece | O que fazer |
|---|---|
| O Claude não usa a skill | Comece uma sessão nova e escreva "use a motion-awesome" |
| `MISSING` na checagem | Instale o programa, abra um terminal novo e confira de novo |
| `Google Chrome not found` | Aponte `CHROME_PATH` para onde o Chrome está |
| `video.json has a typo` | Normalmente falta uma vírgula ou aspas. Peça ao Claude para corrigir |
| Texto pequeno demais | Use menos palavras ou divida as linhas com `\|` |
| Um rosto ficou cortado | Use `focus` na cena `media`: 0 esquerda, 0.5 meio, 1 direita |
| `no voice for` um idioma | Adicione essa voz nos ajustes do sistema, grave as frases ou use `"narrator": false` |
| Está lento | Use `look` e `draft` enquanto trabalha e feche programas pesados |

Para atualizar, rode `git pull` na pasta da skill. Para remover, apague essa pasta.

## ⚠️ Cores fortes em tela cheia

O fundo muda de cor a cada cena. Se for demais para o seu público, use o mesmo `ground` em cenas vizinhas e faça menos cenas, mais longas.

## 🙏 Créditos

A forma, as cenas, o som e os guias são do **[MrGuibbs](https://instagram.com/mrguibbs)**. O renderizador em `engine/` vem do **[motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing)**, de **[Tejas Makwana](https://x.com/makwanatejas170)**. A fonte é a [Inter](https://rsms.me/inter/). Todos estão em [NOTICE](NOTICE).

Este é um projeto independente e não contém arquivos de outros cursos ou pacotes de motion.

## 📄 Licença

[Apache-2.0](LICENSE). Os vídeos que você faz são seus. As partes em `vendor/` mantêm as próprias licenças abertas, listadas em [NOTICE](NOTICE).
