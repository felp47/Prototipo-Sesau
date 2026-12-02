# Pendências que dependem de validação da SESAU

Atualizado em 25/11/2026. Nenhum dado abaixo tem validação formal da SESAU.

## Base demonstrativa inicial (publicada no protótipo)

Fonte única: `app/lib/unidades.ts`. Oito unidades. As quatro primeiras têm os campos conferidos nas duas pesquisas
(`camacari_pesquisa.md` e `Dados_postos_saude_camacari.md`) e nas fichas do CNES/DATASUS.

| Unidade | CNES | Campos que ficaram de fora e por quê |
|---|---|---|
| USF Gravatá | 6636446 | Horário (fontes divergem); complemento "Dr. José Ramos da Silva" (não consta no CNES) |
| USF Gleba B | 2387824 | Telefone (CNES vazio; pesquisa B cita 3621-0263); horário; grafia "Cendes" a confirmar; nome "Irmã Dulce" |
| USF Parque Verde II | 9215867 | Telefone (CNES 3621-4763; outro número associado à farmácia); horário; nº 27 citado em documento de compras |
| USF Monte Gordo | 2388030 | Horário (valor só indexado ou secundário diverge do CNES) |

### Unidades incluídas por decisão da equipe do projeto (25/11/2026)

| Unidade | CNES | Decisão da equipe | Ponto de atenção para a SESAU |
|---|---|---|---|
| USF Nova Vitória | 2387883 | Endereço: Rua do Morro, s/n, CEP 42802-417 (igual ao CNES) | Carta de Serviços citaria Rua da Conquista |
| USF Ponto Certo | 6636381 | Av. Industrial Urbana e Rua Industrial Urbano são a mesma via | — |
| USF Nova Aliança | 2387840 | Corrigido para a nova sede: Travessa Teresina, atrás da Base Comunitária da PM, Renascer (PHOC II) — Prefeitura, 04/11/2024. CEP da via: 42804-589 (ViaCEP) | Número do imóvel. CNES ainda mostra Rua Acupe, s/n, CEP 42800-970. Valor descartado: Rua Acupe, 28, Gleba C, CEP 42805-170 |
| UBS Arembepe | 2387948 | Tipo UBS; também cadastrada como UBS de Arembepe Iraci Cardoso; Loteamento Vilarejo (Travessa do Robalo); (71) 3624-1913 | No CNES consta "UBS DE AREMBEPE", sem "Iraci Cardoso". O CEP 42830-558 corresponde à 2ª Travessa Ágata no ViaCEP |

### Horários encontrados no CNES, não exibidos

| Unidade | CNES (atualização local em 2026) | Outros valores nas pesquisas |
|---|---|---|
| USF Gravatá | Seg a Sex, 07h30 às 17h | 08h às 17h (Carta de Serviços indexada, não lida) |
| USF Gleba B | Seg a Sex, 07h30 às 17h | Seg a Sáb, 07h às 19h (Prefeitura, 2022); 08h às 17h |
| USF Parque Verde II | Seg a Sex, 07h30 às 17h | 08h às 17h (Prefeitura, 2016) |
| USF Monte Gordo | Seg a Sex, 07h30 às 16h30 | 08h às 17h (Carta indexada ou diretório secundário) |
| USF Nova Vitória, Ponto Certo e Nova Aliança | Não consultado nesta etapa | Divergem nas pesquisas |
| UBS Arembepe | Seg a Sex, 07h às 16h | 08h às 17h (Carta indexada) |

### Coordenadas

Não cadastradas. O CNES informa coordenadas, mas a da USF Monte Gordo aponta para a região da Sede,
longe da orla; por isso elas não são confiáveis sem conferência.

## Unidades avaliadas e não incluídas

| Unidade | CNES | Motivo | O que confirmar |
|---|---|---|---|
| USF Arembepe (Costa) | — | Rótulo antigo do protótipo. A equipe confirmou que USF Arembepe e UBS Arembepe são a mesma unidade; o rótulo "(Costa)" segue sem confirmação | Se é a mesma unidade |
| USF/UBS Gleba E | 2387859 | Tipo divergente (USF na Prefeitura, UBS no CNES); lista municipal de 29/01/2025 cita as duas | Tipo e se é uma só unidade |
| Demais 29 fichas da pesquisa B | — | Não constam como perfil na pesquisa A | Validação pela SESAU |

Atenção: a USF Gravatá (6636446) e a UBS do Gravatá (2387832, Rua do Canal) são registros distintos no CNES.

## Valores antigos do protótipo, sem respaldo (retirados)

| Unidade | Campo | Valores |
|---|---|---|
| USF Nova Vitória | Endereço | Rua Central, s/n; Rua Bahia, s/n |
| USF Nova Vitória | Telefone | 3622-7900; 3622-6410 |
| USF Nova Vitória | Horário | 07h30 às 16h30; 07h às 17h |
| UBS Arembepe | Endereço | Av. Bernardo Spector, s/n; Estrada do Coco, km 26 |
| UBS Arembepe | Telefone | 3624-1188; 3624-1180 |
| UBS Arembepe | Horário | 07h às 17h |
| USF Ponto Certo | Endereço | Rua da Linha, 142; Av. Leste, 220 |
| USF Ponto Certo | Telefone | 3622-7945; 3622-6455 |
| USF Ponto Certo | Horário | 08h às 16h30; 07h às 17h |
| USF Gravatá | Endereço | Rua da Amizade, s/n; Rua Nova do Gravatá, s/n |
| USF Gravatá | Telefone e farmácia | 3622-7714; farmácia 08h às 16h30 |
| USF Gleba B | Endereço, telefone e farmácia | Av. Eixo Urbano Central; 3622-6800; farmácia 08h às 17h |
| USF Parque Verde II | Endereço, telefone e horário | Av. Rio Camaçari; 3622-6490; 08h às 16h30 |
| USF Gleba E | Endereço, telefone e horário | Rua das Flores; 3622-6532; 08h às 16h30 |
| USF Arembepe (Costa) | Endereço, telefone e horário | Estrada do Coco, km 26; 3624-1185; 08h às 16h30 |
| USF Monte Gordo | Endereço, telefone e horário | Rua Principal, 40; 3624-2210; 07h às 17h |

Serviços antigos que divergiam entre cartão e Detalhes:

| Unidade | Nos dois lugares | Só no cartão | Só em Detalhes |
|---|---|---|---|
| USF Nova Vitória | Clínico geral, Vacinação, Farmácia básica | — | Pediatria, Pré-natal |
| UBS Arembepe | Vacinação | Coleta de exames, Ambulatório | Clínico geral, Odontologia, Curativos, Farmácia básica |
| USF Ponto Certo | Saúde da mulher, Hiperdia | Odontologia | Clínico geral, Vacinação |

## Outros dados ainda exibidos que precisam de confirmação

- **Total de unidades:** o "38" foi retirado de Farmácia e Prevenção. Prefeitura, dez/2023: 38 USF e 4 UBS. CNES, nov/2026: 39 USF e 3 UBS.
- **Remédios por unidade:** a relação entre medicamento e unidade é exemplo, sem confirmação (Remédios nos Postos e lista REMUME).
- **BCG:** "terças e quintas" e o polo foram retirados. A Prefeitura (11/01/2025) publicou outra escala, sem confirmação de vigência.
- **Vacinação:** horário geral 08h às 16h (Prefeitura, 11/01/2025), sem confirmação de vigência.
- **Farmácia Central:** telefone oculto (3622-7712, ramal 204, ou 3621-6824); horário 07h30 às 16h30 ou 07h às 18h.
- **CAPS:** nomes, bairros e horários são fictícios. Endereços e telefones ocultos, inclusive o do Grupo de Apoio a Familiares.
- **Situação de funcionamento:** todos os selos fixos foram retirados ("Aberta", "Ativo", "Aberto Hoje", "Atendimento Ativo" e "Farmácia em Atendimento").
- **Contato da SESAU:** (71) 3621-6824 e a pessoa responsável constam no diretório da Prefeitura. A pesquisa B cita 3644-8315, não localizado lá.
- E-mail da Ouvidoria, WhatsApp e indicadores de Prevenção.
- Lista oficial de postos, UPAs e CAPS com endereço, telefone, horário e coordenadas.

## Textos simplificados na Etapa 6 (01/12/2026): conteúdo mantido, sem confirmação

Os textos foram reescritos em linguagem simples. As informações abaixo continuam iguais às das telas originais e ainda precisam de confirmação da SESAU:

- **UPAs:** unidades em Gleba A, Pedreira do Abraão, Monte Gordo e Arembepe.
- **Farmácia Integrada de Arembepe:** endereço (BA-099, km 25), telefone (71) 3624-1189 e horário das 8h às 16h.
- **Centro de Infectologia:** endereço, telefone (71) 3622-7722, horário das 7h às 16h, CNES 2528194, prazo de 30 minutos para o resultado do teste e atendimento sem agendamento.
- **Farmácia:** validade das receitas (antibióticos 10 dias, controlados 30 dias, uso contínuo 180 dias), documentos para retirada, prazo de 5 a 10 dias úteis para as fórmulas (48 horas nos casos prioritários) e as quatro etapas para pedir fórmulas e materiais.
- **Prazos dos formulários:** Ouvidoria (30 dias), transporte para tratamento (pedido com 10 dias de antecedência e entrega de documentos em até 5 dias úteis), Vigilância Sanitária (visita em até 15 dias úteis) e zoonoses (visita em até 5 dias úteis).
- **Ouvidoria:** e-mail ouvidoria.sus@camacari.ba.gov.br, telefone (71) 3622-7700 e horário das 8h às 17h.
- **Odontomóvel:** senhas a partir das 7h.

Textos retirados ou trocados por não terem base:

- **Prevenção:** saiu o selo "Vigilância em Tempo Real" e o aviso "Sistema de Alerta Epidemiológico Ativo" passou a "Boletim da semana 16 de 2025".
- **Página inicial:** o selo "Estoque Online" passou a "Farmácia". O portal não mostra o estoque em tempo real.
- **Vacinação:** "Campanha em Andamento" passou a "Campanha de vacinação" e "Ver Postos Abertos" passou a "Ver postos de saúde".
- **WhatsApp:** o botão "WhatsApp Saúde" levava à página da Ouvidoria e passou a se chamar "Fale com a Ouvidoria". O número do WhatsApp continua pendente.
- **Carta de Serviços:** "Baixar Carta de Serviços (PDF)" passou a "Abrir Carta de Serviços", porque o link abre o site da Carta, não um PDF.

## VLibras (Etapa 5, 01/12/2026)

- O widget oficial é gratuito e de código aberto, segundo o gov.br. A página oficial não informa termos de uso nem regras específicas para prefeituras.
- Antes da publicação oficial, a SESAU ou a equipe de TI da Prefeitura deve confirmar o uso com o projeto VLibras (gov.br).
- A personalização do avatar é exclusiva de instituições parceiras e não foi usada.

## Materiais provisórios

- **Fotografias** (`public/images`): provisórias; não são registros reais da SESAU.
- **Logotipo:** aguarda confirmação da versão oficial.
- **`/home-roxo`:** mantida sem alterações até validação institucional do conteúdo exclusivo.

## Melhoria futura: mapa interativo (Etapa 9)

Avaliar Leaflet com OpenStreetMap somente após receber uma lista institucional validada de
unidades, endereços e coordenadas. Definir antes o provedor de mapas, os créditos obrigatórios
e o uso por teclado e leitor de tela.
