// Todos os textos e dados do site. Fictício: preços, avaliações, números, equipe, horário e endereço são exemplos.

export const hero = {
  selo: 'Salão de beleza em BH',
  titulo: 'Seu cabelo',
  tituloFim: 'em',
  destaque: 'outra luz.',
  texto: 'Corte, cor e cuidado feitos com calma, do jeito que você merece. Aqui toda cliente é tratada como a mais importante do dia.',
  botao: 'Marcar meu horário',
  foto: { slug: 'hero', alt: 'Mulher de cabelo castanho ondulado com mechas douradas, olhando para baixo' },
};

export const servicos = [
  { id: 'corte', nome: 'Corte', frase: 'Do acerto nas pontas à mudança de visual, pensado para o seu rosto e a sua rotina.', preco: 'a partir de R$ 90', foto: 'corte', alt: 'Cabelo castanho liso em corte reto na altura do ombro, visto de costas' },
  { id: 'cor', nome: 'Coloração e mechas', frase: 'Loiros, morenas iluminadas e coloração com tom escolhido junto com você.', preco: 'a partir de R$ 280', foto: 'cor', alt: 'Duas mulheres de costas com cabelos ondulados, um loiro e um castanho iluminado' },
  { id: 'tratamentos', nome: 'Tratamentos', frase: 'Hidratação e reconstrução para devolver força, maciez e brilho aos fios.', preco: 'a partir de R$ 120', foto: 'tratamento', alt: 'Cabelo castanho longo, liso e brilhante, ao lado de flores brancas' },
  { id: 'escova', nome: 'Escova e penteado', frase: 'Para o dia a dia, para a festa ou para o grande dia.', preco: 'a partir de R$ 70', foto: 'escova', alt: 'Cabeleireira fazendo escova com secador e escova redonda' },
  { id: 'manicure', nome: 'Manicure', frase: 'Unhas bem cuidadas, com esmaltação caprichada e sem pressa.', preco: 'a partir de R$ 45', foto: 'manicure', alt: 'Manicure cuidando das unhas de uma cliente' },
  { id: 'sobrancelha', nome: 'Sobrancelha', frase: 'Design que respeita o seu formato natural e valoriza o olhar.', preco: 'a partir de R$ 40', foto: 'sobrancelha', alt: 'Close de olho e sobrancelha com maquiagem suave' },
];

export const resultados = {
  titulo: 'Resultados que',
  destaque: 'se veem de longe.',
  texto: 'Arraste a luz sobre a foto e veja o que um bom cuidado faz pelo cabelo.',
  comparador: { foto: 'comparador', alt: 'Cabelo longo com mechas loiras e ondas, visto de costas', rotulo: 'Simulação ilustrativa' },
  galeria: [
    { foto: 'res-penteado', servico: 'Penteado', alt: 'Penteado preso com ondas e pequenas flores brancas' },
    { foto: 'res-morena', servico: 'Morena iluminada', alt: 'Cabelo escuro longo e ondulado, visto de costas' },
    { foto: 'res-cachos', servico: 'Cachos definidos', alt: 'Mulher de perfil com cabelo castanho cacheado, longo e volumoso' },
    { foto: 'res-aplique', servico: 'Aplique de mega hair', alt: 'Mãos aplicando mega hair em cabelo loiro no salão' },
    { foto: 'res-loiro', servico: 'Loiro escovado', alt: 'Escova redonda modelando cabelo loiro longo' },
    { foto: 'res-aplicacao', servico: 'Loiro platinado', alt: 'Cabelo loiro platinado longo e liso, visto de costas no salão' },
  ],
};

export const marcas = {
  titulo: 'As marcas que cuidam',
  destaque: 'do seu cabelo.',
  itens: [
    { nome: 'Braé', arquivo: 'brae.png', w: 552 },
    { nome: 'L’Oréal Professionnel', arquivo: 'loreal-professionnel.png', w: 475 },
    { nome: 'Cadiveu Professional', arquivo: 'cadiveu.png', w: 435 },
    { nome: 'Kérastase', arquivo: 'kerastase.png', w: 210 },
    { nome: 'Lowell Professional', arquivo: 'lowell.png', w: 478 },
    { nome: 'Wella', arquivo: 'wella.png', w: 194 },
    { nome: 'Natura', arquivo: 'natura.png', w: 522 },
    { nome: 'Schwarzkopf Professional', arquivo: 'schwarzkopf-professional.png', w: 215 },
    { nome: 'O Boticário', arquivo: 'boticario.png', w: 923 },
    { nome: 'Redken', arquivo: 'redken.png', w: 430 },
  ],
};

export const avaliacoes = {
  titulo: 'Quem vem,',
  destaque: 'volta.',
  media: 4.9,
  total: 128,
  itens: [
    { nome: 'Camila', servico: 'Coloração e mechas', nota: 5, texto: 'Saí me sentindo outra mulher. Atendimento de salão chique, pertinho de casa.' },
    { nome: 'Juliana', servico: 'Tratamentos', nota: 5, texto: 'Meu cabelo estava pedindo socorro. Duas sessões e o brilho voltou de verdade.' },
    { nome: 'Patrícia', servico: 'Corte', nota: 5, texto: 'Ouviram o que eu queria antes de pegar a tesoura. Corte perfeito para a minha rotina.' },
    { nome: 'Renata', servico: 'Escova e penteado', nota: 5, texto: 'Fiz o penteado do casamento da minha irmã e durou a festa inteira.' },
    { nome: 'Aline', servico: 'Manicure', nota: 4, texto: 'Ambiente tranquilo, café gostoso e unhas impecáveis. Virei cliente.' },
  ],
  pergunta: 'Como está seu cabelo hoje?',
  perguntaTexto: 'Toque nas estrelas e veja o cuidado que a gente sugere.',
};

export const espaco = {
  titulo: 'Um espaço feito',
  destaque: 'para você desacelerar.',
  texto: 'Luz natural, cadeiras confortáveis, café passado na hora e tempo para cada cliente. Nada de correria.',
  fotos: [
    { foto: 'espaco-salao', alt: 'Salão claro com espelho arredondado e cabeleireiras atendendo' },
    { foto: 'espaco-lavatorio', alt: 'Cliente no lavatório recebendo massagem no couro cabeludo' },
    { foto: 'espaco-cadeiras', alt: 'Cadeiras de salão em frente a uma bancada branca com espelho' },
  ],
  equipe: [
    { nome: 'Helena', papel: 'Cortes e escovas', foto: 'equipe-corte', alt: 'Mãos de cabeleireira cortando uma mecha com tesoura e pente' },
    { nome: 'Marina', papel: 'Cor e mechas', foto: 'equipe-cor', alt: 'Mãos segurando escovas, tesoura e pincel de coloração' },
    { nome: 'Bia', papel: 'Unhas e sobrancelha', foto: 'equipe-unhas', alt: 'Mão com unhas francesinhas segurando uma pequena flor' },
  ],
};

export const passos = [
  { titulo: 'Escolha o cuidado', texto: 'Veja os serviços e toque em "Marcar" no que combina com você.' },
  { titulo: 'Chame no WhatsApp', texto: 'A mensagem já vai pronta. A gente responde com os horários livres.' },
  { titulo: 'Venha relaxar', texto: 'Chegue alguns minutos antes, aceite um café e deixe o resto com a gente.' },
];

export const horario = [
  { dias: 'Terça a sexta', horas: '9h às 20h' },
  { dias: 'Sábado', horas: '8h às 18h' },
];

export const bairro = 'Santa Tereza, Belo Horizonte';

export const faq = [
  { p: 'Quanto custa cada serviço?', r: 'Os valores da página são a partir de, porque o preço final depende do comprimento e do volume do cabelo. Pelo WhatsApp a gente passa o valor certinho antes de marcar.' },
  { p: 'Quanto tempo dura uma coloração com mechas?', r: 'Entre duas horas e meia e quatro horas, dependendo da técnica e do tamanho do cabelo. Avisamos a estimativa na hora de marcar.' },
  { p: 'Vocês fazem teste de mecha?', r: 'Sim. Em mudanças grandes de cor fazemos o teste antes, sem custo, para garantir o resultado e a saúde do fio.' },
  { p: 'Quais formas de pagamento vocês aceitam?', r: 'Pix, cartão de débito e crédito (em até 3 vezes nos serviços de cor) e dinheiro.' },
  { p: 'Tem estacionamento?', r: 'Há vagas na rua em frente e um estacionamento conveniado a uma quadra.' },
  { p: 'E se eu me atrasar?', r: 'Tolerância de 15 minutos. Depois disso, tentamos encaixar no mesmo dia ou remarcar sem custo.' },
  { p: 'Atendem crianças?', r: 'Sim, corte infantil a partir de 4 anos, sempre com um responsável junto.' },
];

export const chamadaFinal = {
  titulo: 'Hoje é o seu',
  destaque: 'dia de luz.',
  texto: 'Escolha o horário pelo WhatsApp. A gente cuida do resto.',
  botao: 'Marcar pelo WhatsApp',
};

export const rodape = {
  aviso: 'Projeto conceitual de portfólio da Alcavo. Salão fictício; preços, avaliações, equipe, horários e números são exemplos. Os logos são marcas de seus donos e não indicam parceria.',
};
