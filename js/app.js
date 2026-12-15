const LISTA_NDS = [
      '1/4', '1/2', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10',
      '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', 'S', 'S+'
    ];

    const TABELA_2_3 = {
      Solo: {
        '1/4': { atq: 6,  dano: 8,   def: 11, resForte: 3,  resMedia: 0,  resFraca: -2, pv: 7,    cd: 12 },
        '1/2': { atq: 7,  dano: 10,  def: 14, resForte: 6,  resMedia: 3,  resFraca: -1, pv: 15,   cd: 13 },
        '1':   { atq: 9,  dano: 15,  def: 16, resForte: 11, resMedia: 5,  resFraca: 0,  pv: 35,   cd: 14 },
        '2':   { atq: 12, dano: 18,  def: 19, resForte: 13, resMedia: 7,  resFraca: 2,  pv: 70,   cd: 16 },
        '3':   { atq: 14, dano: 21,  def: 21, resForte: 15, resMedia: 9,  resFraca: 3,  pv: 105,  cd: 17 },
        '4':   { atq: 16, dano: 24,  def: 23, resForte: 16, resMedia: 10, resFraca: 4,  pv: 140,  cd: 18 },
        '5':   { atq: 17, dano: 40,  def: 24, resForte: 17, resMedia: 11, resFraca: 5,  pv: 200,  cd: 20 },
        '6':   { atq: 20, dano: 56,  def: 27, resForte: 18, resMedia: 12, resFraca: 6,  pv: 240,  cd: 22 },
        '7':   { atq: 24, dano: 62,  def: 31, resForte: 20, resMedia: 14, resFraca: 7,  pv: 280,  cd: 24 },
        '8':   { atq: 26, dano: 68,  def: 33, resForte: 21, resMedia: 15, resFraca: 8,  pv: 320,  cd: 26 },
        '9':   { atq: 27, dano: 74,  def: 34, resForte: 21, resMedia: 15, resFraca: 9,  pv: 360,  cd: 28 },
        '10':  { atq: 29, dano: 80,  def: 36, resForte: 22, resMedia: 16, resFraca: 10, pv: 400,  cd: 30 },
        '11':  { atq: 34, dano: 130, def: 41, resForte: 24, resMedia: 18, resFraca: 11, pv: 550,  cd: 31 },
        '12':  { atq: 36, dano: 144, def: 43, resForte: 26, resMedia: 20, resFraca: 12, pv: 600,  cd: 33 },
        '13':  { atq: 37, dano: 158, def: 44, resForte: 26, resMedia: 20, resFraca: 13, pv: 650,  cd: 35 },
        '14':  { atq: 39, dano: 172, def: 46, resForte: 28, resMedia: 22, resFraca: 14, pv: 700,  cd: 38 },
        '15':  { atq: 43, dano: 186, def: 50, resForte: 28, resMedia: 22, resFraca: 15, pv: 750,  cd: 40 },
        '16':  { atq: 46, dano: 200, def: 53, resForte: 30, resMedia: 24, resFraca: 16, pv: 800,  cd: 42 },
        '17':  { atq: 47, dano: 270, def: 54, resForte: 30, resMedia: 24, resFraca: 17, pv: 1020, cd: 44 },
        '18':  { atq: 49, dano: 288, def: 56, resForte: 32, resMedia: 26, resFraca: 18, pv: 1080, cd: 47 },
        '19':  { atq: 52, dano: 306, def: 59, resForte: 32, resMedia: 26, resFraca: 19, pv: 1140, cd: 47 },
        '20':  { atq: 54, dano: 324, def: 61, resForte: 34, resMedia: 28, resFraca: 20, pv: 1200, cd: 49 },
        'S':   { atq: 58, dano: 360, def: 65, resForte: 36, resMedia: 30, resFraca: 22, pv: 2500, cd: 51 },
        'S+':  { atq: 65, dano: 500, def: 70, resForte: 38, resMedia: 33, resFraca: 25, pv: 4000, cd: 55 }
      },
      Lacaio: {
        '1/4': { atq: 7,  dano: 9,   def: 10, resForte: 2,  resMedia: 0,  resFraca: -1, pv: 4,    cd: 12 },
        '1/2': { atq: 9,  dano: 11,  def: 13, resForte: 5,  resMedia: 3,  resFraca: 0,  pv: 6,    cd: 13 },
        '1':   { atq: 11, dano: 17,  def: 15, resForte: 10, resMedia: 5,  resFraca: 1,  pv: 9,    cd: 14 },
        '2':   { atq: 14, dano: 21,  def: 18, resForte: 12, resMedia: 7,  resFraca: 3,  pv: 14,   cd: 16 },
        '3':   { atq: 16, dano: 24,  def: 20, resForte: 14, resMedia: 9,  resFraca: 4,  pv: 21,   cd: 17 },
        '4':   { atq: 17, dano: 32,  def: 22, resForte: 15, resMedia: 10, resFraca: 5,  pv: 28,   cd: 18 },
        '5':   { atq: 20, dano: 56,  def: 23, resForte: 16, resMedia: 11, resFraca: 6,  pv: 40,   cd: 20 },
        '6':   { atq: 24, dano: 62,  def: 26, resForte: 17, resMedia: 12, resFraca: 7,  pv: 48,   cd: 22 },
        '7':   { atq: 26, dano: 68,  def: 30, resForte: 19, resMedia: 14, resFraca: 8,  pv: 56,   cd: 24 },
        '8':   { atq: 27, dano: 74,  def: 32, resForte: 20, resMedia: 15, resFraca: 9,  pv: 64,   cd: 26 },
        '9':   { atq: 29, dano: 80,  def: 33, resForte: 20, resMedia: 15, resFraca: 10, pv: 72,   cd: 28 },
        '10':  { atq: 34, dano: 105, def: 35, resForte: 21, resMedia: 16, resFraca: 11, pv: 80,   cd: 30 },
        '11':  { atq: 36, dano: 144, def: 40, resForte: 23, resMedia: 18, resFraca: 12, pv: 110,  cd: 31 },
        '12':  { atq: 37, dano: 158, def: 42, resForte: 25, resMedia: 20, resFraca: 13, pv: 120,  cd: 33 },
        '13':  { atq: 39, dano: 172, def: 43, resForte: 25, resMedia: 20, resFraca: 14, pv: 130,  cd: 35 },
        '14':  { atq: 43, dano: 186, def: 45, resForte: 27, resMedia: 22, resFraca: 15, pv: 140,  cd: 38 },
        '15':  { atq: 46, dano: 200, def: 49, resForte: 27, resMedia: 22, resFraca: 16, pv: 150,  cd: 40 },
        '16':  { atq: 47, dano: 235, def: 52, resForte: 29, resMedia: 24, resFraca: 17, pv: 160,  cd: 42 },
        '17':  { atq: 49, dano: 288, def: 53, resForte: 29, resMedia: 24, resFraca: 18, pv: 204,  cd: 44 },
        '18':  { atq: 52, dano: 306, def: 55, resForte: 31, resMedia: 26, resFraca: 19, pv: 216,  cd: 47 },
        '19':  { atq: 54, dano: 324, def: 58, resForte: 31, resMedia: 26, resFraca: 20, pv: 228,  cd: 47 },
        '20':  { atq: 56, dano: 344, def: 60, resForte: 33, resMedia: 28, resFraca: 21, pv: 240,  cd: 49 },
        'S':   { atq: 60, dano: 385, def: 64, resForte: 35, resMedia: 30, resFraca: 23, pv: 500,  cd: 51 },
        'S+':  { atq: 67, dano: 540, def: 69, resForte: 37, resMedia: 33, resFraca: 26, pv: 800,  cd: 55 }
      },
      Especial: {
        '1/4': { atq: 4,  dano: 8,   def: 11, resForte: 3,  resMedia: 0,  resFraca: -2, pv: 5,    cd: 14 },
        '1/2': { atq: 5,  dano: 10,  def: 12, resForte: 6,  resMedia: 3,  resFraca: -1, pv: 11,   cd: 15 },
        '1':   { atq: 7,  dano: 15,  def: 14, resForte: 11, resMedia: 5,  resFraca: 0,  pv: 25,   cd: 16 },
        '2':   { atq: 10, dano: 18,  def: 17, resForte: 13, resMedia: 7,  resFraca: 2,  pv: 49,   cd: 18 },
        '3':   { atq: 12, dano: 21,  def: 19, resForte: 15, resMedia: 9,  resFraca: 3,  pv: 74,   cd: 19 },
        '4':   { atq: 14, dano: 24,  def: 21, resForte: 16, resMedia: 10, resFraca: 4,  pv: 98,   cd: 20 },
        '5':   { atq: 15, dano: 40,  def: 22, resForte: 17, resMedia: 11, resFraca: 5,  pv: 140,  cd: 22 },
        '6':   { atq: 18, dano: 56,  def: 25, resForte: 18, resMedia: 12, resFraca: 6,  pv: 168,  cd: 24 },
        '7':   { atq: 22, dano: 62,  def: 29, resForte: 20, resMedia: 14, resFraca: 7,  pv: 196,  cd: 26 },
        '8':   { atq: 24, dano: 68,  def: 31, resForte: 21, resMedia: 15, resFraca: 8,  pv: 224,  cd: 28 },
        '9':   { atq: 25, dano: 74,  def: 32, resForte: 21, resMedia: 15, resFraca: 9,  pv: 252,  cd: 30 },
        '10':  { atq: 27, dano: 80,  def: 34, resForte: 22, resMedia: 16, resFraca: 10, pv: 280,  cd: 32 },
        '11':  { atq: 32, dano: 130, def: 39, resForte: 24, resMedia: 18, resFraca: 11, pv: 385,  cd: 33 },
        '12':  { atq: 34, dano: 144, def: 41, resForte: 26, resMedia: 20, resFraca: 12, pv: 420,  cd: 35 },
        '13':  { atq: 35, dano: 158, def: 42, resForte: 26, resMedia: 20, resFraca: 13, pv: 455,  cd: 37 },
        '14':  { atq: 37, dano: 172, def: 44, resForte: 28, resMedia: 22, resFraca: 14, pv: 490,  cd: 40 },
        '15':  { atq: 41, dano: 186, def: 48, resForte: 28, resMedia: 22, resFraca: 15, pv: 525,  cd: 42 },
        '16':  { atq: 44, dano: 200, def: 51, resForte: 30, resMedia: 24, resFraca: 16, pv: 560,  cd: 44 },
        '17':  { atq: 45, dano: 270, def: 52, resForte: 30, resMedia: 24, resFraca: 17, pv: 714,  cd: 46 },
        '18':  { atq: 47, dano: 288, def: 54, resForte: 32, resMedia: 26, resFraca: 18, pv: 756,  cd: 49 },
        '19':  { atq: 50, dano: 306, def: 57, resForte: 32, resMedia: 26, resFraca: 19, pv: 798,  cd: 49 },
        '20':  { atq: 52, dano: 324, def: 59, resForte: 34, resMedia: 28, resFraca: 20, pv: 840,  cd: 51 },
        'S':   { atq: 55, dano: 360, def: 63, resForte: 36, resMedia: 30, resFraca: 22, pv: 1750, cd: 55 },
        'S+':  { atq: 60, dano: 500, def: 67, resForte: 38, resMedia: 33, resFraca: 25, pv: 2800, cd: 60 }
      }
    };

    const TABELA_NPCS_CAP7 = [
      { nd: '1/2', atq: '+7',        dano: '1d6+3',   def: 15, pv: 10,  per: '+4 / +0',   cd: 14, atqNum: 7,  danoNum: 6,   qtdG: 1, qD: 1, fD: 6,  bD: 3 },
      { nd: '1',   atq: '+9',        dano: '1d8+6',   def: 16, pv: 20,  per: '+6 / +1',   cd: 15, atqNum: 9,  danoNum: 10,  qtdG: 1, qD: 1, fD: 8,  bD: 6 },
      { nd: '2',   atq: '+11',       dano: '1d10+10', def: 18, pv: 40,  per: '+8 / +2',   cd: 16, atqNum: 11, danoNum: 15,  qtdG: 1, qD: 1, fD: 10, bD: 10 },
      { nd: '3',   atq: '+13',       dano: '1d12+12', def: 21, pv: 70,  per: '+10 / +3',  cd: 17, atqNum: 13, danoNum: 18,  qtdG: 1, qD: 1, fD: 12, bD: 12 },
      { nd: '4',   atq: '+15',       dano: '2d6+14',  def: 24, pv: 110, per: '+12 / +4',  cd: 18, atqNum: 15, danoNum: 21,  qtdG: 1, qD: 2, fD: 6,  bD: 14 },
      { nd: '5',   atq: '+18 (x2)',  dano: '1d12+11', def: 28, pv: 150, per: '+14 / +5',  cd: 20, atqNum: 18, danoNum: 35,  qtdG: 2, qD: 1, fD: 12, bD: 11 },
      { nd: '6',   atq: '+20 (x2)',  dano: '2d6+15',  def: 31, pv: 190, per: '+16 / +6',  cd: 22, atqNum: 20, danoNum: 44,  qtdG: 2, qD: 2, fD: 6,  bD: 15 },
      { nd: '7',   atq: '+22 (x2)',  dano: '2d8+19',  def: 34, pv: 230, per: '+18 / +7',  cd: 24, atqNum: 22, danoNum: 56,  qtdG: 2, qD: 2, fD: 8,  bD: 19 },
      { nd: '8',   atq: '+24 (x2)',  dano: '2d10+20', def: 37, pv: 270, per: '+20 / +8',  cd: 26, atqNum: 24, danoNum: 62,  qtdG: 2, qD: 2, fD: 10, bD: 20 },
      { nd: '9',   atq: '+26 (x2)',  dano: '2d12+21', def: 40, pv: 310, per: '+22 / +9',  cd: 28, atqNum: 26, danoNum: 68,  qtdG: 2, qD: 2, fD: 12, bD: 21 },
      { nd: '10',  atq: '+29 (x2)',  dano: '3d6+26',  def: 43, pv: 350, per: '+24 / +10', cd: 30, atqNum: 29, danoNum: 73,  qtdG: 2, qD: 3, fD: 6,  bD: 26 },
      { nd: '11',  atq: '+32 (x3)',  dano: '3d8+24',  def: 46, pv: 400, per: '+25 / +11', cd: 32, atqNum: 32, danoNum: 112, qtdG: 3, qD: 3, fD: 8,  bD: 24 },
      { nd: '12',  atq: '+35 (x3)',  dano: '3d10+26', def: 48, pv: 450, per: '+26 / +12', cd: 34, atqNum: 35, danoNum: 127, qtdG: 3, qD: 3, fD: 10, bD: 26 },
      { nd: '13',  atq: '+37 (x3)',  dano: '3d12+28', def: 50, pv: 550, per: '+27 / +13', cd: 36, atqNum: 37, danoNum: 142, qtdG: 3, qD: 3, fD: 12, bD: 28 },
      { nd: '14',  atq: '+40 (x3)',  dano: '4d6+38',  def: 52, pv: 600, per: '+28 / +14', cd: 38, atqNum: 40, danoNum: 156, qtdG: 3, qD: 4, fD: 6,  bD: 38 },
      { nd: '15',  atq: '+42 (x3)',  dano: '4d8+40',  def: 54, pv: 650, per: '+29 / +15', cd: 40, atqNum: 42, danoNum: 174, qtdG: 3, qD: 4, fD: 8,  bD: 40 },
      { nd: '16',  atq: '+45 (x3)',  dano: '4d10+42', def: 56, pv: 700, per: '+30 / +16', cd: 42, atqNum: 45, danoNum: 192, qtdG: 3, qD: 4, fD: 10, bD: 42 },
      { nd: '17',  atq: '+47 (x4)',  dano: '4d12+35', def: 59, pv: 750, per: '+32 / +17', cd: 44, atqNum: 47, danoNum: 244, qtdG: 4, qD: 4, fD: 12, bD: 35 },
      { nd: '18',  atq: '+50 (x4)',  dano: '4d12+40', def: 61, pv: 800, per: '+33 / +18', cd: 46, atqNum: 50, danoNum: 264, qtdG: 4, qD: 4, fD: 12, bD: 40 },
      { nd: '19',  atq: '+52 (x4)',  dano: '4d12+45', def: 63, pv: 850, per: '+34 / +19', cd: 48, atqNum: 52, danoNum: 284, qtdG: 4, qD: 4, fD: 12, bD: 45 },
      { nd: '20',  atq: '+55 (x4)',  dano: '4d12+50', def: 65, pv: 900, per: '+35 / +20', cd: 50, atqNum: 55, danoNum: 304, qtdG: 4, qD: 4, fD: 12, bD: 50 }
    ];

    const INFO_TIPOS = {
      Animal: { titulo: 'Animal', regras: 'Bestas e feras irracionais (Int –5 ou –4), sem habilidades sobrenaturais. Animais inteligentes ou com poderes mágicos são classificados como monstros; venenos, ferrões e outras adaptações naturais não os tornam sobrenaturais.' },
      Construto: { titulo: 'Construto', regras: 'Objetos animados ou criaturas fabricadas artificialmente por magia ou ciência. Possuem visão no escuro; são imunes a cansaço, efeitos de metabolismo e veneno; não recuperam PV por descanso, e efeitos de cura e a perícia Cura não funcionam neles. Ofício (artesão) pode ser usado no lugar de Cura, com os mesmos efeitos.' },
      Espírito: { titulo: 'Espírito', regras: 'Seres nativos de outros Planos, conectados às energias primais da Criação.' },
      Humanoide: { titulo: 'Humanoide', regras: 'Seres parecidos com humanos, racionais e com culturas próprias. O tipo é subdividido em raças.' },
      Monstro: { titulo: 'Monstro', regras: 'Criaturas de anatomia estranha e/ou com habilidades fantásticas.' },
      'Morto-Vivo': { titulo: 'Morto-Vivo', regras: 'Cadáveres animados por energia negativa. Possuem visão no escuro; são imunes a cansaço, efeitos de metabolismo, trevas e veneno; sofrem dano de efeitos mágicos de cura de luz (Vontade reduz à metade) e recuperam PV com dano de trevas.' }
    };

    const MODIFICADORES_TAMANHO = {
      Minúsculo: { furtividade: 5, manobras: -5, espaco: '1,5m (1q)' },
      Pequeno:   { furtividade: 2, manobras: -2, espaco: '1,5m (1q)' },
      Médio:     { furtividade: 0, manobras: 0,  espaco: '1,5m (1q)' },
      Grande:    { furtividade: -2, manobras: 2, espaco: '3m (2q)' },
      Enorme:    { furtividade: -5, manobras: 5, espaco: '4,5m (3q)' },
      Colossal:  { furtividade: -10, manobras: 10, espaco: '9m (6q+)' }
    };

    function aoMudarTipoOuTamanho() {
      const tipo = document.getElementById('c-tipo')?.value || 'Monstro';
      const tamanho = document.getElementById('c-tamanho')?.value || 'Médio';

      if (tipo === 'Animal') {
        if (estadoCriatura.atributos.Int.nulo || Number(estadoCriatura.atributos.Int.val) > -4) {
          estadoCriatura.atributos.Int.nulo = false;
          estadoCriatura.atributos.Int.val = -4;
        }
      } else {
        // Tipo de criatura não torna Constituição ou Inteligência nulas automaticamente.
        // Atributos nulos devem ser escolhidos conforme a criatura específica.
      }

      const modTam = MODIFICADORES_TAMANHO[tamanho] || MODIFICADORES_TAMANHO['Médio'];
      if (modTam.furtividade !== 0 && !estadoCriatura.pericias.some(p => p.nome === 'Furtividade')) {
        estadoCriatura.pericias.push({ nome: 'Furtividade', bonusExtra: 0 });
      }

      renderizarAtributos();
      atualizarCriatura();
    }

    const ICONES_PAPEL = {
      Solo: { src: './assets/icons/Solo_2c095a4b.png', alt: 'Solo (Dragão)', label: 'Solo' },
      Lacaio: { src: './assets/icons/Lacaio_2fefeb86.png', alt: 'Lacaio (Garras)', label: 'Lacaio' },
      Especial: { src: './assets/icons/Especial_c51c4a2c.png', alt: 'Especial (Olho)', label: 'Especial' }
    };

    const ICONES_HABILIDADE_MARCACAO = {
      bando: { src: './assets/icons/Bando_c707855c.png', alt: 'Bando', label: 'Bando' },
      enxame: { src: './assets/icons/Enxame_52b4e3da.png', alt: 'Enxame', label: 'Enxame' }
    };

    const ICONE_MAGICA = {
      src: './assets/icons/Magica_2f593e73.png',
      alt: 'Habilidade Mágica',
      title: 'Habilidade Mágica'
    };

    const INFO_PAPEIS = {
      Solo: { titulo: 'Papel: Solo', regras: 'Equilibrado; ideal para lutas sozinho ou liderando grupos.' },
      Lacaio: { titulo: 'Papel: Lacaio', regras: 'Mais ataque e dano, menos defesa; feito para combates em grupo.' },
      Especial: { titulo: 'Papel: Especial', regras: 'Menos ataque e defesa, mas maior CD e mais habilidades; focado em efeitos variados.' }
    };

    function atualizarIndicadorPapelUI(papelAtual) {
      document.querySelectorAll('[data-papel-card]').forEach((btn) => {
        const ativo = btn.dataset.papelCard === papelAtual;
        const titulo = btn.querySelector('div > div:first-child');
        if (ativo) {
          btn.className = 'flex items-center gap-2.5 p-2 rounded-lg border-2 border-carmesim bg-white text-left shadow-sm transition cursor-pointer';
          if (titulo) titulo.className = 'text-xs font-bold text-carmesim leading-tight';
        } else {
          btn.className = 'flex items-center gap-2.5 p-2 rounded-lg border border-pergaminhoBorda bg-white/80 hover:bg-white text-left transition cursor-pointer';
          if (titulo) titulo.className = 'text-xs font-bold text-tinta leading-tight';
        }
      });
    }

    function selecionarPapelCombate(papel) {
      const sel = document.getElementById('c-papel');
      if (!sel) return;
      sel.value = papel;
      atualizarIndicadorPapelUI(papel);
      aoMudarPapelOuND();
    }

    const PERICIAS_T20 = [
      { nome: 'Acrobacia', atr: 'Des' },
      { nome: 'Adestramento', atr: 'Car' },
      { nome: 'Atletismo', atr: 'For' },
      { nome: 'Atuação', atr: 'Car' },
      { nome: 'Cavalgar', atr: 'Des' },
      { nome: 'Conhecimento', atr: 'Int' },
      { nome: 'Cura', atr: 'Sab' },
      { nome: 'Diplomacia', atr: 'Car' },
      { nome: 'Enganação', atr: 'Car' },
      { nome: 'Fortitude', atr: 'Con' },
      { nome: 'Furtividade', atr: 'Des' },
      { nome: 'Guerra', atr: 'Int' },
      { nome: 'Iniciativa', atr: 'Des' },
      { nome: 'Intimidação', atr: 'Car' },
      { nome: 'Intuição', atr: 'Sab' },
      { nome: 'Investigação', atr: 'Int' },
      { nome: 'Jogatina', atr: 'Car' },
      { nome: 'Ladinagem', atr: 'Des' },
      { nome: 'Luta', atr: 'For' },
      { nome: 'Misticismo', atr: 'Int' },
      { nome: 'Nobreza', atr: 'Int' },
      { nome: 'Ofício', atr: 'Int' },
      { nome: 'Percepção', atr: 'Sab' },
      { nome: 'Pilotagem', atr: 'Des' },
      { nome: 'Pontaria', atr: 'Des' },
      { nome: 'Reflexos', atr: 'Des' },
      { nome: 'Religião', atr: 'Sab' },
      { nome: 'Sobrevivência', atr: 'Sab' },
      { nome: 'Vontade', atr: 'Sab' }
    ];

    const BIBLIOTECA_HABILIDADES = [
      {
        nome: 'Maior que a Morte',
        categoria: 'Defesa',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Enquanto tiver pelo menos metade de seus PV, é imune a efeitos de morte instantânea (habilidades ou magias que reduzem os PV a 0 ou matam o alvo de uma vez).'
      },
      {
        nome: 'Bando',
        categoria: 'Especial',
        acao: '',
        pm: '',
        magica: false,
        desc: 'A criatura é formada por um grupo de indivíduos, geralmente do mesmo tipo, embora possa ser misto. Se um ataque do bando exceder a Defesa do alvo por 10 ou mais, causa o dobro do dano; se errar, ainda causa metade do dano. O bando é imune a manobras de combate e a efeitos que afetam apenas uma criatura e não causam dano.'
      },
      {
        nome: 'Enxame',
        categoria: 'Especial',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Um enxame é uma aglomeração de criaturas Minúsculas que ocupa um quadrado de 3m (ou mais) e pode entrar no espaço de outras criaturas. No fim do seu turno, causa dano automático a qualquer criatura no mesmo espaço (sem precisar rolar ataque). É imune a manobras de combate e efeitos que afetam apenas uma criatura, sofre metade do dano de armas de corte, impacto ou perfuração, mas sofre +50% de dano de efeitos de área.'
      },
      {
        nome: 'Visão no Escuro',
        categoria: 'Sentidos',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Enxerga perfeitamente na escuridão (exceto escuridão mágica).'
      },
      {
        nome: 'Faro',
        categoria: 'Sentidos',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Detecta criaturas e aromas em alcance curto; não fica desprevenido contra inimigos ocultos nessa distância.'
      },
      {
        nome: 'Sentido às Vibrações',
        categoria: 'Sentidos',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Percebe movimentos em contato com o solo ou água em alcance médio.'
      },
      {
        nome: 'Sentido Cego',
        categoria: 'Sentidos',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Percebe tudo ao redor em alcance curto sem precisar enxergar; não sofre camuflagem ou invisibilidade contra alvos nessa área.'
      },
      {
        nome: 'Percepção às Cegas',
        categoria: 'Sentidos',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Percebe criaturas e objetos em alcance médio usando sentidos aguçados, ignorando escuridão, camuflagem e invisibilidade nessa área.'
      },
      {
        nome: 'Visão na Penumbra',
        categoria: 'Sentidos',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Ignora camuflagem por penumbra ou iluminação fraca.'
      },
      {
        nome: 'Agarrar Aprimorado',
        categoria: 'Ataque',
        acao: 'Livre',
        pm: '',
        magica: false,
        desc: 'Escolha uma arma natural especificada na habilidade. Quando acerta um ataque com ela, pode fazer a manobra agarrar com essa mesma arma como ação livre. Enquanto a usa para agarrar, não pode fazer outros ataques com ela.'
      },
      {
        nome: 'Atropelar',
        categoria: 'Ataque',
        acao: 'Completa',
        pm: '',
        magica: false,
        desc: 'Percorre até o dobro do deslocamento passando pelo espaço de criaturas menores, causando dano de impacto (Ref CD {CD} reduz à metade).'
      },
      {
        nome: 'Bote',
        categoria: 'Ataque',
        acao: 'Completa',
        pm: '',
        magica: false,
        desc: 'Faz uma investida e realiza todos os seus ataques corpo a corpo contra o alvo.'
      },
      {
        nome: 'Constrição',
        categoria: 'Ataque',
        acao: 'Livre',
        pm: '',
        magica: false,
        desc: 'No início de cada turno, causa dano automático de impacto em qualquer criatura que esteja agarrando.'
      },
      {
        nome: 'Derrubar Aprimorado',
        categoria: 'Ataque',
        acao: 'Livre',
        pm: '',
        magica: false,
        desc: 'Se acertar um ataque corpo a corpo, pode fazer um teste de derrubar contra o alvo como ação livre.'
      },
      {
        nome: 'Engolir',
        categoria: 'Ataque',
        acao: 'Padrão',
        pm: '',
        magica: false,
        desc: 'Se começar o turno agarrando uma criatura menor, pode engoli-la (Ref CD {CD} evita). Uma criatura engolida fica agarrada e sofre dano ácido/esmagamento no início de cada turno do monstro.'
      },
      {
        nome: 'Frenesi',
        categoria: 'Ataque',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Quando sofre dano ou reduz um inimigo a 0 PV, recebe +2 em testes de ataque e rolagens de dano corpo a corpo até o fim da cena.'
      },
      {
        nome: 'Investida Demolidora',
        categoria: 'Ataque',
        acao: 'Completa',
        pm: '',
        magica: false,
        desc: 'Em uma investida, causa +2d8 de dano de impacto e empurra o alvo em 3m (Fort CD {CD} reduz à metade e evita o empurrão).'
      },
      {
        nome: 'Sangramento',
        categoria: 'Ataque',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Criaturas atingidas por seus ataques cortantes ou perfurantes ficam sangrando (Fort CD {CD} evita).'
      },
      {
        nome: 'Tática de Matilha',
        categoria: 'Ataque',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Recebe +2 em testes de ataque e rolagens de dano contra inimigos adjacentes a pelo menos um de seus aliados.'
      },
      {
        nome: 'Varredura',
        categoria: 'Ataque',
        acao: 'Padrão',
        pm: '',
        magica: false,
        desc: 'Faz um ataque corpo a corpo que atinge todas as criaturas adjacentes ao alcance da arma ou ataque natural.'
      },
      {
        nome: 'Regeneração',
        categoria: 'Defesa',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Recupera 10 PV no início de cada turno, exceto dano causado por fogo ou ácido.'
      },
      {
        nome: 'Cura Acelerada',
        categoria: 'Defesa',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Recupera 5 PV no início de cada turno enquanto estiver com pelo menos 1 PV.'
      },
      {
        nome: 'Incorpóreo',
        categoria: 'Defesa',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Não possui corpo físico; só pode ser afetado por magias, armas mágicas ou efeitos de essência, e pode atravessar objetos sólidos.'
      },
      {
        nome: 'Imunidade a Críticos e Furtivo',
        categoria: 'Defesa',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Anatomia amorfa ou artificial; não sofre dano extra por acertos críticos ou ataques furtivos.'
      },
      {
        nome: 'Imunidade a Efeitos Mentais',
        categoria: 'Defesa',
        acao: '',
        pm: '',
        magica: false,
        desc: 'É imune a efeitos mentais, medo e encantamento.'
      },
      {
        nome: 'Imunidade a Paralisia e Atordoamento',
        categoria: 'Defesa',
        acao: '',
        pm: '',
        magica: false,
        desc: 'É imune às condições paralisado e atordoado.'
      },
      {
        nome: 'Resistência a Magia',
        categoria: 'Defesa',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Recebe +2 (ou +5 em patamares superiores) em testes de resistência contra magias e habilidades mágicas.'
      },
      {
        nome: 'Sensibilidade a Luz',
        categoria: 'Defesa',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Fica ofuscado sob luz solar direta ou área iluminada por magia de luz.'
      },
      {
        nome: 'Vulnerabilidade Elemental',
        categoria: 'Defesa',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Sofre +50% de dano de um tipo específico de energia (ácido, eletricidade, fogo ou frio).'
      },
      {
        nome: 'Anfíbio',
        categoria: 'Mobilidade',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Respira tanto no ar quanto debaixo d’água e possui deslocamento de natação igual ao seu deslocamento terrestre.'
      },
      {
        nome: 'Escalar Aracnídeo',
        categoria: 'Mobilidade',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Pode escalar superfícies verticais e tetos sem precisar fazer testes de Atletismo.'
      },
      {
        nome: 'Escavar',
        categoria: 'Mobilidade',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Pode escavar terra e rocha solta com deslocamento próprio, deixando ou não um túnel aberto atrás de si.'
      },
      {
        nome: 'Evasão',
        categoria: 'Mobilidade',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Quando sofre um ataque ou efeito que permite teste de Reflexos para reduzir o dano à metade, não sofre dano algum se passar.'
      },
      {
        nome: 'Passo Etéreo',
        categoria: 'Mobilidade',
        acao: 'Movimento',
        pm: '2',
        magica: true,
        desc: 'Teleporta-se para um espaço desocupado que possa ver em alcance curto.'
      },
      {
        nome: 'Aura Aterradora',
        categoria: 'Especial',
        acao: '',
        pm: '',
        magica: true,
        desc: 'Inimigos a até 9m que iniciem o turno na área sofrem condição abalado (Von CD {CD} evita; se passar, fica imune por 1 dia).'
      },
      {
        nome: 'Aura Elemental',
        categoria: 'Especial',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Criaturas que iniciem o turno adjacentes sofrem 2d6 pontos de dano de ácido, eletricidade, fogo ou frio (escolha o tipo ao criar a ameaça; Fort ou Ref CD {CD} reduz à metade).'
      },
      {
        nome: 'Convocar Aliados',
        categoria: 'Especial',
        acao: 'Padrão',
        pm: '3',
        magica: false,
        desc: 'Uma vez por cena, convoca 1d4+1 lacaios aliados que chegam no início da próxima rodada.'
      },
      {
        nome: 'Drenar Vida',
        categoria: 'Especial',
        acao: '',
        pm: '',
        magica: true,
        desc: 'Quando acerta um ataque natural, drena energia vital do alvo (Fort CD {CD} evita), causando perda de 2d6 PV (ou deixando o alvo fraco até o fim da cena) e concedendo 10 PV temporários à criatura.'
      },
      {
        nome: 'Explosão Final',
        categoria: 'Especial',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Quando é reduzido a 0 PV, explode em uma esfera de 6m causando 4d6 de dano elemental ou ácido (Ref CD {CD} reduz à metade).'
      },
      {
        nome: 'Mente Alienígena (Tormenta)',
        categoria: 'Especial',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Qualquer criatura que tente ler sua mente ou usar efeitos telepáticos sofre 3d6 de dano psíquico e fica confusa por 1 rodada (Von CD {CD} evita).'
      },
      {
        nome: 'Mudar Forma',
        categoria: 'Especial',
        acao: 'Padrão',
        pm: '2',
        magica: true,
        desc: 'Assume a aparência de um humanoide ou animal específico (como a magia Metamorfose).'
      },
      {
        nome: 'Olhar Petrificante',
        categoria: 'Especial',
        acao: 'Movimento',
        pm: '',
        magica: true,
        desc: 'Fixa o olhar em uma criatura em alcance curto; o alvo fica lento por 1 rodada (Fort CD {CD} evita) e, se já estiver lento, fica petrificado ou paralisado.'
      },
      {
        nome: 'Sopro Elemental',
        categoria: 'Especial',
        acao: 'Padrão',
        pm: '',
        magica: true,
        desc: 'Expele um cone de 9m que causa 6d6 pontos de dano de ácido, eletricidade, fogo ou frio (escolha o tipo ao criar a ameaça; Ref CD {CD} reduz à metade).'
      },
      {
        nome: 'Teia',
        categoria: 'Especial',
        acao: 'Padrão',
        pm: '',
        magica: false,
        desc: 'Dispara uma teia em alcance curto; o alvo fica enredado e imóvel (Ref CD {CD} evita). Escapar exige ação padrão e teste de Atletismo ou Acrobacia (CD {CD}).'
      },
      {
        nome: 'Veneno',
        categoria: 'Especial',
        acao: '',
        pm: '',
        magica: false,
        desc: 'Alvos atingidos pelo ataque natural devem passar em Fortitude (CD {CD}) ou sofrem condição envenenado e dano contínuo.'
      }
    ];

    const BIBLIOTECA_MAGIAS_RESUMIDAS = [
      {
        nome: 'Armadura Arcana',
        circulo: '1º Círculo',
        resumo: '1 PM, pessoal, cena: recebe +5 na Defesa ou +2 como reação contra um ataque.'
      },
      {
        nome: 'Curar Ferimentos',
        circulo: '1º Círculo',
        resumo: '1 PM, toque: cura 2d8+2 PV ou causa dano de luz em mortos-vivos; Von CD {CD} reduz à metade.'
      },
      {
        nome: 'Escuridão',
        circulo: '1º Círculo',
        resumo: '1 PM, curto, cena: emana sombras em 6m; camuflagem leve ou total conforme aprimoramento.'
      },
      {
        nome: 'Seta Infalível de Talude',
        circulo: '1º Círculo',
        resumo: '1 PM, médio: dispara duas setas de essência que causam 1d4+1 de dano cada sem teste de ataque.'
      },
      {
        nome: 'Toque Chocante',
        circulo: '1º Círculo',
        resumo: '1 PM, toque: causa 2d8+2 de dano de eletricidade; Fort CD {CD} reduz à metade; +2 PM para atacar junto.'
      },
      {
        nome: 'Bola de Fogo',
        circulo: '2º Círculo',
        resumo: '3 PM, médio, esfera de 6m: causa 6d6 de dano de fogo; Ref CD {CD} reduz à metade.'
      },
      {
        nome: 'Campo de Força',
        circulo: '2º Círculo',
        resumo: '3 PM, pessoal, reação: recebe 30 PV temporários ou RD 30 contra um ataque.'
      },
      {
        nome: 'Dissipar Magia',
        circulo: '2º Círculo',
        resumo: '3 PM, médio: teste de Misticismo contra a CD de cada efeito mágico na área para encerrá-lo.'
      },
      {
        nome: 'Invisibilidade',
        circulo: '2º Círculo',
        resumo: '3 PM, pessoal, cena: fica invisível com camuflagem total; encerra se atacar ou lançar magia ofensiva.'
      },
      {
        nome: 'Relâmpago',
        circulo: '2º Círculo',
        resumo: '3 PM, médio, linha de 30m: causa 6d6 de dano de eletricidade; Ref CD {CD} reduz à metade.'
      },
      {
        nome: 'Velocidade',
        circulo: '2º Círculo',
        resumo: '3 PM, curto, sustentada: recebe uma ação padrão adicional por turno, exceto para lançar magias.'
      },
      {
        nome: 'Miasma Mefítico',
        circulo: '2º Círculo',
        resumo: '3 PM, médio, esfera de 6m: causa 4d8 de dano de ácido e deixa enjoado por 1 rodada; Fort CD {CD} reduz e evita.'
      },
      {
        nome: 'Contramágica',
        circulo: '3º Círculo',
        resumo: '6 PM, médio: anula automaticamente magia de até 3º círculo ou faz teste oposto de Misticismo.'
      },
      {
        nome: 'Imobilizar',
        circulo: '3º Círculo',
        resumo: '6 PM, curto, sustentada: deixa o alvo paralisado; Von CD {CD} reduz para lento por 1 rodada.'
      },
      {
        nome: 'Lança Ígnea de Aleph',
        circulo: '3º Círculo',
        resumo: '6 PM, médio: causa 4d6 de perfuração mais 6d6 de fogo e deixa em chamas; Ref CD {CD} reduz à metade.'
      },
      {
        nome: 'Voo',
        circulo: '3º Círculo',
        resumo: '6 PM, pessoal, cena: recebe deslocamento de voo 12m.'
      },
      {
        nome: 'Cone Glacial',
        circulo: '4º Círculo',
        resumo: '10 PM, cone de 9m: causa 10d6 de dano de frio e deixa lento por 1 rodada; Ref CD {CD} reduz à metade.'
      },
      {
        nome: 'Desintegrar',
        circulo: '4º Círculo',
        resumo: '10 PM, médio: causa 10d12 de dano de essência e reduz o alvo a pó se zerar PV; Fort CD {CD} reduz para 2d12.'
      },
      {
        nome: 'Muralha Elemental',
        circulo: '4º Círculo',
        resumo: '10 PM, médio, cena: ergue barreira de fogo ou gelo que bloqueia passagem e causa 4d6 de dano ao atravessar.'
      },
      {
        nome: 'Chuva de Meteoros',
        circulo: '5º Círculo',
        resumo: '15 PM, longo, esfera de 12m: causa 12d6 de impacto mais 12d6 de fogo e derruba; Ref CD {CD} reduz à metade.'
      },
      {
        nome: 'Palavra Primordial',
        circulo: '5º Círculo',
        resumo: '15 PM, curto: mata alvo com até 50 PV ou causa 10d8+20 de dano de trevas; Fort CD {CD} reduz à metade.'
      }
    ];
    const CAIXAS_INFO_TEXTOS = {
      papel: () => `<strong>${INFO_PAPEIS[document.getElementById('c-papel')?.value || 'Solo'].titulo}:</strong> ${INFO_PAPEIS[document.getElementById('c-papel')?.value || 'Solo'].regras} <strong>Chefe Final (opcional — Ameaças de Arton):</strong> dobra os PV; aumenta os PM existentes em +2 por ND; acrescenta <em>Maior que a Morte</em>; concede RD 5 (Veterano), RD 10 (Campeão) ou RD 20 (Lenda), se a criatura for pelo menos Veterana; e aumenta o ND em 2 somente para XP e tesouro (ND menor que 1 passa a ND 2).`,
      tipo: () => `<strong>${INFO_TIPOS[document.getElementById('c-tipo')?.value || 'Monstro'].titulo}:</strong> ${INFO_TIPOS[document.getElementById('c-tipo')?.value || 'Monstro'].regras}`,
      tamanho: () => '<strong>Tamanho:</strong> Define o espaço ocupado, o alcance natural e os modificadores de Furtividade e manobras. Minúsculo (1,5m; +5/–5); Pequeno (1,5m; +2/–2); Médio (1,5m; 0); Grande (3m; –2/+2); Enorme (4,5m; –5/+5); Colossal (9m; –10/+10). O espaço indicado é a dimensão da área ocupada, não o comprimento da criatura.',
      nd: () => '<strong>ND & Patamares:</strong> ND 1/4 a 4 = Iniciante; ND 5 a 10 = Veterano; ND 11 a 16 = Campeão; ND 17 a 20 = Lenda; S e S+ = escala épica/de campanha (equivalentes a ND 20 para estatísticas não listadas, mas acima do nível 20 para imunidade a efeitos limitados por nível e possuem <em>Maior que a Morte</em>). Recompensa base de XP: ND × 1.000.',
      tabela23: () => '<strong>Tabela 2-3:</strong> Fornece valores de referência de Ataque, Dano Médio, Defesa, Resistências, PV e CD para o papel e ND escolhidos.',
      resistencias: () => '<strong>Resistências (Fort / Ref / Von):</strong> Cada resistência pode ser ajustada para Forte, Média ou Fraca de acordo com o conceito da ameaça.',
      pm: () => '<strong>Pontos de Mana (PM):</strong> Evite usar PM em ameaças para agilizar o combate (prefira habilidades passivas, à vontade ou 1/cena). Se precisar usar, dê 3 PM por ND.',
      formulaDano: () => '<strong>Dano Médio:</strong> Calculado pela média de cada rolagem ((mínimo + máximo) / 2, arredondado para baixo) multiplicada pela quantidade de golpes. Rotinas <em>Corpo a Corpo</em> e <em>À Distância</em> são avaliadas separadamente (considerando a maior), e ataques ligados por "ou" escolhem o maior pacote.',
      danoPremissa: () => '<strong>Premissa do Dano Alvo:</strong> Compara o dano médio total por rodada dos ataques ativos com o valor de referência do ND.',
      ritmo: () => '<strong>Ritmo de Turno:</strong> Ataques ligados por "e" ocorrem na mesma ação de agredir; ataques ligados por "ou" representam opções alternativas.',
      oportunidade: () => '<strong>Ataques de Oportunidade (Regra Opcional):</strong> Iniciante = 1 por rodada; Veterano = 2 por rodada; Campeão = 3 por rodada; Lenda = 4 por rodada; S/S+ = ilimitados.',
      habilidades: () => `<strong>Habilidades & Poderes:</strong> Use {CD} na descrição para preencher automaticamente a CD atual da ficha. Marque "Mágica" para adicionar o símbolo de magia <img src="${ICONE_MAGICA.src}" alt="${ICONE_MAGICA.alt}" class="inline-block w-4 h-4 object-contain align-text-bottom"> ao final da habilidade.`,
      atributos: () => '<strong>Atributos:</strong> Podem ser valores numéricos ou Nulos (—) quando a criatura não possui aquele atributo (ex.: Construtos e Mortos-Vivos sem inteligência têm Int —; incorpóreos têm For —).',
      pericias: () => '<strong>Fórmula de Perícias:</strong> metade do ND (arredondada para baixo; 0 para ND menor que 2) + atributo-chave + bônus de treinamento se treinada (+2 para ND/nível 1–6; +4 para 7–14; +6 a partir do 15º) + bônus adicional livre. O campo <em>Extra</em> aceita qualquer valor (positivo ou negativo) para representar itens mágicos, poderes, características ou outros efeitos. O treinamento continua sendo uma escolha binária, como nas regras do sistema. Para ND 1/4 e 1/2, a criatura ainda é considerada de 1º nível; ND S/S+ usam a referência 20. <em>Iniciativa, Percepção, Fortitude, Reflexos e Vontade</em> aparecem no topo da ficha.',
      extracao: () => '<strong>Extração de Recursos:</strong> CD base de 15 + ND da ameaça para extrair materiais ou troféus.',
      encontroRegras: () => '<strong>Equilíbrio & Cálculo de ND:</strong> Grupo padrão de 4 personagens; ajuste o ND alvo em –1 por jogador ausente ou +1 por jogador extra. <strong>Mesmo ND:</strong> ND × quantidade (se ND &lt; 1 até ND 1) ou +2 a cada duplicação (ND ≥ 1). <strong>Desafios Compostos (Ameaças de Arton):</strong> agrupa por ND, calcula cada grupo e soma +1 ao maior apenas para outros grupos até 1 ND abaixo (2+ abaixo somam +0). <strong>Ameaças Diferentes (Livro Básico):</strong> soma +1 (≤1 abaixo), +½ (2 abaixo), +¼ (3 abaixo) à mais forte e arredonda para baixo.',
      aleatorioRegras: () => '<strong>Encontros Aleatórios:</strong> Procedimento simplificado e caseiro da ferramenta; as tabelas e regras oficiais do apêndice de Ameaças de Arton devem prevalecer quando usadas.',
      bonusCumulativo: () => '<strong>Bônus Cumulativo:</strong> Regra caseira desta ferramenta: aumenta em +1 a cada checagem sem encontro e zera quando um encontro é sorteado.'
    };

    /* ==========================================================================
       CHEFE FINAL — REGRAS DE AMEAÇAS DE ARTON, P. 368
       ========================================================================== */
    function calcularNDEfetivoRecompensa(ndStr) {
      if (ndStr === 'S' || ndStr === 'S+') return ndStr;
      if (ndStr === '1/4' || ndStr === '1/2') return '2';
      const idx = LISTA_NDS.indexOf(ndStr);
      if (idx < 0) return ndStr;
      return LISTA_NDS[Math.min(LISTA_NDS.length - 3, idx + 2)];
    }

    function obterRDChefePatamar(ndStr) {
      if (ndStr === 'S' || ndStr === 'S+') return 20;
      const n = ndParaNumero(ndStr);
      if (n >= 17) return 20;
      if (n >= 11) return 10;
      if (n >= 5) return 5;
      return 0;
    }

    function adicionarRDChefe(rdBase, bonus) {
      const texto = (rdBase || '').trim();
      if (!bonus) return texto;
      // Se já existe RD numérica genérica, mantém o maior valor; não presume empilhamento de RD.
      const m = texto.match(/(?:^|,\s*)RD\s*(\d+)(?!\s*\/)/i);
      if (m) {
        const total = Math.max(Number(m[1]), bonus);
        return texto.replace(m[0], `${m[0].startsWith(',') ? ', ' : ''}RD ${total}`);
      }
      return texto ? `${texto}, RD ${bonus}` : `RD ${bonus}`;
    }

    function alternarHabilidadeMaiorQueAMorte(ativar) {
      const lista = estadoCriatura.habilidades;
      const nome = 'maior que a morte';
      if (ativar) {
        if (!lista.some(h => (h.nome || '').trim().toLowerCase() === nome)) {
          const modelo = BIBLIOTECA_HABILIDADES.find(h => h.nome === 'Maior que a Morte');
          lista.unshift({
            id: Date.now() + Math.floor(Math.random() * 10000),
            nome: 'Maior que a Morte', acao: modelo?.acao || '', pm: modelo?.pm || '',
            magica: false,
            desc: modelo?.desc || 'Enquanto tiver pelo menos metade de seus PV, é imune a efeitos de morte instantânea (habilidades ou magias que reduzem os PV a 0 ou matam o alvo de uma vez).'
          });
        }
      } else {
        estadoCriatura.habilidades = lista.filter(h => (h.nome || '').trim().toLowerCase() !== nome);
      }
    }

    function atualizarResumoChefeFinal() {
      const resumoEl = document.getElementById('resumo-chefe-final-live');
      const badgeRec = document.getElementById('badge-recompensa-chefe');
      const nd = document.getElementById('c-nd')?.value || '6';
      const ndRec = calcularNDEfetivoRecompensa(nd);
      const rd = obterRDChefePatamar(nd);
      const xp = obterXPBase(ndRec);
      if (badgeRec) badgeRec.textContent = `Recompensa: ND ${ndRec} • ${xp.toLocaleString('pt-BR')} XP`;
      if (resumoEl) resumoEl.innerHTML = `PV dobrados • +2 PM/ND • ${rd ? `RD ${rd} (patamar) • ` : ''}XP e tesouro por ND ${ndRec} • <em>Maior que a Morte</em>.`;
    }

    function aoAlternarChefeFinal() {
      const ativo = !!document.getElementById('c-chefe-final')?.checked;
      const nd = document.getElementById('c-nd')?.value || '6';
      const rdInput = document.getElementById('c-rd');
      if (ativo) {
        if (rdInput) rdInput.dataset.chefeBase = rdInput.value;
        alternarHabilidadeMaiorQueAMorte(true);
      } else {
        alternarHabilidadeMaiorQueAMorte(nd === 'S' || nd === 'S+');
        if (rdInput && rdInput.dataset.chefeBase !== undefined) {
          rdInput.value = rdInput.dataset.chefeBase;
          delete rdInput.dataset.chefeBase;
        }
      }
      resetarParaTabela();
      atualizarCriatura();
      mostrarToast(ativo ? 'Regras oficiais de Chefe Final aplicadas à ficha.' : 'Chefe Final desativado.');
    }

    function recalcularIniciativaEPercepcao() {
      const iniTreinada = document.getElementById('c-ini-treinada')?.checked ?? true;
      const percTreinada = document.getElementById('c-perc-treinada')?.checked ?? true;
      const iniInput = document.getElementById('c-iniciativa');
      const percInput = document.getElementById('c-percepcao');
      if (iniInput) iniInput.value = calcularBonusPericia('Iniciativa', 0, iniTreinada);
      if (percInput) percInput.value = calcularBonusPericia('Percepção', 0, percTreinada);
      atualizarCriatura();
    }

    function atualizarIndicadorStat(idEl, atual, base) {
      const el = document.getElementById(idEl);
      if (!el) return;
      const diff = atual - base;
      if (diff === 0) {
        el.textContent = 'Padrão';
        el.className = 'text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800';
      } else if (diff > 0) {
        el.textContent = `+${diff}`;
        el.className = 'text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800';
      } else {
        el.textContent = `${diff}`;
        el.className = 'text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-100 text-sky-800';
      }
    }

    function aplicarTierResistencias() {
      const papel = document.getElementById('c-papel')?.value || 'Solo';
      const nd = document.getElementById('c-nd')?.value || '6';
      const base = TABELA_2_3[papel]?.[nd];
      if (!base) return;

      const mapaTier = {
        forte: base.resForte,
        media: base.resMedia,
        fraca: base.resFraca
      };

      const tFort = document.getElementById('tier-fort')?.value || 'forte';
      const tRef = document.getElementById('tier-ref')?.value || 'media';
      const tVon = document.getElementById('tier-von')?.value || 'fraca';

      document.getElementById('c-fort').value = mapaTier[tFort] ?? base.resForte;
      document.getElementById('c-ref').value = mapaTier[tRef] ?? base.resMedia;
      document.getElementById('c-von').value = mapaTier[tVon] ?? base.resFraca;

      atualizarCriatura();
    }

    function atualizarPMAutomatico() {
      const usarPM = !!document.getElementById('c-usar-pm')?.checked;
      const pmInput = document.getElementById('c-pm');
      if (!pmInput) return;

      pmInput.disabled = !usarPM;
      if (usarPM) {
        const nd = document.getElementById('c-nd')?.value || '6';
        const ndNum = Math.max(1, Math.floor(ndParaNumero(nd)));
        const isChefe = !!document.getElementById('c-chefe-final')?.checked;
        const pmPorND = 3; // valor-base sugerido pela ferramenta
        pmInput.value = ndNum * pmPorND + (isChefe ? ndNum * 2 : 0);
      }

      atualizarCriatura();
    }

    function resetarParaTabela() {
      const papel = document.getElementById('c-papel')?.value || 'Solo';
      const nd = document.getElementById('c-nd')?.value || '6';
      const base = TABELA_2_3[papel]?.[nd];
      if (!base) return;

      const isChefe = !!document.getElementById('c-chefe-final')?.checked;
      const pvPadrao = isChefe ? base.pv * 2 : base.pv;

      document.getElementById('c-ataque').value = base.atq;
      document.getElementById('c-dano-alvo').value = base.dano;
      document.getElementById('c-defesa').value = base.def;
      document.getElementById('c-pv').value = pvPadrao;
      // A regra oficial não aumenta CD; ela permanece no valor da Tabela 2-3.
      document.getElementById('c-cd').value = base.cd;
      const rdInput = document.getElementById('c-rd');
      if (rdInput && isChefe) {
        if (rdInput.dataset.chefeBase === undefined) rdInput.dataset.chefeBase = rdInput.value;
        rdInput.value = adicionarRDChefe(rdInput.dataset.chefeBase, obterRDChefePatamar(nd));
      } else if (rdInput && !isChefe && rdInput.dataset.chefeBase !== undefined) {
        rdInput.value = rdInput.dataset.chefeBase;
        delete rdInput.dataset.chefeBase;
      }

      alternarHabilidadeMaiorQueAMorte(isChefe || nd === 'S' || nd === 'S+');

      aplicarTierResistencias();
      const iniTreinada = document.getElementById('c-ini-treinada')?.checked ?? true;
      const percTreinada = document.getElementById('c-perc-treinada')?.checked ?? true;
      const iniInput = document.getElementById('c-iniciativa');
      const percInput = document.getElementById('c-percepcao');
      if (iniInput) iniInput.value = calcularBonusPericia('Iniciativa', 0, iniTreinada);
      if (percInput) percInput.value = calcularBonusPericia('Percepção', 0, percTreinada);

      if (document.getElementById('c-usar-pm')?.checked) {
        atualizarPMAutomatico();
      } else {
        atualizarCriatura();
      }
      mostrarToast(`Estatísticas restauradas para ${papel} ND ${nd}.`);
    }

    function aoMudarPapelOuND() {
      resetarParaTabela();
    }

    function aplicarLinhaTabelaAoCriador(papel, nd) {
      document.getElementById('c-papel').value = papel;
      document.getElementById('c-nd').value = nd;
      resetarParaTabela();
      mudarAba('criador');
      mostrarToast(`Parâmetros de ${papel} ND ${nd} aplicados ao Criador!`);
    }

    function aplicarLinhaNPCAoCriador(nd) {
      const linha = TABELA_NPCS_CAP7.find(n => n.nd === nd);
      if (!linha) return;
      document.getElementById('c-tipo').value = 'Humanoide';
      document.getElementById('c-papel').value = 'Solo';
      document.getElementById('c-nd').value = nd;
      resetarParaTabela();
      document.getElementById('c-ataque').value = linha.atqNum;
      document.getElementById('c-dano-alvo').value = linha.danoNum;
      document.getElementById('c-defesa').value = linha.def;
      document.getElementById('c-pv').value = linha.pv;
      document.getElementById('c-cd').value = linha.cd;
      estadoCriatura.ataques = [{
        id: Date.now(),
        tipo: 'Corpo a Corpo',
        nome: 'Arma Principal',
        bonusAtaque: null,
        qtdDados: linha.qD,
        faceDado: linha.fD,
        bonusDano: linha.bD,
        margemCritico: 20,
        multCritico: 2,
        conector: 'e',
        qtdAtaques: linha.qtdG,
        extraAtivo: false,
        extraQtdDados: 1,
        extraFaceDado: 6,
        extraBonusDano: 0,
        extraTipoDano: 'fogo',
        extraEfeito: ''
      }];
      atualizarCriatura();
      mudarAba('criador');
      mostrarToast(`Parâmetros de NPC Rápido ND ${nd} aplicados ao Criador!`);
    }

    let estadoCriatura = {
      ataques: [],
      habilidades: [],
      atributos: {
        For: { val: 4, nulo: false },
        Des: { val: -1, nulo: false },
        Con: { val: 5, nulo: false },
        Int: { val: -5, nulo: false },
        Sab: { val: 1, nulo: false },
        Car: { val: 0, nulo: false }
      },
      pericias: []
    };

    let grimorioSalvo = [];
    let fichasSelecionadasPdf = null;
    let filtroPapelGrimorio = 'Todos';
    let encontroAtual = [];
    let bonusCumulativoEncontro = 0;
    let ultimoEncontroAleatorioGerado = null;
    let caixaInfoAberta = null;
    let detalhesEncontroAberto = false;
    let filtroBibliotecaAtual = 'Todas';
    let filtroMagiasAtual = 'Todas';
    let campoAtivoEmEdicao = null;
    let emAtualizacaoCriatura = false;

    function capturarEstadoFocoAtual() {
      const el = document.activeElement;
      if (!el || !el.dataset || !el.dataset.focusKey) {
        campoAtivoEmEdicao = null;
        return;
      }
      let start = null;
      let end = null;
      try {
        if (typeof el.selectionStart === 'number' && typeof el.selectionEnd === 'number') {
          start = el.selectionStart;
          end = el.selectionEnd;
        }
      } catch (e) {
        start = null;
        end = null;
      }
      campoAtivoEmEdicao = { key: el.dataset.focusKey, start, end };
    }

    function restaurarEstadoFocoAtual() {
      const salvo = campoAtivoEmEdicao;
      campoAtivoEmEdicao = null; // nunca reaproveita um foco antigo
      if (!salvo) return;
      const alvo = document.querySelector(`[data-focus-key="${salvo.key}"]`);
      if (!alvo) return;
      if (document.activeElement !== alvo) {
        alvo.focus({ preventScroll: true });
      }
      if (
        typeof salvo.start === 'number' &&
        typeof salvo.end === 'number' &&
        typeof alvo.setSelectionRange === 'function'
      ) {
        try {
          const maxLen = String(alvo.value || '').length;
          alvo.setSelectionRange(Math.min(salvo.start, maxLen), Math.min(salvo.end, maxLen));
        } catch (err) {
          // Alguns inputs numéricos podem não suportar setSelectionRange
        }
      }
    }

    function parseNumericoSuave(valor, fallback = 0) {
      if (valor === '' || valor === null || valor === undefined) return 0;
      const str = String(valor).trim();
      if (str === '-' || str === '+') return 0;
      const parsed = parseInt(str, 10);
      return Number.isNaN(parsed) ? fallback : parsed;
    }

    function mostrarToast(mensagem, tipo = 'ok') {
      const container = document.getElementById('toast-container');
      if (!container) return;
      const toast = document.createElement('div');
      const cor = tipo === 'erro'
        ? 'bg-[#6e1714] text-white border-white/40'
        : 'bg-[#a32924] text-[#f9f7f2] border-dourado';
      toast.className = `px-4 py-2.5 rounded-lg border shadow-lg text-xs font-semibold transition ${cor}`;
      toast.textContent = mensagem;
      container.appendChild(toast);
      setTimeout(() => {
        toast.remove();
      }, 3200);
    }

    function rolarDado(lados) {
      const max = Math.max(2, parseInt(lados, 10) || 6);
      return Math.floor(Math.random() * max) + 1;
    }

    function formatarSinal(num) {
      const n = parseInt(num, 10) || 0;
      return n >= 0 ? `+${n}` : `${n}`;
    }

    function ndParaNumero(ndStr) {
      if (ndStr === '1/4') return 0.25;
      if (ndStr === '1/2') return 0.5;
      if (ndStr === 'S' || ndStr === 'S+') return 20;
      const n = parseFloat(ndStr);
      return Number.isNaN(n) ? 1 : n;
    }

    function obterPatamar(ndStr) {
      if (ndStr === 'S' || ndStr === 'S+') return { nome: 'Lenda+', treino: 6, oport: 'Oportunidade: Ilimitados' };
      const n = ndParaNumero(ndStr);
      if (n < 5) return { nome: 'Iniciante', treino: 2, oport: 'Oportunidade: 1/rodada' };
      if (n <= 10) return { nome: 'Veterano', treino: n <= 6 ? 2 : 4, oport: 'Oportunidade: 2/rodada' };
      if (n <= 16) return { nome: 'Campeão', treino: n <= 14 ? 4 : 6, oport: 'Oportunidade: 3/rodada' };
      if (n <= 20) return { nome: 'Lenda', treino: 6, oport: 'Oportunidade: 4/rodada' };
      return { nome: 'Lenda+', treino: 6, oport: 'Oportunidade: Ilimitados' };
    }

    function obterXPBase(ndStr) {
      return Math.round(ndParaNumero(ndStr) * 1000);
    }

    function calcularDanoMedioAtaque(atq) {
      const qtdDados = Math.max(1, parseInt(atq.qtdDados, 10) || 1);
      const face = Math.max(2, parseInt(atq.faceDado, 10) || 6);
      const bonus = parseInt(atq.bonusDano, 10) || 0;
      const golpes = Math.max(1, parseInt(atq.qtdAtaques, 10) || 1);

      let mediaGolpe = ((1 + face) / 2) * qtdDados + bonus;
      if (atq.extraAtivo && atq.extraTipoDano !== 'nenhum') {
        const exQtd = Math.max(1, parseInt(atq.extraQtdDados, 10) || 1);
        const exFace = Math.max(2, parseInt(atq.extraFaceDado, 10) || 6);
        const exBonus = parseInt(atq.extraBonusDano, 10) || 0;
        mediaGolpe += ((1 + exFace) / 2) * exQtd + exBonus;
      }
      return Math.floor(mediaGolpe * golpes);
    }

    function calcularDanoMedioLista(listaAtaques) {
      if (!listaAtaques || listaAtaques.length === 0) return 0;
      // Ataques ligados por "e" pertencem ao mesmo pacote de ação; "ou" inicia uma rotina alternativa.
      const pacotes = [];
      let acumuladoAtual = 0;

      listaAtaques.forEach((atq, idx) => {
        const danoLinha = calcularDanoMedioAtaque(atq);
        if (idx === 0) {
          acumuladoAtual = danoLinha;
        } else {
          const conectorAnterior = listaAtaques[idx - 1].conector === 'ou' ? 'ou' : 'e';
          if (conectorAnterior === 'ou') {
            pacotes.push(acumuladoAtual);
            acumuladoAtual = danoLinha;
          } else {
            acumuladoAtual += danoLinha;
          }
        }
      });
      pacotes.push(acumuladoAtual);
      return Math.max(...pacotes, 0);
    }

    function calcularDanoMedioRodada(listaAtaques) {
      if (!listaAtaques || listaAtaques.length === 0) return 0;
      const cac = listaAtaques.filter(a => a.tipo !== 'À Distância');
      const dist = listaAtaques.filter(a => a.tipo === 'À Distância');
      return Math.max(calcularDanoMedioLista(cac), calcularDanoMedioLista(dist));
    }

    function calcularGolpesMaximosLista(listaAtaques) {
      if (!listaAtaques || listaAtaques.length === 0) return 0;
      const pacotes = [];
      let golpesAtual = 0;
      listaAtaques.forEach((atq, idx) => {
        const golpes = Math.max(1, parseInt(atq.qtdAtaques, 10) || 1);
        if (idx === 0) {
          golpesAtual = golpes;
        } else {
          const conectorAnterior = listaAtaques[idx - 1].conector === 'ou' ? 'ou' : 'e';
          if (conectorAnterior === 'ou') {
            pacotes.push(golpesAtual);
            golpesAtual = golpes;
          } else {
            golpesAtual += golpes;
          }
        }
      });
      pacotes.push(golpesAtual);
      return Math.max(...pacotes, 0);
    }

    function calcularGolpesMaximosRodada(listaAtaques) {
      if (!listaAtaques || listaAtaques.length === 0) return 0;
      const cac = listaAtaques.filter(a => a.tipo !== 'À Distância');
      const dist = listaAtaques.filter(a => a.tipo === 'À Distância');
      return Math.max(calcularGolpesMaximosLista(cac), calcularGolpesMaximosLista(dist));
    }

    function formatarCriticoAtaque(atq) {
      const margem = parseInt(atq.margemCritico, 10) || 20;
      const mult = parseInt(atq.multCritico, 10) || 2;
      if (margem === 20 && mult === 2) return '';
      if (margem < 20 && mult > 2) return `${margem}/x${mult}`;
      if (margem < 20) return `${margem}`;
      return `x${mult}`;
    }

    function alternarCaixaInfo(chave) {
      caixaInfoAberta = (caixaInfoAberta === chave) ? null : chave;
      atualizarCaixasInfoAbertas();
    }

    function atualizarCaixasInfoAbertas() {
      Object.keys(CAIXAS_INFO_TEXTOS).forEach(chave => {
        const el = document.getElementById(`caixa-info-${chave}`);
        if (!el) return;
        if (caixaInfoAberta === chave) {
          el.classList.remove('hidden');
          el.innerHTML = CAIXAS_INFO_TEXTOS[chave]();
        } else {
          el.classList.add('hidden');
          el.innerHTML = '';
        }
      });
    }

    function renderizarBibliotecaHabilidades() {
      const filtrosEl = document.getElementById('filtros-biblioteca-habilidades');
      const listaEl = document.getElementById('biblioteca-habilidades');
      if (!filtrosEl || !listaEl) return;

      const categorias = ['Todas', ...new Set(BIBLIOTECA_HABILIDADES.map(h => h.categoria))];
      filtrosEl.innerHTML = '';
      categorias.forEach(cat => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = cat;
        const ativo = filtroBibliotecaAtual === cat;
        btn.className = `px-2 py-0.5 rounded text-[10px] font-bold transition cursor-pointer ${
          ativo ? 'bg-carmesim text-white' : 'bg-white text-tinta border border-pergaminhoBorda hover:bg-pergaminhoEscuro'
        }`;
        btn.onclick = () => {
          filtroBibliotecaAtual = cat;
          renderizarBibliotecaHabilidades();
        };
        filtrosEl.appendChild(btn);
      });

      listaEl.innerHTML = '';
      BIBLIOTECA_HABILIDADES.forEach((hab, idx) => {
        if (filtroBibliotecaAtual !== 'Todas' && hab.categoria !== filtroBibliotecaAtual) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        const chaveMarcacao = (hab.nome || '').trim().toLowerCase();
        const iconeHab = ICONES_HABILIDADE_MARCACAO[chaveMarcacao];
        if (iconeHab) {
          btn.className = 'px-2.5 py-1 bg-white hover:bg-pergaminhoEscuro border border-dourado/70 rounded text-[11px] font-semibold text-tinta transition cursor-pointer inline-flex items-center gap-1.5';
          btn.innerHTML = `<span>+ ${hab.nome}</span><img src="${iconeHab.src}" alt="${iconeHab.alt}" class="w-5 h-5 object-contain shrink-0">`;
        } else {
          btn.className = 'px-2.5 py-1 bg-white hover:bg-pergaminhoEscuro border border-dourado/70 rounded text-[11px] font-semibold text-tinta transition cursor-pointer';
          btn.textContent = `+ ${hab.nome}`;
        }
        btn.title = hab.desc;
        btn.onclick = () => adicionarHabilidadeBiblioteca(idx);
        listaEl.appendChild(btn);
      });
    }

    function renderizarBibliotecaMagias() {
      const filtrosEl = document.getElementById('filtros-biblioteca-magias');
      const listaEl = document.getElementById('biblioteca-magias');
      if (!filtrosEl || !listaEl) return;

      const circulos = ['Todas', ...new Set(BIBLIOTECA_MAGIAS_RESUMIDAS.map(m => m.circulo))];
      filtrosEl.innerHTML = '';
      circulos.forEach(circ => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = circ;
        const ativo = filtroMagiasAtual === circ;
        btn.className = `px-2 py-0.5 rounded text-[10px] font-bold transition cursor-pointer ${
          ativo ? 'bg-carmesim text-white' : 'bg-white text-tinta border border-pergaminhoBorda hover:bg-pergaminhoEscuro'
        }`;
        btn.onclick = () => {
          filtroMagiasAtual = circ;
          renderizarBibliotecaMagias();
        };
        filtrosEl.appendChild(btn);
      });

      listaEl.innerHTML = '';
      BIBLIOTECA_MAGIAS_RESUMIDAS.forEach((mag, idx) => {
        if (filtroMagiasAtual !== 'Todas' && mag.circulo !== filtroMagiasAtual) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'px-2.5 py-1 bg-white hover:bg-pergaminhoEscuro border border-dourado/70 rounded text-[11px] font-semibold text-tinta transition cursor-pointer';
        btn.textContent = `+ ${mag.nome}`;
        btn.title = `${mag.circulo} — ${mag.resumo}`;
        btn.onclick = () => adicionarMagiaResumidaBiblioteca(idx);
        listaEl.appendChild(btn);
      });
    }

    function obterCabecalhoBlocoMagias() {
      const forma = document.getElementById('mag-tradicao')?.value || 'Como um conjurador arcano';
      const nivel = Math.max(1, Math.min(20, parseInt(document.getElementById('mag-nivel-conjurador')?.value, 10) || 5));
      return `${forma} de ${nivel}º nível (CD {CD}).`;
    }

    function extrairItensMagiaDoBloco(descTexto) {
      const texto = String(descTexto || '').trim();
      const linhas = texto.split(/\r?\n/);
      const cabecalho = (linhas[0] || '').trim();
      if (!/^(?:magias\b|lança magias\b|como um(?:a)?\b)/i.test(cabecalho)) {
        return { itens: [], textoLivre: texto };
      }

      // Os livros usam ponto final no cabeçalho; fichas antigas desta ferramenta usavam dois-pontos.
      let corpo = linhas.slice(1).join('\n').trim();
      if (!corpo) {
        const idxDoisPontos = cabecalho.indexOf(':');
        if (idxDoisPontos >= 0) corpo = cabecalho.slice(idxDoisPontos + 1).trim();
      }
      if (!corpo) return { itens: [], textoLivre: '' };

      const partes = corpo
        .split(/\n|;(?![^(]*\))/)
        .map(p => p.replace(/^[•\-–—]\s*/, '').replace(/[.;]+$/, '').trim())
        .filter(Boolean);
      return { itens: partes, textoLivre: '' };
    }

    function montarDescricaoBlocoMagias(cabecalho, itens) {
      const cab = String(cabecalho || '').trim().replace(/^magias\s+/i, '').replace(/[:.]+$/, '') + '.';
      if (!itens || itens.length === 0) return cab;
      return `${cab}\n${itens.map(item => `• ${item.replace(/^[•\-–—]\s*/, '').trim()}`).join('\n')}`;
    }

    function garantirBlocoMagias(notificar = true) {
      const cabecalho = obterCabecalhoBlocoMagias();
      let bloco = estadoCriatura.habilidades.find(h => h.nome.trim().toLowerCase() === 'magias');
      if (!bloco) {
        bloco = {
          id: Date.now() + Math.floor(Math.random() * 10000),
          nome: 'Magias',
          acao: '',
          pm: '',
          magica: true,
          desc: cabecalho
        };
        estadoCriatura.habilidades.push(bloco);
      } else {
        const extraido = extrairItensMagiaDoBloco(bloco.desc);
        if (extraido.itens.length > 0) {
          bloco.desc = montarDescricaoBlocoMagias(cabecalho, extraido.itens);
        } else if (extraido.textoLivre) {
          const fragmentos = extraido.textoLivre
            .split(/\n|;(?![^(]*\))/)
            .map(p => p.replace(/^[•\-–—]\s*/, '').replace(/[.;]+$/, '').trim())
            .filter(Boolean);
          bloco.desc = fragmentos.length > 0 ? montarDescricaoBlocoMagias(cabecalho, fragmentos) : cabecalho;
        } else {
          bloco.desc = cabecalho;
        }
        bloco.magica = true;
      }

      const usarPMCheck = document.getElementById('c-usar-pm');
      if (usarPMCheck && !usarPMCheck.checked) {
        usarPMCheck.checked = true;
        atualizarPMAutomatico();
      } else {
        atualizarCriatura();
      }

      if (notificar) {
        mostrarToast('Bloco "Magias" atualizado na ficha (estilo Dragão)!');
      }
      return bloco;
    }

    function atualizarCabecalhoMagias() {
      const bloco = estadoCriatura.habilidades.find(h => h.nome.trim().toLowerCase() === 'magias');
      if (!bloco) return;
      garantirBlocoMagias(false);
    }

    function sanitizarResumoMagia(nomeMagia, resumoMagia) {
      let r = String(resumoMagia || '').trim().replace(/\.$/, '');
      const nomeEsc = String(nomeMagia || '').trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      if (nomeEsc) {
        r = r.replace(new RegExp(`^${nomeEsc}\\s*(?:[:\\-–—]|\\()?\\s*`, 'i'), '').trim();
      }
      while (r.startsWith('(') && r.endsWith(')')) {
        r = r.slice(1, -1).trim();
      }
      r = r
        .replace(/\s*\(([^()]*)\)/g, (_, inner) => {
          const limpo = String(inner || '').trim().replace(/[.;,]+$/, '');
          return limpo ? `; ${limpo}` : '';
        })
        .replace(/[()]/g, '')
        .replace(/\s*;\s*;/g, ';')
        .replace(/,\s*;/g, ';')
        .replace(/:\s*;/g, ':')
        .replace(/^\s*[;,]+\s*/, '')
        .replace(/\s{2,}/g, ' ')
        .trim();
      return r;
    }

    function inserirEntradaNoBlocoMagias(nomeMagia, resumoMagia) {
      const nome = String(nomeMagia || '').trim();
      const resumo = sanitizarResumoMagia(nome, resumoMagia);
      if (!nome && !resumo) return false;

      const bloco = garantirBlocoMagias(false);
      const entradaFormatada = nome && resumo ? `${nome} (${resumo})` : (nome || resumo);
      const extraido = extrairItensMagiaDoBloco(bloco.desc);
      const itensAtuais = extraido.itens;

      if (itensAtuais.some(item => {
        const lowerItem = item.toLocaleLowerCase();
        const lowerNome = nome.toLocaleLowerCase();
        return lowerItem === entradaFormatada.toLocaleLowerCase() ||
          (nome && (lowerItem === lowerNome || lowerItem.startsWith(`${lowerNome} (`)));
      })) {
        mostrarToast(`"${nome || resumo}" já está no bloco Magias.`, 'erro');
        return false;
      }

      itensAtuais.push(entradaFormatada);
      bloco.desc = montarDescricaoBlocoMagias(obterCabecalhoBlocoMagias(), itensAtuais);

      atualizarCriatura();
      mostrarToast(`Magia "${nome || resumo}" adicionada em linha própria!`);
      return true;
    }

    function adicionarMagiaResumidaBiblioteca(idx) {
      const mag = BIBLIOTECA_MAGIAS_RESUMIDAS[idx];
      if (!mag) return;
      inserirEntradaNoBlocoMagias(mag.nome, mag.resumo);
    }

    function adicionarMagiaResumidaCustom() {
      const nomeEl = document.getElementById('mag-custom-nome');
      const resumoEl = document.getElementById('mag-custom-resumo');
      if (!nomeEl || !resumoEl) return;

      const nome = nomeEl.value.trim();
      const resumo = resumoEl.value.trim();
      if (!nome && !resumo) {
        mostrarToast('Informe o nome da magia, o resumo ou ambos.', 'erro');
        return;
      }

      if (inserirEntradaNoBlocoMagias(nome, resumo)) {
        nomeEl.value = '';
        resumoEl.value = '';
      }
    }

    function inicializarSeletores() {
      const selectND = document.getElementById('c-nd');
      const encND = document.getElementById('enc-nd-ameaca');
      const tesND = document.getElementById('tes-nd');
      const selPericia = document.getElementById('sel-nova-pericia');

      if (selectND) {
        selectND.innerHTML = '';
        LISTA_NDS.forEach(nd => {
          const opt = document.createElement('option');
          opt.value = nd;
          opt.textContent = `ND ${nd}`;
          if (nd === '6') opt.selected = true;
          selectND.appendChild(opt);
        });
      }

      if (encND) {
        encND.innerHTML = '';
        LISTA_NDS.forEach(nd => {
          const opt = document.createElement('option');
          opt.value = nd;
          opt.textContent = `ND ${nd}`;
          if (nd === '5') opt.selected = true;
          encND.appendChild(opt);
        });
      }

      if (tesND) {
        tesND.innerHTML = '';
        LISTA_NDS.forEach(nd => {
          const opt = document.createElement('option');
          opt.value = nd;
          opt.textContent = `ND ${nd}`;
          if (nd === '6') opt.selected = true;
          tesND.appendChild(opt);
        });
      }

      if (selPericia) {
        const periciasTopo = new Set(['Fortitude', 'Reflexos', 'Vontade', 'Iniciativa', 'Percepção']);
        selPericia.innerHTML = '';
        PERICIAS_T20.filter(p => !periciasTopo.has(p.nome)).forEach(p => {
          const opt = document.createElement('option');
          opt.value = p.nome;
          opt.textContent = `${p.nome} (${p.atr})`;
          selPericia.appendChild(opt);
        });
      }

      if (estadoCriatura.ataques.length === 0) {
        estadoCriatura.ataques.push({
          id: 1,
          tipo: 'Corpo a Corpo',
          nome: 'Pseudópode',
          bonusAtaque: null,
          qtdDados: 1,
          faceDado: 8,
          bonusDano: 10,
          margemCritico: 20,
          multCritico: 2,
          conector: 'e',
          qtdAtaques: 3,
          extraAtivo: true,
          extraQtdDados: 1,
          extraFaceDado: 8,
          extraBonusDano: 0,
          extraTipoDano: 'ácido',
          extraEfeito: ''
        });
      }

      if (estadoCriatura.habilidades.length === 0) {
        estadoCriatura.habilidades.push(
          {
            id: 101,
            nome: 'Agarrar Aprimorado',
            acao: 'Livre',
            pm: '',
            magica: false,
            desc: 'Pseudópode (teste +22).'
          },
          {
            id: 102,
            nome: 'Engolir',
            acao: 'Padrão',
            pm: '',
            magica: false,
            desc: 'No início de cada um dos turnos do dejeto vivo, a criatura engolida sofre 2d6+10 pontos de dano de ácido. Ela pode escapar causando um total de 20 pontos de dano ao interior do dejeto (Defesa 10).'
          },
          {
            id: 103,
            nome: 'Odor Nauseabundo',
            acao: '',
            pm: '',
            magica: false,
            desc: 'Uma criatura que comece seu turno em alcance curto do dejeto vivo fica enjoada pela cena (Fort CD {CD} evita e a criatura não pode mais ficar enjoada por esta habilidade até o fim da cena).'
          }
        );
      }

      if (encontroAtual.length === 0) {
        encontroAtual.push({
          id: 1,
          nome: 'Guarda Purista',
          nd: '5',
          qtd: 2,
          papel: 'Lacaio',
          tesouroCat: 'Padrão'
        });
      }

      renderizarBibliotecaHabilidades();
      renderizarBibliotecaMagias();
      atualizarSelectGrimorioEncontro();
      calcularEncontro();
      atualizarReferenciasTesouro();
      atualizarInfoLocalEncontro();
    }

    function mudarAba(aba) {
      const abas = ['criador', 'encontros', 'tabela', 'parceiros', 'grimorio'];
      abas.forEach(nomeAba => {
        const mainEl = document.getElementById(`aba-${nomeAba}`);
        const btnEl = document.getElementById(`tab-btn-${nomeAba}`);
        if (mainEl) {
          if (nomeAba === aba) mainEl.classList.remove('hidden');
          else mainEl.classList.add('hidden');
        }
        if (btnEl) {
          if (nomeAba === aba) {
            btnEl.className = 'px-3.5 py-2 rounded-lg font-titulo font-bold text-xs sm:text-sm tracking-wide transition flex items-center gap-2 bg-[#f9f7f2] text-carmesim shadow cursor-pointer';
          } else {
            btnEl.className = 'px-3.5 py-2 rounded-lg font-titulo font-bold text-xs sm:text-sm tracking-wide transition flex items-center gap-2 bg-carmesimEscuro text-[#f9f7f2] hover:bg-[#59110e] cursor-pointer';
          }
        }
      });

      if (aba === 'encontros') {
        atualizarSelectGrimorioEncontro();
        calcularEncontro();
        atualizarReferenciasTesouro();
        atualizarInfoLocalEncontro();
      } else if (aba === 'grimorio') {
        renderizarGrimorioCompleto();
      } else if (aba === 'tabela') {
        renderizarTabelaReferencia();
      } else if (aba === 'parceiros') {
        renderizarCatalogoParceiros();
        atualizarPreviaParceiroTab();
      }
    }

    function adicionarAtaque() {
      estadoCriatura.ataques.push({
        id: Date.now() + Math.floor(Math.random() * 1000),
        tipo: 'Corpo a Corpo',
        nome: 'Garra',
        bonusAtaque: null,
        qtdDados: 1,
        faceDado: 8,
        bonusDano: 5,
        margemCritico: 20,
        multCritico: 2,
        conector: 'e',
        qtdAtaques: 1,
        extraAtivo: false,
        extraQtdDados: 1,
        extraFaceDado: 6,
        extraBonusDano: 0,
        extraTipoDano: 'fogo',
        extraEfeito: ''
      });
      atualizarCriatura();
    }

    function removerAtaque(id) {
      estadoCriatura.ataques = estadoCriatura.ataques.filter(a => a.id !== id);
      atualizarCriatura();
    }

    function editarAtaque(id, campo, valor) {
      const atq = estadoCriatura.ataques.find(a => a.id === id);
      if (!atq) return;
      capturarEstadoFocoAtual();

      if (campo === 'bonusAtaque') {
        if (valor === '' || valor === null || valor === undefined) {
          atq.bonusAtaque = null;
        } else {
          const str = String(valor).trim();
          if (str === '-' || str === '+') {
            atq.bonusAtaque = str;
          } else {
            const parsed = parseInt(str, 10);
            atq.bonusAtaque = Number.isNaN(parsed) ? null : parsed;
          }
        }
      } else if (campo === 'extraAtivo') {
        atq.extraAtivo = Boolean(valor);
      } else if (['qtdAtaques', 'qtdDados', 'faceDado', 'bonusDano', 'margemCritico', 'multCritico', 'extraQtdDados', 'extraFaceDado', 'extraBonusDano'].includes(campo)) {
        const str = String(valor).trim();
        if (str === '' || str === '-' || str === '+') {
          atq[campo] = str;
        } else {
          const parsed = parseInt(str, 10);
          atq[campo] = Number.isNaN(parsed) ? 0 : parsed;
        }
      } else {
        atq[campo] = valor;
      }
      atualizarCriatura();
    }

    function finalizarEdicaoAtaque(id, campo, valor) {
      if (emAtualizacaoCriatura) return; // blur causado pela propria renderizacao
      const atq = estadoCriatura.ataques.find(a => a.id === id);
      if (!atq) return;
      if (campo === 'bonusAtaque') {
        const str = String(valor ?? '').trim();
        if (str === '' || str === '-' || str === '+') {
          atq.bonusAtaque = null;
        } else {
          const parsed = parseInt(str, 10);
          atq.bonusAtaque = Number.isNaN(parsed) ? null : parsed;
        }
      } else if (campo === 'qtdAtaques') {
        atq.qtdAtaques = Math.max(1, parseNumericoSuave(valor, 1));
      } else if (campo === 'qtdDados' || campo === 'extraQtdDados') {
        atq[campo] = Math.max(1, parseNumericoSuave(valor, 1));
      } else if (campo === 'faceDado' || campo === 'extraFaceDado') {
        atq[campo] = Math.max(2, parseNumericoSuave(valor, 6));
      } else if (campo === 'bonusDano' || campo === 'extraBonusDano') {
        atq[campo] = parseNumericoSuave(valor, 0);
      } else if (campo === 'margemCritico') {
        atq.margemCritico = Math.min(20, Math.max(1, parseNumericoSuave(valor, 20)));
      } else if (campo === 'multCritico') {
        atq.multCritico = Math.max(1, parseNumericoSuave(valor, 2));
      }
      setTimeout(atualizarCriatura, 0);
    }

    function ajustarBonusDanoParaAlvo() {
      if (estadoCriatura.ataques.length === 0) adicionarAtaque();
      const danoAlvo = parseInt(document.getElementById('c-dano-alvo').value, 10) || 8;

      // Separa rotinas Corpo a Corpo e À Distância, e agrupa pacotes por "ou"
      const ajustarRotina = (lista) => {
        if (!lista.length) return;
        const pacotes = [];
        let grupoAtual = [];
        lista.forEach((atq, idx) => {
          if (idx > 0 && lista[idx - 1].conector === 'ou') {
            pacotes.push(grupoAtual);
            grupoAtual = [atq];
          } else {
            grupoAtual.push(atq);
          }
        });
        if (grupoAtual.length > 0) pacotes.push(grupoAtual);

        pacotes.forEach(grupo => {
          const totalGolpesGrupo = grupo.reduce((acc, a) => acc + Math.max(1, parseInt(a.qtdAtaques, 10) || 1), 0);
          const alvoPorGolpe = danoAlvo / Math.max(1, totalGolpesGrupo);

          grupo.forEach(a => {
            const qtdDados = Math.max(1, parseInt(a.qtdDados, 10) || 1);
            const face = Math.max(2, parseInt(a.faceDado, 10) || 6);
            const mediaDados = ((1 + face) / 2) * qtdDados;
            let mediaExtra = 0;
            if (a.extraAtivo && a.extraTipoDano !== 'nenhum') {
              const exQtd = Math.max(1, parseInt(a.extraQtdDados, 10) || 1);
              const exFace = Math.max(2, parseInt(a.extraFaceDado, 10) || 6);
              const exBonus = parseInt(a.extraBonusDano, 10) || 0;
              mediaExtra = ((1 + exFace) / 2) * exQtd + exBonus;
            }
            a.bonusDano = Math.max(0, Math.round(alvoPorGolpe - mediaDados - mediaExtra));
          });
        });
      };

      ajustarRotina(estadoCriatura.ataques.filter(a => a.tipo !== 'À Distância'));
      ajustarRotina(estadoCriatura.ataques.filter(a => a.tipo === 'À Distância'));

      atualizarCriatura();
      mostrarToast('Bônus de dano ajustados para atingir o Dano Alvo!');
    }

    function renderizarListaAtaques() {
      const container = document.getElementById('lista-ataques');
      container.innerHTML = '';
      if (estadoCriatura.ataques.length === 0) {
        container.innerHTML = '<p class="text-xs italic text-tintaSuave text-center py-3">Nenhum ataque cadastrado. Clique em "+ Novo Ataque".</p>';
        return;
      }

      const atqGeral = parseInt(document.getElementById('c-ataque').value, 10) || 0;
      estadoCriatura.ataques.forEach(atq => {
        const media = calcularDanoMedioAtaque(atq);
        const hasOwnAtq = atq.bonusAtaque !== undefined && atq.bonusAtaque !== null && atq.bonusAtaque !== '' && !Number.isNaN(Number(atq.bonusAtaque));
        const margemAtual = atq.margemCritico !== undefined && atq.margemCritico !== null ? atq.margemCritico : 20;
        const multAtual = atq.multCritico !== undefined && atq.multCritico !== null ? atq.multCritico : 2;
        const conectorAtual = atq.conector === 'ou' ? 'ou' : 'e';
        const extraAtivo = Boolean(atq.extraAtivo);
        const exQtd = atq.extraQtdDados !== undefined && atq.extraQtdDados !== null ? atq.extraQtdDados : 1;
        const exFace = atq.extraFaceDado !== undefined && atq.extraFaceDado !== null ? atq.extraFaceDado : 6;
        const exBonus = atq.extraBonusDano !== undefined && atq.extraBonusDano !== null ? atq.extraBonusDano : 0;
        const exTipo = atq.extraTipoDano === 'elétrico' ? 'eletricidade' : (atq.extraTipoDano || 'fogo');
        if (atq.extraTipoDano === 'elétrico') atq.extraTipoDano = 'eletricidade';
        const exEfeito = atq.extraEfeito || '';

        const div = document.createElement('div');
        div.className = 'p-3 rounded-lg bg-pergaminho border border-dourado/80 space-y-2.5';
        div.innerHTML = `
          <div class="grid grid-cols-12 gap-2 items-center">
            <div class="col-span-6 sm:col-span-2">
              <label class="block text-[10px] font-bold uppercase text-tintaSuave">Tipo de ataque</label>
              <select onchange="editarAtaque(${atq.id}, 'tipo', this.value)" class="w-full px-1.5 py-1 bg-white border border-pergaminhoBorda rounded text-xs font-semibold">
                <option value="Corpo a Corpo" ${atq.tipo === 'Corpo a Corpo' ? 'selected' : ''}>Corpo a Corpo</option>
                <option value="À Distância" ${atq.tipo === 'À Distância' ? 'selected' : ''}>À Distância</option>
              </select>
            </div>
            <div class="col-span-6 sm:col-span-3">
              <label class="block text-[10px] font-bold uppercase text-tintaSuave" title="Sugestões incluem armas dos livros e ataques naturais; também é possível escrever um nome personalizado.">Arma / ataque natural</label>
              <div class="flex items-center gap-1">
                <input type="text" list="sugestoes-armas-t20" data-focus-key="atq-${atq.id}-nome" value="${atq.nome}" oninput="editarAtaque(${atq.id}, 'nome', this.value)" placeholder="Ex.: espada longa, mordida"
                  class="min-w-0 flex-1 px-2 py-1 bg-white border border-pergaminhoBorda rounded text-xs font-semibold" />
                <select onchange="editarAtaque(${atq.id}, 'conector', this.value)" title="Liga este ataque ao próximo: e (juntos) ou ou (alternativo)"
                  class="shrink-0 px-1 py-1 bg-white border border-pergaminhoBorda rounded text-xs font-bold text-carmesim cursor-pointer">
                  <option value="e" ${conectorAtual === 'e' ? 'selected' : ''}>e</option>
                  <option value="ou" ${conectorAtual === 'ou' ? 'selected' : ''}>ou</option>
                </select>
              </div>
            </div>
            <div class="col-span-4 sm:col-span-2">
              <label class="block text-[10px] font-bold uppercase text-tintaSuave">Bônus de Ataque</label>
              <input type="text" inputmode="numeric" data-focus-key="atq-${atq.id}-bonusAtaque" placeholder="${formatarSinal(atqGeral)}" value="${hasOwnAtq ? atq.bonusAtaque : ''}"
                oninput="editarAtaque(${atq.id}, 'bonusAtaque', this.value)"
                onblur="finalizarEdicaoAtaque(${atq.id}, 'bonusAtaque', this.value)"
                class="w-full px-1.5 py-1 bg-white border border-pergaminhoBorda rounded text-xs font-bold text-center" />
            </div>
            <div class="col-span-3 sm:col-span-1">
              <label class="block text-[10px] font-bold uppercase text-tintaSuave">Nº de Ataques</label>
              <input type="text" inputmode="numeric" data-focus-key="atq-${atq.id}-qtdAtaques" value="${atq.qtdAtaques}"
                oninput="editarAtaque(${atq.id}, 'qtdAtaques', this.value)"
                onblur="finalizarEdicaoAtaque(${atq.id}, 'qtdAtaques', this.value)"
                class="w-full px-1 py-1 bg-white border border-pergaminhoBorda rounded text-xs font-bold text-center" />
            </div>
            <div class="col-span-5 sm:col-span-2">
              <label class="block text-[10px] font-bold uppercase text-tintaSuave">Dano Base</label>
              <div class="flex items-center gap-1">
                <input type="text" inputmode="numeric" data-focus-key="atq-${atq.id}-qtdDados" value="${atq.qtdDados}"
                  oninput="editarAtaque(${atq.id}, 'qtdDados', this.value)"
                  onblur="finalizarEdicaoAtaque(${atq.id}, 'qtdDados', this.value)"
                  class="w-9 px-1 py-1 bg-white border border-pergaminhoBorda rounded text-xs font-bold text-center" />
                <select onchange="editarAtaque(${atq.id}, 'faceDado', this.value)" class="px-1 py-1 bg-white border border-pergaminhoBorda rounded text-xs font-bold">
                  <option value="4" ${Number(atq.faceDado) === 4 ? 'selected' : ''}>d4</option>
                  <option value="6" ${Number(atq.faceDado) === 6 ? 'selected' : ''}>d6</option>
                  <option value="8" ${Number(atq.faceDado) === 8 ? 'selected' : ''}>d8</option>
                  <option value="10" ${Number(atq.faceDado) === 10 ? 'selected' : ''}>d10</option>
                  <option value="12" ${Number(atq.faceDado) === 12 ? 'selected' : ''}>d12</option>
                </select>
                <input type="text" inputmode="numeric" data-focus-key="atq-${atq.id}-bonusDano" value="${atq.bonusDano}"
                  oninput="editarAtaque(${atq.id}, 'bonusDano', this.value)"
                  onblur="finalizarEdicaoAtaque(${atq.id}, 'bonusDano', this.value)"
                  class="w-11 px-1 py-1 bg-white border border-pergaminhoBorda rounded text-xs font-bold text-center" />
              </div>
            </div>
            <div class="col-span-12 sm:col-span-2 flex items-center justify-end gap-1 pt-1 sm:pt-4">
              <span class="text-[11px] font-bold text-carmesim whitespace-nowrap">~${media}</span>
              <button type="button" onclick="removerAtaque(${atq.id})" class="px-2 py-1 bg-red-100 hover:bg-red-200 text-red-800 rounded text-xs font-bold cursor-pointer">✕</button>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-pergaminhoBorda/80 text-xs">
            <div class="flex flex-wrap items-center gap-2">
              <div class="flex items-center gap-1 bg-white/85 px-2 py-1 rounded border border-pergaminhoBorda">
                <span class="text-[10px] font-bold uppercase text-tintaSuave">Margem de Ameaça:</span>
                <input type="text" inputmode="numeric" data-focus-key="atq-${atq.id}-margemCritico" value="${margemAtual}"
                  oninput="editarAtaque(${atq.id}, 'margemCritico', this.value)"
                  onblur="finalizarEdicaoAtaque(${atq.id}, 'margemCritico', this.value)"
                  class="w-10 px-1 py-0.5 bg-pergaminho border border-pergaminhoBorda rounded text-xs font-bold text-center" />
              </div>
              <div class="flex items-center gap-1 bg-white/85 px-2 py-1 rounded border border-pergaminhoBorda">
                <span class="text-[10px] font-bold uppercase text-tintaSuave">Multiplicador de Crítico:</span>
                <span class="font-bold text-tinta">x</span>
                <input type="text" inputmode="numeric" data-focus-key="atq-${atq.id}-multCritico" value="${multAtual}"
                  oninput="editarAtaque(${atq.id}, 'multCritico', this.value)"
                  onblur="finalizarEdicaoAtaque(${atq.id}, 'multCritico', this.value)"
                  class="w-10 px-1 py-0.5 bg-pergaminho border border-pergaminhoBorda rounded text-xs font-bold text-center" />
              </div>
            </div>

            <label class="flex items-center gap-1.5 bg-white/85 px-2 py-1 rounded border border-pergaminhoBorda font-bold text-carmesim cursor-pointer">
              <input type="checkbox" ${extraAtivo ? 'checked' : ''} onchange="editarAtaque(${atq.id}, 'extraAtivo', this.checked)" class="accent-carmesim" />
              <span>Dados Extras</span>
            </label>
          </div>

          ${extraAtivo ? `
            <div class="p-2.5 rounded-lg bg-white/90 border border-dourado/70 space-y-2 text-xs">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-[10px] font-bold uppercase text-carmesim">Dano Extra e Efeito no Alvo</span>
                <div class="flex flex-wrap items-center gap-1.5">
                  <input type="text" inputmode="numeric" data-focus-key="atq-${atq.id}-extraQtdDados" value="${exQtd}"
                    oninput="editarAtaque(${atq.id}, 'extraQtdDados', this.value)"
                    onblur="finalizarEdicaoAtaque(${atq.id}, 'extraQtdDados', this.value)"
                    class="w-11 px-1 py-0.5 bg-pergaminho border border-pergaminhoBorda rounded text-xs font-bold text-center" />
                  <select onchange="editarAtaque(${atq.id}, 'extraFaceDado', this.value)" class="px-1.5 py-0.5 bg-pergaminho border border-pergaminhoBorda rounded text-xs font-bold">
                    <option value="4" ${Number(exFace) === 4 ? 'selected' : ''}>d4</option>
                    <option value="6" ${Number(exFace) === 6 ? 'selected' : ''}>d6</option>
                    <option value="8" ${Number(exFace) === 8 ? 'selected' : ''}>d8</option>
                    <option value="10" ${Number(exFace) === 10 ? 'selected' : ''}>d10</option>
                    <option value="12" ${Number(exFace) === 12 ? 'selected' : ''}>d12</option>
                  </select>
                  <span class="font-bold text-tinta">+</span>
                  <input type="text" inputmode="numeric" data-focus-key="atq-${atq.id}-extraBonusDano" value="${exBonus}"
                    oninput="editarAtaque(${atq.id}, 'extraBonusDano', this.value)"
                    onblur="finalizarEdicaoAtaque(${atq.id}, 'extraBonusDano', this.value)"
                    class="w-12 px-1 py-0.5 bg-pergaminho border border-pergaminhoBorda rounded text-xs font-bold text-center" />
                  <label class="sr-only" for="tipo-extra-${atq.id}">Tipo de dano ou efeito extra</label>
                  <select id="tipo-extra-${atq.id}" title="Tipos de dano oficiais; veneno é tratado separadamente como perda de PV." onchange="editarAtaque(${atq.id}, 'extraTipoDano', this.value)" class="px-1.5 py-0.5 bg-pergaminho border border-pergaminhoBorda rounded text-xs font-semibold">
                    <option value="nenhum" ${exTipo === 'nenhum' ? 'selected' : ''}>Sem dano (apenas efeito)</option>
                    <option value="ácido" ${exTipo === 'ácido' ? 'selected' : ''}>Ácido</option>
                    <option value="corte" ${exTipo === 'corte' ? 'selected' : ''}>Corte</option>
                    <option value="eletricidade" ${exTipo === 'eletricidade' ? 'selected' : ''}>Eletricidade</option>
                    <option value="essência" ${exTipo === 'essência' ? 'selected' : ''}>Essência</option>
                    <option value="fogo" ${exTipo === 'fogo' ? 'selected' : ''}>Fogo</option>
                    <option value="frio" ${exTipo === 'frio' ? 'selected' : ''}>Frio</option>
                    <option value="impacto" ${exTipo === 'impacto' ? 'selected' : ''}>Impacto</option>
                    <option value="luz" ${exTipo === 'luz' ? 'selected' : ''}>Luz</option>
                    <option value="perfuração" ${exTipo === 'perfuração' ? 'selected' : ''}>Perfuração</option>
                    <option value="psíquico" ${exTipo === 'psíquico' ? 'selected' : ''}>Psíquico</option>
                    <option value="trevas" ${exTipo === 'trevas' ? 'selected' : ''}>Trevas</option>
                    <option value="veneno" ${exTipo === 'veneno' ? 'selected' : ''}>Veneno (perda de PV)</option>
                  </select>
                </div>
              </div>
              <div>
                <label class="block text-[10px] font-bold uppercase text-tintaSuave mb-0.5">Efeito no Alvo (Opcional)</label>
                <input type="text" data-focus-key="atq-${atq.id}-extraEfeito" placeholder="Ex: fica em chamas; Fort CD {CD} evita; também fica lento por 1 rodada" value="${exEfeito}"
                  oninput="editarAtaque(${atq.id}, 'extraEfeito', this.value)"
                  class="w-full px-2 py-1 bg-pergaminho border border-pergaminhoBorda rounded text-xs" />
              </div>
            </div>
          ` : ''}
        `;
        container.appendChild(div);
      });
    }

    function adicionarHabilidadeBiblioteca(idx) {
      const modelo = BIBLIOTECA_HABILIDADES[idx];
      if (!modelo) {
        mostrarToast('Habilidade não encontrada na biblioteca.', 'erro');
        return;
      }
      if (estadoCriatura.habilidades.some(h => (h.nome || '').trim().toLocaleLowerCase() === modelo.nome.trim().toLocaleLowerCase())) {
        mostrarToast(`"${modelo.nome}" já foi adicionada à ficha.`, 'erro');
        return;
      }
      estadoCriatura.habilidades.push({
        id: Date.now() + Math.floor(Math.random() * 10000),
        nome: modelo.nome,
        acao: modelo.acao || '',
        pm: modelo.pm || '',
        magica: !!modelo.magica,
        desc: modelo.desc || ''
      });
      atualizarCriatura();
      mostrarToast(`Habilidade "${modelo.nome}" adicionada!`);
    }

    function adicionarHabilidadeCustom() {
      const nomeInput = document.getElementById('hab-nome');
      const acaoInput = document.getElementById('hab-acao');
      const pmInput = document.getElementById('hab-pm');
      const magicaInput = document.getElementById('hab-magica');
      const descInput = document.getElementById('hab-desc');

      const nome = nomeInput.value.trim();
      const acao = acaoInput.value;
      const pm = pmInput.value.trim();
      const magica = !!magicaInput.checked;
      const desc = descInput.value.trim();

      if (!nome || !desc) {
        mostrarToast('Preencha o nome e a descrição da habilidade.', 'erro');
        return;
      }

      estadoCriatura.habilidades.push({
        id: Date.now() + Math.floor(Math.random() * 10000),
        nome,
        acao,
        pm,
        magica,
        desc
      });

      nomeInput.value = '';
      pmInput.value = '';
      magicaInput.checked = false;
      descInput.value = '';
      atualizarCriatura();
      mostrarToast(`Habilidade "${nome}" adicionada!`);
    }
    function alternarModoCriacaoUnificado() {
      const modo = document.getElementById('modo-criacao-unificado')?.value || 'habilidade';
      const boxHab = document.getElementById('campos-modo-habilidade');
      const boxMag = document.getElementById('campos-modo-magia');
      if (boxHab) boxHab.classList.toggle('hidden', modo !== 'habilidade');
      if (boxMag) boxMag.classList.toggle('hidden', modo !== 'magia');
    }

    function adicionarItemUnificado() {
      const modo = document.getElementById('modo-criacao-unificado')?.value || 'habilidade';
      if (modo === 'magia') {
        adicionarMagiaResumidaCustom();
      } else {
        adicionarHabilidadeCustom();
      }
    }


    function moverHabilidade(id, direcao) {
      const idx = estadoCriatura.habilidades.findIndex(h => h.id === id);
      if (idx < 0) return;
      const novoIdx = idx + direcao;
      if (novoIdx < 0 || novoIdx >= estadoCriatura.habilidades.length) return;
      const temp = estadoCriatura.habilidades[idx];
      estadoCriatura.habilidades[idx] = estadoCriatura.habilidades[novoIdx];
      estadoCriatura.habilidades[novoIdx] = temp;
      atualizarCriatura();
    }

    let habilidadeEmEdicaoId = null;
    let habilidadeArrastandoId = null;
    let toqueArrasteAtivo = null;

    function reordenarHabilidadePorAlvo(idOrigem, idAlvo, inserirDepois = false) {
      if (!idOrigem || !idAlvo || idOrigem === idAlvo) return;
      const lista = estadoCriatura.habilidades;
      const idxOrigem = lista.findIndex(h => h.id === idOrigem);
      const idxAlvo = lista.findIndex(h => h.id === idAlvo);
      if (idxOrigem < 0 || idxAlvo < 0) return;

      const [movida] = lista.splice(idxOrigem, 1);
      let novoIdx = lista.findIndex(h => h.id === idAlvo);
      if (novoIdx < 0) {
        lista.push(movida);
      } else {
        if (inserirDepois) novoIdx += 1;
        lista.splice(novoIdx, 0, movida);
      }
      atualizarCriatura();
    }

    function limparIndicadoresArraste() {
      document.querySelectorAll('[data-hab-id]').forEach(el => {
        el.classList.remove('hab-dragging', 'hab-drop-target');
      });
    }

    function iniciarArrasteToque(event, idOrigem) {
      if (!event.touches || event.touches.length === 0) return;
      const toque = event.touches[0];
      habilidadeArrastandoId = idOrigem;
      toqueArrasteAtivo = {
        idOrigem,
        alvoId: null,
        inserirDepois: false,
        startY: toque.clientY
      };
      const cardOrigem = document.querySelector(`[data-hab-id="${idOrigem}"]`);
      if (cardOrigem) cardOrigem.classList.add('hab-dragging');
    }

    function moverArrasteToque(event) {
      if (!toqueArrasteAtivo || !event.touches || event.touches.length === 0) return;
      event.preventDefault();
      const toque = event.touches[0];
      const elementoSobDedo = document.elementFromPoint(toque.clientX, toque.clientY);
      const cardAlvo = elementoSobDedo ? elementoSobDedo.closest('[data-hab-id]') : null;

      limparIndicadoresArraste();
      const cardOrigem = document.querySelector(`[data-hab-id="${toqueArrasteAtivo.idOrigem}"]`);
      if (cardOrigem) cardOrigem.classList.add('hab-dragging');

      if (!cardAlvo) {
        toqueArrasteAtivo.alvoId = null;
        return;
      }

      const alvoId = Number(cardAlvo.dataset.habId);
      if (!alvoId || alvoId === toqueArrasteAtivo.idOrigem) {
        toqueArrasteAtivo.alvoId = null;
        return;
      }

      const rect = cardAlvo.getBoundingClientRect();
      const inserirDepois = toque.clientY > rect.top + rect.height / 2;
      toqueArrasteAtivo.alvoId = alvoId;
      toqueArrasteAtivo.inserirDepois = inserirDepois;
      cardAlvo.classList.add('hab-drop-target');
    }

    function finalizarArrasteToque() {
      if (!toqueArrasteAtivo) return;
      const { idOrigem, alvoId, inserirDepois } = toqueArrasteAtivo;
      toqueArrasteAtivo = null;
      habilidadeArrastandoId = null;
      limparIndicadoresArraste();

      if (idOrigem && alvoId) {
        reordenarHabilidadePorAlvo(idOrigem, alvoId, inserirDepois);
      }
    }

    function alternarEdicaoHabilidade(id) {
      habilidadeEmEdicaoId = (habilidadeEmEdicaoId === id) ? null : id;
      atualizarCriatura();
    }

    function salvarEdicaoHabilidade(id) {
      const hab = estadoCriatura.habilidades.find(h => h.id === id);
      if (!hab) return;

      const nomeEl = document.getElementById(`edit-hab-nome-${id}`);
      const acaoEl = document.getElementById(`edit-hab-acao-${id}`);
      const pmEl = document.getElementById(`edit-hab-pm-${id}`);
      const magicaEl = document.getElementById(`edit-hab-magica-${id}`);
      const descEl = document.getElementById(`edit-hab-desc-${id}`);

      const novoNome = (nomeEl?.value || '').trim();
      const novaDesc = (descEl?.value || '').trim();
      if (!novoNome || !novaDesc) {
        mostrarToast('Nome e descrição da habilidade não podem ficar vazios.', 'erro');
        return;
      }

      hab.nome = novoNome;
      hab.acao = acaoEl?.value || '';
      hab.pm = (pmEl?.value || '').trim();
      hab.magica = !!magicaEl?.checked;
      hab.desc = novaDesc;

      habilidadeEmEdicaoId = null;
      atualizarCriatura();
      mostrarToast(`Habilidade "${hab.nome}" atualizada!`);
    }

    function removerHabilidade(id) {
      if (habilidadeEmEdicaoId === id) habilidadeEmEdicaoId = null;
      estadoCriatura.habilidades = estadoCriatura.habilidades.filter(h => h.id !== id);
      atualizarCriatura();
    }

    function formatarDescricaoHabilidadeHTML(descTexto, cdAtual, sufixoFinalHTML = '', nomeHabilidade = '') {
      let textoComCD = String(descTexto || '').replace(/\{CD\}/g, cdAtual);
      if (String(nomeHabilidade || '').trim().toLowerCase() === 'magias') {
        textoComCD = textoComCD.replace(/^magias\s+/i, '');
      }
      if (textoComCD.includes('\n')) {
        const linhas = textoComCD.split('\n').map(l => l.trim()).filter(Boolean);
        if (linhas.length > 1) {
          const cabecalho = linhas[0];
          const itens = linhas.slice(1).map(l => l.replace(/^[•\-–—]\s*/, '').trim());
          return `<span>${cabecalho}</span><ul class="mt-1 ml-4 list-disc space-y-0.5">${itens.map((item, idx) => `<li>${item}${idx === itens.length - 1 ? sufixoFinalHTML : ''}</li>`).join('')}</ul>`;
        }
      }
      return `<span>${textoComCD}${sufixoFinalHTML}</span>`;
    }

    function renderizarListaHabilidades() {
      const container = document.getElementById('lista-habilidades');
      container.innerHTML = '';
      if (estadoCriatura.habilidades.length === 0) {
        container.innerHTML = '<p class="text-xs italic text-tintaSuave text-center py-2">Nenhuma habilidade adicionada.</p>';
        return;
      }

      const cdAtual = document.getElementById('c-cd').value;
      estadoCriatura.habilidades.forEach((hab) => {
        const tagAcao = [hab.acao, hab.pm ? `${hab.pm} PM` : ''].filter(Boolean).join(', ');
        const iconeMagicaFinal = hab.magica ? ` <img src="${ICONE_MAGICA.src}" alt="${ICONE_MAGICA.alt}" title="${ICONE_MAGICA.title}" class="magic-symbol">` : '';
        const descHTML = formatarDescricaoHabilidadeHTML(hab.desc, cdAtual, iconeMagicaFinal, hab.nome);
        const emEdicao = habilidadeEmEdicaoId === hab.id;

        const div = document.createElement('div');
        div.className = 'p-2.5 rounded-lg bg-pergaminho border border-dourado/80 text-xs space-y-2 transition';
        div.dataset.habId = String(hab.id);

        if (emEdicao) {
          div.innerHTML = `
            <div class="grid grid-cols-1 sm:grid-cols-12 gap-2">
              <div class="sm:col-span-5">
                <label class="block text-[10px] font-bold uppercase text-tintaSuave mb-0.5">Nome</label>
                <input id="edit-hab-nome-${hab.id}" type="text" value="${hab.nome.replace(/"/g, '&quot;')}"
                  class="w-full px-2 py-1 bg-white border border-pergaminhoBorda rounded text-xs font-semibold" />
              </div>
              <div class="sm:col-span-3">
                <label class="block text-[10px] font-bold uppercase text-tintaSuave mb-0.5">Ação</label>
                <select id="edit-hab-acao-${hab.id}" class="w-full px-2 py-1 bg-white border border-pergaminhoBorda rounded text-xs font-semibold">
                  <option value="" ${hab.acao === '' ? 'selected' : ''}>Passiva</option>
                  <option value="Livre" ${hab.acao === 'Livre' ? 'selected' : ''}>Livre</option>
                  <option value="Movimento" ${hab.acao === 'Movimento' ? 'selected' : ''}>Movimento</option>
                  <option value="Padrão" ${hab.acao === 'Padrão' ? 'selected' : ''}>Padrão</option>
                  <option value="Completa" ${hab.acao === 'Completa' ? 'selected' : ''}>Completa</option>
                  <option value="Reação" ${hab.acao === 'Reação' ? 'selected' : ''}>Reação</option>
                </select>
              </div>
              <div class="sm:col-span-2">
                <label class="block text-[10px] font-bold uppercase text-tintaSuave mb-0.5">Custo PM</label>
                <input id="edit-hab-pm-${hab.id}" type="text" value="${(hab.pm || '').replace(/"/g, '&quot;')}" placeholder="Ex: 3"
                  class="w-full px-2 py-1 bg-white border border-pergaminhoBorda rounded text-xs" />
              </div>
              <div class="sm:col-span-2 flex items-end pb-1 justify-center">
                <label class="flex items-center gap-1 text-xs font-bold text-carmesim cursor-pointer">
                  <input id="edit-hab-magica-${hab.id}" type="checkbox" ${hab.magica ? 'checked' : ''} class="accent-carmesim" />
                  <span>Mágica</span>
                </label>
              </div>
            </div>
            <div>
              <label class="block text-[10px] font-bold uppercase text-tintaSuave mb-0.5">Descrição (use {CD} para CD automática; separe magias em linhas)</label>
              <textarea id="edit-hab-desc-${hab.id}" rows="4"
                class="w-full px-2 py-1.5 bg-white border border-pergaminhoBorda rounded text-xs">${hab.desc}</textarea>
            </div>
            <div class="flex items-center justify-end gap-1.5">
              <button type="button" onclick="alternarEdicaoHabilidade(${hab.id})" class="px-2.5 py-1 bg-pergaminhoEscuro hover:bg-pergaminhoBorda text-tinta rounded font-bold cursor-pointer">Cancelar</button>
              <button type="button" onclick="salvarEdicaoHabilidade(${hab.id})" class="px-3 py-1 bg-carmesim hover:bg-carmesimVivo text-white rounded font-bold cursor-pointer">Salvar Alterações</button>
            </div>
          `;
        } else {
          div.ondragover = (e) => {
            if (!habilidadeArrastandoId || habilidadeArrastandoId === hab.id) return;
            e.preventDefault();
            limparIndicadoresArraste();
            const origemEl = document.querySelector(`[data-hab-id="${habilidadeArrastandoId}"]`);
            if (origemEl) origemEl.classList.add('hab-dragging');
            div.classList.add('hab-drop-target');
          };
          div.ondrop = (e) => {
            e.preventDefault();
            const rect = div.getBoundingClientRect();
            const inserirDepois = e.clientY > rect.top + rect.height / 2;
            const origemId = habilidadeArrastandoId;
            habilidadeArrastandoId = null;
            limparIndicadoresArraste();
            reordenarHabilidadePorAlvo(origemId, hab.id, inserirDepois);
          };
          div.ondragend = () => {
            habilidadeArrastandoId = null;
            limparIndicadoresArraste();
          };

          div.innerHTML = `
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-start gap-2 flex-1">
                <span draggable="true" title="Segure e arraste para cima ou para baixo" aria-label="Segure e arraste para reordenar"
                  ondragstart="event.stopPropagation(); habilidadeArrastandoId = ${hab.id}; event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain', '${hab.id}'); setTimeout(() => { if (this.closest('[data-hab-id]')) this.closest('[data-hab-id]').classList.add('hab-dragging'); }, 0);"
                  ontouchstart="iniciarArrasteToque(event, ${hab.id})"
                  ontouchmove="moverArrasteToque(event)"
                  ontouchend="finalizarArrasteToque()"
                  ontouchcancel="finalizarArrasteToque()"
                  class="drag-handle mt-0.5 px-1.5 py-0.5 rounded bg-pergaminhoEscuro hover:bg-pergaminhoBorda border border-pergaminhoBorda text-carmesim font-black leading-none shrink-0">
                  ⋮⋮
                </span>
                <div class="flex-1">
                  <strong class="text-carmesim">${hab.nome}</strong>${(() => {
                    const ic = ICONES_HABILIDADE_MARCACAO[(hab.nome || '').trim().toLowerCase()];
                    return ic ? `<img src="${ic.src}" alt="${ic.alt}" title="${ic.label}" class="inline-block w-5 h-5 object-contain ml-1 align-middle">` : '';
                  })()}
                  ${tagAcao ? `<strong>(${tagAcao})</strong>` : ''}
                  <span class="text-tinta ml-1">${descHTML}</span>
                </div>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" onclick="alternarEdicaoHabilidade(${hab.id})" title="Editar habilidade"
                  class="px-2 py-0.5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded font-bold cursor-pointer">Editar</button>
                <button type="button" onclick="removerHabilidade(${hab.id})" title="Remover habilidade"
                  class="px-2 py-0.5 bg-red-100 hover:bg-red-200 text-red-800 rounded font-bold cursor-pointer">✕</button>
              </div>
            </div>
          `;
        }
        container.appendChild(div);
      });
    }

    function renderizarAtributos() {
      const grid = document.getElementById('grid-atributos');
      grid.innerHTML = '';
      ['For', 'Des', 'Con', 'Int', 'Sab', 'Car'].forEach(atr => {
        const obj = estadoCriatura.atributos[atr];
        const card = document.createElement('div');
        card.className = 'p-2 rounded-lg bg-pergaminhoEscuro/50 border border-pergaminhoBorda text-center';
        card.innerHTML = `
          <label class="block text-xs font-black uppercase text-carmesim">${atr}</label>
          <input type="text" inputmode="numeric" data-focus-key="atr-${atr}" value="${obj.val}" ${obj.nulo ? 'disabled' : ''}
            oninput="alterarAtributo('${atr}', this.value)"
            onblur="finalizarAtributo('${atr}', this.value)"
            class="w-full mt-1 px-1 py-1 bg-white border border-pergaminhoBorda rounded text-sm font-bold text-center disabled:opacity-40" />
          <label class="mt-1 flex items-center justify-center gap-1 text-[10px] text-tintaSuave cursor-pointer">
            <input type="checkbox" ${obj.nulo ? 'checked' : ''} onchange="alternarAtributoNulo('${atr}', this.checked)" class="accent-carmesim" />
            <span>Nulo (—)</span>
          </label>
        `;
        grid.appendChild(card);
      });
    }

    function alternarAtributoNulo(atr, isNulo) {
      if (!estadoCriatura.atributos[atr]) return;
      estadoCriatura.atributos[atr].nulo = Boolean(isNulo);
      renderizarAtributos();
      atualizarCriatura();
    }

    function alterarAtributo(atr, val) {
      capturarEstadoFocoAtual();
      const str = String(val ?? '').trim();
      if (str === '' || str === '-' || str === '+') {
        estadoCriatura.atributos[atr].val = str;
      } else {
        estadoCriatura.atributos[atr].val = parseNumericoSuave(str, 0);
      }
      atualizarCriatura();
    }

    function finalizarAtributo(atr, val) {
      if (emAtualizacaoCriatura) return; // blur causado pela propria renderizacao
      estadoCriatura.atributos[atr].val = parseNumericoSuave(val, 0);
      setTimeout(atualizarCriatura, 0);
    }

    function adicionarPericia() {
      const sel = document.getElementById('sel-nova-pericia');
      if (!sel) return;
      const nome = sel.value;
      if (!nome) return;
      if (estadoCriatura.pericias.some(p => p.nome === nome)) {
        mostrarToast(`A perícia "${nome}" já está na lista.`, 'erro');
        return;
      }
      estadoCriatura.pericias.push({ nome, bonusExtra: 0, treinada: true });
      atualizarCriatura();
    }

    function alterarBonusPericia(nome, novoBonus) {
      const pericia = estadoCriatura.pericias.find(p => p.nome === nome);
      if (!pericia) return;
      capturarEstadoFocoAtual();
      const str = String(novoBonus ?? '').trim();
      if (str === '' || str === '-' || str === '+') {
        pericia.bonusExtra = str;
      } else {
        const parsed = parseInt(str, 10);
        pericia.bonusExtra = Number.isNaN(parsed) ? 0 : parsed;
      }
      atualizarCriatura();
    }

    function finalizarBonusPericia(nome, valor) {
      if (emAtualizacaoCriatura) return;
      const pericia = estadoCriatura.pericias.find(p => p.nome === nome);
      if (!pericia) return;
      pericia.bonusExtra = parseNumericoSuave(valor, 0);
      setTimeout(atualizarCriatura, 0);
    }

    function alternarTreinoPericia(nome, treinada) {
      const pericia = estadoCriatura.pericias.find(p => p.nome === nome);
      if (!pericia) return;
      pericia.treinada = Boolean(treinada);
      atualizarCriatura();
    }

    function calcularBonusPericia(nome, bonusExtra = 0, treinada = true) {
      const info = PERICIAS_T20.find(p => p.nome === nome);
      const atrChave = info ? info.atr : 'Int';
      const atrObj = estadoCriatura.atributos[atrChave];
      const modAtr = (!atrObj || atrObj.nulo) ? 0 : (parseInt(atrObj.val, 10) || 0);

      const nd = document.getElementById('c-nd')?.value || '6';
      const ndNum = ndParaNumero(nd);
      // Em Tormenta20, metade do nível/ND arredondado para baixo (0 para ND < 2)
      const metadeND = ndNum < 2 ? 0 : Math.floor(ndNum / 2);
      const patamar = obterPatamar(nd);
      const bonusTreino = treinada ? patamar.treino : 0;

      const tamanho = document.getElementById('c-tamanho')?.value || 'Médio';
      const modTam = MODIFICADORES_TAMANHO[tamanho] || MODIFICADORES_TAMANHO['Médio'];
      const bonusTamanho = nome === 'Furtividade' ? modTam.furtividade : 0;

      return metadeND + modAtr + bonusTreino + bonusTamanho + (parseInt(bonusExtra, 10) || 0);
    }

    function recalcularCDPorAtributo(atr = 'Car') {
      const nd = document.getElementById('c-nd')?.value || '6';
      const ndNum = ndParaNumero(nd);
      const metadeND = ndNum < 2 ? 0 : Math.floor(ndNum / 2);
      const atrObj = estadoCriatura.atributos[atr];
      const modAtr = (!atrObj || atrObj.nulo) ? 0 : (parseInt(atrObj.val, 10) || 0);
      const cdCalc = 10 + metadeND + modAtr;
      const cdInput = document.getElementById('c-cd');
      if (cdInput) cdInput.value = cdCalc;
      atualizarCriatura();
      if (typeof mostrarToast === 'function') {
        mostrarToast(`CD recalculada (10 + ½ ND + ${atr}): ${cdCalc}`);
      }
    }

    function removerPericia(nome) {
      estadoCriatura.pericias = estadoCriatura.pericias.filter(p => p.nome !== nome);
      atualizarCriatura();
    }

    function renderizarPericias() {
      const container = document.getElementById('lista-pericias');
      container.innerHTML = '';
      estadoCriatura.pericias.forEach(p => {
        const treinada = p.treinada !== false;
        const total = calcularBonusPericia(p.nome, p.bonusExtra, treinada);
        const div = document.createElement('div');
        div.className = 'flex flex-wrap items-center justify-between gap-2 bg-pergaminho px-2.5 py-1.5 rounded border border-pergaminhoBorda text-xs';
        div.innerHTML = `
          <div>
            <span class="font-bold text-tinta">${p.nome}</span>
            <span class="font-black text-carmesim ml-1">${formatarSinal(total)}</span>
          </div>
          <div class="flex items-center gap-1.5">
            <label class="inline-flex items-center gap-1 text-[10px] font-semibold text-tintaSuave cursor-pointer" title="Desmarque para perícia não treinada (½ ND + atributo)">
              <input type="checkbox" ${treinada ? 'checked' : ''} onchange="alternarTreinoPericia('${p.nome}', this.checked)" class="w-3 h-3 accent-carmesim rounded" />
              <span>Treinada</span>
            </label>
            <label class="inline-flex items-center gap-1 text-[10px] font-semibold text-tintaSuave" title="Bônus livre para itens mágicos, habilidades, características raciais ou outros efeitos.">
              <span>Extra</span>
              <input type="text" inputmode="text" data-focus-key="pericia-${encodeURIComponent(p.nome)}" value="${p.bonusExtra ?? 0}"
                aria-label="Bônus adicional de ${p.nome}"
                oninput="alterarBonusPericia('${p.nome}', this.value)"
                onblur="finalizarBonusPericia('${p.nome}', this.value)"
                class="w-12 px-1 py-0.5 bg-pergaminho border border-pergaminhoBorda rounded text-[11px] font-bold text-center" />
            </label>
            <button type="button" onclick="removerPericia('${p.nome}')" class="text-red-700 hover:text-red-900 font-bold px-1 cursor-pointer">✕</button>
          </div>
        `;
        container.appendChild(div);
      });
    }

    // O innerHTML dos ataques remove o campo focado, e o navegador dispara 'blur' nele,
    // o que chamava atualizarCriatura de novo no meio da renderizacao e apagava o foco salvo.
    // Esta trava ignora a chamada aninhada.
    function atualizarCriatura() {
      if (emAtualizacaoCriatura) return;
      emAtualizacaoCriatura = true;
      try {
        atualizarCriaturaInterno();
      } finally {
        emAtualizacaoCriatura = false;
      }
    }

    function atualizarCriaturaInterno() {
      capturarEstadoFocoAtual();
      const papel = document.getElementById('c-papel').value;
      atualizarIndicadorPapelUI(papel);
      const nd = document.getElementById('c-nd').value;
      const isChefe = !!document.getElementById('c-chefe-final')?.checked;
      const base = TABELA_2_3[papel][nd];
      const patamar = obterPatamar(nd);
      const ndXP = isChefe ? calcularNDEfetivoRecompensa(nd) : nd;
      const xp = obterXPBase(ndXP);

      document.getElementById('badge-patamar').textContent =
        `${patamar.nome} • ${xp.toLocaleString('pt-BR')} XP${isChefe ? ` • CHEFE FINAL (ND ${ndXP})` : ''}`;

      const painelChefe = document.getElementById('painel-chefe-final');
      if (painelChefe) {
        if (isChefe) {
          painelChefe.classList.remove('hidden');
          atualizarResumoChefeFinal();
        } else {
          painelChefe.classList.add('hidden');
        }
      }

      const painelSupremo = document.getElementById('painel-nd-supremo');
      if (nd === 'S' || nd === 'S+') painelSupremo.classList.remove('hidden');
      else painelSupremo.classList.add('hidden');

      document.getElementById('base-ataque').textContent = formatarSinal(base.atq);
      document.getElementById('base-dano').textContent = base.dano;
      document.getElementById('base-defesa').textContent = base.def;
      document.getElementById('base-pv').textContent = base.pv;
      document.getElementById('base-cd').textContent = base.cd;

      document.getElementById('res-tabela-ref').textContent =
        `Tabela: ${formatarSinal(base.resForte)} / ${formatarSinal(base.resMedia)} / ${formatarSinal(base.resFraca)}`;

      const atqAtual = parseInt(document.getElementById('c-ataque').value, 10) || 0;
      const danoAlvoAtual = parseInt(document.getElementById('c-dano-alvo').value, 10) || 0;
      const defAtual = parseInt(document.getElementById('c-defesa').value, 10) || 0;
      const pvAtual = parseInt(document.getElementById('c-pv').value, 10) || 0;
      const cdAtual = parseInt(document.getElementById('c-cd').value, 10) || 0;

      atualizarIndicadorStat('ind-ataque', atqAtual, base.atq);
      atualizarIndicadorStat('ind-dano', danoAlvoAtual, base.dano);
      atualizarIndicadorStat('ind-defesa', defAtual, base.def);
      atualizarIndicadorStat('ind-pv', pvAtual, base.pv);
      atualizarIndicadorStat('ind-cd', cdAtual, base.cd);

      const ndNum = Math.max(1, Math.floor(ndParaNumero(nd)));
      document.getElementById('cd-extracao-badge').textContent = `(CD ${15 + ndNum})`;
      const ndTesouro = document.getElementById('tes-nd');
      if (ndTesouro) {
        const ndRecompensa = isChefe ? calcularNDEfetivoRecompensa(nd) : nd;
        if ([...ndTesouro.options].some(o => o.value === ndRecompensa)) ndTesouro.value = ndRecompensa;
        atualizarReferenciasTesouro();
      }

      renderizarListaAtaques();
      renderizarListaHabilidades();
      renderizarPericias();
      const totalGolpesRodada = calcularGolpesMaximosRodada(estadoCriatura.ataques);
      document.getElementById('contador-golpes-rodada').textContent =
        `${totalGolpesRodada} ${totalGolpesRodada === 1 ? 'golpe' : 'golpes'}`;
      document.getElementById('ref-ataques-oportunidade').textContent = patamar.oport;

      const danoTotalRodada = calcularDanoMedioRodada(estadoCriatura.ataques);
      document.getElementById('dano-calculado-total').textContent = danoTotalRodada;
      document.getElementById('dano-alvo-display').textContent = danoAlvoAtual;

      const badgeDano = document.getElementById('badge-status-dano');
      const diffDano = danoTotalRodada - danoAlvoAtual;
      if (Math.abs(diffDano) <= Math.max(2, Math.round(danoAlvoAtual * 0.1))) {
        badgeDano.textContent = 'Calibrado com o ND';
        badgeDano.className = 'px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800';
      } else if (diffDano > 0) {
        badgeDano.textContent = `+${diffDano} acima do alvo`;
        badgeDano.className = 'px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800';
      } else {
        badgeDano.textContent = `${diffDano} abaixo do alvo`;
        badgeDano.className = 'px-2.5 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-800';
      }

      atualizarCaixasInfoAbertas();
      renderizarFichaOficial();
      restaurarEstadoFocoAtual();
    }

    function renderizarFichaOficial() {
      const nome = document.getElementById('c-nome').value.trim();
      const lore = (document.getElementById('c-lore')?.value || '').trim();
      const loreHTML = lore ? `<div class="threat-lore whitespace-pre-line"><span class="threat-lore-label">Descrição</span><p>${lore.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\"/g, '&quot;')}</p></div>` : '';
      const nd = document.getElementById('c-nd').value;
      const tipo = document.getElementById('c-tipo').value;
      const subtipo = document.getElementById('c-subtipo').value.trim();
      const tamanho = document.getElementById('c-tamanho').value;
      const papel = document.getElementById('c-papel').value;
      const isChefe = !!document.getElementById('c-chefe-final')?.checked;
      const ini = formatarSinal(document.getElementById('c-iniciativa').value);
      const perc = formatarSinal(document.getElementById('c-percepcao').value);
      const def = document.getElementById('c-defesa').value;
      const fort = formatarSinal(document.getElementById('c-fort').value);
      const ref = formatarSinal(document.getElementById('c-ref').value);
      const von = formatarSinal(document.getElementById('c-von').value);
      const rd = document.getElementById('c-rd').value.trim();
      const pv = document.getElementById('c-pv').value;
      let deslBase = document.getElementById('c-deslocamento').value.trim() || '0m';
      const temAnfibio = estadoCriatura.habilidades.some(h => h.nome.toLowerCase().includes('anfíbio'));
      const temEscavar = estadoCriatura.habilidades.some(h => h.nome.toLowerCase().includes('escavar'));
      if (temAnfibio && !deslBase.toLowerCase().includes('natação')) {
        deslBase += `, natação ${deslBase.split(',')[0].trim()}`;
      }
      if (temEscavar && !deslBase.toLowerCase().includes('escavar')) {
        deslBase += ', escavar 6m (4q)';
      }
      const desl = deslBase;
      const usarPM = document.getElementById('c-usar-pm').checked;
      const pm = document.getElementById('c-pm').value;
      const atqBonus = formatarSinal(document.getElementById('c-ataque').value);
      const cd = document.getElementById('c-cd').value;
      const tesouroCat = document.getElementById('c-tesouro-cat').value;
      const equip = document.getElementById('c-equipamento').value.trim();
      const recursos = document.getElementById('c-recursos').value.trim();

      const sentidosInput = (document.getElementById('c-sentidos')?.value || '').trim();
      let sentidos = [];
      const adicionarSentido = (s) => {
        const limpo = (s || '').trim();
        if (!limpo) return;
        if (!sentidos.some(item => item.toLowerCase() === limpo.toLowerCase())) {
          sentidos.push(limpo);
        }
      };

      if (estadoCriatura.habilidades.some(h => h.nome.toLowerCase().includes('visão no escuro'))) {
        adicionarSentido('visão no escuro');
      }
      if (estadoCriatura.habilidades.some(h => h.nome.toLowerCase().includes('visão na penumbra'))) adicionarSentido('visão na penumbra');
      if (estadoCriatura.habilidades.some(h => h.nome.toLowerCase().includes('faro'))) adicionarSentido('faro');
      if (estadoCriatura.habilidades.some(h => h.nome.toLowerCase().includes('sentido às vibrações'))) adicionarSentido('sentido às vibrações');
      if (estadoCriatura.habilidades.some(h => h.nome.toLowerCase().includes('sentido cego'))) adicionarSentido('sentido cego');
      if (estadoCriatura.habilidades.some(h => h.nome.toLowerCase().includes('percepção às cegas'))) adicionarSentido('percepção às cegas');
      if (sentidosInput) {
        sentidosInput.split(',').forEach(parte => adicionarSentido(parte));
      }
      const sentidosStr = sentidos.length > 0 ? `, ${sentidos.join(', ')}` : '';

      let imunidadesTipo = '';
      if (tipo === 'Construto') imunidadesTipo = ', imunidade a cansaço, efeitos metabólicos e veneno';
      else if (tipo === 'Morto-Vivo') imunidadesTipo = ', imunidade a cansaço, efeitos metabólicos, trevas e veneno';

      const cac = estadoCriatura.ataques.filter(a => a.tipo === 'Corpo a Corpo');
      const dist = estadoCriatura.ataques.filter(a => a.tipo === 'À Distância');

      const formatarListaAtaques = (lista) => {
        if (!lista || lista.length === 0) return '';
        let out = '';
        lista.forEach((a, i) => {
          const mult = Number(a.qtdAtaques) > 1 ? ` x${a.qtdAtaques}` : '';
          const temBonusProprio = a.bonusAtaque !== undefined && a.bonusAtaque !== null && a.bonusAtaque !== '' && !Number.isNaN(Number(a.bonusAtaque));
          const atqEfetivo = temBonusProprio ? formatarSinal(Number(a.bonusAtaque)) : atqBonus;
          const bonusStr = Number(a.bonusDano) !== 0 ? formatarSinal(a.bonusDano) : '';
          const critStr = formatarCriticoAtaque(a);
          const critParte = critStr ? `, ${critStr}` : '';

          let extraParte = '';
          if (a.extraAtivo) {
            const exQtd = Math.max(1, parseInt(a.extraQtdDados, 10) || 1);
            const exFace = Math.max(2, parseInt(a.extraFaceDado, 10) || 6);
            const exBonusNum = parseInt(a.extraBonusDano, 10) || 0;
            const exBonusStr = exBonusNum !== 0 ? formatarSinal(exBonusNum) : '';
            const exTipo = (a.extraTipoDano || '').trim();
            const exEfeito = (a.extraEfeito || '').trim().replace(/\{CD\}/g, cd);
            const danoExtraAtivo = exTipo !== 'nenhum';
            const danoExtraStr = danoExtraAtivo ? (exTipo === 'veneno' ? `causa perda de ${exQtd}d${exFace}${exBonusStr} PV por veneno` : `mais ${exQtd}d${exFace}${exBonusStr} ${exTipo}`) : '';
            extraParte = [danoExtraStr, exEfeito ? `(${exEfeito})` : ''].filter(Boolean).join(' ');
            if (extraParte) extraParte = ` ${extraParte}`;
          }

          out += `${a.nome}${mult} ${atqEfetivo} (${a.qtdDados}d${a.faceDado}${bonusStr}${critParte})${extraParte}`;
          if (i < lista.length - 1) {
            const conn = a.conector === 'ou' ? ' ou ' : ' e ';
            out += conn;
          }
        });
        return out;
      };

      const habilidadesHTML = estadoCriatura.habilidades.map(h => {
        const tag = [h.acao, h.pm ? `${h.pm} PM` : ''].filter(Boolean).join(', ');
        let desc = String(h.desc || '').replace(/\{CD\}/g, cd);
        if (String(h.nome || '').trim().toLowerCase() === 'magias') {
          desc = desc.replace(/^magias\s+/i, '');
        }
        const iconeMagicaHTML = h.magica ? ` <img src="${ICONE_MAGICA.src}" alt="${ICONE_MAGICA.alt}" title="${ICONE_MAGICA.title}" class="magic-symbol">` : '';

        if (desc.includes('\n')) {
          const linhas = desc.split('\n').map(l => l.trim()).filter(Boolean);
          if (linhas.length > 1) {
            const cab = linhas[0];
            const itens = linhas.slice(1).map(l => l.replace(/^[•\-–—]\s*/, '').trim());
            return `
              <div class="mt-1.5">
                <p><strong>${h.nome}${tag ? ` (${tag})` : ''}</strong> ${cab}</p>
                <ul class="mt-0.5 ml-4 list-disc space-y-0.5">
                  ${itens.map((item, idx) => `<li>${item}${idx === itens.length - 1 ? iconeMagicaHTML : ''}</li>`).join('')}
                </ul>
              </div>
            `;
          }
        }

        return `
          <p class="mt-1.5">
            <strong>${h.nome}${tag ? ` (${tag})` : ''}</strong>${desc ? ` ${desc}` : ''}${iconeMagicaHTML}
          </p>
        `;
      }).join('');

      const atrStr = ['For', 'Des', 'Con', 'Int', 'Sab', 'Car'].map(k => {
        const obj = estadoCriatura.atributos[k];
        return `${k} ${obj.nulo ? '—' : obj.val}`;
      }).join(', ');

      const periciasTopo = new Set(['Fortitude', 'Reflexos', 'Vontade', 'Iniciativa', 'Percepção']);
      const periciasStr = estadoCriatura.pericias
        .filter(p => !periciasTopo.has(p.nome))
        .map(p => {
          const total = calcularBonusPericia(p.nome, p.bonusExtra, p.treinada !== false);
          return `${p.nome} ${formatarSinal(total)}`;
        }).join(', ');

      const ndNum = Math.max(1, Math.floor(ndParaNumero(nd)));
      const ndRecompensa = isChefe ? calcularNDEfetivoRecompensa(nd) : nd;
      let tesouroPartes = [];
      if (equip) tesouroPartes.push(equip);
      if (tesouroCat !== 'Nenhum') tesouroPartes.push(tesouroCat);
      if (recursos) tesouroPartes.push(`${recursos} (CD ${15 + ndNum} para extrair)`);
      if (isChefe) tesouroPartes.push(`<em>recompensa de Chefe Final por ND ${ndRecompensa}</em>`);
      const tesouroFinal = tesouroPartes.length > 0 ? tesouroPartes.join(', ') + '.' : 'Nenhum.';

      const iconePapel = ICONES_PAPEL[papel] || ICONES_PAPEL.Solo;
      const iconePapelHTML = `<img src="${iconePapel.src}" alt="${iconePapel.alt}" title="${iconePapel.label}" class="papel-icone-ficha">`;
      const temBando = estadoCriatura.habilidades.some(h => (h.nome || '').trim().toLowerCase() === 'bando');
      const temEnxame = estadoCriatura.habilidades.some(h => (h.nome || '').trim().toLowerCase() === 'enxame');
      const iconesExtrasDireita = [
        temBando ? `<img src="${ICONES_HABILIDADE_MARCACAO.bando.src}" alt="${ICONES_HABILIDADE_MARCACAO.bando.alt}" title="${ICONES_HABILIDADE_MARCACAO.bando.label}" class="papel-icone-ficha">` : '',
        temEnxame ? `<img src="${ICONES_HABILIDADE_MARCACAO.enxame.src}" alt="${ICONES_HABILIDADE_MARCACAO.enxame.alt}" title="${ICONES_HABILIDADE_MARCACAO.enxame.label}" class="papel-icone-ficha">` : ''
      ].filter(Boolean).join('');

      const parceiroAtivo = !!document.getElementById('c-parceiro-ativo')?.checked;
      const pIntro = (document.getElementById('c-parceiro-intro')?.value || '').trim();
      const pIni = (document.getElementById('c-parceiro-iniciante')?.value || '').trim();
      const pVet = (document.getElementById('c-parceiro-veterano')?.value || '').trim();
      const pMes = (document.getElementById('c-parceiro-mestre')?.value || '').trim();
      const escHtml = (txt) => String(txt || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      const parceiroPartes = [
        pIntro ? escHtml(pIntro) : '',
        pIni ? `<em>Iniciante:</em> ${escHtml(pIni)}` : '',
        pVet ? `<em>Veterano:</em> ${escHtml(pVet)}` : '',
        pMes ? `<em>Mestre:</em> ${escHtml(pMes)}` : ''
      ].filter(Boolean);
      const parceiroHTML = (parceiroAtivo && parceiroPartes.length > 0)
        ? `<p class="mt-1"><strong>Parceiro</strong> ${parceiroPartes.join(' ')}</p>`
        : '';

      document.getElementById('ficha-oficial-render').innerHTML = `
        <div class="flex items-baseline justify-between gap-2">
          <h3 class="threat-name font-titulo text-xl sm:text-2xl font-black text-carmesim uppercase tracking-tight min-h-[1.75rem]">${nome}</h3>
          <span class="threat-nd font-titulo text-lg sm:text-xl font-black text-carmesim shrink-0">ND ${nd}</span>
        </div>
        <div class="statblock-divider my-1.5"></div>

        <p class="italic text-base text-tintaSuave">
          ${tipo}${subtipo ? ` (${subtipo})` : ''} ${tamanho} ${iconePapelHTML}${iconesExtrasDireita}${isChefe ? ' <span class="not-italic text-xs font-ui font-bold uppercase text-carmesim">• Chefe Final</span>' : ''}
        </p>
        ${loreHTML}

        <p class="mt-1.5">
          <strong>Iniciativa</strong> ${ini}, <strong>Percepção</strong> ${perc}${sentidosStr}
        </p>
        <p>
          <strong>Defesa</strong> ${def}, <strong>Fort</strong> ${fort}, <strong>Ref</strong> ${ref}, <strong>Von</strong> ${von}${(MODIFICADORES_TAMANHO[tamanho]?.manobras || 0) !== 0 ? `, <strong>Manobras</strong> ${formatarSinal(MODIFICADORES_TAMANHO[tamanho].manobras)}` : ''}${rd ? `, ${rd}` : ''}${imunidadesTipo}
        </p>
        <p><strong>Pontos de Vida</strong> ${pv}</p>
        ${usarPM ? `<p><strong>Pontos de Mana</strong> ${pm}</p>` : ''}
        <p><strong>Deslocamento</strong> ${desl}</p>

        <div class="statblock-divider-full my-2.5"></div>

        ${cac.length > 0 ? `<p><strong>Corpo a Corpo</strong> ${formatarListaAtaques(cac)}.</p>` : ''}
        ${dist.length > 0 ? `<p class="mt-1"><strong>À Distância</strong> ${formatarListaAtaques(dist)}.</p>` : ''}

        ${habilidadesHTML}

        <div class="statblock-divider-full my-2.5"></div>

        <p><strong>${atrStr}</strong></p>
        ${periciasStr ? `<p class="mt-1"><strong>Perícias</strong> ${periciasStr}.</p>` : ''}
        <p class="mt-1"><strong>Tesouro</strong> ${tesouroFinal}</p>
        ${parceiroHTML}
      `;
    }

    function salvarGrimorioStorage() {
      try {
        localStorage.setItem('t20_forja_grimorio', JSON.stringify(grimorioSalvo));
      } catch (e) {
        mostrarToast('Não foi possível salvar no armazenamento local.', 'erro');
      }
    }

    function obterObjetoFichaAtual() {
      return {
        id: Date.now(),
        nome: document.getElementById('c-nome').value.trim() || 'Ameaça Sem Nome',
        conceito: '',
        tipo: document.getElementById('c-tipo').value,
        subtipo: document.getElementById('c-subtipo').value,
        tamanho: document.getElementById('c-tamanho').value,
        papel: document.getElementById('c-papel').value,
        chefeFinal: !!document.getElementById('c-chefe-final')?.checked,
        nd: document.getElementById('c-nd').value,
        ataque: parseInt(document.getElementById('c-ataque').value, 10) || 0,
        danoAlvo: parseInt(document.getElementById('c-dano-alvo').value, 10) || 0,
        defesa: parseInt(document.getElementById('c-defesa').value, 10) || 10,
        pv: parseInt(document.getElementById('c-pv').value, 10) || 10,
        cd: parseInt(document.getElementById('c-cd').value, 10) || 12,
        tierFort: document.getElementById('tier-fort').value,
        tierRef: document.getElementById('tier-ref').value,
        tierVon: document.getElementById('tier-von').value,
        fort: parseInt(document.getElementById('c-fort').value, 10) || 0,
        ref: parseInt(document.getElementById('c-ref').value, 10) || 0,
        von: parseInt(document.getElementById('c-von').value, 10) || 0,
        iniciativa: parseInt(document.getElementById('c-iniciativa').value, 10) || 0,
        iniTreinada: document.getElementById('c-ini-treinada')?.checked ?? true,
        percepcao: parseInt(document.getElementById('c-percepcao').value, 10) || 0,
        percTreinada: document.getElementById('c-perc-treinada')?.checked ?? true,
        sentidos: document.getElementById('c-sentidos')?.value || '',
        lore: document.getElementById('c-lore')?.value || '',
        deslocamento: document.getElementById('c-deslocamento').value,
        rd: document.getElementById('c-rd').value,
        usarPM: document.getElementById('c-usar-pm').checked,
        pm: parseInt(document.getElementById('c-pm').value, 10) || 0,
        tesouroCat: document.getElementById('c-tesouro-cat').value,
        equipamento: document.getElementById('c-equipamento').value,
        recursos: document.getElementById('c-recursos').value,
        parceiroAtivo: !!document.getElementById('c-parceiro-ativo')?.checked,
        parceiroIntro: document.getElementById('c-parceiro-intro')?.value || '',
        parceiroIniciante: document.getElementById('c-parceiro-iniciante')?.value || '',
        parceiroVeterano: document.getElementById('c-parceiro-veterano')?.value || '',
        parceiroMestre: document.getElementById('c-parceiro-mestre')?.value || '',
        estado: JSON.parse(JSON.stringify(estadoCriatura))
      };
    }

    function aplicarObjetoFicha(dados) {
      document.getElementById('c-nome').value = dados.nome;
      document.getElementById('c-tipo').value = dados.tipo;
      document.getElementById('c-subtipo').value = dados.subtipo || '';
      document.getElementById('c-tamanho').value = dados.tamanho;
      document.getElementById('c-papel').value = dados.papel;
      if (document.getElementById('c-chefe-final')) {
        document.getElementById('c-chefe-final').checked = !!dados.chefeFinal;
      }
      document.getElementById('c-nd').value = dados.nd;
      document.getElementById('c-ataque').value = dados.ataque;
      document.getElementById('c-dano-alvo').value = dados.danoAlvo;
      document.getElementById('c-defesa').value = dados.defesa;
      document.getElementById('c-pv').value = dados.pv;
      document.getElementById('c-cd').value = dados.cd;
      document.getElementById('tier-fort').value = dados.tierFort || 'forte';
      document.getElementById('tier-ref').value = dados.tierRef || 'media';
      document.getElementById('tier-von').value = dados.tierVon || 'fraca';
      document.getElementById('c-fort').value = dados.fort;
      document.getElementById('c-ref').value = dados.ref;
      document.getElementById('c-von').value = dados.von;
      document.getElementById('c-iniciativa').value = dados.iniciativa;
      if (document.getElementById('c-ini-treinada')) {
        document.getElementById('c-ini-treinada').checked = dados.iniTreinada !== false;
      }
      document.getElementById('c-percepcao').value = dados.percepcao;
      if (document.getElementById('c-perc-treinada')) {
        document.getElementById('c-perc-treinada').checked = dados.percTreinada !== false;
      }
      if (document.getElementById('c-sentidos')) {
        document.getElementById('c-sentidos').value = dados.sentidos || '';
      }
      if (document.getElementById('c-lore')) {
        document.getElementById('c-lore').value = dados.lore || '';
      }
      document.getElementById('c-deslocamento').value = dados.deslocamento;
      document.getElementById('c-rd').value = dados.rd || '';
      document.getElementById('c-usar-pm').checked = !!dados.usarPM;
      document.getElementById('c-pm').disabled = !dados.usarPM;
      document.getElementById('c-pm').value = dados.pm || 0;
      document.getElementById('c-tesouro-cat').value = dados.tesouroCat || 'Padrão';
      document.getElementById('c-equipamento').value = dados.equipamento || '';
      document.getElementById('c-recursos').value = dados.recursos || '';
      if (document.getElementById('c-parceiro-ativo')) {
        document.getElementById('c-parceiro-ativo').checked = !!dados.parceiroAtivo;
      }
      if (document.getElementById('c-parceiro-intro')) {
        document.getElementById('c-parceiro-intro').value = dados.parceiroIntro || '';
      }
      if (document.getElementById('c-parceiro-iniciante')) {
        document.getElementById('c-parceiro-iniciante').value = dados.parceiroIniciante || '';
      }
      if (document.getElementById('c-parceiro-veterano')) {
        document.getElementById('c-parceiro-veterano').value = dados.parceiroVeterano || '';
      }
      if (document.getElementById('c-parceiro-mestre')) {
        document.getElementById('c-parceiro-mestre').value = dados.parceiroMestre || '';
      }
      atualizarVisibilidadeParceiroPasso7();

      estadoCriatura = JSON.parse(JSON.stringify(dados.estado));
      renderizarAtributos();
      atualizarCriatura();
    }

    function copiarFichaTexto() {
      const texto = document.getElementById('ficha-oficial-render').innerText;
      const textarea = document.createElement('textarea');
      textarea.value = texto;
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        mostrarToast('Ficha oficial copiada para a área de transferência!');
      } catch (e) {
        mostrarToast('Não foi possível copiar o texto.', 'erro');
      }
      document.body.removeChild(textarea);
    }

    function exportarJSON() {
      const dados = obterObjetoFichaAtual();
      const blob = new Blob([JSON.stringify(dados, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${dados.nome.toLowerCase().replace(/\s+/g, '_')}_nd_${dados.nd.replace('/', '-')}.json`;
      a.click();
      URL.revokeObjectURL(url);
      mostrarToast('Arquivo JSON exportado!');
    }

    function exportarGrimorioCompletoJSON() {
      const blob = new Blob([JSON.stringify(grimorioSalvo, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'bestiario_tormenta20.json';
      a.click();
      URL.revokeObjectURL(url);
      mostrarToast('Bestiário completo exportado em JSON!');
    }

    function importarJSONArquivo(event) {
      const arquivo = event.target.files && event.target.files[0];
      if (!arquivo) return;
      const leitor = new FileReader();
      leitor.onload = (e) => {
        try {
          const parsed = JSON.parse(e.target.result);
          if (Array.isArray(parsed)) {
            grimorioSalvo = [...parsed, ...grimorioSalvo];
            salvarGrimorioStorage();
            renderizarGrimorio();
            renderizarGrimorioCompleto();
            mostrarToast(`${parsed.length} ameaça(s) importada(s)!`);
          } else if (parsed && parsed.nome && parsed.estado) {
            grimorioSalvo.unshift(parsed);
            salvarGrimorioStorage();
            renderizarGrimorio();
            renderizarGrimorioCompleto();
            mostrarToast(`Ficha "${parsed.nome}" importada para o Bestiário Salvo!`);
          } else {
            mostrarToast('Arquivo JSON sem estrutura de ficha válida.', 'erro');
          }
        } catch (err) {
          mostrarToast('Erro ao ler o arquivo JSON.', 'erro');
        }
        event.target.value = '';
      };
      leitor.readAsText(arquivo);
    }

    function salvarNoGrimorio() {
      const dados = obterObjetoFichaAtual();
      const idx = grimorioSalvo.findIndex(g => g.nome.toLowerCase() === dados.nome.toLowerCase());
      if (idx >= 0) grimorioSalvo[idx] = dados;
      else grimorioSalvo.unshift(dados);
      salvarGrimorioStorage();
      renderizarGrimorio();
      renderizarGrimorioCompleto();
      mostrarToast(`"${dados.nome}" salvo no Bestiário Salvo!`);
    }

    function carregarDoGrimorio(idx) {
      const item = grimorioSalvo[idx];
      if (item) {
        aplicarObjetoFicha(item);
        mudarAba('criador');
        mostrarToast(`"${item.nome}" carregado no Criador!`);
      }
    }

    function enviarGrimorioParaEncontro(idx) {
      const item = grimorioSalvo[idx];
      if (item) {
        encontroAtual.push({ id: Date.now(), nome: item.nome, nd: item.nd, qtd: 1, papel: item.papel || 'Solo', tesouroCat: item.tesouroCat || 'Padrão' });
        mudarAba('encontros');
        mostrarToast(`"${item.nome}" (ND ${item.nd}) adicionado ao Encontro!`);
      }
    }

    function excluirDoGrimorio(idx) {
      const removido = grimorioSalvo.splice(idx, 1)[0];
      salvarGrimorioStorage();
      renderizarGrimorio();
      renderizarGrimorioCompleto();
      if (removido) mostrarToast(`"${removido.nome}" removido do Bestiário Salvo.`);
    }

    function escaparHtmlGrimorio(txt) {
      return String(txt || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function indiceNdOrdem(nd) {
      const idx = LISTA_NDS.indexOf(String(nd || '1'));
      return idx >= 0 ? idx : 999;
    }

    function limparFiltrosGrimorio() {
      const buscaEl = document.getElementById('grimorio-busca');
      if (buscaEl) buscaEl.value = '';
      filtroPapelGrimorio = 'Todos';
      const ordEl = document.getElementById('grimorio-ordenacao');
      if (ordEl) ordEl.value = 'recentes';
      renderizarGrimorioCompleto();
    }

    function atualizarBotaoPdfBestiario() {
      const botao = document.getElementById('btn-baixar-bestiario-pdf');
      if (!botao) return;
      const selecionadas = grimorioSalvo.filter(item => fichasSelecionadasPdf === null || fichasSelecionadasPdf.has(item)).length;
      botao.textContent = `Baixar PDF (${selecionadas})`;
      botao.disabled = selecionadas === 0;
      const selecionarTodas = document.getElementById('pdf-selecionar-todas');
      if (selecionarTodas) {
        selecionarTodas.disabled = grimorioSalvo.length === 0;
        selecionarTodas.checked = grimorioSalvo.length > 0 && selecionadas === grimorioSalvo.length;
        selecionarTodas.indeterminate = selecionadas > 0 && selecionadas < grimorioSalvo.length;
      }
    }

    function atualizarSelecaoPdfBestiario(idx, incluir) {
      const ficha = grimorioSalvo[idx];
      if (!ficha) return;
      if (fichasSelecionadasPdf === null) {
        fichasSelecionadasPdf = new Set(grimorioSalvo);
      }
      if (incluir) fichasSelecionadasPdf.add(ficha);
      else fichasSelecionadasPdf.delete(ficha);
      atualizarBotaoPdfBestiario();
    }

    function definirSelecaoPdfBestiario(todas) {
      fichasSelecionadasPdf = todas ? null : new Set();
      renderizarGrimorioCompleto();
    }

    function renderizarGrimorio() {
      const lista = document.getElementById('lista-grimorio');
      if (!lista) return;
      const contador = document.getElementById('contador-grimorio');
      if (contador) contador.textContent = `${grimorioSalvo.length} salva(s)`;
      const busca = (document.getElementById('grimorio-mini-busca')?.value || '').trim().toLocaleLowerCase();

      lista.innerHTML = '';
      if (grimorioSalvo.length === 0) {
        lista.innerHTML = '<p class="text-xs italic text-tintaSuave text-center py-4">Nenhuma criatura salva ainda.</p>';
        return;
      }

      const filtrados = grimorioSalvo
        .map((item, idx) => ({ item, idx }))
        .filter(({ item }) => {
          if (!busca) return true;
          const texto = `${item.nome || ''} ${item.tipo || ''} ${item.subtipo || ''} ${item.papel || ''} nd ${item.nd || ''}`.toLocaleLowerCase();
          return texto.includes(busca);
        });

      if (filtrados.length === 0) {
        lista.innerHTML = '<p class="text-xs italic text-tintaSuave text-center py-4">Nenhuma criatura encontrada na busca.</p>';
        return;
      }

      filtrados.forEach(({ item, idx }) => {
        const icone = ICONES_PAPEL[item.papel] || ICONES_PAPEL.Solo;
        const div = document.createElement('div');
        div.className = 'p-2.5 rounded-lg bg-pergaminho border border-dourado/80 hover:border-carmesim/50 transition flex items-center justify-between gap-2 text-xs';
        div.innerHTML = `
          <div class="min-w-0">
            <div class="flex items-center gap-1.5 flex-wrap">
              <strong class="text-carmesim font-titulo text-sm truncate">${escaparHtmlGrimorio(item.nome)}</strong>
              <span class="px-1.5 py-0.5 bg-carmesim text-white rounded text-[10px] font-bold shrink-0">ND ${escaparHtmlGrimorio(item.nd)}</span>
            </div>
            <div class="text-[11px] text-tintaSuave flex items-center gap-1 mt-0.5">
              <span>${escaparHtmlGrimorio(item.tipo)} ${escaparHtmlGrimorio(item.tamanho)}</span>
              <span>•</span>
              <img src="${icone.src}" alt="${icone.alt}" title="${icone.label}" class="w-3.5 h-3.5 object-contain inline-block">
              <span>${escaparHtmlGrimorio(item.papel)}</span>
              <span>• ${item.pv} PV</span>
            </div>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <button type="button" onclick="carregarDoGrimorio(${idx})" class="px-2.5 py-1 bg-pergaminhoEscuro hover:bg-pergaminhoBorda text-tinta font-bold rounded cursor-pointer">Abrir</button>
            <button type="button" onclick="excluirDoGrimorio(${idx})" class="px-2.5 py-1 bg-red-100 hover:bg-red-200 text-red-800 font-bold rounded cursor-pointer">✕</button>
          </div>
        `;
        lista.appendChild(div);
      });
    }

    function renderizarGrimorioCompleto() {
      const container = document.getElementById('lista-grimorio-completa');
      if (!container) return;
      atualizarBotaoPdfBestiario();

      const filtrosEl = document.getElementById('grimorio-filtros-papel');
      if (filtrosEl) {
        filtrosEl.innerHTML = '';
        ['Todos', 'Solo', 'Lacaio', 'Especial'].forEach(papel => {
          const btn = document.createElement('button');
          btn.type = 'button';
          const ativo = filtroPapelGrimorio === papel;
          const icone = ICONES_PAPEL[papel];
          btn.className = `px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition flex items-center gap-1.5 cursor-pointer ${
            ativo
              ? 'bg-carmesim text-white shadow-sm'
              : 'bg-white text-tinta border border-pergaminhoBorda hover:bg-pergaminhoEscuro'
          }`;
          btn.innerHTML = icone
            ? `<img src="${icone.src}" alt="${icone.alt}" class="w-3.5 h-3.5 object-contain ${ativo ? 'brightness-0 invert' : ''}"><span>${papel}</span>`
            : `<span>Todos</span>`;
          btn.onclick = () => {
            filtroPapelGrimorio = papel;
            renderizarGrimorioCompleto();
          };
          filtrosEl.appendChild(btn);
        });
      }

      const busca = (document.getElementById('grimorio-busca')?.value || '').trim().toLocaleLowerCase();
      const ordenacao = document.getElementById('grimorio-ordenacao')?.value || 'recentes';
      const btnLimpar = document.getElementById('grimorio-limpar-busca');
      if (btnLimpar) {
        if (busca || filtroPapelGrimorio !== 'Todos') {
          btnLimpar.classList.remove('hidden');
          btnLimpar.classList.add('flex');
        } else {
          btnLimpar.classList.add('hidden');
          btnLimpar.classList.remove('flex');
        }
      }

      const filtrados = grimorioSalvo
        .map((item, idx) => ({ item, idx }))
        .filter(({ item }) => {
          if (filtroPapelGrimorio !== 'Todos' && (item.papel || 'Solo') !== filtroPapelGrimorio) return false;
          if (!busca) return true;
          const texto = [
            item.nome,
            item.tipo,
            item.subtipo,
            item.tamanho,
            item.papel,
            `nd ${item.nd}`,
            item.nd,
            item.lore,
            item.conceito,
            item.parceiroIntro
          ].filter(Boolean).join(' ').toLocaleLowerCase();
          return texto.includes(busca);
        });

      if (ordenacao === 'nome') {
        filtrados.sort((a, b) => String(a.item.nome || '').localeCompare(String(b.item.nome || ''), 'pt-BR'));
      } else if (ordenacao === 'nd-asc') {
        filtrados.sort((a, b) => indiceNdOrdem(a.item.nd) - indiceNdOrdem(b.item.nd));
      } else if (ordenacao === 'nd-desc') {
        filtrados.sort((a, b) => indiceNdOrdem(b.item.nd) - indiceNdOrdem(a.item.nd));
      }

      const contadorAba = document.getElementById('grimorio-contador-aba');
      if (contadorAba) {
        contadorAba.textContent = (busca || filtroPapelGrimorio !== 'Todos')
          ? `${filtrados.length} de ${grimorioSalvo.length} criatura(s)`
          : `${grimorioSalvo.length} salva(s)`;
      }

      container.innerHTML = '';
      if (grimorioSalvo.length === 0) {
        container.innerHTML = `
          <div class="col-span-full p-8 rounded-xl bg-pergaminho/70 border border-dashed border-pergaminhoBorda text-center space-y-2">
            <p class="font-titulo text-base font-bold text-carmesim">Seu Bestiário Salvo está vazio</p>
            <p class="text-xs text-tintaSuave">Salve criaturas no Criador de Ameaças ou importe um arquivo JSON para montar sua coleção.</p>
          </div>
        `;
        return;
      }

      if (filtrados.length === 0) {
        container.innerHTML = `
          <div class="col-span-full p-8 rounded-xl bg-pergaminho/70 border border-dashed border-pergaminhoBorda text-center space-y-2.5">
            <p class="text-sm font-semibold text-tinta">Nenhuma criatura encontrada para "${escaparHtmlGrimorio(document.getElementById('grimorio-busca')?.value || filtroPapelGrimorio)}".</p>
            <button type="button" onclick="limparFiltrosGrimorio()" class="px-3 py-1.5 bg-carmesim hover:bg-carmesimVivo text-white text-xs font-bold rounded-lg cursor-pointer">
              Limpar busca e filtros
            </button>
          </div>
        `;
        return;
      }

      filtrados.forEach(({ item, idx }) => {
        const icone = ICONES_PAPEL[item.papel] || ICONES_PAPEL.Solo;
        const subtipoTxt = item.subtipo ? ` (${item.subtipo})` : '';
        const resumo = (item.lore || item.conceito || '').trim();
        const atqNum = Number(item.ataque || 0);
        const atqTxt = `${atqNum >= 0 ? '+' : ''}${atqNum}`;
        const div = document.createElement('div');
        div.className = 'p-4 rounded-xl bg-pergaminho border border-dourado/80 hover:border-carmesim/60 shadow-sm hover:shadow transition flex flex-col justify-between gap-3';
        div.innerHTML = `
          <div class="space-y-2.5">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <h3 class="font-titulo text-base font-bold text-carmesim leading-snug break-words">${escaparHtmlGrimorio(item.nome)}</h3>
                <p class="text-xs italic text-tintaSuave mt-0.5 flex items-center gap-1.5 flex-wrap">
                  <span>${escaparHtmlGrimorio(item.tipo)}${escaparHtmlGrimorio(subtipoTxt)} ${escaparHtmlGrimorio(item.tamanho)}</span>
                  <span class="inline-flex items-center gap-1 not-italic font-semibold text-tinta">
                    <img src="${icone.src}" alt="${icone.alt}" title="${icone.label}" class="w-4 h-4 object-contain inline-block">
                    <span>${escaparHtmlGrimorio(item.papel || 'Solo')}</span>
                  </span>
                </p>
              </div>
              <span class="px-2.5 py-1 bg-carmesim text-white rounded-md font-titulo text-xs font-black tracking-wide shrink-0 shadow-sm">ND ${escaparHtmlGrimorio(item.nd)}</span>
            </div>
            <label class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-tintaSuave cursor-pointer">
              <input type="checkbox" ${fichasSelecionadasPdf === null || fichasSelecionadasPdf.has(item) ? 'checked' : ''} onchange="atualizarSelecaoPdfBestiario(${idx}, this.checked)" class="w-3.5 h-3.5 accent-carmesim rounded cursor-pointer">
              <span>Incluir no PDF</span>
            </label>

            <div class="grid grid-cols-4 gap-1.5 bg-white/80 border border-pergaminhoBorda rounded-lg px-2 py-1.5 text-center">
              <div>
                <div class="text-[9px] font-bold uppercase text-tintaSuave">Defesa</div>
                <div class="text-xs font-bold text-tinta">${escaparHtmlGrimorio(item.defesa)}</div>
              </div>
              <div>
                <div class="text-[9px] font-bold uppercase text-tintaSuave">PV</div>
                <div class="text-xs font-bold text-carmesim">${escaparHtmlGrimorio(item.pv)}</div>
              </div>
              <div>
                <div class="text-[9px] font-bold uppercase text-tintaSuave">Ataque</div>
                <div class="text-xs font-bold text-tinta">${escaparHtmlGrimorio(atqTxt)}</div>
              </div>
              <div>
                <div class="text-[9px] font-bold uppercase text-tintaSuave">CD</div>
                <div class="text-xs font-bold text-tinta">${escaparHtmlGrimorio(item.cd || 12)}</div>
              </div>
            </div>

            ${resumo ? `<p class="font-ficha italic text-xs text-tinta/90 line-clamp-2 leading-relaxed">"${escaparHtmlGrimorio(resumo)}"</p>` : ''}
            ${item.parceiroAtivo ? `<span class="inline-block text-[10px] font-bold uppercase tracking-wide text-carmesim bg-carmesim/10 px-2 py-0.5 rounded">Possui Parceiro / Familiar</span>` : ''}
          </div>

          <div class="flex flex-wrap items-center justify-between gap-1.5 pt-2.5 border-t border-pergaminhoBorda">
            <div class="flex flex-wrap items-center gap-1.5">
              <button type="button" onclick="carregarDoGrimorio(${idx})" class="px-2.5 py-1.5 bg-white hover:bg-pergaminhoEscuro border border-pergaminhoBorda text-tinta text-[11px] font-bold rounded-md transition cursor-pointer">Editar no Criador</button>
              <button type="button" onclick="enviarGrimorioParaEncontro(${idx})" class="px-2.5 py-1.5 bg-carmesim hover:bg-carmesimVivo text-white text-[11px] font-bold rounded-md transition cursor-pointer">+ Encontro</button>
            </div>
            <button type="button" onclick="excluirDoGrimorio(${idx})" class="px-2.5 py-1.5 bg-red-100 hover:bg-red-200 text-red-800 text-[11px] font-bold rounded-md transition cursor-pointer">Excluir</button>
          </div>
        `;
        container.appendChild(div);
      });
    }

    const PRESETS_OFICIAIS = {
      dejeto: {
        nome: 'Dejeto Vivo',
        conceito: '',
        tipo: 'Monstro', subtipo: '', tamanho: 'Grande', papel: 'Solo', chefeFinal: false, nd: '6',
        ataque: 20, danoAlvo: 56, defesa: 24, pv: 280, cd: 22,
        tierFort: 'forte', tierRef: 'fraca', tierVon: 'media',
        fort: 18, ref: 6, von: 12,
        iniciativa: 2, iniTreinada: false,
        percepcao: 6, percTreinada: true,
        sentidos: 'percepção às cegas (médio)',
        deslocamento: '6m (4q), escalada 6m (4q), natação 6m (4q)',
        rd: 'resistência a alquimia e magia +5',
        usarPM: false, pm: 0,
        tesouroCat: 'Padrão (exceto itens alquímicos)', equipamento: '', recursos: '1d6 doses de ácido',
        estado: {
          ataques: [
            { id: 1, tipo: 'Corpo a Corpo', nome: 'Pseudópode', bonusAtaque: null, qtdDados: 1, faceDado: 8, bonusDano: 10, margemCritico: 20, multCritico: 2, conector: 'e', qtdAtaques: 3, extraAtivo: true, extraQtdDados: 1, extraFaceDado: 8, extraBonusDano: 0, extraTipoDano: 'ácido', extraEfeito: '' }
          ],
          habilidades: [
            { id: 101, nome: 'Agarrar Aprimorado', acao: 'Livre', pm: '', magica: false, desc: 'Pseudópode (teste +22).' },
            { id: 102, nome: 'Engolir', acao: 'Padrão', pm: '', magica: false, desc: 'No início de cada um dos turnos do dejeto vivo, a criatura engolida sofre 2d6+10 pontos de dano de ácido. Ela pode escapar causando um total de 20 pontos de dano ao interior do dejeto (Defesa 10).' },
            { id: 103, nome: 'Odor Nauseabundo', acao: '', pm: '', magica: false, desc: 'Uma criatura que comece seu turno em alcance curto do dejeto vivo fica enjoada pela cena (Fort CD {CD} evita e a criatura não pode mais ficar enjoada por esta habilidade até o fim da cena).' }
          ],
          atributos: { For: { val: 4, nulo: false }, Des: { val: -1, nulo: false }, Con: { val: 5, nulo: false }, Int: { val: -5, nulo: false }, Sab: { val: 1, nulo: false }, Car: { val: 0, nulo: false } },
          pericias: []
        }
      },
      warg: {
        nome: 'Warg',
        conceito: '',
        lore: '',
        tipo: 'Monstro', subtipo: '', tamanho: 'Grande', papel: 'Solo', chefeFinal: false, nd: '3',
        ataque: 15, danoAlvo: 26, defesa: 21, pv: 110, cd: 17,
        tierFort: 'media', tierRef: 'forte', tierVon: 'fraca',
        fort: 9, ref: 13, von: 5,
        iniciativa: 6, iniTreinada: true,
        percepcao: 10, percTreinada: true,
        sentidos: 'faro, visão no escuro',
        deslocamento: '12m (8q)',
        rd: '', usarPM: false, pm: 0, tesouroCat: 'Metade', equipamento: '', recursos: '',
        parceiroAtivo: true,
        parceiroIntro: 'O warg é uma montaria (Grande) que não impõe penalidade de Furtividade pelo tamanho e concede os benefícios abaixo.',
        parceiroIniciante: 'seu deslocamento muda para 12m e você recebe +1 ação de movimento por turno (apenas para se deslocar).',
        parceiroVeterano: 'recebe +2 em Furtividade e Ataque Furtivo +2d6 (acumulativo).',
        parceiroMestre: '1/rodada, ao acertar um ataque corpo a corpo, pode usar a manobra derrubar como ação livre.',
        estado: {
          ataques: [
            { id: 1, tipo: 'Corpo a Corpo', nome: 'Mordida', bonusAtaque: null, qtdDados: 2, faceDado: 6, bonusDano: 12, margemCritico: 20, multCritico: 2, conector: 'e', qtdAtaques: 1, extraAtivo: false, extraQtdDados: 1, extraFaceDado: 6, extraBonusDano: 0, extraTipoDano: 'fogo', extraEfeito: '' }
          ],
          habilidades: [
            { id: 11, nome: 'Ataque Furtivo', acao: '', pm: '', magica: false, desc: '+2d6.' },
            { id: 12, nome: 'Derrubar', acao: 'Livre', pm: '', magica: false, desc: 'Mordida (teste +17).' },
            { id: 13, nome: 'Predador Oculto', acao: '', pm: '', magica: false, desc: 'Desloca-se normalmente ao se esconder ou rastrear sem penalidade em Furtividade ou Sobrevivência; sofre apenas –5 em Furtividade para se esconder após atacar ou agir.' }
          ],
          atributos: { For: { val: 6, nulo: false }, Des: { val: 3, nulo: false }, Con: { val: 4, nulo: false }, Int: { val: -2, nulo: false }, Sab: { val: 2, nulo: false }, Car: { val: -1, nulo: false } },
          pericias: [{ nome: 'Furtividade', bonusExtra: 7 }, { nome: 'Sobrevivência', bonusExtra: 5 }]
        }
      },
      elfo: {
        nome: 'Elfo Lanceiro Arcano',
        conceito: '',
        lore: '',
        tipo: 'Humanoide', subtipo: 'elfo', tamanho: 'Médio', papel: 'Lacaio', chefeFinal: false, nd: '4',
        ataque: 17, danoAlvo: 28, defesa: 20, pv: 30, cd: 18,
        tierFort: 'fraca', tierRef: 'forte', tierVon: 'media',
        fort: 5, ref: 15, von: 10,
        iniciativa: 7, iniTreinada: true,
        percepcao: 6, percTreinada: true,
        sentidos: 'visão na penumbra',
        deslocamento: '12m (8q)',
        rd: '', usarPM: true, pm: 23, tesouroCat: 'Metade', equipamento: 'Lança', recursos: '',
        estado: {
          ataques: [
            { id: 1, tipo: 'Corpo a Corpo', nome: 'Lança', bonusAtaque: null, qtdDados: 2, faceDado: 6, bonusDano: 12, margemCritico: 20, multCritico: 2, conector: 'e', qtdAtaques: 1, extraAtivo: true, extraQtdDados: 2, extraFaceDado: 8, extraBonusDano: 0, extraTipoDano: 'essência', extraEfeito: '' }
          ],
          habilidades: [
            {
              id: 21,
              nome: 'Magias',
              acao: '',
              pm: '',
              magica: true,
              desc: 'Como um bruxo de 2º nível (CD {CD}, limite de PM 2); seu foco arcano é sua lança.\n• Armadura Arcana (Reação, 2 PM: +5 na Defesa contra o próximo ataque)\n• Primor Atlético (Movimento, 2 PM: salta para alcance corpo a corpo de alvo em alcance curto; se atacar no turno, recebe Investida e +1d6 de dano)'
            }
          ],
          atributos: { For: { val: 1, nulo: false }, Des: { val: 3, nulo: false }, Con: { val: 1, nulo: false }, Int: { val: 1, nulo: false }, Sab: { val: 0, nulo: false }, Car: { val: 0, nulo: false } },
          pericias: [{ nome: 'Atletismo', bonusExtra: 0 }, { nome: 'Misticismo', bonusExtra: 2 }]
        }
      },
      necromante: {
        nome: 'Necromante',
        conceito: '',
        lore: 'Arcanista dedicado às magias de trevas e à reanimação de mortos-vivos, comum entre figuras de autoridade em Aslothia. Nem todos agem por maldade — alguns enxergam esqueletos e zumbis apenas como força de trabalho para liberar os vivos para estudos mentais, enquanto outros os usam para fins perversos.\n\nRaramente viaja desacompanhado, contando quase sempre com uma escolta de esqueletos. Em combate, protege-se atrás de seus servos enquanto conjura magias para fortalecê-los e incapacitar os adversários.',
        tipo: 'Humanoide', subtipo: 'elfo', tamanho: 'Médio', papel: 'Especial', chefeFinal: false, nd: '7',
        ataque: 22, danoAlvo: 62, defesa: 23, pv: 180, cd: 26,
        tierFort: 'fraca', tierRef: 'media', tierVon: 'forte',
        fort: 7, ref: 14, von: 20,
        iniciativa: 9, iniTreinada: true,
        percepcao: 9, percTreinada: true,
        sentidos: 'visão na penumbra',
        deslocamento: '12m (8q)',
        rd: '', usarPM: true, pm: 55, tesouroCat: 'Dobro', equipamento: 'Adaga, essência de mana', recursos: '',
        estado: {
          ataques: [
            { id: 1, tipo: 'Corpo a Corpo', nome: 'Adaga', bonusAtaque: null, qtdDados: 1, faceDado: 4, bonusDano: 0, margemCritico: 19, multCritico: 2, conector: 'e', qtdAtaques: 1, extraAtivo: true, extraQtdDados: 1, extraFaceDado: 8, extraBonusDano: 0, extraTipoDano: 'trevas', extraEfeito: '' }
          ],
          habilidades: [
            { id: 31, nome: 'Ergam-se!', acao: 'Completa', pm: '5', magica: true, desc: 'Conjura seis mortos-vivos em alcance curto (agem na próxima rodada, deslocamento 9m, causam 2d8 de trevas como ação padrão; For 3, Des 3, Defesa 25, 1 PV, falham em testes opostos e somem ao morrer ou ao fim da cena).' },
            { id: 32, nome: 'Sacrificar Servo', acao: 'Reação', pm: '', magica: false, desc: '1/rodada, ao sofrer dano, sacrifica um morto-vivo conjurado para reduzir esse dano a 0.' },
            {
              id: 33,
              nome: 'Magias',
              acao: '',
              pm: '',
              magica: true,
              desc: 'Como um mago de 7º nível (CD {CD}; 28 para necromancia*).\n• Amedrontar* (Padrão, 7 PM: alvos em alcance curto ficam apavorados por 1d4+1 rodadas e depois abalados; Von reduz para abalado)\n• Armadura Arcana (Padrão, 7 PM: +7 na Defesa por 1 dia)\n• Crânio Voador* (Padrão, 6 PM: 6d8+6 de trevas em alcance médio e abala criaturas a 3m; Fort reduz à metade e evita)\n• Toque Vampírico* (Padrão, 6 PM: 10d6 de trevas; Fort reduz à metade e cura PV iguais à metade do dano)'
            }
          ],
          atributos: { For: { val: 0, nulo: false }, Des: { val: 2, nulo: false }, Con: { val: 1, nulo: false }, Int: { val: 5, nulo: false }, Sab: { val: 0, nulo: false }, Car: { val: 0, nulo: false } },
          pericias: [{ nome: 'Conhecimento', bonusExtra: 2 }, { nome: 'Misticismo', bonusExtra: 4 }]
        }
      }
    };

    function carregarPreset(chave) {
      const preset = PRESETS_OFICIAIS[chave];
      if (preset) {
        aplicarObjetoFicha(preset);
        mudarAba('criador');
        mostrarToast(`Exemplo oficial "${preset.nome}" carregado!`);
      }
    }

    function atualizarSelectGrimorioEncontro() {
      const sel = document.getElementById('enc-select-grimorio');
      sel.innerHTML = '';
      if (grimorioSalvo.length === 0) {
        const opt = document.createElement('option');
        opt.value = '';
        opt.textContent = 'Nenhuma criatura no Bestiário Salvo';
        sel.appendChild(opt);
        return;
      }
      grimorioSalvo.forEach((g, idx) => {
        const opt = document.createElement('option');
        opt.value = idx;
        opt.textContent = `${g.nome} (ND ${g.nd})`;
        sel.appendChild(opt);
      });
    }

    function adicionarDoGrimorioAoEncontro() {
      const idx = document.getElementById('enc-select-grimorio').value;
      if (idx === '' || !grimorioSalvo[idx]) {
        mostrarToast('Salve uma criatura no Bestiário Salvo primeiro ou adicione manualmente.', 'erro');
        return;
      }
      const g = grimorioSalvo[idx];
      encontroAtual.push({ id: Date.now(), nome: g.nome, nd: g.nd, qtd: 1, papel: g.papel || 'Solo', tesouroCat: g.tesouroCat || 'Padrão' });
      calcularEncontro();
    }

    function adicionarAmeacaManualEncontro() {
      const nome = document.getElementById('enc-nome-ameaca').value.trim() || 'Ameaça';
      const nd = document.getElementById('enc-nd-ameaca').value;
      const papel = document.getElementById('enc-papel-ameaca')?.value || 'Solo';
      const qtd = Math.max(1, parseInt(document.getElementById('enc-qtd-ameaca').value, 10) || 1);
      encontroAtual.push({ id: Date.now(), nome, nd, qtd, papel, tesouroCat: 'Padrão' });
      document.getElementById('enc-nome-ameaca').value = '';
      document.getElementById('enc-qtd-ameaca').value = '1';
      calcularEncontro();
    }

    function alterarPapelEncontro(id, novoPapel) {
      const item = encontroAtual.find(e => e.id === id);
      if (item) {
        item.papel = novoPapel;
        calcularEncontro();
      }
    }

    function alterarQtdEncontro(id, delta) {
      const item = encontroAtual.find(e => e.id === id);
      if (item) {
        item.qtd = Math.max(1, item.qtd + delta);
        calcularEncontro();
      }
    }

    function removerDoEncontro(id) {
      encontroAtual = encontroAtual.filter(e => e.id !== id);
      calcularEncontro();
    }

    function calcularNDGrupoMesmoND(ndNum, qtd) {
      if (qtd <= 1) return ndNum;
      if (ndNum < 1) {
        const equivalente = ndNum * qtd;
        if (equivalente <= 1) return equivalente >= 1 ? 1 : (equivalente >= 0.5 ? 0.5 : 0.25);
        return Math.floor(1 + 2 * Math.log2(equivalente));
      }
      return Math.floor(ndNum + 2 * Math.log2(qtd));
    }

    function formatarNDNumero(valor) {
      if (valor < 0.5) return '1/4';
      if (valor < 1) return '1/2';
      return String(Math.floor(valor));
    }

    function combinarGruposNDCompostos(grupos) {
      if (!grupos.length) return { nd: 0, detalhes: [], base: 0 };
      const ordenados = [...grupos].sort((a, b) => b.nd - a.nd);
      const ndBase = ordenados[0].nd;
      let soma = ndBase;
      const detalhes = ordenados.map((g, i) => {
        if (i === 0) return { ...g, contribuicao: 'Valor Básico do Encontro' };
        const diff = ndBase - g.nd;
        const somaBonus = diff <= 1.000001 ? 1 : 0;
        soma += somaBonus;
        return {
          ...g,
          contribuicao: somaBonus ? '+1 ao ND (até 1 ND abaixo)' : 'Ignorado (+0, 2+ NDs abaixo)'
        };
      });
      const ndArredondado = soma >= 1 ? Math.floor(soma) : (soma >= 0.5 ? 0.5 : 0.25);
      return { nd: ndArredondado, detalhes, base: ndBase };
    }

    function combinarAmeacasBasico(itens) {
      // Regra B (Livro Básico): expande ameaças individuais, separa a mais forte como Base,
      // soma +1 (<=1 abaixo), +1/2 (2 abaixo), +1/4 (3 abaixo), +0 (4+ abaixo), e arredonda para baixo.
      const individuais = [];
      itens.forEach(item => {
        const ndNum = ndParaNumero(item.nd);
        for (let i = 0; i < item.qtd; i++) {
          individuais.push({ nome: item.nome, ndStr: item.nd, nd: ndNum });
        }
      });
      if (!individuais.length) return { nd: 0, detalhes: [], base: 0 };
      individuais.sort((a, b) => b.nd - a.nd);
      const ndBase = individuais[0].nd;
      let soma = ndBase;

      const resumoPorItem = new Map();
      individuais.forEach((u, idx) => {
        let bonus = 0;
        let rotulo = 'ND Base do Encontro';
        if (idx > 0) {
          const diff = ndBase - u.nd;
          if (diff <= 1.000001) { bonus = 1; rotulo = '+1 cada'; }
          else if (diff <= 2.000001) { bonus = 0.5; rotulo = '+½ cada'; }
          else if (diff <= 3.000001) { bonus = 0.25; rotulo = '+¼ cada'; }
          else { bonus = 0; rotulo = 'Não soma (4+ abaixo)'; }
          soma += bonus;
        }
        const chave = `${u.nome}|${u.ndStr}|${idx === 0 ? 'BASE' : rotulo}`;
        if (!resumoPorItem.has(chave)) {
          resumoPorItem.set(chave, {
            nomes: [`1x ${u.nome}`],
            qtdTotal: 1,
            ndStr: u.ndStr,
            ndGrupo: u.nd,
            contribuicao: idx === 0 ? 'ND Base do Encontro' : rotulo,
            reagrupado: false,
            nomeUnit: u.nome
          });
        } else {
          const r = resumoPorItem.get(chave);
          r.qtdTotal += 1;
          r.nomes = [`${r.qtdTotal}x ${r.nomeUnit}`];
        }
      });

      const ndArredondado = soma >= 1 ? Math.floor(soma) : (soma >= 0.5 ? 0.5 : 0.25);
      return { nd: ndArredondado, detalhes: [...resumoPorItem.values()], base: ndBase };
    }

    function obterTesouroMedioReferencia(ndStr) {
      const mapa = {
        '1/4': 'T$ 25', '1/2': 'T$ 50', '1': 'T$ 100', '2': 'T$ 200', '3': 'T$ 300',
        '4': 'T$ 400', '5': 'T$ 600', '6': 'T$ 800', '7': 'T$ 1.000', '8': 'T$ 1.250',
        '9': 'T$ 1.500', '10': 'T$ 1.800', '11': 'T$ 2.200', '12': 'T$ 2.600', '13': 'T$ 3.000',
        '14': 'T$ 3.500', '15': 'T$ 4.000', '16': 'T$ 4.600', '17': 'T$ 5.200', '18': 'T$ 6.000',
        '19': 'T$ 7.000', '20': 'T$ 8.000', 'S': 'T$ 15.000+', 'S+': 'T$ 30.000+'
      };
      return mapa[ndStr] || 'T$ 500';
    }

    function calcularEncontro() {
      const container = document.getElementById('lista-ameacas-encontro');
      container.innerHTML = '';

      if (encontroAtual.length === 0) {
        container.innerHTML = '<p class="text-xs italic text-tintaSuave text-center py-4">Nenhuma ameaça no encontro.</p>';
        document.getElementById('painel-resultado-encontro').innerHTML = '<p class="text-sm text-center text-tintaSuave italic">Adicione ameaças para calcular o ND do Encontro.</p>';
        return;
      }

      const numJogadores = Math.max(1, parseInt(document.getElementById('enc-jogadores').value, 10) || 4);
      const nivelGrupo = Math.max(1, parseInt(document.getElementById('enc-nivel-grupo').value, 10) || 1);
      const modoCalculo = document.getElementById('enc-modo-calculo')?.value || 'composto';
      const multDesfecho = parseFloat(document.getElementById('enc-desfecho')?.value || '1') || 1;

      let xpTotalEfetivo = 0;
      let xpTotalBruto = 0;

      const itensDetalhados = encontroAtual.map(item => {
        const ndNum = ndParaNumero(item.nd);
        const xpUnit = obterXPBase(item.nd);
        const xpLinhaBruta = Math.round(xpUnit * item.qtd * multDesfecho);
        xpTotalBruto += xpLinhaBruta;

        const semXP = (nivelGrupo - ndNum) >= 5;
        const xpLinhaEfetiva = semXP ? 0 : xpLinhaBruta;
        xpTotalEfetivo += xpLinhaEfetiva;

        const catTes = item.tesouroCat || 'Padrão';
        const refTes = obterTesouroMedioReferencia(item.nd);

        const div = document.createElement('div');
        div.className = 'p-2.5 rounded-lg bg-pergaminho border border-dourado/80 flex flex-wrap items-center justify-between gap-2 text-xs';
        div.innerHTML = `
          <div>
            <strong class="text-tinta text-sm">${item.nome}</strong>
            <span class="ml-1.5 px-2 py-0.5 bg-carmesim text-white rounded text-[11px] font-bold">ND ${item.nd}</span>
            <span class="ml-1.5 text-[11px] font-semibold text-tintaSuave">• ${item.papel || 'Solo'}</span>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" onclick="alterarQtdEncontro(${item.id}, -1)" class="w-6 h-6 bg-pergaminhoEscuro hover:bg-pergaminhoBorda rounded font-bold cursor-pointer">-</button>
            <span class="w-6 text-center font-black">${item.qtd}x</span>
            <button type="button" onclick="alterarQtdEncontro(${item.id}, 1)" class="w-6 h-6 bg-pergaminhoEscuro hover:bg-pergaminhoBorda rounded font-bold cursor-pointer">+</button>
            <button type="button" onclick="removerDoEncontro(${item.id})" class="ml-1 px-2 py-1 bg-red-100 hover:bg-red-200 text-red-800 rounded font-bold cursor-pointer">✕</button>
          </div>
        `;
        container.appendChild(div);

        return { ...item, ndNum, xpLinhaEfetiva, xpLinhaBruta, semXP, catTes, refTes };
      });

      const gruposPorND = {};
      encontroAtual.forEach(item => {
        if (!gruposPorND[item.nd]) gruposPorND[item.nd] = { ndStr: item.nd, ndNum: ndParaNumero(item.nd), qtdTotal: 0, nomes: [] };
        gruposPorND[item.nd].qtdTotal += item.qtd;
        gruposPorND[item.nd].nomes.push(`${item.qtd}x ${item.nome}`);
      });

      const gruposCalculados = Object.values(gruposPorND).map(g => {
        const ndGrupo = calcularNDGrupoMesmoND(g.ndNum, g.qtdTotal);
        return {
          nd: ndGrupo,
          qtd: 1,
          nomes: g.nomes,
          ndStr: g.ndStr,
          qtdTotal: g.qtdTotal,
          ndGrupo,
          reagrupado: false
        };
      });

      const resultadoCombinacao = modoCalculo === 'basico'
        ? combinarAmeacasBasico(encontroAtual)
        : combinarGruposNDCompostos(gruposCalculados);
      const gruposDetalhados = resultadoCombinacao.detalhes;
      const ndFinal = resultadoCombinacao.nd;
      const ndFinalFormatado = formatarNDNumero(ndFinal);

      // Ajuste pelo tamanho do grupo: -1 por jogador ausente (<4), +1 por jogador extra (>4).
      const ajusteJogadores = numJogadores - 4;
      const ndAlvoGrupo = Math.max(0.25, nivelGrupo + ajusteJogadores);
      const diffGrupo = Math.round((ndFinal - ndAlvoGrupo) * 100) / 100;

      let classificacao = 'Desafio Justo (ND = Alvo)';
      let descricaoDiff = 'Combate equilibrado; consome cerca de metade dos recursos do grupo (1 a 2 por dia).';
      let corClass = 'bg-emerald-100 text-emerald-900 border-emerald-400';

      if (diffGrupo <= -2) {
        classificacao = 'Combate Fácil (2+ NDs abaixo)';
        descricaoDiff = 'Desgaste leve; o grupo suporta cerca de 5 a 7 combates desse nível por dia.';
        corClass = 'bg-sky-100 text-sky-900 border-sky-400';
      } else if (diffGrupo <= -0.5) {
        classificacao = 'Levemente Fácil (1 ND abaixo)';
        descricaoDiff = 'Favorável aos heróis; o grupo suporta cerca de 3 a 4 combates desse nível por dia.';
        corClass = 'bg-teal-100 text-teal-900 border-teal-400';
      } else if (diffGrupo < 0.5) {
        classificacao = 'Desafio Justo (ND = Alvo)';
        descricaoDiff = 'Combate equilibrado; consome cerca de metade dos recursos do grupo (1 a 2 por dia).';
        corClass = 'bg-emerald-100 text-emerald-900 border-emerald-400';
      } else if (diffGrupo < 1.5) {
        classificacao = 'Muito Difícil (+1 ND acima)';
        descricaoDiff = 'Desafio duro que exige ótimo trabalho em equipe e alto gasto de recursos.';
        corClass = 'bg-amber-100 text-amber-900 border-amber-400';
      } else {
        classificacao = 'Mortal / Letal (+2 ou mais NDs acima)';
        descricaoDiff = 'Perigo extremo; alto risco de mortes no grupo sem preparo ou vantagem tática.';
        corClass = 'bg-red-100 text-red-950 border-red-500';
      }

      const diffFormatada = diffGrupo === 0 ? '0 ND' : (diffGrupo > 0 ? `+${diffGrupo} ND` : `${diffGrupo} ND`);

      const xpPorJogador = Math.floor(xpTotalEfetivo / numJogadores);

      const alertasHTML = [];
      const totalCriaturas = encontroAtual.reduce((acc, i) => acc + i.qtd, 0);
      const totalSolos = encontroAtual.filter(i => (i.papel || 'Solo') === 'Solo').reduce((acc, i) => acc + i.qtd, 0);
      const totalLacaios = encontroAtual.filter(i => i.papel === 'Lacaio').reduce((acc, i) => acc + i.qtd, 0);
      const totalEspeciais = encontroAtual.filter(i => i.papel === 'Especial').reduce((acc, i) => acc + i.qtd, 0);
      const patamarGrupo = nivelGrupo < 5 ? 'Iniciante' : (nivelGrupo <= 10 ? 'Veterano' : (nivelGrupo <= 16 ? 'Campeão' : 'Lenda'));

      let textoNDNivel = '';
      if (diffGrupo <= -2) {
        textoNDNivel = `Encontro com <strong>ND ${ndFinalFormatado}</strong> está <strong>${Math.abs(diffGrupo)} ND abaixo</strong> do alvo equilibrado (${formatarNDNumero(ndAlvoGrupo)}). Combate fácil (5 a 7 por dia).`;
      } else if (diffGrupo <= -0.5) {
        textoNDNivel = `Encontro com <strong>ND ${ndFinalFormatado}</strong> está <strong>1 ND abaixo</strong> do alvo equilibrado (${formatarNDNumero(ndAlvoGrupo)}). Combate levemente fácil (3 a 4 por dia).`;
      } else if (diffGrupo < 0.5) {
        textoNDNivel = `<strong>ND ${ndFinalFormatado}</strong> igual ao alvo equilibrado (${formatarNDNumero(ndAlvoGrupo)}). Consome cerca de metade dos recursos do grupo (1 a 2 por dia).`;
      } else if (diffGrupo < 1.5) {
        textoNDNivel = `<strong>ND ${ndFinalFormatado}</strong> está <strong>+${diffGrupo} ND acima</strong> do alvo equilibrado (${formatarNDNumero(ndAlvoGrupo)}). Combate muito difícil.`;
      } else {
        textoNDNivel = `<strong>ND ${ndFinalFormatado}</strong> está <strong>+${diffGrupo} ND acima</strong> do alvo equilibrado (${formatarNDNumero(ndAlvoGrupo)}). Combate mortal / letal.`;
      }
      alertasHTML.push(`<div><strong>ND × Alvo do Grupo:</strong> ${textoNDNivel}</div>`);

      const gruposIgnorados = gruposDetalhados.filter(g => g.contribuicao.startsWith('Ignorado') || g.contribuicao.startsWith('Não soma'));
      let textoComposto = gruposDetalhados.length > 1
        ? `<strong>${gruposDetalhados.length} grupo(s)/bloco(s)</strong> (Base ND ${formatarNDNumero(resultadoCombinacao.base)}). ${modoCalculo === 'basico' ? 'Regra do Livro Básico (+1 / +½ / +¼, arredondado para baixo).' : 'Regra de Desafios Compostos (+1 para grupos até 1 ND abaixo; 2+ abaixo somam +0).'}${gruposIgnorados.length > 0 ? ' Grupos abaixo do limite não somam ao ND final.' : ''}`
        : (totalCriaturas > 1 ? `Grupo homogêneo de <strong>${totalCriaturas} criaturas</strong>; abaixo de ND 1 multiplica-se ND pela quantidade até ND 1 e soma-se +2 a cada duplicação acima.` : `Ameaça única (<strong>1 criatura</strong>), concentrando o foco do grupo.`);
      if (totalSolos > 1) textoComposto += ` <em>Atenção: ${totalSolos} Solos juntos multiplicam o dano por rodada.</em>`;
      alertasHTML.push(`<div><strong>Cálculo do Encontro:</strong> ${textoComposto}</div>`);

      let obsGrupo = numJogadores === 4
        ? `Mesa padrão de <strong>4 jogadores</strong> (${patamarGrupo}, alvo ND ${formatarNDNumero(ndAlvoGrupo)}). `
        : `Mesa com <strong>${numJogadores} jogadores</strong> (${ajusteJogadores > 0 ? `+${ajusteJogadores}` : ajusteJogadores} ND no alvo equilibrado → ND ${formatarNDNumero(ndAlvoGrupo)}). `;
      if (totalEspeciais > 0) obsGrupo += `Ameaças <em>Especiais</em> exigem testes de resistência variados e resposta mágica/suporte.`;
      else if (totalLacaios >= numJogadores) obsGrupo += `Muitos <em>Lacaios</em> (${totalLacaios}x) favorecem ataques em área e controle.`;
      else obsGrupo += `Verifique linha de frente, cura e alcance do grupo.`;
      alertasHTML.push(`<div><strong>Tamanho & Composição:</strong> ${obsGrupo}</div>`);

      const itensSemXP = itensDetalhados.filter(i => i.semXP);
      const notaSemXP = itensSemXP.length > 0
        ? ` (${itensSemXP.map(i => `${i.nome} ND ${i.nd}`).join(', ')} rende <strong>0 XP</strong> por estar 5+ níveis abaixo).`
        : '';
      alertasHTML.push(`<div><strong>XP & Desfecho:</strong> Aplicando <strong>${Math.round(multDesfecho * 100)}%</strong> da XP padrão${notaSemXP}</div>`);

      document.getElementById('painel-resultado-encontro').innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2 pb-2 mb-3 border-b border-carmesim/30">
          <div class="flex items-center gap-2">
            <h3 class="font-titulo text-xl font-black text-carmesim uppercase">Resultado do Encontro</h3>
            <button type="button" onclick="alternarDetalhesEncontro()" aria-label="Fatores de Equilíbrio" title="Fatores de Equilíbrio"
              class="w-6 h-6 rounded-full bg-pergaminhoEscuro hover:bg-pergaminhoBorda border border-pergaminhoBorda text-carmesim font-black text-xs inline-flex items-center justify-center cursor-pointer">
              ?
            </button>
          </div>
          <span class="font-titulo text-xl font-black text-carmesim">ND ${ndFinalFormatado}</span>
        </div>

        <div id="caixa-detalhes-encontro" class="${detalhesEncontroAberto ? '' : 'hidden'} mb-4 p-3 rounded-lg bg-pergaminhoEscuro/90 border border-dourado text-xs text-tinta space-y-1.5">
          <div class="font-bold uppercase text-[11px] text-carmesim border-b border-pergaminhoBorda pb-1">Fatores de Equilíbrio</div>
          ${alertasHTML.join('')}
        </div>

        <div class="p-3 rounded-lg border ${corClass} mb-4 space-y-1">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="font-bold text-sm">${classificacao}</span>
            <span class="px-2 py-0.5 rounded bg-white/75 text-[11px] font-black">Diferença: ${diffFormatada}</span>
          </div>
          <div class="text-xs">
            ND do Encontro: <strong>${ndFinalFormatado}</strong> • Alvo equilibrado (${numJogadores} jog.): <strong>ND ${formatarNDNumero(ndAlvoGrupo)}</strong>
          </div>
          <div class="text-[11px] opacity-90">${descricaoDiff}</div>
        </div>

        <div class="space-y-1.5 text-xs mb-4">
          <div class="font-bold uppercase text-tintaSuave">${modoCalculo === 'basico' ? 'Ameaças Individuais (Livro Básico):' : 'Composição por Grupos de Mesmo ND:'}</div>
          ${gruposDetalhados.map(g => `
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 bg-pergaminho px-2.5 py-1.5 rounded border border-pergaminhoBorda">
              <span class="break-words">${modoCalculo === 'basico' ? `<strong>${g.nomes.join(', ')}</strong> (ND ${g.ndStr})` : `<strong>${g.qtdTotal}x ND ${g.ndStr}</strong> (${g.nomes.join(', ')}) → <strong>ND ${formatarNDNumero(g.ndGrupo)}</strong>`}</span>
              <span class="text-[11px] font-semibold text-carmesim shrink-0">${g.contribuicao}</span>
            </div>
          `).join('')}
        </div>

        <div class="statblock-divider-full my-3"></div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
          <div class="p-3 rounded-lg bg-pergaminho border border-dourado/80">
            <div class="text-[11px] font-bold uppercase text-tintaSuave">XP Efetivo Total</div>
            <div class="text-lg font-black text-carmesim mt-0.5">${xpTotalEfetivo.toLocaleString('pt-BR')} XP</div>
            ${xpTotalBruto !== xpTotalEfetivo ? `<div class="text-[10px] text-tintaSuave">Bruto: ${xpTotalBruto.toLocaleString('pt-BR')} XP</div>` : ''}
          </div>
          <div class="p-3 rounded-lg bg-pergaminho border border-dourado/80">
            <div class="text-[11px] font-bold uppercase text-tintaSuave">XP por Jogador</div>
            <div class="text-lg font-black text-tinta mt-0.5">${xpPorJogador.toLocaleString('pt-BR')} XP</div>
          </div>
        </div>
      `;
    }

    function alternarDetalhesEncontro() {
      detalhesEncontroAberto = !detalhesEncontroAberto;
      const box = document.getElementById('caixa-detalhes-encontro');
      if (box) {
        box.classList.toggle('hidden', !detalhesEncontroAberto);
      }
    }

    function alternarExplicacaoRegra(chave) {
      const box = document.getElementById('explicacao-regra-tesouro');
      if (!box) return;
      const textos = {
        trofeus: '<strong>Recursos Extraíveis:</strong> Sugestões narrativas da ferramenta. A CD 15 + ND e a lista gerada não substituem as regras de recursos e recompensas do livro.',
        maisPorcento: '<strong>Modificador +%:</strong> Regra caseira que aumenta em 25% a estimativa de moedas e altera a chance de item.',
        escolha2D: '<strong>Escolha (2D ou 2T):</strong> Regra caseira que gera duas opções para o mestre escolher.'
      };
      if (!box.classList.contains('hidden') && box.dataset.chave === chave) {
        box.classList.add('hidden');
        box.dataset.chave = '';
      } else {
        box.dataset.chave = chave;
        box.innerHTML = textos[chave] || '';
        box.classList.remove('hidden');
      }
    }

    function atualizarReferenciasTesouro() {
      const nd = document.getElementById('tes-nd').value;
      const cat = document.getElementById('tes-cat').value;
      const nivelGrupo = Math.max(1, parseInt(document.getElementById('tes-nivel-grupo').value, 10) || 1);
      const box = document.getElementById('referencias-tesouro-box');
      if (!box) return;

      const ndNum = ndParaNumero(nd);
      const tMedio = obterTesouroMedioReferencia(nd);

      let limiteItem = 'Até 1 modificação (Item Superior)';
      if (nivelGrupo >= 17) limiteItem = 'Até 4 modificações ou Item Mágico Maior';
      else if (nivelGrupo >= 11) limiteItem = 'Até 3 modificações ou Item Mágico Médio';
      else if (nivelGrupo >= 5) limiteItem = 'Até 2 modificações ou Item Mágico Menor';

      box.innerHTML = `
        <div class="p-2.5 rounded-lg bg-pergaminho border border-dourado/80">
          <div class="text-[10px] font-bold uppercase text-tintaSuave">Referência ND ${nd} (${cat})</div>
          <div class="font-bold text-carmesim mt-0.5">${cat === 'Nenhum' ? 'Sem tesouro (Nenhum)' : `Média Base: ${tMedio} • Extração CD ${15 + Math.max(1, Math.floor(ndNum))}`}</div>
        </div>
        <div class="p-2.5 rounded-lg bg-pergaminho border border-dourado/80">
          <div class="text-[10px] font-bold uppercase text-tintaSuave">Limite para Grupo de Nível ${nivelGrupo}</div>
          <div class="font-bold text-tinta mt-0.5">${limiteItem}</div>
        </div>
      `;
    }

    function gerarTesouroRecompensa(modo) {
      const nd = document.getElementById('tes-nd').value;
      const cat = document.getElementById('tes-cat').value;
      const nivelGrupo = Math.max(1, parseInt(document.getElementById('tes-nivel-grupo').value, 10) || 1);
      const incluirEspecial = document.getElementById('tes-incluir-especial').checked;
      const modMais = document.getElementById('tes-mod-mais').checked;
      const escolha2D = document.getElementById('tes-escolha-2d').checked;

      const box = document.getElementById('resultado-tesouro-box');
      if (cat === 'Nenhum' && modo === 'combate') {
        box.innerHTML = `<p class="text-center font-semibold text-tintaSuave">Esta ameaça possui Categoria de Tesouro <strong>Nenhum</strong>.</p>`;
        return;
      }

      const ndNum = Math.max(0.25, ndParaNumero(nd));
      let multCat = 1;
      if (cat === 'Metade') multCat = 0.5;
      else if (cat === 'Dobro') multCat = 2;
      if (modMais) multCat *= 1.25;

      const rolarPacote = (rotulo) => {
        const baseTS = Math.max(5, Math.round(ndNum * 25 * multCat));
        const moedas = modo === 'fora' ? Math.round(baseTS * 1.4) : baseTS;
        const riquezas = ['Água-marinha bruta', 'Safira lapidada', 'Cálice de prata cinzelado', 'Broche de ouro com esmeralda', 'Lingote de estanho', 'Anel de jade'];
        const diversos = ['Poção de Curar Ferimentos', 'Bomba de fumaça', 'Óleo de arma mágica', 'Pergaminho de Armadura Arcana', 'Essência de mana', 'Cordas de seda élfica'];
        const superiores = ['Espada longa maciça', 'Couraça reforçada', 'Escudo pesado ajustado', 'Arco longo preciso', 'Manto de viagem material especial'];
        const magicos = ['Anel de Proteção +1', 'Botas da Velocidade', 'Varinha de Bola de Fogo', 'Manto da Resistência +1', 'Amuleto da Robustez'];

        const rol = rolarDado(100) + (modMais ? 15 : 0);
        let itemSorteado = diversos[rolarDado(diversos.length) - 1];
        let tipoItem = 'Item Diverso';
        if (rol >= 88 || ndNum >= 11) {
          itemSorteado = magicos[rolarDado(magicos.length) - 1];
          tipoItem = 'Item Mágico';
        } else if (rol >= 60 || ndNum >= 5) {
          itemSorteado = superiores[rolarDado(superiores.length) - 1];
          tipoItem = 'Item Superior';
        }

        const riqueza = (rolarDado(100) <= 55) ? riquezas[rolarDado(riquezas.length) - 1] : null;
        const trofeu = incluirEspecial ? `Recurso extraível de ND ${nd} (CD ${15 + Math.max(1, Math.floor(ndNum))})` : null;

        return `
          <div class="p-3 rounded-lg bg-pergaminho border border-dourado/80 space-y-1">
            ${rotulo ? `<div class="text-[10px] font-black uppercase text-carmesim">${rotulo}</div>` : ''}
            <div><strong>Moedas:</strong> T$ ${moedas.toLocaleString('pt-BR')}</div>
            ${riqueza ? `<div><strong>Riqueza:</strong> ${riqueza}</div>` : ''}
            <div><strong>${tipoItem}:</strong> ${itemSorteado}</div>
            ${trofeu ? `<div><strong>Recursos Extraíveis:</strong> ${trofeu}</div>` : ''}
          </div>
        `;
      };

      const tituloModo = modo === 'fora' ? 'Recompensa Avulsa' : `Tesouro de Combate (${cat})`;
      box.innerHTML = `
        <div class="flex items-center justify-between border-b border-pergaminhoBorda pb-1.5">
          <strong class="font-titulo text-carmesim">${tituloModo} — ND ${nd}</strong>
          <span class="text-[11px] text-tintaSuave">Grupo Nv ${nivelGrupo}</span>
        </div>
        ${escolha2D ? `${rolarPacote('Opção A')}${rolarPacote('Opção B')}` : rolarPacote('')}
      `;
    }

    const TABELAS_ENCONTROS_LOCAL = {
      planicie: [
        { min: 1, max: 20, desc: 'Grupo de 1d4+1 Lobos das Planícies (ND 1/2) farejando caça ao redor da estrada.', nd: '1/2', qtd: 2, nome: 'Lobo das Planícies', papel: 'Lacaio' },
        { min: 21, max: 45, desc: 'Bando de 1d3+1 Salteadores das Estradas (ND 1) emboscando viajantes.', nd: '1', qtd: 2, nome: 'Salteador das Estradas', papel: 'Lacaio' },
        { min: 46, max: 75, desc: 'Manada de 1d3+1 Javalis-Razorback (ND 2) avançando em investida.', nd: '2', qtd: 2, nome: 'Javali-Razorback', papel: 'Lacaio' },
        { min: 76, max: 200, desc: 'Grifo Solitário (ND 5) caçando sobre os campos abertos.', nd: '5', qtd: 1, nome: 'Grifo das Planícies', papel: 'Solo' }
      ],
      floresta: [
        { min: 1, max: 25, desc: '1d4+1 Aranhas-Lobo da Mata (ND 1/2) à espreita entre raízes.', nd: '1/2', qtd: 2, nome: 'Aranha-Lobo da Mata', papel: 'Lacaio' },
        { min: 26, max: 55, desc: 'Dríade Guardiã (ND 3) protegendo uma clareira antiga com ilusões.', nd: '3', qtd: 1, nome: 'Dríade Guardiã', papel: 'Especial' },
        { min: 56, max: 80, desc: '1d3 Urso-Coruja (ND 4) territorial rondando a área.', nd: '4', qtd: 1, nome: 'Urso-Coruja', papel: 'Solo' },
        { min: 81, max: 200, desc: 'Treant Ancião (ND 8) desperto contra intrusos.', nd: '8', qtd: 1, nome: 'Treant Ancião', papel: 'Solo' }
      ],
      colinas: [
        { min: 1, max: 30, desc: '1d4+1 Goblins Batedores (ND 1/2) observando das alturas.', nd: '1/2', qtd: 3, nome: 'Goblin Batedor', papel: 'Lacaio' },
        { min: 31, max: 65, desc: '1d2+1 Ogros das Colinas (ND 3) montando guarda sobre um desfiladeiro.', nd: '3', qtd: 2, nome: 'Ogro das Colinas', papel: 'Lacaio' },
        { min: 66, max: 88, desc: 'Mantícora (ND 6) sobrevoando os penhascos em busca de presas.', nd: '6', qtd: 1, nome: 'Mantícora', papel: 'Solo' },
        { min: 89, max: 200, desc: 'Gigante das Colinas (ND 9) arremessando rochas.', nd: '9', qtd: 1, nome: 'Gigante das Colinas', papel: 'Solo' }
      ],
      deserto: [
        { min: 1, max: 30, desc: '1d4 Escorpiões-de-Areia (ND 1) enterrados sob as dunas.', nd: '1', qtd: 2, nome: 'Escorpião-de-Areia', papel: 'Lacaio' },
        { min: 31, max: 65, desc: '1d3+1 Nômades das Dunas (ND 2) em patrulha rápida.', nd: '2', qtd: 2, nome: 'Nômade das Dunas', papel: 'Lacaio' },
        { min: 66, max: 90, desc: 'Esfinge Enigmática (ND 7) bloqueando uma passagem ou oásis.', nd: '7', qtd: 1, nome: 'Esfinge Enigmática', papel: 'Especial' },
        { min: 91, max: 200, desc: 'Verme-da-Areia (ND 11) emergindo sob o solo arenoso.', nd: '11', qtd: 1, nome: 'Verme-da-Areia', papel: 'Solo' }
      ],
      montanha: [
        { min: 1, max: 30, desc: '1d3+1 Harpias das Rochas (ND 2) espreitando de cornijas.', nd: '2', qtd: 2, nome: 'Harpia das Rochas', papel: 'Lacaio' },
        { min: 31, max: 65, desc: 'Gárgulas de Pedra (ND 4) imóveis até o grupo se aproximar.', nd: '4', qtd: 2, nome: 'Gárgula de Pedra', papel: 'Lacaio' },
        { min: 66, max: 90, desc: 'Wyvern das Montanhas (ND 7) descendo em rasante.', nd: '7', qtd: 1, nome: 'Wyvern das Montanhas', papel: 'Solo' },
        { min: 91, max: 200, desc: 'Dragão Vermelho Jovem (ND 11) reclamando o pico.', nd: '11', qtd: 1, nome: 'Dragão Jovem', papel: 'Solo' }
      ],
      pantano: [
        { min: 1, max: 35, desc: '1d4+1 Trogloditas do Brejo (ND 1) emboscando na névoa.', nd: '1', qtd: 3, nome: 'Troglodita do Brejo', papel: 'Lacaio' },
        { min: 36, max: 70, desc: 'Crocodilo Gigante do Pântano (ND 3) espreitando na água turva.', nd: '3', qtd: 1, nome: 'Crocodilo Gigante', papel: 'Solo' },
        { min: 71, max: 92, desc: 'Bruxa do Pântano (ND 6) tecendo maldições entre os mangues.', nd: '6', qtd: 1, nome: 'Bruxa do Pântano', papel: 'Especial' },
        { min: 93, max: 200, desc: 'Hidra do Brejo (ND 10) erguendo suas cabeças na neblina.', nd: '10', qtd: 1, nome: 'Hidra do Brejo', papel: 'Solo' }
      ],
      subterraneo: [
        { min: 1, max: 35, desc: '1d4+1 Ratos-Atrozes das Cavernas (ND 1/2) enxameando o túnel.', nd: '1/2', qtd: 3, nome: 'Rato-Atroz das Cavernas', papel: 'Lacaio' },
        { min: 36, max: 70, desc: '1d2+1 Anões Cinzentos (ND 3) guardando uma galeria.', nd: '3', qtd: 2, nome: 'Guarda Subterrâneo', papel: 'Lacaio' },
        { min: 71, max: 92, desc: 'Observador Abissal (ND 8) flutuando nas sombras.', nd: '8', qtd: 1, nome: 'Observador Abissal', papel: 'Especial' },
        { min: 93, max: 200, desc: 'Centopeia-Dragão (ND 7) avançando pelos túneis profundos.', nd: '7', qtd: 1, nome: 'Centopeia-Dragão', papel: 'Solo' }
      ],
      aquatico: [
        { min: 1, max: 35, desc: '1d4+1 Tubarões de Recifes (ND 1) circulando a embarcação.', nd: '1', qtd: 2, nome: 'Tubarão de Recifes', papel: 'Lacaio' },
        { min: 36, max: 70, desc: 'Ondina das Marés (ND 4) atraindo navegantes.', nd: '4', qtd: 1, nome: 'Ondina das Marés', papel: 'Especial' },
        { min: 71, max: 92, desc: 'Elemental da Água (ND 7) erguendo ondas violentas.', nd: '7', qtd: 1, nome: 'Elemental da Água', papel: 'Solo' },
        { min: 93, max: 200, desc: 'Kraken Jovem (ND 12) ameaçando o casco.', nd: '12', qtd: 1, nome: 'Kraken Jovem', papel: 'Solo' }
      ],
      artico: [
        { min: 1, max: 35, desc: '1d3+1 Lobos do Gelo (ND 1) farejando na nevasca.', nd: '1', qtd: 2, nome: 'Lobo do Gelo', papel: 'Lacaio' },
        { min: 36, max: 70, desc: 'Urso Polar Gigante (ND 4) patrulhando a banquisa.', nd: '4', qtd: 1, nome: 'Urso Polar Gigante', papel: 'Solo' },
        { min: 71, max: 92, desc: 'Yeti das Neves Eternas (ND 7) surgindo da tempestade.', nd: '7', qtd: 1, nome: 'Yeti das Neves Eternas', papel: 'Solo' },
        { min: 93, max: 200, desc: 'Dragão Branco Jovem (ND 11) em caçada gélida.', nd: '11', qtd: 1, nome: 'Dragão Branco Jovem', papel: 'Solo' }
      ],
      urbano: [
        { min: 1, max: 35, desc: '1d3+1 Capangas Urbanos (ND 1) em beco estreito.', nd: '1', qtd: 2, nome: 'Capanga Urbano', papel: 'Lacaio' },
        { min: 36, max: 70, desc: 'Cultista Sombrío (ND 3) conspirando em local ermo.', nd: '3', qtd: 1, nome: 'Cultista Sombrío', papel: 'Especial' },
        { min: 71, max: 92, desc: '1d2+1 Assassinos da Guilda (ND 5) emboscando um alvo.', nd: '5', qtd: 2, nome: 'Assassino da Guilda', papel: 'Lacaio' },
        { min: 93, max: 200, desc: 'Mestre das Sombras (ND 8) infiltrado.', nd: '8', qtd: 1, nome: 'Mestre das Sombras', papel: 'Especial' }
      ],
      tormenta: [
        { min: 1, max: 35, desc: '1d4+1 Carapaças Rubras (ND 2) avançando sob chuva ácida.', nd: '2', qtd: 2, nome: 'Carapaça Rubra', papel: 'Lacaio' },
        { min: 36, max: 70, desc: '1d2+1 Guerreiros Lefeu (ND 5) marchando em formação.', nd: '5', qtd: 2, nome: 'Guerreiro Lefeu', papel: 'Lacaio' },
        { min: 71, max: 92, desc: 'Abominação da Tormenta (ND 9) distorcendo a realidade.', nd: '9', qtd: 1, nome: 'Abominação da Tormenta', papel: 'Solo' },
        { min: 93, max: 200, desc: 'Lorde da Tormenta — Arauto (ND 14) em incursão crítica.', nd: '14', qtd: 1, nome: 'Arauto da Tormenta', papel: 'Solo' }
      ]
    };

    const FONTES_DISPONIVEIS = ['Origem não verificada'];

    function obterFonteDaEntrada(local, idx) {
      // As tabelas internas são sugestões próprias; não atribuir origem bibliográfica por índice.
      return 'Origem não verificada';
    }

    function obterFaixaNivelGrupo() {
      const nivel = Math.max(1, parseInt(document.getElementById('ale-nivel-grupo')?.value, 10) || 5);
      const minND = Math.max(0.25, nivel - 2);
      const maxND = nivel + 2;
      return { nivel, minND, maxND };
    }

    function atualizarInfoLocalEncontro() {
      const local = document.getElementById('ale-local')?.value || 'planicie';
      const nivel = Math.max(1, parseInt(document.getElementById('ale-nivel-grupo')?.value, 10) || 5);
      const { minND, maxND } = obterFaixaNivelGrupo();
      const patamar = nivel < 5 ? 'Iniciante +0' : (nivel <= 10 ? 'Veterano +30' : (nivel <= 16 ? 'Campeão +60' : 'Lenda +90'));

      const patEl = document.getElementById('ale-patamar-ajuste');
      if (patEl) patEl.textContent = `(${patamar})`;

      const faixaEl = document.getElementById('ale-faixa-nivel-info');
      const minFmt = minND === 0.25 ? '1/4' : (minND === 0.5 ? '1/2' : minND);
      if (faixaEl) faixaEl.textContent = `Faixa recomendada: ND ${minFmt} a ${maxND}`;

      const lista = TABELAS_ENCONTROS_LOCAL[local] || [];
      if (lista.length > 0 && !ultimoEncontroAleatorioGerado) {
        const fonteSel = 'Todas';
        const filtrada = fonteSel === 'Todas'
          ? lista
          : lista.filter((e, i) => obterFonteDaEntrada(local, i) === fonteSel);
        const base = filtrada.length > 0 ? filtrada : lista;
        const adequado = base.find(e => {
          const n = ndParaNumero(e.nd);
          return n >= minND && n <= maxND;
        }) || base[0];
        const idxOriginal = lista.indexOf(adequado);
        const fonteItem = obterFonteDaEntrada(local, idxOriginal >= 0 ? idxOriginal : 0);

        document.getElementById('resultado-encontro-aleatorio').innerHTML = `
          <div class="flex items-center justify-between border-b border-pergaminhoBorda pb-1.5">
            <strong class="font-titulo text-carmesim uppercase">${local} • ND ${adequado.nd}</strong>
            <span class="px-2 py-0.5 rounded bg-pergaminhoEscuro border border-pergaminhoBorda text-[10px] font-bold text-tinta">Origem não verificada</span>
          </div>
          <p class="text-tinta">${adequado.desc}</p>
          <div class="flex items-center justify-between pt-1">
            <span class="text-[11px] text-tintaSuave">Sugestão para grupo de nível ${nivel}.</span>
            <button type="button" onclick="enviarAleatorioParaCalculadora('${adequado.nome.replace(/'/g, "\\'")}', '${adequado.nd}', ${adequado.qtd}, '${adequado.papel || 'Solo'}')"
              class="px-2.5 py-1 bg-carmesim hover:bg-carmesimVivo text-white font-bold text-[11px] rounded cursor-pointer">
              + Enviar para Calculadora
            </button>
          </div>
        `;
      }
    }

    function alterarBonusCumulativo(delta) {
      bonusCumulativoEncontro = Math.max(0, bonusCumulativoEncontro + delta);
      document.getElementById('ale-bonus-display').textContent = `+${bonusCumulativoEncontro}`;
    }

    function resetarBonusCumulativo() {
      bonusCumulativoEncontro = 0;
      document.getElementById('ale-bonus-display').textContent = '+0';
    }

    function testarChanceEncontroAleatorio() {
      const d20 = rolarDado(20);
      const total = d20 + bonusCumulativoEncontro;
      const ocorreu = total >= 20;
      const box = document.getElementById('resultado-encontro-aleatorio');

      if (ocorreu) {
        bonusCumulativoEncontro = 0;
        document.getElementById('ale-bonus-display').textContent = '+0';
        gerarEncontroAleatorio(false, `Checagem 1d20 (${d20}) + bônus = <strong>${total} (CD 20+)</strong> → Encontro ativado e bônus zerado!`);
      } else {
        bonusCumulativoEncontro += 1;
        document.getElementById('ale-bonus-display').textContent = `+${bonusCumulativoEncontro}`;
        box.innerHTML = `
          <div class="p-3 rounded-lg bg-pergaminho border border-dourado/80 space-y-1">
            <div class="font-bold text-tinta">Sem Encontro Aleatório (1d20 = ${d20}, Total ${total} &lt; CD 20)</div>
            <div class="text-tintaSuave">A viagem segue tranquila. O bônus cumulativo subiu para <strong>+${bonusCumulativoEncontro}</strong> na próxima checagem.</div>
          </div>
        `;
      }
    }

    function gerarEncontroAleatorio(zerarBonus = true, prefixoHTML = '') {
      if (zerarBonus) {
        bonusCumulativoEncontro = 0;
        document.getElementById('ale-bonus-display').textContent = '+0';
      }

      const local = document.getElementById('ale-local').value;
      const fonteSel = 'Todas';
      const filtrarNivel = !!document.getElementById('ale-filtrar-nivel')?.checked;
      const { nivel, minND, maxND } = obterFaixaNivelGrupo();
      const ajustePatamar = nivel < 5 ? 0 : (nivel <= 10 ? 30 : (nivel <= 16 ? 60 : 90)); // Ajuste caseiro, não regra oficial.
      const d100 = rolarDado(100);
      const rolagemAjustada = d100 + ajustePatamar;

      const listaCompleta = TABELAS_ENCONTROS_LOCAL[local] || TABELAS_ENCONTROS_LOCAL.planicie;
      let candidatos = listaCompleta.map((item, idx) => ({
        ...item,
        fonte: obterFonteDaEntrada(local, idx)
      }));

      if (fonteSel !== 'Todas') {
        const porFonte = candidatos.filter(c => c.fonte === fonteSel);
        if (porFonte.length > 0) candidatos = porFonte;
      }

      if (filtrarNivel) {
        const porNivel = candidatos.filter(c => {
          const n = ndParaNumero(c.nd);
          return n >= minND && n <= maxND;
        });
        if (porNivel.length > 0) candidatos = porNivel;
      }

      const escolhido = candidatos.find(e => rolagemAjustada >= e.min && rolagemAjustada <= e.max)
        || candidatos[rolarDado(candidatos.length) - 1]
        || listaCompleta[0];

      ultimoEncontroAleatorioGerado = escolhido;

      document.getElementById('resultado-encontro-aleatorio').innerHTML = `
        ${prefixoHTML ? `<div class="p-2 rounded bg-emerald-50 border border-emerald-300 text-emerald-900">${prefixoHTML}</div>` : ''}
        <div class="flex items-center justify-between border-b border-pergaminhoBorda pb-1.5">
          <strong class="font-titulo text-carmesim uppercase">${local} • ND ${escolhido.nd}</strong>
          <span class="text-[11px] font-bold text-tintaSuave">1d% (${d100}) + ${ajustePatamar} = ${rolagemAjustada} • Sugestão caseira</span>
        </div>
        <p class="text-tinta">${escolhido.desc}</p>
        <div class="flex items-center justify-between pt-1">
          <span class="text-[11px] text-tintaSuave">Grupo de nível ${nivel}.</span>
          <button type="button" onclick="enviarAleatorioParaCalculadora('${escolhido.nome.replace(/'/g, "\\'")}', '${escolhido.nd}', ${escolhido.qtd}, '${escolhido.papel || 'Solo'}')"
            class="px-3 py-1 bg-carmesim hover:bg-carmesimVivo text-white font-bold text-xs rounded shadow cursor-pointer">
            + Enviar para Calculadora
          </button>
        </div>
      `;
    }

    function enviarAleatorioParaCalculadora(nome, nd, qtd, papel = 'Solo') {
      const jogadoresAle = parseInt(document.getElementById('ale-jogadores')?.value, 10);
      const nivelAle = parseInt(document.getElementById('ale-nivel-grupo')?.value, 10);
      if (!Number.isNaN(jogadoresAle) && jogadoresAle > 0) {
        document.getElementById('enc-jogadores').value = jogadoresAle;
      }
      if (!Number.isNaN(nivelAle) && nivelAle > 0) {
        document.getElementById('enc-nivel-grupo').value = nivelAle;
      }
      encontroAtual.push({ id: Date.now(), nome, nd, qtd: parseInt(qtd, 10) || 1, papel, tesouroCat: 'Padrão' });
      calcularEncontro();
      mostrarToast(`"${nome}" (ND ${nd}) enviado para a Calculadora de Encontros!`);
    }

    function renderizarTabelaReferencia() {
      const papel = document.getElementById('tab-ref-papel').value;
      const tbody = document.getElementById('corpo-tabela-2-3');
      const thRes = document.getElementById('th-col-res-per');
      tbody.innerHTML = '';

      if (papel === 'NPC') {
        if (thRes) thRes.textContent = 'Perícias (Forte / Fraca)';
        TABELA_NPCS_CAP7.forEach(d => {
          const tr = document.createElement('tr');
          tr.className = 'hover:bg-pergaminhoEscuro/60 transition';
          tr.innerHTML = `
            <td class="py-2 px-3 font-titulo font-black text-carmesim">ND ${d.nd}</td>
            <td class="py-2 px-3 font-bold">${d.atq}</td>
            <td class="py-2 px-3 font-bold">${d.dano}</td>
            <td class="py-2 px-3 font-bold">${d.def}</td>
            <td class="py-2 px-3">${d.per}</td>
            <td class="py-2 px-3 font-bold">${d.pv}</td>
            <td class="py-2 px-3 font-bold">${d.cd}</td>
            <td class="py-2 px-3 text-right">
              <button type="button" onclick="aplicarLinhaNPCAoCriador('${d.nd}')"
                class="px-2.5 py-1 bg-carmesim hover:bg-carmesimVivo text-white rounded text-[11px] font-bold cursor-pointer">
                Usar no Criador
              </button>
            </td>
          `;
          tbody.appendChild(tr);
        });
        return;
      }

      if (thRes) thRes.textContent = 'Res. (F / M / Fr)';
      LISTA_NDS.forEach(nd => {
        const d = TABELA_2_3[papel][nd];
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-pergaminhoEscuro/60 transition';
        tr.innerHTML = `
          <td class="py-2 px-3 font-titulo font-black text-carmesim">ND ${nd}</td>
          <td class="py-2 px-3 font-bold">${formatarSinal(d.atq)}</td>
          <td class="py-2 px-3 font-bold">${d.dano}</td>
          <td class="py-2 px-3 font-bold">${d.def}</td>
          <td class="py-2 px-3">${formatarSinal(d.resForte)} / ${formatarSinal(d.resMedia)} / ${formatarSinal(d.resFraca)}</td>
          <td class="py-2 px-3 font-bold">${d.pv}</td>
          <td class="py-2 px-3 font-bold">${d.cd}</td>
          <td class="py-2 px-3 text-right">
            <button type="button" onclick="aplicarLinhaTabelaAoCriador('${papel}', '${nd}')"
              class="px-2.5 py-1 bg-carmesim hover:bg-carmesimVivo text-white rounded text-[11px] font-bold cursor-pointer">
              Usar no Criador
            </button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    function limparFichaCompleta() {

      const zerarCampos = [
        'c-ataque', 'c-dano-alvo', 'c-defesa', 'c-pv', 'c-cd',
        'c-fort', 'c-ref', 'c-von', 'c-iniciativa', 'c-percepcao', 'c-pm'
      ];
      const limparTextos = [
        'c-nome', 'c-lore', 'c-subtipo', 'c-deslocamento', 'c-sentidos',
        'c-rd', 'c-equipamento', 'c-recursos',
        'c-parceiro-intro', 'c-parceiro-iniciante', 'c-parceiro-veterano', 'c-parceiro-mestre',
        'hab-nome', 'hab-pm', 'hab-desc', 'mag-custom-nome', 'mag-custom-resumo'
      ];

      limparTextos.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });

      zerarCampos.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '0';
      });

      const rdEl = document.getElementById('c-rd');
      if (rdEl && rdEl.dataset.chefeBase !== undefined) delete rdEl.dataset.chefeBase;

      ['c-chefe-final', 'c-usar-pm', 'c-ini-treinada', 'c-perc-treinada', 'hab-magica', 'c-parceiro-ativo'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.checked = false;
      });
      const selParceiroMod = document.getElementById('c-parceiro-modelo');
      if (selParceiroMod) selParceiroMod.value = '';
      atualizarVisibilidadeParceiroPasso7();

      const pmEl = document.getElementById('c-pm');
      if (pmEl) pmEl.disabled = true;

      const tesCat = document.getElementById('c-tesouro-cat');
      if (tesCat) tesCat.value = 'Nenhum';

      const tipoEl = document.getElementById('c-tipo');
      if (tipoEl) tipoEl.value = 'Monstro';

      const tamEl = document.getElementById('c-tamanho');
      if (tamEl) tamEl.value = 'Médio';

      const habAcao = document.getElementById('hab-acao');
      if (habAcao) habAcao.value = 'Padrão';

      const modoUnif = document.getElementById('modo-criacao-unificado');
      if (modoUnif) {
        modoUnif.value = 'habilidade';
        alternarModoCriacaoUnificado();
      }

      habilidadeEmEdicaoId = null;
      estadoCriatura = {
        ataques: [],
        habilidades: [],
        atributos: {
          For: { val: 0, nulo: false },
          Des: { val: 0, nulo: false },
          Con: { val: 0, nulo: false },
          Int: { val: 0, nulo: false },
          Sab: { val: 0, nulo: false },
          Car: { val: 0, nulo: false }
        },
        pericias: []
      };

      renderizarAtributos();
      atualizarCriatura();
      mostrarToast('Ficha zerada completamente. O Bestiário salvo foi preservado.');
    }

    function extrairTextoPosicionadoFicha(wrapper, ficha) {
      const origem = wrapper.getBoundingClientRect();
      const textoPosicionado = [];
      const walker = document.createTreeWalker(ficha, NodeFilter.SHOW_TEXT);
      let noTexto;

      while ((noTexto = walker.nextNode())) {
        const conteudo = noTexto.nodeValue || '';
        const palavras = /\S+/gu;
        let palavra;
        while ((palavra = palavras.exec(conteudo))) {
          const range = document.createRange();
          range.setStart(noTexto, palavra.index);
          range.setEnd(noTexto, palavra.index + palavra[0].length);
          const retangulo = range.getBoundingClientRect();
          if (!retangulo.width || !retangulo.height) continue;

          const estilo = window.getComputedStyle(noTexto.parentElement);
          const tamanhoFonte = parseFloat(estilo.fontSize) || 15;
          const peso = parseInt(estilo.fontWeight, 10) || 400;
          const italico = estilo.fontStyle === 'italic' || estilo.fontStyle === 'oblique';
          textoPosicionado.push({
            texto: palavra[0],
            x: retangulo.left - origem.left,
            y: retangulo.bottom - origem.top - tamanhoFonte * 0.2,
            tamanhoFonte: tamanhoFonte * 0.75,
            estilo: peso >= 600 ? (italico ? 'bolditalic' : 'bold') : (italico ? 'italic' : 'normal')
          });
        }
      }

      return textoPosicionado;
    }

    function extrairQuebrasSegurasFicha(wrapper, ficha) {
      const origemY = wrapper.getBoundingClientRect().top;
      return Array.from(ficha.querySelectorAll('p, li'))
        .filter(elemento => !elemento.matches('p') || !elemento.parentElement.querySelector('ul'))
        .map(elemento => elemento.getBoundingClientRect().bottom - origemY)
        .filter(posicao => posicao > 0)
        .sort((a, b) => a - b)
        .filter((posicao, indice, lista) => indice === 0 || posicao - lista[indice - 1] > 1);
    }

    async function obterCanvasFicha() {
      const card = document.getElementById('ficha-card-export') || document.getElementById('ficha-oficial-render');
      if (!card) throw new Error('Não encontrei a ficha para exportar.');
      if (!window.html2canvas) throw new Error('Biblioteca de exportação PNG não carregou. Verifique sua conexão e tente novamente.');

      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const wrapper = document.createElement('div');
      wrapper.id = 'ficha-export-wrapper';
      wrapper.style.position = 'fixed';
      wrapper.style.top = '0';
      wrapper.style.left = '0';
      wrapper.style.visibility = 'hidden';
      wrapper.style.pointerEvents = 'none';
      wrapper.style.zIndex = '-1';

      const clone = card.cloneNode(true);
      clone.querySelectorAll('.no-print').forEach((el) => el.remove());
      wrapper.appendChild(clone);
      document.body.appendChild(wrapper);

      try {
        const imgs = Array.from(wrapper.querySelectorAll('img'));
        await Promise.all(imgs.map((img) => (
          img.complete
            ? (img.decode ? img.decode().catch(() => {}) : Promise.resolve())
            : new Promise((res) => { img.onload = res; img.onerror = res; })
        )));
        const w = Math.ceil(wrapper.offsetWidth);
        const h = Math.ceil(wrapper.offsetHeight);
        const ficha = clone.querySelector('#ficha-oficial-render') || clone;
        const textoPosicionado = extrairTextoPosicionadoFicha(wrapper, ficha);
        const quebrasSeguras = extrairQuebrasSegurasFicha(wrapper, ficha);
        const canvas = await html2canvas(wrapper, {
          scale: 2,
          backgroundColor: '#f6f1e7',
          useCORS: true,
          logging: false,
          scrollX: 0,
          scrollY: 0,
          x: 0,
          y: 0,
          width: w,
          height: h,
          windowWidth: Math.max(1024, w + 40),
          windowHeight: Math.max(1200, h + 120),
          onclone: (clonedDoc, clonedEl) => {
            clonedDoc.documentElement.style.overflow = 'visible';
            clonedDoc.body.style.overflow = 'visible';
            clonedDoc.body.style.margin = '0';
            clonedDoc.body.style.padding = '0';
            clonedDoc.body.style.background = '#f6f1e7';
            Array.from(clonedDoc.body.children).forEach((child) => {
              if (child !== clonedEl) child.style.display = 'none';
            });
            clonedEl.style.visibility = 'visible';
            clonedEl.style.position = 'absolute';
            clonedEl.style.top = '0px';
            clonedEl.style.left = '0px';
            clonedEl.style.zIndex = '1';
          }
        });
        return { canvas, textoPosicionado, quebrasSeguras, escalaCss: canvas.width / w };
      } finally {
        wrapper.remove();
      }
    }
    async function baixarFichaPNG() {
      try {
        mostrarToast('Preparando imagem da ficha…');
        const { canvas } = await obterCanvasFicha();
        const link = document.createElement('a');
        const nome = (document.getElementById('c-nome')?.value || 'ameaca').trim().replace(/[^\w\-]+/g,'_') || 'ameaca';
        link.download = `${nome}_ficha.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      } catch(e) { mostrarToast(e.message || 'Não foi possível gerar o PNG.', 'erro'); }
    }
    function encontrarQuebraLimpaCanvas(canvas, startY, maxSliceH) {
      const targetY = startY + maxSliceH;
      if (targetY >= canvas.height) return canvas.height - startY;
      const ctx = canvas.getContext('2d');
      const sampleLeft = Math.floor(canvas.width * 0.1);
      const sampleWidth = Math.floor(canvas.width * 0.8);
      const searchRange = Math.min(180, maxSliceH - 40);
      if (searchRange <= 0) return maxSliceH;
      const imgData = ctx.getImageData(sampleLeft, targetY - searchRange, sampleWidth, searchRange + 1).data;
      for (let row = searchRange; row >= 0; row--) {
        let limpa = true;
        const rowOffset = row * sampleWidth * 4;
        for (let col = 0; col < sampleWidth; col += 3) {
          const idx = rowOffset + col * 4;
          if (imgData[idx] < 232 || imgData[idx + 1] < 226 || imgData[idx + 2] < 215) {
            limpa = false;
            break;
          }
        }
        if (limpa) return maxSliceH - (searchRange - row);
      }
      return maxSliceH;
    }

    function encontrarQuebraSeguraCanvas(canvas, startY, maxSliceH, quebrasSeguras, escalaCss) {
      const limite = startY + maxSliceH;
      const limiteMinimo = startY + maxSliceH * 0.55;
      const candidata = quebrasSeguras
        .map(posicao => posicao * escalaCss)
        .filter(posicao => posicao >= limiteMinimo && posicao <= limite)
        .pop();
      return candidata ? candidata - startY : encontrarQuebraLimpaCanvas(canvas, startY, maxSliceH);
    }

    function adicionarTextoSelecionavelPdf(pdf, fichaExportada, inicio, fim, margem, ratio) {
      const { textoPosicionado, escalaCss } = fichaExportada;
      textoPosicionado.forEach((trecho) => {
        const posicaoY = trecho.y * escalaCss;
        if (posicaoY < inicio || posicaoY >= fim) return;
        pdf.setFont('helvetica', trecho.estilo);
        pdf.setFontSize(trecho.tamanhoFonte);
        pdf.text(
          trecho.texto,
          margem + trecho.x * escalaCss * ratio,
          margem + (posicaoY - inicio) * ratio,
          { renderingMode: 'invisible' }
        );
      });
    }

    function adicionarCanvasAoPdf(pdf, fichaExportada, adicionarPaginaAntes, formato) {
      const { canvas, quebrasSeguras, escalaCss } = fichaExportada;
      const compacto = formato === 'compacto';
      const pageW = compacto ? 210 : pdf.internal.pageSize.getWidth();
      const margin = compacto ? 6 : 10;
      const usableW = pageW - margin * 2;
      const ratio = usableW / canvas.width;
      const scaledH = canvas.height * ratio;

      if (compacto) {
        if (adicionarPaginaAntes) pdf.addPage([pageW, scaledH + margin * 2], 'portrait');
        pdf.addImage(canvas.toDataURL('image/png'), 'PNG', margin, margin, usableW, scaledH);
        adicionarTextoSelecionavelPdf(pdf, fichaExportada, 0, canvas.height, margin, ratio);
        return;
      }

      const usableH = pdf.internal.pageSize.getHeight() - margin * 2;
      const maxPagePixelH = Math.floor(usableH / ratio);
      let y = 0;
      let pagina = 0;

      while (y < canvas.height) {
        const sliceH = scaledH <= usableH
          ? canvas.height
          : encontrarQuebraSeguraCanvas(canvas, y, maxPagePixelH, quebrasSeguras, escalaCss);
        if (adicionarPaginaAntes || pagina > 0) pdf.addPage();

        let imagem = canvas;
        if (sliceH < canvas.height) {
          imagem = document.createElement('canvas');
          imagem.width = canvas.width;
          imagem.height = sliceH;
          imagem.getContext('2d').drawImage(canvas, 0, y, canvas.width, sliceH, 0, 0, canvas.width, sliceH);
        }

        pdf.addImage(imagem.toDataURL('image/png'), 'PNG', margin, margin, usableW, sliceH * ratio);
        adicionarTextoSelecionavelPdf(pdf, fichaExportada, y, y + sliceH, margin, ratio);
        y += sliceH;
        pagina++;
      }
    }

    async function baixarBestiarioPDF() {
      try {
        const fichas = grimorioSalvo.filter(item => fichasSelecionadasPdf === null || fichasSelecionadasPdf.has(item));
        if (fichas.length === 0) throw new Error('Selecione ao menos uma ficha do Bestiário para gerar o PDF.');
        if (!window.jspdf?.jsPDF) throw new Error('Biblioteca de PDF não carregou. Verifique sua conexão e tente novamente.');
        mostrarToast(`Preparando PDF com ${fichas.length} ficha(s)…`);

        const { jsPDF } = window.jspdf;
        const formato = document.getElementById('formato-pdf-bestiario')?.value || 'compacto';
        let pdf = null;
        const fichaAtual = obterObjetoFichaAtual();
        try {
          for (let i = 0; i < fichas.length; i++) {
            aplicarObjetoFicha(fichas[i]);
            const fichaExportada = await obterCanvasFicha();
            if (!pdf) {
              if (formato === 'compacto') {
                const margem = 6;
                const largura = 210;
                const altura = fichaExportada.canvas.height * ((largura - margem * 2) / fichaExportada.canvas.width) + margem * 2;
                pdf = new jsPDF({orientation:'portrait',unit:'mm',format:[largura,altura],compress:true});
              } else {
                pdf = new jsPDF({orientation:'portrait',unit:'mm',format:'a4',compress:true});
              }
            }
            adicionarCanvasAoPdf(pdf, fichaExportada, i > 0, formato);
          }
        } finally {
          aplicarObjetoFicha(fichaAtual);
        }
        if (!pdf) throw new Error('Não foi possível gerar páginas para as fichas selecionadas.');
        pdf.save('bestiario_tormenta20.pdf');
        mostrarToast(`PDF do Bestiário gerado com ${fichas.length} ficha(s)!`);
      } catch(e) { mostrarToast(e.message || 'Não foi possível gerar o PDF.', 'erro'); }
    }

    const CATALOGO_PARCEIROS_FAMILIARES = [
      {
        id: 'ajudante',
        categoria: 'Parceiro',
        nome: 'Ajudante',
        intro: 'Parceiro versátil que auxilia em testes fora e dentro de cena.',
        iniciante: '+2 em duas perícias escolhidas.',
        veterano: '+2 em duas perícias (ou +4 em uma delas) e auxílio em testes estendidos.',
        mestre: '+4 em duas perícias escolhidas e pode repetir um teste falho por cena.'
      },
      {
        id: 'assassino',
        categoria: 'Parceiro',
        nome: 'Assassino',
        intro: 'Parceiro furtivo especialista em emboscadas e pontos vitais.',
        iniciante: 'pode usar Ataque Furtivo +1d6 (ou acumula com o seu).',
        veterano: 'Ataque Furtivo sobe para +2d6 e concede +2 em Furtividade.',
        mestre: 'Ataque Furtivo sobe para +3d6 e inimigos desprevenidos sofrem –2 na Defesa.'
      },
      {
        id: 'atirador',
        categoria: 'Parceiro',
        nome: 'Atirador',
        intro: 'Parceiro especializado em disparos e cobertura à distância.',
        iniciante: '+1d6 de dano em ataques à distância.',
        veterano: '+2d6 de dano à distância e ignora camuflagem leve.',
        mestre: '+3d6 de dano à distância e +1 na margem de ameaça.'
      },
      {
        id: 'combatente',
        categoria: 'Parceiro',
        nome: 'Combatente',
        intro: 'Aliado marcial que apoia ataques corpo a corpo e flanqueamento.',
        iniciante: '+1 em testes de ataque corpo a corpo.',
        veterano: '+2 em testes de ataque corpo a corpo.',
        mestre: '+3 em testes de ataque e permite um ataque extra por cena por 1 PM.'
      },
      {
        id: 'destruidor',
        categoria: 'Parceiro',
        nome: 'Destruidor',
        intro: 'Parceiro focado em quebrar defesas, objetos e armaduras.',
        iniciante: '+1d8 de dano extra em manobras de quebrar ou contra construtos.',
        veterano: '+2d8 de dano e +2 em testes de manobra ofensiva.',
        mestre: '+3d8 de dano e ignora parte da RD do alvo ao usar manobras.'
      },
      {
        id: 'fortao',
        categoria: 'Parceiro',
        nome: 'Fortão',
        intro: 'Aliado vigoroso que amplia o impacto dos golpes.',
        iniciante: '+1d8 de dano em ataques corpo a corpo.',
        veterano: '+2d8 de dano corpo a corpo.',
        mestre: '+3d8 de dano corpo a corpo e +2 em Atletismo.'
      },
      {
        id: 'guardiao',
        categoria: 'Parceiro',
        nome: 'Guardião',
        intro: 'Protetor dedicado a interceptar golpes e manter a linha de frente.',
        iniciante: '+2 na Defesa.',
        veterano: '+3 na Defesa e +1 em testes de resistência.',
        mestre: '+4 na Defesa e +2 em testes de resistência.'
      },
      {
        id: 'magivocador',
        categoria: 'Parceiro',
        nome: 'Magivocador',
        intro: 'Conjurador auxiliar que amplia o poder destrutivo de magias.',
        iniciante: '+1 dado de dano em magias que causam dano.',
        veterano: '+2 dados de dano em magias e +1 na CD de magias.',
        mestre: '+3 dados de dano em magias e +2 na CD de magias.'
      },
      {
        id: 'medico',
        categoria: 'Parceiro',
        nome: 'Médico',
        intro: 'Aliado curandeiro preparado para tratar ferimentos e condições.',
        iniciante: 'ação de movimento (1 PM) cura 1d8+1 PV em alcance curto.',
        veterano: 'cura 2d8+2 PV ou remove uma condição negativa leve.',
        mestre: 'cura 3d8+3 PV e concede bônus em testes de Cura.'
      },
      {
        id: 'montaria',
        categoria: 'Parceiro',
        nome: 'Montaria (Cavalo / Fera)',
        intro: 'Parceiro montaria que aumenta mobilidade e ritmo em campo aberto.',
        iniciante: 'deslocamento muda para 12m e concede +1 ação de movimento para deslocar.',
        veterano: 'deslocamento 15m e +2 em ataques de investida.',
        mestre: 'pode atravessar terreno difícil sem redução e recebe +1 ação de movimento extra.'
      },
      {
        id: 'perseguidor',
        categoria: 'Parceiro',
        nome: 'Perseguidor',
        intro: 'Rastreador treinado para caçar alvos em qualquer terreno.',
        iniciante: '+2 em Percepção e Sobrevivência.',
        veterano: 'concede faro e +4 em Sobrevivência para rastrear.',
        mestre: 'não sofre penalidade de deslocamento ao rastrear e localiza alvos camuflados.'
      },
      {
        id: 'vigilante',
        categoria: 'Parceiro',
        nome: 'Vigilante',
        intro: 'Sentinela alerta que antecipa emboscadas e perigos.',
        iniciante: '+2 em Iniciativa e Percepção.',
        veterano: '+3 em Iniciativa e Percepção; não fica surpreso.',
        mestre: '+4 em Iniciativa e Percepção; aliados próximos também evitam surpresa.'
      },
      {
        id: 'fam-coruja',
        categoria: 'Familiar',
        nome: 'Coruja',
        intro: 'Familiar noturno ligado a conjuradores observadores.',
        beneficio: 'Concede visão na penumbra (ou dobra o alcance se já tiver) e +2 em Percepção; pode atuar como sentinela aérea sem custo.'
      },
      {
        id: 'fam-corvo',
        categoria: 'Familiar',
        nome: 'Corvo',
        intro: 'Familiar astuto de memória afiada e voz imitadora.',
        beneficio: 'Permite rolar novamente um teste falho de Misticismo ou Conhecimento uma vez por dia e entrega recados curtos a distância.'
      },
      {
        id: 'fam-falcao',
        categoria: 'Familiar',
        nome: 'Falcão',
        intro: 'Familiar veloz de visão aguçada em espaços abertos.',
        beneficio: 'Concede +2 em Iniciativa e ignora penalidades de distância em testes de Percepção visual.'
      },
      {
        id: 'fam-gato',
        categoria: 'Familiar',
        nome: 'Gato',
        intro: 'Familiar ágil e silencioso, companheiro de arcanistas discretos.',
        beneficio: 'Concede +2 em Furtividade e Acrobacia e reduz dano de queda em 3m.'
      },
      {
        id: 'fam-lagarto',
        categoria: 'Familiar',
        nome: 'Lagarto',
        intro: 'Familiar resistente adaptado a rochas e ambientes hostis.',
        beneficio: 'Concede +2 em Fortitude e deslocamento de escalada 6m ao familiar para explorar frestas.'
      },
      {
        id: 'fam-morcego',
        categoria: 'Familiar',
        nome: 'Morcego',
        intro: 'Familiar guiado por ecolocalização em cavernas e ruínas.',
        beneficio: 'Concede percepção às cegas em alcance curto enquanto o familiar estiver adjacente.'
      },
      {
        id: 'fam-rato',
        categoria: 'Familiar',
        nome: 'Rato',
        intro: 'Familiar discreto especializado em sobreviver e escapar.',
        beneficio: 'Concede +2 em Reflexos e facilidade para infiltrar-se em espaços Minúsculos.'
      },
      {
        id: 'fam-sapo',
        categoria: 'Familiar',
        nome: 'Sapo',
        intro: 'Familiar ligado à vitalidade e resistência do conjurador.',
        beneficio: 'Aumenta os PV máximos do conjurador em +1 por nível (ou +5 PV iniciais) enquanto estiver próximo.'
      },
      {
        id: 'fam-serpente',
        categoria: 'Familiar',
        nome: 'Serpente',
        intro: 'Familiar sutil associado a dissimulação e toxinas.',
        beneficio: 'Concede +2 em Enganação e +2 em testes de resistência contra veneno.'
      },
      {
        id: 'fam-diabrete',
        categoria: 'Familiar',
        nome: 'Diabrete / Elemental',
        intro: 'Familiar extraplanar para conjuradores avançados.',
        beneficio: 'Concede resistência a fogo ou frio 5 e reduz em –1 PM o custo de um aprimoramento de magia escolhida 1/cena.'
      }
    ];

    let filtroCatalogoParceiros = 'Todos';

    function atualizarVisibilidadeParceiroPasso7() {
      const ativo = !!document.getElementById('c-parceiro-ativo')?.checked;
      const painel = document.getElementById('painel-parceiro-campos');
      if (painel) {
        if (ativo) painel.classList.remove('hidden');
        else painel.classList.add('hidden');
      }
    }

    function alternarParceiroPasso7() {
      atualizarVisibilidadeParceiroPasso7();
      atualizarCriatura();
    }

    function aplicarParceiroAoPasso7(dadosParceiro, irParaCriador = false) {
      const chk = document.getElementById('c-parceiro-ativo');
      const introEl = document.getElementById('c-parceiro-intro');
      const iniEl = document.getElementById('c-parceiro-iniciante');
      const vetEl = document.getElementById('c-parceiro-veterano');
      const mesEl = document.getElementById('c-parceiro-mestre');

      if (chk) chk.checked = true;
      if (introEl) introEl.value = dadosParceiro.intro || '';
      if (iniEl) iniEl.value = dadosParceiro.iniciante || '';
      if (vetEl) vetEl.value = dadosParceiro.veterano || '';
      if (mesEl) mesEl.value = dadosParceiro.mestre || '';

      atualizarVisibilidadeParceiroPasso7();
      atualizarCriatura();
      if (irParaCriador) {
        mudarAba('criador');
      }
      mostrarToast(`"${dadosParceiro.nome || 'Parceiro'}" aplicado no Passo 7 da ficha!`);
    }

    function aplicarModeloParceiroPasso7(id) {
      if (!id) return;
      const modelo = CATALOGO_PARCEIROS_FAMILIARES.find(m => m.id === id);
      if (!modelo) return;
      if (modelo.categoria === 'Familiar') {
        aplicarParceiroAoPasso7({
          nome: modelo.nome,
          intro: `${modelo.nome} (Familiar): ${modelo.beneficio}`,
          iniciante: '',
          veterano: '',
          mestre: ''
        }, false);
      } else {
        aplicarParceiroAoPasso7(modelo, false);
      }
    }

    function inicializarParceirosUI() {
      const sel = document.getElementById('c-parceiro-modelo');
      if (sel) {
        sel.innerHTML = '<option value="">Preencher modelo rápido...</option>';
        CATALOGO_PARCEIROS_FAMILIARES.forEach(item => {
          const opt = document.createElement('option');
          opt.value = item.id;
          opt.textContent = `${item.categoria}: ${item.nome}`;
          sel.appendChild(opt);
        });
      }
      renderizarCatalogoParceiros();
      atualizarPreviaParceiroTab();
    }

    function atualizarPreviaParceiroTab() {
      const cat = document.getElementById('pf-categoria')?.value || 'Parceiro';
      const nome = (document.getElementById('pf-nome')?.value || '').trim();
      const intro = (document.getElementById('pf-intro')?.value || '').trim();
      const ini = (document.getElementById('pf-iniciante')?.value || '').trim();
      const vet = (document.getElementById('pf-veterano')?.value || '').trim();
      const mes = (document.getElementById('pf-mestre')?.value || '').trim();
      const famBen = (document.getElementById('pf-familiar-beneficio')?.value || '').trim();

      const camposNiveis = document.getElementById('pf-campos-niveis');
      const campoFam = document.getElementById('pf-campo-familiar');
      if (camposNiveis && campoFam) {
        if (cat === 'Familiar') {
          camposNiveis.classList.add('hidden');
          campoFam.classList.remove('hidden');
        } else {
          camposNiveis.classList.remove('hidden');
          campoFam.classList.add('hidden');
        }
      }

      const previa = document.getElementById('pf-previa-render');
      if (!previa) return;
      const esc = (t) => String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const titulo = nome ? `${cat}: ${nome}` : cat;

      if (cat === 'Familiar') {
        const corpo = [intro, famBen].filter(Boolean).map(esc).join(' ');
        previa.innerHTML = `<p><strong class="text-carmesim uppercase font-titulo">${esc(titulo)}</strong> ${corpo || '<span class="italic text-tintaSuave">Preencha os campos acima ou escolha um modelo ao lado.</span>'}</p>`;
      } else {
        const partes = [
          intro ? esc(intro) : '',
          ini ? `<em>Iniciante:</em> ${esc(ini)}` : '',
          vet ? `<em>Veterano:</em> ${esc(vet)}` : '',
          mes ? `<em>Mestre:</em> ${esc(mes)}` : ''
        ].filter(Boolean);
        previa.innerHTML = `<p><strong class="text-carmesim uppercase font-titulo">${esc(titulo)}</strong> ${partes.length ? partes.join(' ') : '<span class="italic text-tintaSuave">Preencha os campos acima ou escolha um modelo ao lado.</span>'}</p>`;
      }
    }

    function copiarPreviaParceiroTab() {
      const previa = document.getElementById('pf-previa-render');
      if (!previa) return;
      const ta = document.createElement('textarea');
      ta.value = previa.innerText;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        mostrarToast('Texto do Parceiro/Familiar copiado!');
      } catch (e) {
        mostrarToast('Não foi possível copiar.', 'erro');
      }
      document.body.removeChild(ta);
    }

    function enviarParceiroTabParaCriador() {
      const cat = document.getElementById('pf-categoria')?.value || 'Parceiro';
      const nome = (document.getElementById('pf-nome')?.value || '').trim() || cat;
      const intro = (document.getElementById('pf-intro')?.value || '').trim();
      const ini = (document.getElementById('pf-iniciante')?.value || '').trim();
      const vet = (document.getElementById('pf-veterano')?.value || '').trim();
      const mes = (document.getElementById('pf-mestre')?.value || '').trim();
      const famBen = (document.getElementById('pf-familiar-beneficio')?.value || '').trim();

      if (cat === 'Familiar') {
        const texto = [nome !== 'Familiar' ? `${nome} (Familiar):` : 'Familiar:', intro, famBen].filter(Boolean).join(' ');
        aplicarParceiroAoPasso7({ nome, intro: texto, iniciante: '', veterano: '', mestre: '' }, true);
      } else {
        aplicarParceiroAoPasso7({
          nome,
          intro: intro || `${nome} é um parceiro que concede os benefícios a seguir.`,
          iniciante: ini,
          veterano: vet,
          mestre: mes
        }, true);
      }
    }

    function carregarParceiroNoConstrutor(id) {
      const item = CATALOGO_PARCEIROS_FAMILIARES.find(m => m.id === id);
      if (!item) return;
      document.getElementById('pf-categoria').value = item.categoria;
      document.getElementById('pf-nome').value = item.nome;
      document.getElementById('pf-intro').value = item.intro || '';
      if (item.categoria === 'Familiar') {
        document.getElementById('pf-familiar-beneficio').value = item.beneficio || '';
        document.getElementById('pf-iniciante').value = '';
        document.getElementById('pf-veterano').value = '';
        document.getElementById('pf-mestre').value = '';
      } else {
        document.getElementById('pf-familiar-beneficio').value = '';
        document.getElementById('pf-iniciante').value = item.iniciante || '';
        document.getElementById('pf-veterano').value = item.veterano || '';
        document.getElementById('pf-mestre').value = item.mestre || '';
      }
      atualizarPreviaParceiroTab();
      mostrarToast(`"${item.nome}" carregado no construtor.`);
    }

    function renderizarCatalogoParceiros() {
      const filtrosEl = document.getElementById('pf-filtros-cat');
      const listaEl = document.getElementById('pf-lista-catalogo');
      const busca = (document.getElementById('pf-busca')?.value || '').trim().toLocaleLowerCase();
      if (!filtrosEl || !listaEl) return;

      filtrosEl.innerHTML = '';
      ['Todos', 'Parceiro', 'Familiar'].forEach(cat => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = cat === 'Todos' ? 'Todos' : `${cat}s`;
        const ativo = filtroCatalogoParceiros === cat;
        btn.className = `px-2.5 py-1 rounded text-[11px] font-bold transition cursor-pointer ${
          ativo ? 'bg-carmesim text-white' : 'bg-pergaminhoEscuro text-tinta border border-pergaminhoBorda hover:bg-pergaminhoBorda'
        }`;
        btn.onclick = () => {
          filtroCatalogoParceiros = cat;
          renderizarCatalogoParceiros();
        };
        filtrosEl.appendChild(btn);
      });

      const filtrados = CATALOGO_PARCEIROS_FAMILIARES.filter(item => {
        if (filtroCatalogoParceiros !== 'Todos' && item.categoria !== filtroCatalogoParceiros) return false;
        if (!busca) return true;
        const blob = `${item.nome} ${item.intro} ${item.iniciante || ''} ${item.veterano || ''} ${item.mestre || ''} ${item.beneficio || ''}`.toLocaleLowerCase();
        return blob.includes(busca);
      });

      listaEl.innerHTML = '';
      if (filtrados.length === 0) {
        listaEl.innerHTML = '<p class="col-span-full text-xs italic text-tintaSuave text-center py-6">Nenhum parceiro ou familiar encontrado.</p>';
        return;
      }

      filtrados.forEach(item => {
        const card = document.createElement('div');
        card.className = 'p-3.5 rounded-xl bg-pergaminho border border-dourado/80 flex flex-col justify-between gap-2.5 text-xs';
        const corpoHTML = item.categoria === 'Familiar'
          ? `<p class="text-tinta mt-1">${item.beneficio}</p>`
          : `<div class="space-y-1 mt-1 text-[11px] text-tinta">
               <p><strong>Iniciante:</strong> ${item.iniciante}</p>
               <p><strong>Veterano:</strong> ${item.veterano}</p>
               <p><strong>Mestre:</strong> ${item.mestre}</p>
             </div>`;
        card.innerHTML = `
          <div>
            <div class="flex items-center justify-between gap-2">
              <strong class="font-titulo text-sm text-carmesim">${item.nome}</strong>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${item.categoria === 'Familiar' ? 'bg-amber-100 text-amber-900' : 'bg-carmesim/10 text-carmesim'}">${item.categoria}</span>
            </div>
            <p class="text-[11px] italic text-tintaSuave mt-0.5">${item.intro}</p>
            ${corpoHTML}
          </div>
          <div class="flex flex-wrap items-center justify-end gap-1.5 pt-2 border-t border-pergaminhoBorda">
            <button type="button" onclick="carregarParceiroNoConstrutor('${item.id}')" class="px-2.5 py-1 bg-white hover:bg-pergaminhoEscuro border border-pergaminhoBorda text-tinta rounded text-[11px] font-bold cursor-pointer">
              Editar
            </button>
            <button type="button" onclick="aplicarModeloParceiroPasso7('${item.id}'); mudarAba('criador');" class="px-2.5 py-1 bg-carmesim hover:bg-carmesimVivo text-white rounded text-[11px] font-bold cursor-pointer">
              Aplicar no Passo 7
            </button>
          </div>
        `;
        listaEl.appendChild(card);
      });
    }

    window.addEventListener('DOMContentLoaded', () => {
      try {
        const salvo = localStorage.getItem('t20_forja_grimorio');
        if (salvo) {
          const parsed = JSON.parse(salvo);
          if (Array.isArray(parsed)) grimorioSalvo = parsed;
        }
      } catch (e) {
        grimorioSalvo = [];
      }

      inicializarSeletores();
      inicializarParceirosUI();
      aplicarObjetoFicha(PRESETS_OFICIAIS.dejeto);
      renderizarGrimorio();
      renderizarGrimorioCompleto();
      renderizarTabelaReferencia();
    });
