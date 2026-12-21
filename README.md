# Odonto Petry — Site modelo (Vecttex)

Site completo e profissional para a clínica **Odonto Petry — Consultório
Dentário (Gravataí/RS)**, criado como **modelo de prospecção da Vecttex**
para o nicho de odontologia. Visual clean em teal/branco, com animações
suaves de rolagem que repetem ao subir e descer a página.

> **Atenção:** é um modelo de demonstração. Textos, fotos, tratamentos e
> depoimentos são editáveis e devem ser confirmados com a clínica antes de
> qualquer publicação oficial.

## Como rodar

Pré-requisito: Node.js LTS instalado.

No terminal do VS Code (PowerShell no Windows bloqueia `npm`, então use
`npm.cmd`):

```powershell
npm.cmd install
npm.cmd run dev
```

Depois abra o endereço que aparecer no terminal (geralmente
`http://localhost:5173`).

Para gerar a versão de produção:

```powershell
npm.cmd run build
```

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS 4
- Framer Motion (animações de scroll com `whileInView` e `once: false`,
  parallax leve e contadores animados)
- Lucide (ícones)

## Onde editar

Quase tudo fica em **`src/data.ts`** — nome, endereço, telefone, e-mail,
Instagram, horários, tratamentos e depoimentos. Troque os dados ali para
adaptar o modelo a outra clínica.

### WhatsApp

O botão principal de agendamento usa o WhatsApp oficial confirmado a
partir do Instagram da clínica: **(51) 99986-6081**, no link
`wa.me/5551999866081` com mensagem pré-preenchida. O **(51) 3490-3582**
fica como telefone fixo secundário na seção de contato. Para trocar
qualquer número, basta alterar `src/data.ts`.

## Seções

Hero animado com contadores · faixa de tratamentos em movimento · sobre e
diferenciais (cerca de 30 anos) · tratamentos · responsável técnico
(Antonio César Petry, CRO-RS 8247) · depoimentos (modelo) · localização
com mapa, horários e contato · chamada final · rodapé com CRO · botão
flutuante de WhatsApp.
