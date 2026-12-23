# Landing Page — Alexandro Lira | Caça-vazamentos

Site estático desenvolvido com HTML5, CSS3 e JavaScript puro. Preparado para publicação no GitHub Pages, sem servidor, banco de dados ou dependências de compilação.

## Arquivos

- `index.html` — estrutura, conteúdo e metadados SEO/Open Graph.
- `style.css` — identidade visual e layout responsivo.
- `script.js` — formulário para WhatsApp, parâmetros UTM e ano automático.
- `favicon.svg` — ícone vetorial com as iniciais AL.

## Publicar no GitHub Pages

1. Entre no GitHub e abra o repositório `caca-vazamento` (ou crie um repositório público com esse nome).
2. Envie os arquivos `index.html`, `style.css`, `script.js` e `favicon.svg` para a raiz do repositório. O `README.md` também pode ficar na raiz.
3. Faça commit das alterações na branch `main`.
4. No repositório, acesse **Settings → Pages**.
5. Em **Build and deployment**, escolha **Deploy from a branch**.
6. Em **Branch**, selecione `main` e a pasta `/(root)`.
7. Clique em **Save**. Aguarde a publicação e acesse o endereço informado pelo GitHub Pages.

## WhatsApp e rastreamento

- Os botões da landing page usam o link exclusivo de origem **Landing Page**, apontando para `5571987055787`.
- O link exclusivo do Perfil da Empresa no Google é:
  `https://wa.me/5571987055787?text=Ol%C3%A1%21%20Encontrei%20seu%20contato%20pelo%20Google%20e%20gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20ca%C3%A7a-vazamentos.`
- Configure esse segundo link diretamente no botão de WhatsApp do Perfil da Empresa no Google. Não o utilize nos botões desta landing page.
- O formulário abre o WhatsApp com os campos organizados. O visitante precisa confirmar o envio no WhatsApp; nenhum dado é enviado ou armazenado por este site.
- Parâmetros `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` e `utm_term` são adicionados à mensagem do formulário quando estiverem presentes na URL.

## Inserir fotografias reais

Os espaços de fotografia são marcadores visuais intencionais, não imagens de serviços realizados. Para inserir imagens autorizadas:

1. Crie uma pasta `images` na raiz.
2. Adicione fotografias reais e otimizadas, por exemplo `alexandro.jpg`, `atendimento-01.jpg`, `equipamento-01.jpg`.
3. No `index.html`, substitua os blocos `.visual-placeholder`, `.photo-placeholder` e `.gallery-slot` por elementos `<img>` com caminhos relativos, por exemplo:
   `<img src="images/alexandro.jpg" alt="Alexandro Lira, profissional de caça-vazamentos">`
4. Ajuste `object-fit: cover` e `object-position` no CSS conforme o enquadramento.

Não publique avaliações, nomes ou fotografias de clientes sem autorização.

## SEO antes de publicar

O título e a descrição estão configurados sem localização presumida. Depois de publicar, adicione a URL pública canônica e, se desejar, uma imagem real de compartilhamento social (`og:image`) no `<head>` do `index.html`. Não use uma imagem ilustrativa como se fosse registro de serviço.

## Testes realizados / checklist

- Estrutura dos quatro arquivos e referências locais conferidas.
- Links de WhatsApp conferidos: número `5571987055787` e mensagens distintas para Landing Page e Google.
- Formulário: campos obrigatórios, validação nativa, montagem da mensagem, codificação de caracteres e abertura do WhatsApp implementadas.
- Accordion: implementado com `<details>` e `<summary>`, sem dependência externa.
- Responsividade: regras para telas pequenas, tablets e desktop; prevenção de overflow horizontal por `box-sizing`, larguras fluidas e grids adaptáveis.
- O teste final em produção depende da publicação no GitHub Pages e da abertura dos links em dispositivos/navegadores reais. O envio efetivo da mensagem depende da confirmação do visitante no WhatsApp.
