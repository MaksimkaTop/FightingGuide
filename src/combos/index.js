import mk1CharPaths from './mk1.json';
import sf6Combos from './sf6.json';
import tekken8Combos from './tekken8.json';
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

const COMBOS_DB = {
  "Mortal Kombat 1": mk1Combos,
  "Street Fighter 6": sf6Combos,
  "Tekken 8": tekken8Combos,
  "Guilty Gear Strive": ggStriveCombos,
  "Dragon Ball FighterZ": dbfzCombos,
  "Fatal Fury: City of the Wolves": fatalFuryCombos
};

export default COMBOS_DB;
