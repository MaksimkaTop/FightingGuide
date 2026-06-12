import mk1CharPaths from './mk1.json';
import sf6Combos from './sf6.json';
import ggStriveCombos from './ggstrive.json';
import dbfzCombos from './dbfz.json';
import fatalFuryCombos from './fatalfury.json';

// Динамическая загрузка персонажей MK1
const mk1Combos = {};
const mk1Modules = import.meta.glob('./mk1_combos/*.json', { eager: true });

for (const [charName, charPath] of Object.entries(mk1CharPaths)) {
  const fileName = charPath.replace('./mk1_combos/', './mk1_combos/');
  const module = mk1Modules[fileName];
  if (module) {
    mk1Combos[charName] = module.default;
  }
}

// Динамическая загрузка персонажей Tekken 8
const tekken8Combos = {};
const tekken8Modules = import.meta.glob('./tekken_8_combos/*.json', { eager: true });

// Маппинг имён персонажей к файлам
const tekken8CharMap = {
  "Alisa": "./tekken_8_combos/alisa.json",
  "Anna": "./tekken_8_combos/anna.json",
  "Armor King": "./tekken_8_combos/armor-king.json",
  "Asuka": "./tekken_8_combos/asuka.json",
  "Azucena": "./tekken_8_combos/azucena.json",
  "Bryan": "./tekken_8_combos/bryan.json",
  "Claudio": "./tekken_8_combos/claudio.json",
  "Clive": "./tekken_8_combos/clive.json",
  "Devil Jin": "./tekken_8_combos/devil-jin.json",
  "Dragunov": "./tekken_8_combos/dragunov.json",
  "Eddy": "./tekken_8_combos/eddy.json",
  "Fahkumram": "./tekken_8_combos/fahkumram.json",
  "Feng": "./tekken_8_combos/feng.json",
  "Heihachi": "./tekken_8_combos/heihachi.json",
  "Hwoarang": "./tekken_8_combos/hwoarang.json",
  "Jack-8": "./tekken_8_combos/jack-8.json",
  "Jin Kazama": "./tekken_8_combos/jin-kazama.json",
  "Jun Kazama": "./tekken_8_combos/jun-kazama.json",
  "Kazuya": "./tekken_8_combos/kazuya.json",
  "King": "./tekken_8_combos/king.json",
  "Kuma": "./tekken_8_combos/kuma.json",
  "Lars": "./tekken_8_combos/lars.json",
  "Law": "./tekken_8_combos/law.json",
  "Lee": "./tekken_8_combos/lee.json",
  "Leroy": "./tekken_8_combos/leroy.json",
  "Lidia": "./tekken_8_combos/lidia.json",
  "Lili": "./tekken_8_combos/lili.json",
  "Nina Williams": "./tekken_8_combos/nina-williams.json",
  "Panda": "./tekken_8_combos/panda.json",
  "Paul Phoenix": "./tekken_8_combos/paul-phoenix.json",
  "Raven": "./tekken_8_combos/raven.json",
  "Reina": "./tekken_8_combos/reina.json",
  "Shaheen": "./tekken_8_combos/shaheen.json",
  "Steve": "./tekken_8_combos/steve.json",
  "Victor": "./tekken_8_combos/victor.json",
  "Xiaoyu": "./tekken_8_combos/xiaoyu.json",
  "Yoshimitsu": "./tekken_8_combos/yoshimitsu.json",
  "Zafina": "./tekken_8_combos/zafina.json"
};

for (const [charName, charPath] of Object.entries(tekken8CharMap)) {
  const module = tekken8Modules[charPath];
  if (module && module.default) {
    const data = module.default;
    // Проверяем что data это массив
    if (Array.isArray(data)) {
      // Преобразуем данные из формата alisa.json в нужный формат
      tekken8Combos[charName] = data.map(move => ({
        name: move.name,
        input: move.input,
        damage: move.damage || "-",
        difficulty: "-",
        description: move.description || "",
        category: move.category || "combo"
      }));
    }
  }
}

const COMBOS_DB = {
  "Mortal Kombat 1": mk1Combos,
  "Street Fighter 6": sf6Combos,
  "Tekken 8": tekken8Combos,
  "Guilty Gear Strive": ggStriveCombos,
  "Dragon Ball FighterZ": dbfzCombos,
  "Fatal Fury: City of the Wolves": fatalFuryCombos
};

export default COMBOS_DB;
