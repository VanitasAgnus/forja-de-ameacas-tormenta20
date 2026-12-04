# Forja de Ameaças — Tormenta20

**Oficina digital para criar ameaças, montar encontros e gerar tesouros e recompensas para suas aventuras em Arton.**

[**Acessar a Forja de Ameaças**](https://vanitasagnus.github.io/forja-de-ameacas-tormenta20/)

A Forja de Ameaças é uma ferramenta de apoio para mestres de **Tormenta20 — Edição Jogo do Ano**. Esta documentação acompanha a versão **v3** da aplicação. O projeto reúne, em uma única página, um criador guiado de criaturas, ferramentas de preparação de encontros, geradores aleatórios, um bestiário pessoal e tabelas de referência.

---

## Atualização v3

A versão v3 reúne a aplicação em uma página HTML única e aprimora a experiência de criação e preparação de sessões. O Criador de Ameaças mantém o fluxo guiado em sete etapas, com edição das características da criatura e acompanhamento da ficha durante a montagem. A interface inclui recursos de organização e edição de habilidades, campos de ficha e controles para ajustar os dados criados.

Também estão disponíveis ferramentas integradas para montar encontros, gerar sugestões aleatórias por ambiente e faixa de desafio, produzir tesouros e recompensas, consultar parâmetros de criaturas e administrar um bestiário local. Resultados do gerador de encontros podem ser enviados diretamente à Calculadora de Encontros para continuar a preparação.

> **Nota de versão:** a v3 é a versão atualmente publicada no site. Os dados do Bestiário continuam armazenados localmente no navegador; mantenha backups JSON para preservar suas ameaças.

---

## O que você encontra na ferramenta

### 1. Criador de Ameaças

O criador organiza a construção de uma criatura em sete etapas. A ficha pode ser acompanhada durante o preenchimento e ajustada conforme a proposta da ameaça.

| Etapa | O que define |
|---|---|
| **1 — Conceito, Tipo, Tamanho & Papel** | Identidade da criatura, sua origem ou natureza, porte e função no combate. |
| **2 — Nível de Desafio (ND) & Patamar** | Nível de desafio pretendido e patamar de referência para a criação. |
| **3 — Estatísticas de Combate** | Valores defensivos e demais estatísticas centrais para o confronto. |
| **4 — Ataques & Dano Médio** | Ataques da criatura e seus valores de dano. |
| **5 — Habilidades & Poderes** | Capacidades especiais, poderes e recursos que dão personalidade mecânica à ameaça. |
| **6 — Atributos & Perícias** | Atributos e perícias relevantes para a ficha. |
| **7 — Equipamento, Tesouro & Recursos Extraíveis** | Itens carregados, recompensas e materiais que podem ser obtidos da criatura. |

A ferramenta também disponibiliza exemplos prontos para servir de ponto de partida. Ao concluir a criação, use as opções da própria ficha para copiar, imprimir, exportar ou guardar a ameaça, conforme os comandos disponíveis na interface.

### 2. Calculadora de Encontros & Desafios Compostos

Ajuda a planejar confrontos com mais de uma criatura e avaliar a composição do grupo de inimigos.

- Adicione as ameaças que participarão do encontro.
- Ajuste a quantidade de cada criatura.
- Consulte os dados do encontro e os alertas de composição.
- Confira informações de XP e tesouro associadas às criaturas incluídas.
- Use as sugestões do gerador aleatório para adicionar ameaças ao encontro e recalcular a composição.

### 3. Gerador de Encontros Aleatórios

Gera sugestões de encontros por ambiente, com opções de referência de fonte e faixa de ND. Inclui uma checagem de encontro aleatório com bônus cumulativo e permite enviar a sugestão gerada diretamente para a calculadora.

### 4. Gerador de Tesouros & Recompensas

Ferramenta para gerar recompensas e tesouros, auxiliando na distribuição de riquezas, itens e outros recursos encontrados durante a aventura. Oferece modos de recompensa e opções de resultado para apoiar diferentes situações de jogo.

### 5. Bestiário Salvo & Backup JSON

Permite guardar, visualizar e administrar ameaças criadas para reutilizá-las em outras sessões.

O bestiário também conta com recursos de backup em JSON, permitindo exportar os dados salvos e importá-los novamente quando necessário.

> **Importante:** os dados guardados no navegador ficam associados ao armazenamento local daquele navegador e dispositivo. Eles não são sincronizados automaticamente entre computadores ou navegadores. Exporte o backup JSON periodicamente para evitar perder suas fichas.

### 6. Parâmetros de Criaturas — Tabela 2-3

Tabela de consulta dos parâmetros de criaturas por **Nível de Desafio** e papel de combate. A interface permite alternar entre as referências de:

- **Solo**
- **Lacaio**
- **Especial**

Os valores servem como apoio durante a criação e o ajuste de ameaças.

---

## Glossário

| Abreviação | Significado |
|---|---|
| **ND** | Nível de Desafio. Referência do desafio oferecido por uma ameaça. |
| **PV** | Pontos de Vida. Quanto dano a criatura pode suportar antes de cair. |
| **PM** | Pontos de Mana. Recurso gasto por habilidades que exigem mana. |
| **CD** | Classe de Dificuldade. Número que os personagens precisam alcançar em testes para resistir a um efeito ou superar um desafio. |
| **RD** | Redução de Dano. Reduz o dano sofrido conforme o valor indicado. |
| **XP** | Pontos de experiência concedidos pelo desafio. |
| **TC** | Tibares de cobre. |
| **T$** | Tibares. Símbolo monetário usado pelo sistema. |
| **TO** | Tibares de ouro. |

---

## Como começar

1. Abra a [Forja de Ameaças](https://vanitasagnus.github.io/forja-de-ameacas-tormenta20/).
2. Entre no **Criador de Ameaças** e percorra as sete etapas para montar sua criatura.
3. Consulte a ficha e ajuste os valores de acordo com o papel que ela terá na aventura.
4. Guarde as criaturas importantes no **Bestiário Salvo**.
5. Use a calculadora para reunir ameaças e preparar encontros.
6. Gere tesouros e recompensas quando precisar.
7. Faça backups JSON do seu bestiário para preservar suas criações.

---

## Tecnologias

- HTML5
- CSS
- JavaScript
- Tailwind CSS via CDN
- Google Fonts

A aplicação é executada diretamente no navegador, sem necessidade de instalação ou processo de compilação.

## Observações

- A ferramenta é um apoio à preparação de sessões. O mestre continua livre para ajustar os resultados ao grupo, à aventura e ao ritmo da mesa.
- Confira os valores e as regras nos livros oficiais de Tormenta20 sempre que precisar de uma referência normativa.
- **Tormenta20** e seus materiais são propriedade de seus respectivos titulares. Este é um projeto independente de fã, sem vínculo oficial ou endosso dos detentores da marca.

---

**Forja de Ameaças — Tormenta20**  
*Forje criaturas. Prepare desafios. Povoе Arton de perigos.*
