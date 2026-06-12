import json

# Все данные из оригинального файла
tekken_data = {
  "Jin Kazama": [
    {"name": "Twin Jabs", "input": "□ □", "damage": "120", "difficulty": "Easy", "description": "1,2 — базовая двухударная строка", "category": "combo"},
    {"name": "Laser Scraper", "input": "→ → □", "damage": "155", "difficulty": "Easy", "description": "ff+2 — рывок апперкот", "category": "combo"},
    {"name": "WGF Launch", "input": "→ N ↓ ↘ □", "damage": "200", "difficulty": "Medium", "description": "Wind God Fist — основной лаунчер", "category": "combo"},
    {"name": "F2 String", "input": "→ □ □", "damage": "230", "difficulty": "Medium", "description": "f+2,1 — мощная двухударная строка", "category": "combo"},
    {"name": "Combo Route", "input": "→ N ↓ ↘ □, □ □, → → □", "damage": "280", "difficulty": "Hard", "description": "WGF лаунч, джеб строка, Laser Scraper финиш", "category": "combo"},
    {"name": "EWGF Route", "input": "→ N ↓ ↘ □ (perfect), ↓ △, □ □, → N ↓ ↘ □", "damage": "340", "difficulty": "Hard", "description": "Идеальный EWGF, d+3, строка, WGF финиш", "category": "combo"},
    {"category": "rage", "name": "Rage Art", "input": "← + □ + ✕", "damage": "250", "difficulty": "Easy", "description": "Rage Art — супер атака при низком HP, имеет броню"}
  ],
  "Kazuya": [
    {"name": "Gut Punch", "input": "□ □", "damage": "120", "difficulty": "Easy", "description": "1,2 — базовая строка", "category": "combo"},
    {"name": "Demon's Paw", "input": "← □", "damage": "150", "difficulty": "Easy", "description": "b+2 — боковой удар рукой", "category": "combo"},
    {"name": "WGF Launch", "input": "→ N ↓ ↘ □", "damage": "195", "difficulty": "Medium", "description": "Wind God Fist — основной лаунчер", "category": "combo"},
    {"name": "Twin Pistons", "input": "→ N ↓ ↘ □ □", "damage": "230", "difficulty": "Medium", "description": "Twin Pistons после WGF", "category": "combo"},
    {"name": "EWGF Route", "input": "→ N ↓ ↘ □ (perfect), □ □, → N ↓ ↘ □", "damage": "285", "difficulty": "Hard", "description": "EWGF, строка, WGF финиш", "category": "combo"},
    {"name": "Full BnB", "input": "→ N ↓ ↘ □ (perfect), □ □, → N ↓ ↘ □ (perfect), □ □", "damage": "345", "difficulty": "Hard", "description": "Двойной EWGF маршрут — максимальный урон", "category": "combo"},
    {"category": "rage", "name": "Rage Art", "input": "← + □ + ✕", "damage": "250", "difficulty": "Easy", "description": "Rage Art — Devil трансформация, броня"}
  ]
}

# Сохраняем каждого персонажа
for char, combos in tekken_data.items():
    filename = char.lower().replace(' ', '-')
    with open(f'tekken_8_combos/{filename}.json', 'w', encoding='utf-8') as f:
        json.dump(combos, f, ensure_ascii=False, indent=2)
    print(f'Создан: {filename}.json')

# Создаём индекс
index = {char: f"./tekken_8_combos/{char.lower().replace(' ', '-')}.json" for char in tekken_data.keys()}
with open('tekken8.json', 'w', encoding='utf-8') as f:
    json.dump(index, f, ensure_ascii=False, indent=2)

print('Готово!')
