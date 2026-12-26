// ===============================================================
// TUDO QUE MUDA DE UMA EDIÇÃO PARA OUTRA FICA AQUI
// ===============================================================
const EDICAO = {
  inicio: '',              // ex.: '2027-02-20T19:00' liga a contagem regressiva no site
  whatsapp: '5581984149996'
};

// escudos em assets/times/<codigo>.webp
const TIMES = {
  urdoido: 'Ur Doido', macaquinho: 'Ewerton Macaquinho', truaca: 'Truaca City', bomba: 'Bomba FC',
  esquina: 'Esquina FC', azulao: 'Azulão do Ibura', jodaagua: 'Jó da Água', real27: 'Real 27 de Novembro',
  herois: 'Heróis', vasco: 'Vasco Ibura', nautico: 'Náutico', fumaca: 'Fumaça',
  montecity: 'Monte City', pauechoque: 'Pau e Choque', pressao: 'Pressão', cachassamba: 'Cachasamba',
  palmeiras: 'Palmeiras', paris: 'Paris City', arsenal: 'Arsenal Pantanal', realbarca: 'Real Barça',
  ressaca: 'Ressaca FC', secalitro: 'Seca Litro', cnfc: 'CN FC'
};

// placares publicados no @ligadaur2: [ano, fase, time, gols, gols, time]
const JOGOS = [
  [2024, 'Fase de grupos', 'montecity', 4, 2, 'fumaca'],
  [2024, 'Fase de grupos', 'azulao', 6, 5, 'pauechoque'],
  [2022, 'Final da Copa da Liga', 'truaca', 3, 2, 'macaquinho'],
  [2022, 'Quartas de final', 'urdoido', 8, 1, 'paris'],
  [2022, 'Quartas de final', 'macaquinho', 5, 1, 'esquina'],
  [2022, 'Quartas de final', 'palmeiras', 4, 2, 'vasco'],
  [2022, '2ª edição', 'macaquinho', 4, 5, 'truaca'],
  [2022, '2ª edição', 'nautico', 9, 1, 'cachassamba'],
  [2022, '2ª edição', 'esquina', 6, 4, 'herois'],
  [2022, '2ª edição', 'macaquinho', 2, 1, 'nautico'],
  [2022, '2ª edição', 'pauechoque', 4, 5, 'pressao'],
  [2022, '2ª edição', 'palmeiras', 1, 3, 'urdoido'],
  [2022, '2ª edição', 'esquina', 5, 3, 'fumaca'],
  [2021, '1ª edição', 'azulao', 1, 0, 'truaca'],
  [2021, '1ª edição', 'macaquinho', 6, 2, 'secalitro'],
  [2021, '1ª edição', 'nautico', 1, 4, 'vasco'],
  [2021, '1ª edição', 'cnfc', 3, 8, 'urdoido'],
  [2021, '1ª edição', 'ressaca', 4, 4, 'pressao'],
  [2021, '1ª edição', 'herois', 1, 4, 'jodaagua'],
  [2021, '1ª edição', 'arsenal', 6, 5, 'realbarca'],
  [2021, '1ª edição', 'pauechoque', 3, 3, 'cachassamba'],
  [2021, '1ª edição', 'urdoido', 2, 3, 'truaca'],
  [2021, '1ª edição', 'cnfc', 2, 3, 'azulao'],
  [2021, '1ª edição', 'secalitro', 1, 3, 'vasco'],
  [2021, '1ª edição', 'macaquinho', 5, 3, 'nautico'],
  [2021, '1ª edição', 'cachassamba', 3, 0, 'arsenal'],
  [2021, '1ª edição', 'pauechoque', 3, 2, 'realbarca'],
  [2021, '1ª edição', 'ressaca', 1, 6, 'herois'],
  [2021, '1ª edição', 'pressao', 2, 8, 'jodaagua']
];
