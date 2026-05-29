import { useState } from "react";

const COMBOS_DB = {
"Mortal Kombat 1": {
"Scorpion": [
{
"name": "Krackjaw Blitz",
"input": "○ ○ ○",
"damage": "130",
"difficulty": "Easy",
"description": "Простая цепочка из трёх ударов ногой",
"category": "combo"
},
{
"name": "Spear Opener",
"input": "□ △, ← → □",
"damage": "160",
"difficulty": "Easy",
"description": "Два удара кулаком, кансел в Spear",
"category": "combo"
},
{
"name": "Hell's Hook Flow",
"input": "□ △ △, ← → □",
"damage": "210",
"difficulty": "Medium",
"description": "Hell's Hook строка с финишем в Spear",
"category": "combo"
},
{
"name": "F32 Loop",
"input": "→ ○ △, → ○ △, → ○ △",
"damage": "250",
"difficulty": "Medium",
"description": "Три повтора F32 — базовый мидскрин маршрут",
"category": "combo"
},
{
"name": "Flame Port Launch",
"input": "→ ○ △, ↓ ← R □, ○ ○ ○",
"damage": "290",
"difficulty": "Hard",
"description": "F32 кансел в Flame Port, продолжение после телепорта",
"category": "combo"
},
{
"name": "Full BnB",
"input": "□ △, ← → □, → ○ △ → ○ △, ↓ ← R △",
"damage": "340",
"difficulty": "Hard",
"description": "Полное BnB с Spear, F32 петлями и Twisting Kyo",
"category": "combo"
},
{
"category": "fatality",
"name": "Eye-Palling Victory",
"input": "↓ → ← R2",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "You're Next",
"input": "← → ← △",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 (lvl 14) — близкая дистанция"
},
{
"category": "brutality",
"name": "Stop Ahead",
"input": "← → □ (держи ←)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Spear. Держи ← во время попадания. Минимальная дистанция — прыжок"
},
{
"category": "brutality",
"name": "Any Way You Slice It",
"input": "← → △, ↓ ↓ ↓ (во время попадания)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Blazing Charge"
},
{
"category": "brutality",
"name": "Burn For Me",
"input": "← → ✕ (держи ↑)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Devouring Flame. Держи ↑ во время попадания"
},
{
"category": "brutality",
"name": "Hot Head",
"input": "↓ ← ○ (держи □)",
"damage": "-",
"difficulty": "Hard",
"description": "Финальный удар — Flame-Port. Держи □ во время попадания"
}
],
"Sub-Zero": [
{
"name": "Ice Jab",
"input": "□ □ △",
"damage": "120",
"difficulty": "Easy",
"description": "Базовая строка — два джеба и хук",
"category": "combo"
},
{
"name": "Freeze Punish",
"input": "↓ → □, □ △",
"damage": "170",
"difficulty": "Easy",
"description": "Ice Ball, заморозка, два удара",
"category": "combo"
},
{
"name": "Slide Combo",
"input": "△ □, ← → △",
"damage": "200",
"difficulty": "Medium",
"description": "Кансел в Cold Shoulder после строки",
"category": "combo"
},
{
"name": "Clone Setup",
"input": "↓ ← □, → ○ △",
"damage": "230",
"difficulty": "Medium",
"description": "Ice Klone, принудить прыжок, F32",
"category": "combo"
},
{
"name": "Corner Freeze",
"input": "□ □, ↓ → □, □ □, ← → △",
"damage": "280",
"difficulty": "Hard",
"description": "Угловой маршрут с двойным Ice Ball",
"category": "combo"
},
{
"name": "Full BnB",
"input": "↓ → □, □ △ □, ← → △, ← → △",
"damage": "330",
"difficulty": "Hard",
"description": "Заморозка, строка, двойной Cold Shoulder",
"category": "combo"
},
{
"category": "fatality",
"name": "Hairline Fracture",
"input": "→ ↓ ↓ △",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — любая дистанция"
},
{
"category": "fatality",
"name": "Ice-Cutioner",
"input": "→ ← ↓ ○",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 (lvl 14) — средняя дистанция"
},
{
"category": "brutality",
"name": "Kold Fusion",
"input": "↓ → □ (держи →)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Ice Ball. Держи → во время попадания"
},
{
"category": "brutality",
"name": "Spine Tingler",
"input": "← → △ (держи △)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Cold Shoulder. Держи △ во время попадания"
}
],
"Liu Kang": [
{
"name": "Fire Jab",
"input": "□ △ □",
"damage": "130",
"difficulty": "Easy",
"description": "Базовая трёхударная строка",
"category": "combo"
},
{
"name": "Dragon Fire",
"input": "→ △ □, ↓ → □",
"damage": "175",
"difficulty": "Easy",
"description": "F21 кансел в Dragon Fire",
"category": "combo"
},
{
"name": "Flying Kick",
"input": "○ △ □, ← → △",
"damage": "220",
"difficulty": "Medium",
"description": "Строка в Flying Dragon Kick",
"category": "combo"
},
{
"name": "Bicycle Loop",
"input": "↓ ← △, □ △, ← → △",
"damage": "260",
"difficulty": "Medium",
"description": "Bicycle Kick, подхват, Flying Kick",
"category": "combo"
},
{
"name": "Corner Carry",
"input": "→ △ □, ← → △, → △ □, ← → △",
"damage": "300",
"difficulty": "Hard",
"description": "Двойной Flying Kick в угол",
"category": "combo"
},
{
"name": "Full BnB",
"input": "□ △ □, ↓ ← △, → △ □, ← → △",
"damage": "350",
"difficulty": "Hard",
"description": "Bicycle подхват, F21, Flying Kick финиш",
"category": "combo"
},
{
"category": "fatality",
"name": "Heavenly Light",
"input": "↓ → ↓ △",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Threads of Ill Will",
"input": "↓ ↓ ← ✕",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 (lvl 14) — средняя дистанция"
},
{
"category": "brutality",
"name": "Dragon's Wrath",
"input": "← → △ (держи ↑)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Flying Dragon Kick. Держи ↑"
}
],
"Kitana": [
{
"name": "Fan Toss Low",
"input": "↓ → □",
"damage": "110",
"difficulty": "Easy",
"description": "Низкий бросок веером — зоннинг",
"category": "combo"
},
{
"name": "Square Wave",
"input": "□ △, ↓ ← △",
"damage": "165",
"difficulty": "Easy",
"description": "Два удара, кансел в Square Wave Punch",
"category": "combo"
},
{
"name": "Fan Combo",
"input": "→ △, ↓ → □",
"damage": "200",
"difficulty": "Medium",
"description": "F2 кансел в Fan Toss",
"category": "combo"
},
{
"name": "Air Fan",
"input": "↑ □, ↓ → □, □ △",
"damage": "240",
"difficulty": "Medium",
"description": "Прыжок, Fan, подхват, строка",
"category": "combo"
},
{
"name": "Princess Ender",
"input": "□ △, ↓ → R △, → △, ↓ ← △",
"damage": "285",
"difficulty": "Hard",
"description": "Amplified Fan Toss, F2, Square Wave",
"category": "combo"
},
{
"name": "Royal BnB",
"input": "→ △, ↓ → R △, □ △, ↓ ← △, ↓ → □",
"damage": "330",
"difficulty": "Hard",
"description": "Полный угловой маршрут с веерами",
"category": "combo"
},
{
"category": "fatality",
"name": "Split Decision",
"input": "← → ↓ □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — близкая дистанция"
},
{
"category": "fatality",
"name": "Gore-Nado",
"input": "↓ ← ↓ △",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 (lvl 14) — средняя дистанция"
},
{
"category": "brutality",
"name": "Fan Service",
"input": "↓ → □ (держи □)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Fan Toss. Держи □"
}
],
"Mileena": [
{
"name": "Sai Stab",
"input": "↓ → □",
"damage": "100",
"difficulty": "Easy",
"description": "Бросок сай — базовый зоннинг",
"category": "combo"
},
{
"name": "Roll Into",
"input": "← → △, □ △",
"damage": "160",
"difficulty": "Easy",
"description": "Ролл, подхват, строка",
"category": "combo"
},
{
"name": "Teleport Kick",
"input": "↓ ↑ △, □ △ △",
"damage": "205",
"difficulty": "Medium",
"description": "Телепорт-удар ногой, строка",
"category": "combo"
},
{
"name": "Sai Loop",
"input": "□ △, ↓ → □, □ △, ↓ → □",
"damage": "250",
"difficulty": "Medium",
"description": "Двойной Sai Toss с подхватами",
"category": "combo"
},
{
"name": "Feral Ender",
"input": "← → △, □ △, ↓ ↑ △, □ △ △",
"damage": "290",
"difficulty": "Hard",
"description": "Ролл, строка, телепорт-продолжение",
"category": "combo"
},
{
"name": "Full BnB",
"input": "□ △, ↓ → R △, ← → △, □ △, ↓ ↑ △",
"damage": "340",
"difficulty": "Hard",
"description": "Amplified Sai, Ролл, телепорт-финиш",
"category": "combo"
},
{
"category": "fatality",
"name": "Four Piece Kombo",
"input": "→ ← ↓ ✕",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — близкая дистанция"
},
{
"category": "fatality",
"name": "Bloody Mess",
"input": "↓ → ↓ ○",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 (lvl 14) — средняя дистанция"
},
{
"category": "brutality",
"name": "Sai So Good",
"input": "↓ → □ (держи ↑)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Sai Toss. Держи ↑"
}
],
"Raiden": [
{
"name": "Lightning Jab",
"input": "□ △ □",
"damage": "120",
"difficulty": "Easy",
"description": "Базовая трёхударная строка",
"category": "combo"
},
{
"name": "Thunder Stun",
"input": "↓ ← □, □ △",
"damage": "165",
"difficulty": "Easy",
"description": "Thunder Bubble, подхват",
"category": "combo"
},
{
"name": "Teleport Slam",
"input": "↓ ↑ □, □ △ □",
"damage": "215",
"difficulty": "Medium",
"description": "Телепорт-слэм, строка",
"category": "combo"
},
{
"name": "Electric Slide",
"input": "← → △, □ △, ↓ ← □",
"damage": "255",
"difficulty": "Medium",
"description": "Slide, строка, Thunder Bubble финиш",
"category": "combo"
},
{
"name": "Storm Cell",
"input": "□ △, ↓ ← R △, ← → △, □ △ □",
"damage": "295",
"difficulty": "Hard",
"description": "Amplified Thunder, Slide, финишная строка",
"category": "combo"
},
{
"name": "Full BnB",
"input": "↓ ↑ □, □ △ □, ↓ ← R △, ← → △, □ △",
"damage": "345",
"difficulty": "Hard",
"description": "Телепорт, строка, Amplified Bubble, Slide",
"category": "combo"
},
{
"category": "fatality",
"name": "Spin Cycle",
"input": "← → ↓ □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Axe-ident",
"input": "↓ → ← □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 (lvl 14) — средняя дистанция"
},
{
"category": "brutality",
"name": "Short Circuit",
"input": "↓ ← □ (держи □)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Thunder Bubble. Держи □"
}
],
"Johnny Cage": [
{
"name": "Showcase Jabs",
"input": "□ △ □",
"damage": "115",
"difficulty": "Easy",
"description": "Быстрая трёхударная строка",
"category": "combo"
},
{
"name": "Nut Punch",
"input": "↓ ← □",
"damage": "150",
"difficulty": "Easy",
"description": "Низкий удар в пах — стандартный пандж",
"category": "combo"
},
{
"name": "Shadow Kick",
"input": "← → △, □ △",
"damage": "200",
"difficulty": "Medium",
"description": "Shadow Kick, подхват, строка",
"category": "combo"
},
{
"name": "Forceball Combo",
"input": "↓ → □, → △ □, ← → △",
"damage": "245",
"difficulty": "Medium",
"description": "Forceball, F21, Shadow Kick",
"category": "combo"
},
{
"name": "Star Power",
"input": "□ △, ↓ → R △, → △ □, ← → △",
"damage": "285",
"difficulty": "Hard",
"description": "Amplified Forceball, F21, Shadow Kick",
"category": "combo"
},
{
"name": "Hollywood BnB",
"input": "→ △ □, ↓ → R △, → △ □, ← → △, ↓ ← □",
"damage": "335",
"difficulty": "Hard",
"description": "Полный маршрут с Amplified Forceball и финишем",
"category": "combo"
},
{
"category": "fatality",
"name": "Hollywood Walk of Pain",
"input": "↓ ← → □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Sand Storm",
"input": "→ ↓ ↓ ✕",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 (lvl 14) — средняя дистанция"
},
{
"category": "brutality",
"name": "Nutcracker",
"input": "↓ ← □ (держи ↓)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Nut Punch. Держи ↓"
}
],
"Sonya": [
{
"name": "Leg Grab",
"input": "↓ ← + □ ○",
"damage": "130",
"difficulty": "Easy",
"description": "Захват ногами — базовый бросок",
"category": "combo"
},
{
"name": "Ring Toss",
"input": "↓ ← □, □ △",
"damage": "165",
"difficulty": "Easy",
"description": "Ring Toss, подхват, строка",
"category": "combo"
},
{
"name": "Kartwheel",
"input": "↓ → △, □ △ □",
"damage": "210",
"difficulty": "Medium",
"description": "Картвил, строка",
"category": "combo"
},
{
"name": "Drone Strike",
"input": "↓ ← △, □ △, ↓ ← □",
"damage": "250",
"difficulty": "Medium",
"description": "Drone вызов, строка, Ring Toss финиш",
"category": "combo"
},
{
"name": "Military Precision",
"input": "□ △, ↓ → R △, ↓ → △, □ △ □",
"damage": "290",
"difficulty": "Hard",
"description": "Amplified Ring Toss, Kartwheel, строка",
"category": "combo"
},
{
"name": "Full BnB",
"input": "→ △ □, ↓ ← R △, ↓ → △, □ △ □, ↓ ← □",
"damage": "340",
"difficulty": "Hard",
"description": "F21, Amplified Drone, Kartwheel, Ring Toss",
"category": "combo"
},
{
"category": "fatality",
"name": "To The Point",
"input": "↓ ← → ○",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Supply Drop",
"input": "← ↓ → △",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 (lvl 14) — средняя дистанция"
},
{
"category": "brutality",
"name": "Ring Out",
"input": "↓ ← □ (держи □)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Ring Toss. Держи □"
}
],
"Kenshi": [
{
"category": "combo",
"name": "Sento Slash",
"input": "□ △ , ↓ ← □",
"damage": "195",
"difficulty": "Easy",
"description": "Строка, кансел в Sento Slice (DB1)"
},
{
"category": "combo",
"name": "Tele-Flurry",
"input": "□ △ , ↓ ↑ △",
"damage": "230",
"difficulty": "Medium",
"description": "F21 в Tele-Flurry"
},
{
"category": "combo",
"name": "Possessed BnB",
"input": "□ △ , ↓ ← R2 , ↓ ↑ △",
"damage": "285",
"difficulty": "Hard",
"description": "Amplified Sento, Tele-Flurry финиш"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ , □ △ , ↓ ← R2 , ↓ ↑ △ , □ △",
"damage": "330",
"difficulty": "Hard",
"description": "Полный BnB маршрут Kenshi"
},
{
"category": "brutality",
"name": "Slice n' Dice",
"input": "↓ ← □ (держи □)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Sento Slice. Держи □"
},
{
"category": "fatality",
"name": "Tele-Copter",
"input": "↓ → ← □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "My Blades",
"input": "← → ↓ △",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — средняя дистанция"
}
],
"Smoke": [
{
"category": "combo",
"name": "Smoke Screen",
"input": "□ △ , ↓ ← □",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, кансел в Smoke Cloud"
},
{
"category": "combo",
"name": "Vanishing Jab",
"input": "□ △ , ↓ ↑ □",
"damage": "220",
"difficulty": "Medium",
"description": "Строка, Smoke Away телепорт"
},
{
"category": "combo",
"name": "Haze BnB",
"input": "□ △ , ↓ ← R2 , □ △ , ↓ ↑ □",
"damage": "275",
"difficulty": "Hard",
"description": "Amplified Cloud, строка, телепорт"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ , □ △ , ↓ ← R2 , □ △ , ↓ ↑ □",
"damage": "325",
"difficulty": "Hard",
"description": "Полный BnB Smoke"
},
{
"category": "brutality",
"name": "Up in Smoke",
"input": "↓ ← □ (держи ↑)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Smoke Away. Держи ↑"
},
{
"category": "fatality",
"name": "Smoke Signal",
"input": "← → ↓ □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Going Up",
"input": "↓ → ← △",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — близкая дистанция"
}
],
"Baraka": [
{
"category": "combo",
"name": "Blade Swipe",
"input": "□ △ , ← □",
"damage": "180",
"difficulty": "Easy",
"description": "Строка, кансел в Chop Chop (B1)"
},
{
"category": "combo",
"name": "Tarkatan Rush",
"input": "□ △ , ← → □",
"damage": "215",
"difficulty": "Medium",
"description": "Строка, Baraka Charge"
},
{
"category": "combo",
"name": "Blade BnB",
"input": "□ △ , ← R2 , □ △ , ← → □",
"damage": "270",
"difficulty": "Hard",
"description": "Amplified Chop Chop, строка, Charge"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ , □ △ , ← R2 , □ △ , ← → □",
"damage": "320",
"difficulty": "Hard",
"description": "Полный BnB Baraka"
},
{
"category": "brutality",
"name": "Blade Tickles",
"input": "← □ (держи ←)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Chop Chop. Держи ←"
},
{
"category": "fatality",
"name": "Plate Full of Pain",
"input": "↓ ← → □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Face Platter",
"input": "← ↓ → ○",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — близкая дистанция"
}
],
"Li Mei": [
{
"category": "combo",
"name": "Flipping Heel",
"input": "○ ○ ○",
"damage": "125",
"difficulty": "Easy",
"description": "Базовая цепочка ударов ногой"
},
{
"category": "combo",
"name": "Nova Blast",
"input": "□ △ , ↓ → □",
"damage": "195",
"difficulty": "Easy",
"description": "Строка, Nova Blast"
},
{
"category": "combo",
"name": "Carnival Kick",
"input": "□ △ , ↓ → R2 , ○ ○ ○",
"damage": "265",
"difficulty": "Medium",
"description": "Amplified Nova Blast, серия ногами"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ , □ △ , ↓ → R2 , ↓ ← △ , ○ ○ ○",
"damage": "320",
"difficulty": "Hard",
"description": "Полный BnB Li Mei"
},
{
"category": "brutality",
"name": "Pao Pao",
"input": "↓ → □ (держи △)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Nova Blast. Держи △"
},
{
"category": "fatality",
"name": "Head Case",
"input": "← → ↓ □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Lights Out",
"input": "↓ ← ↓ △",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — средняя дистанция"
}
],
"Reptile": [
{
"category": "combo",
"name": "Acid Puddle",
"input": "□ △ , ↓ → □",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Acid Ball"
},
{
"category": "combo",
"name": "Dash Punch",
"input": "□ △ , ← → □",
"damage": "215",
"difficulty": "Medium",
"description": "Строка, Reptile Dash"
},
{
"category": "combo",
"name": "Slippery BnB",
"input": "□ △ , ↓ → R2 , □ △ , ← → □",
"damage": "270",
"difficulty": "Hard",
"description": "Amplified Acid, строка, Dash"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ , □ △ , ↓ → R2 , □ △ , ← → □",
"damage": "320",
"difficulty": "Hard",
"description": "Полный BnB Reptile"
},
{
"category": "brutality",
"name": "Lizard Tongue",
"input": "↓ → □ (держи →)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Acid Ball. Держи →"
},
{
"category": "fatality",
"name": "Acid Wash",
"input": "← → ↓ ✕",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Dine In",
"input": "↓ → ← □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — близкая дистанция"
}
],
"Havik": [
{
"category": "combo",
"name": "Corpse Grab",
"input": "□ △ , ← ○",
"damage": "190",
"difficulty": "Easy",
"description": "Строка, Torso Grab"
},
{
"category": "combo",
"name": "Death Roll",
"input": "□ △ , ↓ ← △",
"damage": "225",
"difficulty": "Medium",
"description": "Строка, Diving Corpse"
},
{
"category": "combo",
"name": "Chaos BnB",
"input": "□ △ , ← R2 , □ △ , ↓ ← △",
"damage": "275",
"difficulty": "Hard",
"description": "Amplified Torso Grab, строка, Dive"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ , □ △ , ← R2 , □ △ , ← ○ , □ △",
"damage": "330",
"difficulty": "Hard",
"description": "Полный BnB Havik"
},
{
"category": "brutality",
"name": "Chaos Reigns",
"input": "← ○ (держи ○)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Torso Grab. Держи ○"
},
{
"category": "fatality",
"name": "World Ender",
"input": "← → ← △",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Open Heart",
"input": "↓ → ↓ □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — близкая дистанция"
}
],
"Reiko": [
{
"category": "combo",
"name": "Shuriken Rush",
"input": "□ △ , ↓ → □",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Shuriken Toss"
},
{
"category": "combo",
"name": "Warlord Charge",
"input": "□ △ , ← → △",
"damage": "220",
"difficulty": "Medium",
"description": "Строка, General's Charges"
},
{
"category": "combo",
"name": "Star BnB",
"input": "□ △ , ↓ → R2 , □ △ , ← → △",
"damage": "270",
"difficulty": "Hard",
"description": "Amplified Shuriken, строка, Charge"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ , □ △ , ↓ → R2 , □ △ , ← → △ , ↓ → □",
"damage": "320",
"difficulty": "Hard",
"description": "Полный BnB Reiko"
},
{
"category": "brutality",
"name": "Pinned",
"input": "↓ → □ (держи □)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Shuriken. Держи □"
},
{
"category": "fatality",
"name": "Kahn's Brand",
"input": "→ ↓ ← △",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Army of Darkness",
"input": "← ↓ → □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — средняя дистанция"
}
],
"Kung Lao": [
{
"category": "combo",
"name": "Hat Toss",
"input": "□ △ , ← → □",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Hat Toss (BF1) — снаряд"
},
{
"category": "combo",
"name": "Spin Attack",
"input": "□ △ , ↓ ← ○",
"damage": "215",
"difficulty": "Medium",
"description": "Строка, Spinning Kick (DB3)"
},
{
"category": "combo",
"name": "Dive Kick BnB",
"input": "↑ ✕ , □ △ , ← → □",
"damage": "255",
"difficulty": "Medium",
"description": "Dive Kick, строка, Hat Toss"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ← → R2 , □ △ , ↓ ← ○",
"damage": "305",
"difficulty": "Hard",
"description": "Amplified Hat, строка, Spin"
},
{
"category": "brutality",
"name": "No Head",
"input": "← → □ (держи □)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Hat Toss. Держи □"
},
{
"category": "fatality",
"name": "Head Case",
"input": "← → ← △",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Zen Zan",
"input": "↓ ↓ → ✕",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — средняя дистанция"
}
],
"Shang Tsung": [
{
"category": "combo",
"name": "Soul Steal",
"input": "□ △ , ↓ ← □",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Flaming Skull"
},
{
"category": "combo",
"name": "Morph BnB",
"input": "□ △ , ↓ → □",
"damage": "210",
"difficulty": "Medium",
"description": "Строка, Rising Skulls"
},
{
"category": "combo",
"name": "Kahn BnB",
"input": "□ △ , ↓ ← R2 , □ △ , ↓ → □",
"damage": "270",
"difficulty": "Hard",
"description": "Amplified Skull, строка, Rising"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ , □ △ , ↓ ← R2 , □ △ , ↓ → □",
"damage": "315",
"difficulty": "Hard",
"description": "Полный BnB Shang Tsung"
},
{
"category": "brutality",
"name": "Soul Sucker",
"input": "↓ ← □ (держи □)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Flaming Skull. Держи □"
},
{
"category": "fatality",
"name": "Condemned Souls",
"input": "↓ → ← □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Soul Drain",
"input": "← → ↓ △",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — средняя дистанция"
}
],
"Kano": [
{
"category": "combo",
"name": "Kano Ball",
"input": "□ △ , ↓ ← △",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Kano Ball (DB2)"
},
{
"category": "combo",
"name": "Knife Toss",
"input": "□ △ , ← → □",
"damage": "210",
"difficulty": "Medium",
"description": "Строка, Knife Toss"
},
{
"category": "combo",
"name": "Upball BnB",
"input": "□ △ , ↓ → △ , □ △",
"damage": "255",
"difficulty": "Medium",
"description": "Строка, Upball, подтверждение"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ , □ △ , ↓ ← R2 , □ △ , ← → □",
"damage": "310",
"difficulty": "Hard",
"description": "Полный BnB Kano"
},
{
"category": "brutality",
"name": "Ball Buster",
"input": "↓ ← △ (держи ↓)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Kano Ball. Держи ↓"
},
{
"category": "fatality",
"name": "Last Dance",
"input": "↓ → ↓ □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Eye Lasers",
"input": "← ↓ → ○",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — близкая дистанция"
}
],
"Ermac": [
{
"category": "combo",
"name": "Tele-Slam",
"input": "□ △ , ↓ ↑ △",
"damage": "190",
"difficulty": "Easy",
"description": "Строка, Tele-Slam (DU2)"
},
{
"category": "combo",
"name": "Telekinetic Slam",
"input": "□ △ , ← → □",
"damage": "215",
"difficulty": "Medium",
"description": "Строка, Force Push"
},
{
"category": "combo",
"name": "Ermac BnB",
"input": "□ △ , ↓ ↑ R2 , □ △ , ← → □",
"damage": "270",
"difficulty": "Hard",
"description": "Amplified Slam, строка, Push"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ , □ △ , ↓ ↑ R2 , □ △ , ← → □",
"damage": "315",
"difficulty": "Hard",
"description": "Полный BnB Ermac"
},
{
"category": "brutality",
"name": "Many Souls",
"input": "↓ ↑ △ (держи △)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Tele-Slam. Держи △"
},
{
"category": "fatality",
"name": "Inner Workings",
"input": "← → ↓ □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Ermacicide",
"input": "↓ ← → ○",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — средняя дистанция"
}
],
"Quan Chi": [
{
"category": "combo",
"name": "Skull Toss",
"input": "□ △ , ↓ → □",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Skull (DF1)"
},
{
"category": "combo",
"name": "Trance",
"input": "□ △ , ← → △",
"damage": "215",
"difficulty": "Medium",
"description": "Строка, Trance (BF2)"
},
{
"category": "combo",
"name": "Portal BnB",
"input": "□ △ , ↓ → R2 , □ △ , ← → △",
"damage": "268",
"difficulty": "Hard",
"description": "Amplified Skull, строка, Trance"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ , □ △ , ↓ → R2 , □ △ , ← → △",
"damage": "310",
"difficulty": "Hard",
"description": "Полный BnB Quan Chi"
},
{
"category": "brutality",
"name": "Skull Krusher",
"input": "↓ → □ (держи □)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Skull. Держи □"
},
{
"category": "fatality",
"name": "On Your Knees",
"input": "↓ → ← △",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Both Ends",
"input": "← ↓ → □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — средняя дистанция"
}
],
"Takeda": [
{
"category": "combo",
"name": "Whiplash",
"input": "□ △ , ← → □",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Whiplash (BF1)"
},
{
"category": "combo",
"name": "Spinning Blades",
"input": "□ △ , ↓ ← ○",
"damage": "215",
"difficulty": "Medium",
"description": "Строка, Kunai Spin"
},
{
"category": "combo",
"name": "Blade BnB",
"input": "□ △ , ← → R2 , □ △ , ↓ ← ○",
"damage": "265",
"difficulty": "Hard",
"description": "Amplified Whiplash, строка, Spin"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ , □ △ , ← → R2 , □ △ , ↓ ← ○",
"damage": "310",
"difficulty": "Hard",
"description": "Полный BnB Takeda"
},
{
"category": "brutality",
"name": "Blindsided",
"input": "← → □ (держи ←)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Whiplash. Держи ←"
},
{
"category": "fatality",
"name": "Eye Opener",
"input": "← → ← □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Head Hunt",
"input": "↓ ← ↓ ✕",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — средняя дистанция"
}
],
"Noob Saibot": [
{
"category": "combo",
"name": "Shadow Slide",
"input": "□ △ , ← → △",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Shadow Slide (BF2)"
},
{
"category": "combo",
"name": "Clone Projectile",
"input": "□ △ , ← → □",
"damage": "210",
"difficulty": "Medium",
"description": "Строка, Sickle Clone"
},
{
"category": "combo",
"name": "Wraith BnB",
"input": "□ △ , ← → R2 , □ △ , ← → △",
"damage": "265",
"difficulty": "Hard",
"description": "Amplified Sickle, строка, Shadow Slide"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ , □ △ , ← → R2 , □ △ , ← → △",
"damage": "310",
"difficulty": "Hard",
"description": "Полный BnB Noob Saibot"
},
{
"category": "brutality",
"name": "Shuriken Toss",
"input": "← → □ (держи ←)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Sickle Clone. Держи ←"
},
{
"category": "fatality",
"name": "Split Decision",
"input": "↓ ← → □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Together Again",
"input": "← → ↓ △",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — средняя дистанция"
}
],
"Cyrax": [
{
"category": "combo",
"name": "Net Trap",
"input": "□ △ , ← → □",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Net (BF1) — захват снаряд"
},
{
"category": "combo",
"name": "Bomb Drop",
"input": "□ △ , ↓ ← △",
"damage": "210",
"difficulty": "Medium",
"description": "Строка, Remote Bomb"
},
{
"category": "combo",
"name": "Cyber BnB",
"input": "□ △ , ← → R2 , □ △ , ↓ ← △",
"damage": "265",
"difficulty": "Hard",
"description": "Amplified Net, строка, Bomb"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ , □ △ , ← → R2 , □ △ , ↓ ← △",
"damage": "310",
"difficulty": "Hard",
"description": "Полный BnB Cyrax"
},
{
"category": "brutality",
"name": "Net Works",
"input": "← → □ (держи □)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Net. Держи □"
},
{
"category": "fatality",
"name": "Atomic Bomb",
"input": "↓ → ← △",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Self Destruct",
"input": "← ↓ → □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — средняя дистанция"
}
],
"Sektor": [
{
"category": "combo",
"name": "Homing Missile",
"input": "□ △ , ← → □",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Missile (BF1)"
},
{
"category": "combo",
"name": "Flame Burner",
"input": "□ △ , ↓ → ○",
"damage": "210",
"difficulty": "Medium",
"description": "Строка, Flamethrower"
},
{
"category": "combo",
"name": "Cyber BnB",
"input": "□ △ , ← → R2 , □ △ , ↓ → ○",
"damage": "265",
"difficulty": "Hard",
"description": "Amplified Missile, строка, Flame"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ , □ △ , ← → R2 , □ △ , ↓ → ○",
"damage": "310",
"difficulty": "Hard",
"description": "Полный BnB Sektor"
},
{
"category": "brutality",
"name": "Heat Seeker",
"input": "← → □ (держи →)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Missile. Держи →"
},
{
"category": "fatality",
"name": "Robo-Sek",
"input": "← → ↓ □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Scarecrow",
"input": "↓ ← → △",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — средняя дистанция"
}
],
"Omni-Man": [
{
"category": "combo",
"name": "Invincible Rush",
"input": "□ □ △",
"damage": "200",
"difficulty": "Easy",
"description": "Быстрая мощная строка — сила Вилтрумита"
},
{
"category": "combo",
"name": "World Breaker",
"input": "□ △ , → → □",
"damage": "240",
"difficulty": "Medium",
"description": "Строка, рывок кулаком"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , → → R2 , □ △ , ← → △",
"damage": "300",
"difficulty": "Hard",
"description": "Усиленный рывок, строка, финиш"
},
{
"category": "brutality",
"name": "Earth Smasher",
"input": "→ → □ (держи →)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — рывок. Держи →"
},
{
"category": "fatality",
"name": "Evil Is Relative",
"input": "← → ← □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Viltrum Awaits",
"input": "↓ ← → △",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — средняя дистанция"
}
],
"Homelander": [
{
"category": "combo",
"name": "Laser Vision",
"input": "□ △ , ↓ → □",
"damage": "190",
"difficulty": "Easy",
"description": "Строка, Laser Eyes снаряд"
},
{
"category": "combo",
"name": "Patriot Rush",
"input": "□ △ , ← → △",
"damage": "220",
"difficulty": "Medium",
"description": "Строка, fly-kick рывок"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ↓ → R2 , □ △ , ← → △",
"damage": "285",
"difficulty": "Hard",
"description": "Amplified Laser, строка, rush"
},
{
"category": "brutality",
"name": "Eye See You",
"input": "↓ → □ (держи □)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Laser. Держи □"
},
{
"category": "fatality",
"name": "Heat Vision",
"input": "← → ↓ □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "God Complex",
"input": "↓ ← → ○",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — средняя дистанция"
}
],
"Peacemaker": [
{
"category": "combo",
"name": "Eagly Dive",
"input": "□ △ , ↑ ↓ □",
"damage": "190",
"difficulty": "Easy",
"description": "Строка, Eagly птица нападение"
},
{
"category": "combo",
"name": "Shotgun Blast",
"input": "□ △ , ← → □",
"damage": "215",
"difficulty": "Medium",
"description": "Строка, дробовик снаряд"
},
{
"category": "combo",
"name": "Peace BnB",
"input": "□ △ , ← → R2 , □ △ , ↑ ↓ □",
"damage": "265",
"difficulty": "Hard",
"description": "Amplified Shotgun, строка, Eagly"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ , □ △ , ← → R2 , □ △ , ↑ ↓ □",
"damage": "310",
"difficulty": "Hard",
"description": "Полный BnB Peacemaker"
},
{
"category": "brutality",
"name": "Bird Brain",
"input": "↑ ↓ □ (держи ↑)",
"damage": "-",
"difficulty": "Medium",
"description": "Финальный удар — Eagly. Держи ↑"
},
{
"category": "fatality",
"name": "Diplomacy",
"input": "← ↓ → □",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 1 — средняя дистанция"
},
{
"category": "fatality",
"name": "Human Torpedo",
"input": "↓ → ← △",
"damage": "-",
"difficulty": "Easy",
"description": "Фаталити 2 — средняя дистанция"
}
]
},
"Street Fighter 6": {
"Ryu": [
{
"name": "Solar Plexus",
"input": "→ □ □",
"damage": "150",
"difficulty": "Easy",
"description": "Два Solar Plexus Strike — быстрый пандж",
"category": "combo"
},
{
"name": "Tatsu Ender",
"input": "↓ ○, ↓ ↙ ← △",
"damage": "180",
"difficulty": "Easy",
"description": "cr.MK кансел в Tatsumaki",
"category": "combo"
},
{
"name": "Hadoken BnB",
"input": "↓ ○, ↓ ↘ → □",
"damage": "200",
"difficulty": "Easy",
"description": "cr.MK кансел в Hadoken — базовый маршрут",
"category": "combo"
},
{
"name": "Shoryuken Punish",
"input": "□ □, → ↓ ↘ △",
"damage": "240",
"difficulty": "Medium",
"description": "Строка в Shoryuken — стандартный пандж",
"category": "combo"
},
{
"name": "Hashogeki Launch",
"input": "↓ ○, ↓ ↘ → □ + ○, → ↓ ↘ △",
"damage": "290",
"difficulty": "Medium",
"description": "cr.MK, Hashogeki, Shoryuken финиш",
"category": "combo"
},
{
"name": "Super Art Combo",
"input": "□ □, ↓ ↘ → ↓ ↘ → □",
"damage": "360",
"difficulty": "Hard",
"description": "Строка, кансел в Shinku Hadoken (SA1)",
"category": "combo"
},
{
"category": "super",
"name": "Shinku Hadoken (SA1)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "360",
"difficulty": "Easy",
"description": "Супер арт 1 — мощная Hadoken, кансел из строк"
},
{
"category": "super",
"name": "Shin Shoryuken (SA3)",
"input": "→ ↓ ↘ → ↓ ↘ □",
"damage": "450",
"difficulty": "Hard",
"description": "Супер арт 3 — мощный Shoryuken, пандж финиш"
}
],
"Ken": [
{
"name": "Dragonlash",
"input": "↓ ↙ ← △",
"damage": "140",
"difficulty": "Easy",
"description": "Dragonlash Kick — безопасный зоннинг",
"category": "combo"
},
{
"name": "Hadoken Close",
"input": "↓ ○, ↓ ↘ → □",
"damage": "185",
"difficulty": "Easy",
"description": "cr.MK кансел в Hadoken",
"category": "combo"
},
{
"name": "Shoryuken Rush",
"input": "○ □, → ↓ ↘ △",
"damage": "230",
"difficulty": "Medium",
"description": "Строка, Shoryuken финиш",
"category": "combo"
},
{
"name": "Jinrai Follow",
"input": "↓ ↘ → △, △ △",
"damage": "260",
"difficulty": "Medium",
"description": "Jinrai Kick с двойным продолжением",
"category": "combo"
},
{
"name": "Drive Rush BnB",
"input": "↓ ○, ↓ ↘ → □, → ↓ ↘ △",
"damage": "300",
"difficulty": "Hard",
"description": "Drive Rush, cr.MK, Hadoken, Shoryuken",
"category": "combo"
},
{
"name": "Full Corner",
"input": "□ □, ↓ ↘ → ↓ ↘ → △",
"damage": "360",
"difficulty": "Hard",
"description": "Угловой маршрут в Shinryuken (SA3)",
"category": "combo"
},
{
"category": "super",
"name": "Shinryuken (SA3)",
"input": "↓ ↘ → ↓ ↘ → △",
"damage": "450",
"difficulty": "Hard",
"description": "Супер арт 3 — вращающийся Shoryuken"
}
],
"Chun-Li": [
{
"name": "Lightning Legs",
"input": "△ △ △ △ △",
"damage": "120",
"difficulty": "Easy",
"description": "Hyakuretsukyaku — серия быстрых ударов",
"category": "combo"
},
{
"name": "Kikoken Zone",
"input": "← ↙ ↓ ↘ → □",
"damage": "160",
"difficulty": "Easy",
"description": "Kikoken — базовый зоннинг снарядом",
"category": "combo"
},
{
"name": "Spinning Bird",
"input": "↓ (держи) ↑ △",
"damage": "200",
"difficulty": "Medium",
"description": "Spinning Bird Kick — стартер атаки",
"category": "combo"
},
{
"name": "Hazanshu Launch",
"input": "↓ ↙ ← △, □ □",
"damage": "240",
"difficulty": "Medium",
"description": "Hazanshu, подхват, строка",
"category": "combo"
},
{
"name": "Legs Cancel",
"input": "↓ ○, △ △ △ △ △, → ↓ ↘ □",
"damage": "285",
"difficulty": "Hard",
"description": "cr.MK кансел в Lightning Legs, Shoryuken",
"category": "combo"
},
{
"name": "Full BnB",
"input": "□, ↓ (держи) ↑ △, △ △ △ △ △, ↓ ↘ → ↓ ↘ → □",
"damage": "350",
"difficulty": "Hard",
"description": "SBK, Legs, Kikosho (SA1) финиш",
"category": "combo"
},
{
"category": "super",
"name": "Kikosho (SA1)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "380",
"difficulty": "Easy",
"description": "Супер арт 1 — энергетический шар вблизи"
}
],
"Cammy": [
{
"name": "Spiral Arrow",
"input": "↓ ↘ → △",
"damage": "130",
"difficulty": "Easy",
"description": "Spiral Arrow — основной пандж инструмент",
"category": "combo"
},
{
"name": "Cannon Spike",
"input": "→ ↓ ↘ △",
"damage": "170",
"difficulty": "Easy",
"description": "Cannon Spike — анти-эйр / пробив",
"category": "combo"
},
{
"name": "Arrow BnB",
"input": "↓ ○, ↓ ↘ → △",
"damage": "210",
"difficulty": "Medium",
"description": "cr.MK кансел в Spiral Arrow",
"category": "combo"
},
{
"name": "Quick Combo",
"input": "○ □, ↓ ↘ → △",
"damage": "245",
"difficulty": "Medium",
"description": "Строка в Spiral Arrow финиш",
"category": "combo"
},
{
"name": "Spike Ender",
"input": "↓ ○, ↓ ↘ → △, → ↓ ↘ △",
"damage": "290",
"difficulty": "Hard",
"description": "cr.MK, Spiral Arrow, Cannon Spike",
"category": "combo"
},
{
"name": "Full BnB",
"input": "□ ○, ↓ ↘ → △, → ↓ ↘ → ↓ ↘ → □",
"damage": "355",
"difficulty": "Hard",
"description": "Строка, Arrow, Delta Red Assault (SA2)",
"category": "combo"
},
{
"category": "super",
"name": "Delta Red Assault (SA2)",
"input": "↓ ↙ ← ↓ ↙ ← □",
"damage": "380",
"difficulty": "Medium",
"description": "Супер арт 2 — серия ударов Spiral Arrow"
}
],
"Zangief": [
{
"name": "Lariat",
"input": "□ + △",
"damage": "140",
"difficulty": "Easy",
"description": "Spinning Lariat — вращение кулаками",
"category": "combo"
},
{
"name": "Screw Pile",
"input": "↙ ↓ ↘ → ↗ ↑ ↖ ← □",
"damage": "180",
"difficulty": "Easy",
"description": "SPD — базовый захват командой",
"category": "combo"
},
{
"name": "Headbutt Setup",
"input": "↓ ○, ↑ □",
"damage": "210",
"difficulty": "Medium",
"description": "cr.MK в Headbutt — антизоннинг",
"category": "combo"
},
{
"name": "Lariat Combo",
"input": "□ □, □ + △",
"damage": "250",
"difficulty": "Medium",
"description": "Строка в Lariat финиш",
"category": "combo"
},
{
"name": "SPD Mixup",
"input": "□ □, ↙ ↓ ↘ → ↗ ↑ ↖ ← □",
"damage": "300",
"difficulty": "Hard",
"description": "Строка, миксап в SPD",
"category": "combo"
},
{
"name": "Full BnB",
"input": "↑ □, □ □, ↙ ↓ ↘ → ↗ ↑ ↖ ← △",
"damage": "360",
"difficulty": "Hard",
"description": "Headbutt, строка, Giant SPD финиш",
"category": "combo"
},
{
"category": "super",
"name": "Bolshoi Storm Buster (SA2)",
"input": "↙ ↓ ↘ → ↙ ↓ ↘ → □",
"damage": "420",
"difficulty": "Hard",
"description": "Супер арт 2 — гигантский SPD захват"
}
],
"Guile": [
{
"name": "Sonic Boom",
"input": "← (держи) → □",
"damage": "120",
"difficulty": "Easy",
"description": "Sonic Boom — базовый снаряд",
"category": "combo"
},
{
"name": "Flash Kick",
"input": "↓ (держи) ↑ △",
"damage": "160",
"difficulty": "Easy",
"description": "Flash Kick — анти-эйр / пробив",
"category": "combo"
},
{
"name": "Boom BnB",
"input": "↓ ○, ← (держи) → □",
"damage": "200",
"difficulty": "Medium",
"description": "cr.MK кансел в Sonic Boom",
"category": "combo"
},
{
"name": "Flash Punish",
"input": "□ □, ↓ (держи) ↑ △",
"damage": "240",
"difficulty": "Medium",
"description": "Строка в Flash Kick финиш",
"category": "combo"
},
{
"name": "Boom Corner",
"input": "← □, ↓ ○, ← → □, ↓ ↑ △",
"damage": "285",
"difficulty": "Hard",
"description": "Sonic Boom, cr.MK, повторный Boom, Flash Kick",
"category": "combo"
},
{
"name": "Full BnB",
"input": "□ □, ← → □, ↓ ↑ △, ← → ← → □",
"damage": "355",
"difficulty": "Hard",
"description": "Строка, Boom, Flash Kick, Solid Puncher (SA1)",
"category": "combo"
},
{
"category": "super",
"name": "Solid Puncher (SA1)",
"input": "← → ← → □",
"damage": "380",
"difficulty": "Medium",
"description": "Супер арт 1 — серия Sonic Boom"
}
],
"Luke": [
{
"name": "Flash Knuckle",
"input": "↓ ↘ → □",
"damage": "130",
"difficulty": "Easy",
"description": "Flash Knuckle — базовый пандж инструмент",
"category": "combo"
},
{
"name": "Sand Blaster",
"input": "↓ ↘ → △",
"damage": "150",
"difficulty": "Easy",
"description": "Sand Blaster — снаряд ближнего боя",
"category": "combo"
},
{
"name": "Knuckle BnB",
"input": "↓ ○, ↓ ↘ → □",
"damage": "195",
"difficulty": "Medium",
"description": "cr.MK кансел в Flash Knuckle",
"category": "combo"
},
{
"name": "Aerial Launcher",
"input": "□ □, ↑ ↓ ↘ → □",
"damage": "245",
"difficulty": "Medium",
"description": "Строка, Air Knuckle лаунч",
"category": "combo"
},
{
"name": "Drive Counter",
"input": "↓ ○, ↓ ↘ → △, ↓ ↘ → □",
"damage": "290",
"difficulty": "Hard",
"description": "cr.MK, Sand Blaster, Flash Knuckle финиш",
"category": "combo"
},
{
"name": "Full BnB",
"input": "□ □, ↓ ↘ → □, ↓ ↘ → ↓ ↘ → □",
"damage": "360",
"difficulty": "Hard",
"description": "Строка, Knuckle, Final Strike (SA3)",
"category": "combo"
},
{
"category": "super",
"name": "Final Strike (SA3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "450",
"difficulty": "Hard",
"description": "Супер арт 3 — мощный Flash Knuckle финиш"
}
],
"Juri": [
{
"name": "Fuhajin Store",
"input": "↓ ↘ → △",
"damage": "120",
"difficulty": "Easy",
"description": "Fuhajin — зарядить/выпустить снаряд",
"category": "combo"
},
{
"name": "Senpusha",
"input": "↓ ↙ ← △",
"damage": "160",
"difficulty": "Easy",
"description": "Senpusha — вращающийся удар ногой",
"category": "combo"
},
{
"name": "Divekick BnB",
"input": "↑ ↘ △, ↓ ○, ↓ ↙ ← △",
"damage": "210",
"difficulty": "Medium",
"description": "Dive Kick, cr.MK, Senpusha",
"category": "combo"
},
{
"name": "Fuha Combo",
"input": "□ ○, ↓ ↘ → △ (release)",
"damage": "250",
"difficulty": "Medium",
"description": "Строка, выброс Fuhajin",
"category": "combo"
},
{
"name": "Legs Rush",
"input": "↓ ○, ↓ ↙ ← △, ↑ ↘ △, ↓ ↙ ← △",
"damage": "295",
"difficulty": "Hard",
"description": "cr.MK, Senpusha, Divekick, Senpusha финиш",
"category": "combo"
},
{
"name": "Full BnB",
"input": "□ ○, ↓ ↘ → △, ↓ ↙ ← ↓ ↙ ← △",
"damage": "360",
"difficulty": "Hard",
"description": "Строка, Fuha выброс, Sakura Surging Fist (SA2)",
"category": "combo"
},
{
"category": "super",
"name": "Feng Shui Engine (SA2)",
"input": "↓ ↘ → ↓ ↘ → △",
"damage": "400",
"difficulty": "Hard",
"description": "Супер арт 2 — усиливает все удары ногой"
}
],
"Kimberly": [
{
"category": "combo",
"name": "Sprint Slasher",
"input": "↓ ○ , ↓ ↘ → △",
"damage": "190",
"difficulty": "Easy",
"description": "cr.MK, Vagabond Edge (QCF+K)"
},
{
"category": "combo",
"name": "Nishikyu BnB",
"input": "□ ○ , ↓ ↘ → □",
"damage": "220",
"difficulty": "Medium",
"description": "строка, Nishikyu снаряд"
},
{
"category": "combo",
"name": "Run Combo",
"input": "↓ ○ , → → △ , □",
"damage": "255",
"difficulty": "Medium",
"description": "cr.MK, Run, строка"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ ○ , ↓ ↘ → △ , → ↓ ↘ □",
"damage": "295",
"difficulty": "Hard",
"description": "Строка, Vagabond Edge, Shoryuken"
},
{
"category": "super",
"name": "Ultra Kimberly (SA2)",
"input": "↓ ↙ ← ↓ ↙ ← △",
"damage": "390",
"difficulty": "Hard",
"description": "SA2 — серия спринт атак"
}
],
"Dee Jay": [
{
"category": "combo",
"name": "Machine Gun Jab",
"input": "□ □ □ □ □",
"damage": "150",
"difficulty": "Easy",
"description": "Джеб серия — базовый прессинг"
},
{
"category": "combo",
"name": "Dreadnought BnB",
"input": "↓ ○ , ← (держи) → □",
"damage": "205",
"difficulty": "Medium",
"description": "cr.MK, Air Slasher снаряд"
},
{
"category": "combo",
"name": "Jackknife BnB",
"input": "□ ○ , ↓ (держи) ↑ △",
"damage": "245",
"difficulty": "Medium",
"description": "Строка, Jackknife Maximum"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ ○ , ← → □ , ↓ ↑ △",
"damage": "290",
"difficulty": "Hard",
"description": "Строка, Air Slasher, Jackknife"
},
{
"category": "super",
"name": "EX Carnival (SA3)",
"input": "← ↙ ↓ ↘ → ← ↙ ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "SA3 — Rythm Rumble"
}
],
"Manon": [
{
"category": "combo",
"name": "Medal Chain",
"input": "□ △ , ↓ ↘ → □",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Rond-point снаряд — копит медали"
},
{
"category": "combo",
"name": "Dégagé BnB",
"input": "↓ ○ , ↓ ↙ ← △",
"damage": "215",
"difficulty": "Medium",
"description": "cr.MK, Dégagé удар ногой"
},
{
"category": "combo",
"name": "Jete Combo",
"input": "□ △ , ↓ ↘ → □ , → ↓ ↘ △",
"damage": "260",
"difficulty": "Hard",
"description": "Строка, Rond-point, Jete удар"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ○ , ↓ ↙ ← △ , ↓ ↘ → ↓ ↘ → □",
"damage": "300",
"difficulty": "Hard",
"description": "SA1 — Grand Fouetté"
},
{
"category": "super",
"name": "Grand Fouetté (SA1)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "SA1 — мощное вращение с медалями"
}
],
"Marisa": [
{
"category": "combo",
"name": "Gladius Strike",
"input": "□ △ , ↓ ↘ → □",
"damage": "200",
"difficulty": "Easy",
"description": "5LP, 5HP, Gladius (236LP) — рывок"
},
{
"category": "combo",
"name": "Scutum Punish",
"input": "□ △ , ← □",
"damage": "225",
"difficulty": "Medium",
"description": "Строка, Scutum (B+LP) — щит"
},
{
"category": "combo",
"name": "Phalanx BnB",
"input": "□ △ , ↓ ↘ → □ , → ↓ ↘ △",
"damage": "275",
"difficulty": "Hard",
"description": "Gladius, Dimachaerus финиш"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ○ , □ △ , ↓ ↘ → □ , → ↓ ↘ △",
"damage": "315",
"difficulty": "Hard",
"description": "cr.MK, строка, Gladius, DP"
},
{
"category": "super",
"name": "Goddess of the Hunt (SA2)",
"input": "↓ ↙ ← ↓ ↙ ← □",
"damage": "410",
"difficulty": "Hard",
"description": "SA2 — мощный заряженный удар"
}
],
"JP": [
{
"category": "combo",
"name": "Thorn Trap",
"input": "↓ ↘ → □",
"damage": "150",
"difficulty": "Easy",
"description": "Предмет ловушка — зоннинг"
},
{
"category": "combo",
"name": "Amnesia BnB",
"input": "□ △ , ↓ ↘ → ○",
"damage": "210",
"difficulty": "Medium",
"description": "Строка, Amnesia удар тростью"
},
{
"category": "combo",
"name": "Portal Combo",
"input": "↓ ↘ → □ , □ △ , ↓ ↘ → ○",
"damage": "255",
"difficulty": "Hard",
"description": "Ловушка, строка, Amnesia"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ↓ ↘ → △ , ↓ ↘ → ↓ ↘ → □",
"damage": "300",
"difficulty": "Hard",
"description": "Строка, Departure, Survive (SA1)"
},
{
"category": "super",
"name": "Survive (SA1)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "390",
"difficulty": "Hard",
"description": "SA1 — телепорт-удар через весь экран"
}
],
"Blanka": [
{
"category": "combo",
"name": "Electric Slide",
"input": "□ + □ (держи)",
"damage": "140",
"difficulty": "Easy",
"description": "Electric Thunder — базовый прессинг"
},
{
"category": "combo",
"name": "Rolling BnB",
"input": "↓ ○ , ← (держи) → □",
"damage": "195",
"difficulty": "Medium",
"description": "cr.MK, Rolling Attack"
},
{
"category": "combo",
"name": "Vertical Roll",
"input": "□ △ , ↓ (держи) ↑ △",
"damage": "230",
"difficulty": "Medium",
"description": "Строка, Vertical Rolling Attack"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ○ , ← → □ , ↓ ↑ △ , ↓ ↘ → ↓ ↘ → □",
"damage": "290",
"difficulty": "Hard",
"description": "Rolling, Vertical, Ground Shave (SA2)"
},
{
"category": "super",
"name": "Ground Shave Rolling (SA2)",
"input": "↓ ↙ ← ↓ ↙ ← □",
"damage": "390",
"difficulty": "Hard",
"description": "SA2 — массивный роллинг"
}
],
"Dhalsim": [
{
"category": "combo",
"name": "Yoga Flame",
"input": "← ↙ ↓ ↘ → □",
"damage": "140",
"difficulty": "Easy",
"description": "Yoga Flame — ближний огонь"
},
{
"category": "combo",
"name": "Yoga Fire BnB",
"input": "↓ ↘ → □ , □ △",
"damage": "185",
"difficulty": "Medium",
"description": "Yoga Fire снаряд, строка"
},
{
"category": "combo",
"name": "Teleport Mix",
"input": "↓ ↘ → □ , ↙ ↓ ↘ → □",
"damage": "220",
"difficulty": "Medium",
"description": "Yoga Fire, Yoga Teleport подход"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ○ , ← ↙ ↓ ↘ → □ , □ △ , ↓ ↘ → ↓ ↘ → □",
"damage": "280",
"difficulty": "Hard",
"description": "cr.MK, Yoga Flame, строка, SA1"
},
{
"category": "super",
"name": "Yoga Catastrophe (SA1)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "390",
"difficulty": "Hard",
"description": "SA1 — огромный огненный шар"
}
],
"Rashid": [
{
"category": "combo",
"name": "Whirlwind BnB",
"input": "↓ ○ , ↓ ↘ → △",
"damage": "190",
"difficulty": "Easy",
"description": "cr.MK, Spinning Mixer (QCF+K)"
},
{
"category": "combo",
"name": "Eagle Spike",
"input": "↑ ↘ △ , ↓ ○ , ↓ ↘ → △",
"damage": "235",
"difficulty": "Medium",
"description": "Dive Kick подтверждение"
},
{
"category": "combo",
"name": "Rolling Combo",
"input": "□ ○ , ↓ ↘ → △ , ↓ ↘ → □",
"damage": "270",
"difficulty": "Hard",
"description": "Строка, Mixer, снаряд финиш"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↑ ↘ △ , □ ○ , ↓ ↘ → △ , ↓ ↘ → ↓ ↘ → △",
"damage": "310",
"difficulty": "Hard",
"description": "Dive Kick BnB в Supreme Ace (SA2)"
},
{
"category": "super",
"name": "Supreme Ace (SA2)",
"input": "↓ ↙ ← ↓ ↙ ← △",
"damage": "400",
"difficulty": "Hard",
"description": "SA2 — вихревой маршрут атаки"
}
],
"Ed": [
{
"category": "combo",
"name": "Psycho Flicker",
"input": "↓ ↘ → □",
"damage": "145",
"difficulty": "Easy",
"description": "Psycho Flicker — быстрый снаряд"
},
{
"category": "combo",
"name": "Psycho BnB",
"input": "□ △ , ↓ ↘ → □",
"damage": "200",
"difficulty": "Medium",
"description": "Строка, Psycho Flicker финиш"
},
{
"category": "combo",
"name": "Bolt Combo",
"input": "□ △ , ↓ ↘ → △ , ↓ ↘ → □",
"damage": "250",
"difficulty": "Hard",
"description": "Строка, Psycho Bolt, Flicker"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ○ , □ △ , ↓ ↘ → △ , ↓ ↘ → ↓ ↘ → □",
"damage": "295",
"difficulty": "Hard",
"description": "cr.MK, строка, SA3 финиш"
},
{
"category": "super",
"name": "Psycho Barrage (SA3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "410",
"difficulty": "Hard",
"description": "SA3 — серия Psycho Power ударов"
}
],
"Akuma": [
{
"category": "combo",
"name": "Hadoken BnB",
"input": "↓ ○ , ↓ ↘ → □",
"damage": "195",
"difficulty": "Easy",
"description": "cr.MK, Gohadoken — стандартный пандж"
},
{
"category": "combo",
"name": "Shoryuken Punish",
"input": "□ ○ , → ↓ ↘ □",
"damage": "240",
"difficulty": "Medium",
"description": "Строка, Goshoryuken финиш"
},
{
"category": "combo",
"name": "Tatsu Combo",
"input": "↓ ○ , ↓ ↙ ← △ , → ↓ ↘ □",
"damage": "280",
"difficulty": "Hard",
"description": "cr.MK, Tatsumaki, Shoryuken"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ ○ , ↓ ↘ → □ , → ↓ ↘ □ , ↓ ↘ → ↓ ↘ → □",
"damage": "330",
"difficulty": "Hard",
"description": "Строка, Goha, Shoryuken, Shun Goku Satsu"
},
{
"category": "super",
"name": "Shun Goku Satsu (SA3)",
"input": "← → ← → □",
"damage": "500",
"difficulty": "Hard",
"description": "SA3 — Raging Demon. Непробиваемый"
}
],
"Jamie": [
{
"category": "combo",
"name": "Swagger Step",
"input": "→ △ ~ ↓ ↘ → △",
"damage": "185",
"difficulty": "Easy",
"description": "f+HK, Freeflow Kick — рывок атака"
},
{
"category": "combo",
"name": "Drunk BnB",
"input": "↓ ○ , ↓ ↘ → △",
"damage": "210",
"difficulty": "Medium",
"description": "cr.MK, Freeflow Kick кансел"
},
{
"category": "combo",
"name": "Level Up Combo",
"input": "□ ○ , ↓ ↘ → □ , ↓ ↘ → △",
"damage": "255",
"difficulty": "Hard",
"description": "Строка, снаряд, Freeflow Kick"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ○ , ↓ ↘ → □ , ↓ ↘ → △ , ↓ ↘ → ↓ ↘ → △",
"damage": "300",
"difficulty": "Hard",
"description": "cr.MK в Super Art"
},
{
"category": "super",
"name": "Gale Force (SA2)",
"input": "↓ ↙ ← ↓ ↙ ← △",
"damage": "395",
"difficulty": "Hard",
"description": "SA2 — вихревая серия ударов"
}
],
"Lily": [
{
"category": "combo",
"name": "Condor Dive",
"input": "↑ ↘ △",
"damage": "140",
"difficulty": "Easy",
"description": "Condor Dive — прыжок атака"
},
{
"category": "combo",
"name": "Wind BnB",
"input": "↓ ○ , ↓ ↘ → △",
"damage": "195",
"difficulty": "Medium",
"description": "cr.MK, Condor Spire (QCF+K)"
},
{
"category": "combo",
"name": "Tomahawk Buster",
"input": "□ ○ , → ↓ ↘ □",
"damage": "240",
"difficulty": "Medium",
"description": "Строка, Tomahawk Buster DP"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ○ , ↓ ↘ → △ , → ↓ ↘ □ , ↓ ↘ → ↓ ↘ → △",
"damage": "295",
"difficulty": "Hard",
"description": "cr.MK, Spire, Buster, SA3"
},
{
"category": "super",
"name": "Thunderbird (SA3)",
"input": "↓ ↘ → ↓ ↘ → △",
"damage": "400",
"difficulty": "Hard",
"description": "SA3 — стремительный дух птицы"
}
],
"Honda": [
{
"category": "combo",
"name": "Hundred Hands",
"input": "□ □ □ □ □",
"damage": "150",
"difficulty": "Easy",
"description": "Hyakuretsu Harite — серия ладоней"
},
{
"category": "combo",
"name": "Headbutt BnB",
"input": "↓ ○ , ↑ □",
"damage": "200",
"difficulty": "Medium",
"description": "cr.MK, Sumo Headbutt"
},
{
"category": "combo",
"name": "Super BnB",
"input": "□ □ , ↑ □ , ↓ ↑ □",
"damage": "245",
"difficulty": "Hard",
"description": "Строка, Headbutt, Onimusou финиш"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ○ , ↑ □ , ↓ ↑ ↓ ↑ □",
"damage": "295",
"difficulty": "Hard",
"description": "cr.MK, Headbutt, Super Headbutt (SA1)"
},
{
"category": "super",
"name": "Onimusou (SA1)",
"input": "↓ ↑ ↓ ↑ □",
"damage": "390",
"difficulty": "Hard",
"description": "SA1 — серия сокрушительных хедбатов"
}
],
"AKI": [
{
"category": "combo",
"name": "Scythe Slash",
"input": "↓ ↘ → □",
"damage": "145",
"difficulty": "Easy",
"description": "Scatter (236P) — ядовитый снаряд"
},
{
"category": "combo",
"name": "Flit BnB",
"input": "↓ ○ , ↓ ↘ → □",
"damage": "200",
"difficulty": "Medium",
"description": "cr.MK, Scatter снаряд"
},
{
"category": "combo",
"name": "Poison Dance",
"input": "□ ○ , ↓ ↘ → △ , ↓ ↘ → □",
"damage": "250",
"difficulty": "Hard",
"description": "Строка, Assault, Scatter"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ○ , ↓ ↘ → △ , → ↓ ↘ □ , ↓ ↘ → ↓ ↘ → □",
"damage": "295",
"difficulty": "Hard",
"description": "cr.MK в SA3 финиш"
},
{
"category": "super",
"name": "Cruel Fate (SA3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "410",
"difficulty": "Hard",
"description": "SA3 — смертоносная ядовитая атака"
}
],
"M. Bison": [
{
"category": "combo",
"name": "Psycho Crusher",
"input": "← (держи) → □",
"damage": "155",
"difficulty": "Easy",
"description": "Psycho Crusher — классика"
},
{
"category": "combo",
"name": "Scissor Kick BnB",
"input": "↓ ○ , ← → △",
"damage": "205",
"difficulty": "Medium",
"description": "cr.MK, Double Knee Press"
},
{
"category": "combo",
"name": "Head Press",
"input": "↑ , ↓ □",
"damage": "225",
"difficulty": "Medium",
"description": "Head Stomp — прыжок-топтание"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ○ , ← → △ , ← (держи) → □ , ↓ ↘ → ↓ ↘ → □",
"damage": "300",
"difficulty": "Hard",
"description": "cr.MK, Scissors, Crusher, SA финиш"
},
{
"category": "super",
"name": "Nightmare Booster (SA2)",
"input": "↓ ↙ ← ↓ ↙ ← □",
"damage": "400",
"difficulty": "Hard",
"description": "SA2 — телепорт-удар мощью Psycho Power"
}
],
"Terry (SF6)": [
{
"category": "combo",
"name": "Burn Knuckle",
"input": "↓ ↙ ← □",
"damage": "140",
"difficulty": "Easy",
"description": "Burn Knuckle — рывок кулаком"
},
{
"category": "combo",
"name": "Power Wave BnB",
"input": "↓ ↘ → □",
"damage": "160",
"difficulty": "Easy",
"description": "Power Wave — снаряд по земле"
},
{
"category": "combo",
"name": "Crack Shoot BnB",
"input": "□ ○ , ↓ ↙ ← ✕",
"damage": "215",
"difficulty": "Medium",
"description": "Строка, Crack Shoot (214HK)"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ○ , ↓ ↙ ← □ , → ↓ ↘ ✕ , ↓ ↙ ← ↓ ↙ ← □",
"damage": "295",
"difficulty": "Hard",
"description": "cr.MK, Burn Knuckle, Power Dunk, SA2"
},
{
"category": "super",
"name": "Rising Tackle (SA2)",
"input": "↓ ↑ ↓ ↑ □",
"damage": "400",
"difficulty": "Hard",
"description": "SA2 — мощный Rising Tackle финиш"
}
],
"Mai (SF6)": [
{
"category": "combo",
"name": "Ryuuenbu",
"input": "↓ ↘ → □",
"damage": "140",
"difficulty": "Easy",
"description": "Ryuuenbu — рывок с огнём"
},
{
"category": "combo",
"name": "Hana Arashi",
"input": "↓ ↙ ← △",
"damage": "155",
"difficulty": "Easy",
"description": "Hana Arashi — рывок удар ногой"
},
{
"category": "combo",
"name": "Fan BnB",
"input": "□ ○ , ↓ ↘ → □ , ↓ ↙ ← △",
"damage": "215",
"difficulty": "Medium",
"description": "Строка, Ryuuenbu, Hana Arashi"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ○ , ↓ ↘ → □ , ↓ ↙ ← △ , ↓ ↘ → ↓ ↘ → □",
"damage": "295",
"difficulty": "Hard",
"description": "cr.MK в SA финиш"
},
{
"category": "super",
"name": "Kagerou no Mai (SA3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "410",
"difficulty": "Hard",
"description": "SA3 — танцующий огненный финиш"
}
],
"Elena": [
{
"category": "combo",
"name": "Mallet Smash",
"input": "→ △",
"damage": "155",
"difficulty": "Easy",
"description": "f+HP — мощный удар сверху"
},
{
"category": "combo",
"name": "Rhino Horn",
"input": "→ ✕",
"damage": "160",
"difficulty": "Easy",
"description": "f+HK — удар рогом буйвола"
},
{
"category": "combo",
"name": "Scratch Wheel BnB",
"input": "↓ ○ , → ↓ ↘ △",
"damage": "215",
"difficulty": "Medium",
"description": "cr.MK, Scratch Wheel (DP+K)"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ ○ , ↓ ↘ → △ , → ↓ ↘ △ , ↓ ↘ → ↓ ↘ → △",
"damage": "295",
"difficulty": "Hard",
"description": "Строка, Mallet/Rhino, Scratch Wheel, SA3"
},
{
"category": "super",
"name": "Healing (SA1)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "0",
"difficulty": "Hard",
"description": "SA1 — уникальное лечение HP"
}
]
},
"Tekken 8": {
"Jin Kazama": [
{
"name": "Twin Jabs",
"input": "□ □",
"damage": "120",
"difficulty": "Easy",
"description": "1,2 — базовая двухударная строка",
"category": "combo"
},
{
"name": "Laser Scraper",
"input": "→ → □",
"damage": "155",
"difficulty": "Easy",
"description": "ff+2 — рывок апперкот",
"category": "combo"
},
{
"name": "WGF Launch",
"input": "→ N ↓ ↘ □",
"damage": "200",
"difficulty": "Medium",
"description": "Wind God Fist — основной лаунчер",
"category": "combo"
},
{
"name": "F2 String",
"input": "→ □ □",
"damage": "230",
"difficulty": "Medium",
"description": "f+2,1 — мощная двухударная строка",
"category": "combo"
},
{
"name": "Combo Route",
"input": "→ N ↓ ↘ □, □ □, → → □",
"damage": "280",
"difficulty": "Hard",
"description": "WGF лаунч, джеб строка, Laser Scraper финиш",
"category": "combo"
},
{
"name": "EWGF Route",
"input": "→ N ↓ ↘ □ (perfect), ↓ △, □ □, → N ↓ ↘ □",
"damage": "340",
"difficulty": "Hard",
"description": "Идеальный EWGF, d+3, строка, WGF финиш",
"category": "combo"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — супер атака при низком HP, имеет броню"
}
],
"Kazuya": [
{
"name": "Gut Punch",
"input": "□ □",
"damage": "120",
"difficulty": "Easy",
"description": "1,2 — базовая строка",
"category": "combo"
},
{
"name": "Demon's Paw",
"input": "← □",
"damage": "150",
"difficulty": "Easy",
"description": "b+2 — боковой удар рукой",
"category": "combo"
},
{
"name": "WGF Launch",
"input": "→ N ↓ ↘ □",
"damage": "195",
"difficulty": "Medium",
"description": "Wind God Fist — основной лаунчер",
"category": "combo"
},
{
"name": "Twin Pistons",
"input": "→ N ↓ ↘ □ □",
"damage": "230",
"difficulty": "Medium",
"description": "Twin Pistons после WGF",
"category": "combo"
},
{
"name": "EWGF Route",
"input": "→ N ↓ ↘ □ (perfect), □ □, → N ↓ ↘ □",
"damage": "285",
"difficulty": "Hard",
"description": "EWGF, строка, WGF финиш",
"category": "combo"
},
{
"name": "Full BnB",
"input": "→ N ↓ ↘ □ (perfect), □ □, → N ↓ ↘ □ (perfect), □ □",
"damage": "345",
"difficulty": "Hard",
"description": "Двойной EWGF маршрут — максимальный урон",
"category": "combo"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — Devil трансформация, броня"
}
],
"Paul Phoenix": [
{
"name": "Shredder",
"input": "→ □ □",
"damage": "130",
"difficulty": "Easy",
"description": "f+1,2 — базовая рашдаун строка",
"category": "combo"
},
{
"name": "Death Fist",
"input": "↓ ↙ ← □",
"damage": "170",
"difficulty": "Easy",
"description": "qcb+2 — мощный удар одним кулаком",
"category": "combo"
},
{
"name": "Hammer Launch",
"input": "↓ □",
"damage": "210",
"difficulty": "Medium",
"description": "d+1 — нижний удар в лаунчер",
"category": "combo"
},
{
"name": "Shredder Combo",
"input": "→ □ □, ↓ ↙ ← □",
"damage": "255",
"difficulty": "Medium",
"description": "Shredder строка в Death Fist финиш",
"category": "combo"
},
{
"name": "Barge Route",
"input": "→ → □, □ □, ↓ ↙ ← □",
"damage": "295",
"difficulty": "Hard",
"description": "ff+1 рывок, строка, Death Fist",
"category": "combo"
},
{
"name": "Full BnB",
"input": "□, ↓ □, □ □, ↓ ↙ ← □",
"damage": "350",
"difficulty": "Hard",
"description": "Анти-эйр d+1, строка, Death Fist",
"category": "combo"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — мощный удар кулаком с бронёй"
}
],
"Nina Williams": [
{
"name": "Slap Combo",
"input": "□ □ □",
"damage": "115",
"difficulty": "Easy",
"description": "1,2,1 — базовая быстрая строка",
"category": "combo"
},
{
"name": "Blonde Bomb",
"input": "→ □",
"damage": "150",
"difficulty": "Easy",
"description": "f+2 — боковой удар с пушбэком",
"category": "combo"
},
{
"name": "Knee Launch",
"input": "↓ → △",
"damage": "200",
"difficulty": "Medium",
"description": "df+3 — удар коленом в лаунчер",
"category": "combo"
},
{
"name": "Grasp Setup",
"input": "□ □, ← + □ ○",
"damage": "240",
"difficulty": "Medium",
"description": "Строка в командный захват",
"category": "combo"
},
{
"name": "Nina Route",
"input": "↓ → △, □ □ □, → □",
"damage": "280",
"difficulty": "Hard",
"description": "Knee лаунч, строка, Blonde Bomb",
"category": "combo"
},
{
"name": "Full BnB",
"input": "→ □, ↓ → △, □ □ □, ← + □ ○",
"damage": "335",
"difficulty": "Hard",
"description": "f+2, Knee лаунч, строка, захват финиш",
"category": "combo"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — серия быстрых ударов с бронёй"
}
],
"King": [
{
"name": "Jab String",
"input": "□ □ □",
"damage": "120",
"difficulty": "Easy",
"description": "1,2,1 — быстрая основная строка",
"category": "combo"
},
{
"name": "Jaguar Step",
"input": "→ → △",
"damage": "155",
"difficulty": "Easy",
"description": "ff+3 — рывок удар ногой",
"category": "combo"
},
{
"name": "Giant Swing",
"input": "↙ ↓ ↘ → ↗ ↑ □",
"damage": "200",
"difficulty": "Medium",
"description": "Giant Swing — командный захват",
"category": "combo"
},
{
"name": "Power Launch",
"input": "↓ ↘ → □",
"damage": "235",
"difficulty": "Medium",
"description": "df+2 — апперкот лаунчер",
"category": "combo"
},
{
"name": "Combo Throw",
"input": "↓ ↘ → □, □ □, ↙ ↓ ↘ → ↗ ↑ □",
"damage": "285",
"difficulty": "Hard",
"description": "Лаунч, строка, Giant Swing финиш",
"category": "combo"
},
{
"name": "Full BnB",
"input": "□ □ □, ↓ ↘ → □, □ □, ↙ ↓ ↘ → ↗ ↑ □",
"damage": "340",
"difficulty": "Hard",
"description": "Строка, лаунч, продолжение, Giant Swing",
"category": "combo"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — захват с бронёй"
}
],
"Hwoarang": [
{
"name": "Flamingo Kick",
"input": "△ △",
"damage": "110",
"difficulty": "Easy",
"description": "3,3 — базовая пара ударов ногой",
"category": "combo"
},
{
"name": "Hunting Hawk",
"input": "→ △",
"damage": "150",
"difficulty": "Easy",
"description": "f+3 — удар с переходом в Flamingo",
"category": "combo"
},
{
"name": "Sky Rocket",
"input": "↑ △",
"damage": "195",
"difficulty": "Medium",
"description": "u+3 — прыжок лаунчер",
"category": "combo"
},
{
"name": "Backlash",
"input": "← △ △",
"damage": "230",
"difficulty": "Medium",
"description": "b+3,3 — двойной удар назад",
"category": "combo"
},
{
"name": "Rush Route",
"input": "→ △, △ △, ↑ △",
"damage": "275",
"difficulty": "Hard",
"description": "Hunting Hawk, серия, Sky Rocket",
"category": "combo"
},
{
"name": "Full BnB",
"input": "↑ △, △ △, → △, △ △, ↑ △",
"damage": "335",
"difficulty": "Hard",
"description": "Лаунч, серии Flamingo, Sky Rocket финиш",
"category": "combo"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — серия ударов ногой с бронёй"
}
],
"Devil Jin": [
{
"name": "Laser Spam",
"input": "← ← □",
"damage": "130",
"difficulty": "Easy",
"description": "bb+1 — лазерный выстрел",
"category": "combo"
},
{
"name": "Hunting Fang",
"input": "□ □",
"damage": "150",
"difficulty": "Easy",
"description": "1,2 — базовая строка",
"category": "combo"
},
{
"name": "EWGF",
"input": "→ N ↓ ↘ □ (perfect timing)",
"damage": "200",
"difficulty": "Medium",
"description": "Electric Wind God Fist — лаунчер",
"category": "combo"
},
{
"name": "Wing Combo",
"input": "↑ □, □ □",
"damage": "235",
"difficulty": "Medium",
"description": "Воздушная атака, продолжение строкой",
"category": "combo"
},
{
"name": "Devil Route",
"input": "→ N ↓ ↘ □, □ □, ← ← □",
"damage": "280",
"difficulty": "Hard",
"description": "EWGF, строка, лазер финиш",
"category": "combo"
},
{
"name": "Full BnB",
"input": "→ N ↓ ↘ □, □ □, → N ↓ ↘ □, □ □",
"damage": "345",
"difficulty": "Hard",
"description": "Двойной EWGF маршрут",
"category": "combo"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — Devil лазер с бронёй"
}
],
"Xiaoyu": [
{
"name": "Rain Dance",
"input": "□ □ □",
"damage": "110",
"difficulty": "Easy",
"description": "1,2,1 — базовая быстрая строка",
"category": "combo"
},
{
"name": "AOP Stance",
"input": "← + □ + △",
"damage": "140",
"difficulty": "Easy",
"description": "Переход в Art of Phoenix стойку",
"category": "combo"
},
{
"name": "Spin Lunge",
"input": "→ □",
"damage": "185",
"difficulty": "Medium",
"description": "f+2 — рывок кулаком",
"category": "combo"
},
{
"name": "Cartwheel",
"input": "↓ △ △",
"damage": "225",
"difficulty": "Medium",
"description": "d+3,3 — удар с переворотом",
"category": "combo"
},
{
"name": "Phoenix Mix",
"input": "← + □ + △, □, □ □ □",
"damage": "270",
"difficulty": "Hard",
"description": "AOP стойка, атаки из неё, строка",
"category": "combo"
},
{
"name": "Full BnB",
"input": "→ □, □ □ □, ← + □ + △, □ □",
"damage": "325",
"difficulty": "Hard",
"description": "Рывок, строка, AOP продолжение",
"category": "combo"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — AOP атака с бронёй"
}
],
"Jun Kazama": [
{
"category": "combo",
"name": "Heavenly Strike",
"input": "□ □ □",
"damage": "120",
"difficulty": "Easy",
"description": "1,2,1 — базовая строка"
},
{
"category": "combo",
"name": "Aura Launch",
"input": "↓ ↘ → □",
"damage": "195",
"difficulty": "Medium",
"description": "df+2 — апперкот лаунчер"
},
{
"category": "combo",
"name": "Nature's Wrath",
"input": "← □ □",
"damage": "225",
"difficulty": "Medium",
"description": "b+1,2 — двойной удар"
},
{
"category": "combo",
"name": "Jun BnB",
"input": "↓ ↘ → □ , □ □ , ← □ □",
"damage": "275",
"difficulty": "Hard",
"description": "Лаунч, строка, Nature's Wrath"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — серия с бронёй"
}
],
"Reina": [
{
"category": "combo",
"name": "Shoryuken Rush",
"input": "□ □",
"damage": "120",
"difficulty": "Easy",
"description": "1,2 — базовая строка"
},
{
"category": "combo",
"name": "Electric Sting",
"input": "→ N ↓ ↘ □",
"damage": "195",
"difficulty": "Medium",
"description": "WGF — лаунчер Mishima-стиль"
},
{
"category": "combo",
"name": "Teleport Strike",
"input": "↓ ↙ ← □",
"damage": "230",
"difficulty": "Medium",
"description": "Instant Move — телепорт удар"
},
{
"category": "combo",
"name": "Reina BnB",
"input": "→ N ↓ ↘ □ , □ □ , ↓ ↙ ← □",
"damage": "285",
"difficulty": "Hard",
"description": "WGF лаунч, строка, телепорт"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — с бронёй"
}
],
"Jack-8": [
{
"category": "combo",
"name": "Piston Punch",
"input": "□ □",
"damage": "130",
"difficulty": "Easy",
"description": "1,2 — мощные базовые удары"
},
{
"category": "combo",
"name": "Giant Swing",
"input": "↙ ↓ ↘ → ↗ ↑ □",
"damage": "210",
"difficulty": "Medium",
"description": "360+1 захват"
},
{
"category": "combo",
"name": "Megaton Punch",
"input": "→ → △",
"damage": "240",
"difficulty": "Medium",
"description": "ff+2 — сильный рывок удар"
},
{
"category": "combo",
"name": "Jack BnB",
"input": "↓ ↘ → □ , □ □ , → → △",
"damage": "285",
"difficulty": "Hard",
"description": "Лаунч, строка, Megaton"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "260",
"difficulty": "Easy",
"description": "Rage Art — механический финиш"
}
],
"Lars": [
{
"category": "combo",
"name": "Orbital Heel",
"input": "→ ✕",
"damage": "155",
"difficulty": "Easy",
"description": "f+4 — вращающийся удар ногой"
},
{
"category": "combo",
"name": "Lightning Glare",
"input": "□ □",
"damage": "120",
"difficulty": "Easy",
"description": "1,2 — базовая строка"
},
{
"category": "combo",
"name": "Burning Fang",
"input": "→ □ □",
"damage": "195",
"difficulty": "Medium",
"description": "f+1,2 — агрессивная строка"
},
{
"category": "combo",
"name": "Lars BnB",
"input": "→ □ □ , ↑ ✕ , □ □",
"damage": "280",
"difficulty": "Hard",
"description": "f+1,2, u+4 лаунч, строка"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — с бронёй"
}
],
"Lili": [
{
"category": "combo",
"name": "Rose Dance",
"input": "□ △ □",
"damage": "130",
"difficulty": "Easy",
"description": "1,2,1 — изящная базовая строка"
},
{
"category": "combo",
"name": "Knee Launch",
"input": "↓ ↘ → △",
"damage": "195",
"difficulty": "Medium",
"description": "df+2 — удар коленом лаунчер"
},
{
"category": "combo",
"name": "Waltz BnB",
"input": "↓ ↘ → △ , □ △ □ , ↓ ✕",
"damage": "270",
"difficulty": "Hard",
"description": "Knee лаунч, строка, d+4"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → △ , □ △ □ , → △ , ↓ ✕",
"damage": "315",
"difficulty": "Hard",
"description": "Knee, строка, f+3, финиш"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — грациозный финиш"
}
],
"Asuka": [
{
"category": "combo",
"name": "Counter Hit",
"input": "□ □ □",
"damage": "120",
"difficulty": "Easy",
"description": "1,2,1 — базовая строка"
},
{
"category": "combo",
"name": "Shintsu Strike",
"input": "↓ □",
"damage": "140",
"difficulty": "Easy",
"description": "d+1 — нижний удар"
},
{
"category": "combo",
"name": "Reverse Arm BnB",
"input": "↓ ↘ → □ , □ □ □ , ↓ ↘ → □",
"damage": "270",
"difficulty": "Hard",
"description": "Лаунч, строка, df+2 финиш"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ □ , ← □ □ , ↓ ↘ → □",
"damage": "310",
"difficulty": "Hard",
"description": "Лаунч, строка, боковой удар"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — захват с контратакой"
}
],
"Law": [
{
"category": "combo",
"name": "Dragon Sign",
"input": "□ □ □",
"damage": "115",
"difficulty": "Easy",
"description": "1,2,1 — базовая строка"
},
{
"category": "combo",
"name": "Dragon Tail",
"input": "← ✕",
"damage": "155",
"difficulty": "Easy",
"description": "b+4 — удар с разворота"
},
{
"category": "combo",
"name": "Dragon BnB",
"input": "→ □ □ , □ □ □ , ← ✕",
"damage": "265",
"difficulty": "Hard",
"description": "f+1,2, строка, Dragon Tail"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ □ , → □ □ , ← ✕",
"damage": "310",
"difficulty": "Hard",
"description": "Лаунч, строка, Dragon Tail финиш"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — Nunchaku финиш"
}
],
"Steve": [
{
"category": "combo",
"name": "Flicker Jab",
"input": "□ □",
"damage": "110",
"difficulty": "Easy",
"description": "1,2 — быстрые джебы"
},
{
"category": "combo",
"name": "Sway Step",
"input": "← □",
"damage": "150",
"difficulty": "Easy",
"description": "b+1 — уклон и удар"
},
{
"category": "combo",
"name": "Peekaboo BnB",
"input": "↓ □ , □ □ , ← △ △",
"damage": "255",
"difficulty": "Hard",
"description": "d+1, строка, Albatross"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ , ← △ △ , □ □",
"damage": "305",
"difficulty": "Hard",
"description": "Лаунч, строка, Albatross финиш"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — финальный боксёрский финиш"
}
],
"Bryan": [
{
"category": "combo",
"name": "Mach Breaker",
"input": "← △",
"damage": "160",
"difficulty": "Easy",
"description": "b+2 — мощный удар кулаком"
},
{
"category": "combo",
"name": "Snake Edge",
"input": "← + ↓ + ✕",
"damage": "175",
"difficulty": "Easy",
"description": "Подсечка — опасный лоу"
},
{
"category": "combo",
"name": "Jet Combo",
"input": "□ □ □",
"damage": "125",
"difficulty": "Easy",
"description": "1,2,1 — базовая строка"
},
{
"category": "combo",
"name": "Bryan BnB",
"input": "↓ ↘ → □ , □ □ □ , ← △ , □ □",
"damage": "290",
"difficulty": "Hard",
"description": "Лаунч, строка, Mach Breaker"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "260",
"difficulty": "Easy",
"description": "Rage Art — сумасшедший смех + серия"
}
],
"Leroy": [
{
"category": "combo",
"name": "Staff Strike",
"input": "□ □",
"damage": "120",
"difficulty": "Easy",
"description": "1,2 — удары тростью"
},
{
"category": "combo",
"name": "Cane Trap",
"input": "↓ □",
"damage": "140",
"difficulty": "Easy",
"description": "d+1 — нижний удар тростью"
},
{
"category": "combo",
"name": "Wing Chun BnB",
"input": "→ □ □ , □ □ , ↓ ↘ → □",
"damage": "265",
"difficulty": "Hard",
"description": "f+1,2 строка, лаунч, df+2"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ , → □ □ , ↓ ↘ → □",
"damage": "310",
"difficulty": "Hard",
"description": "Лаунч, строка, Wing Chun финиш"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — серия ударов тростью"
}
],
"Alisa": [
{
"category": "combo",
"name": "Rocket Punch",
"input": "→ □",
"damage": "155",
"difficulty": "Easy",
"description": "f+1 — ракетный удар кулаком"
},
{
"category": "combo",
"name": "Chainsaw Dance",
"input": "↓ □ + △",
"damage": "170",
"difficulty": "Easy",
"description": "d+1+2 — двойная бензопила"
},
{
"category": "combo",
"name": "Alisa BnB",
"input": "↓ ↘ → □ , □ □ , → □",
"damage": "265",
"difficulty": "Hard",
"description": "df+2 лаунч, строка, f+1"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ , □ + △ , □ □",
"damage": "305",
"difficulty": "Hard",
"description": "Лаунч, строка, Chainsaw, строка"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — взрыв ракет с бронёй"
}
],
"Feng": [
{
"category": "combo",
"name": "Quick Jab",
"input": "□ □",
"damage": "115",
"difficulty": "Easy",
"description": "1,2 — базовая строка"
},
{
"category": "combo",
"name": "Shen Mi Quan",
"input": "↓ ↙ ← □",
"damage": "155",
"difficulty": "Easy",
"description": "qcb+1 — рывок кулаком"
},
{
"category": "combo",
"name": "Feng BnB",
"input": "↓ ↘ → □ , □ □ , ↓ ↙ ← □",
"damage": "265",
"difficulty": "Hard",
"description": "df+2 лаунч, строка, Shen Mi"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ □ , ↓ ↙ ← □",
"damage": "305",
"difficulty": "Hard",
"description": "Лаунч, строка, финиш"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — мощная серия с бронёй"
}
],
"Dragunov": [
{
"category": "combo",
"name": "White Fang",
"input": "□ □",
"damage": "120",
"difficulty": "Easy",
"description": "1,2 — базовая строка"
},
{
"category": "combo",
"name": "Sledgehammer",
"input": "→ △",
"damage": "160",
"difficulty": "Easy",
"description": "f+2 — мощный удар кулаком"
},
{
"category": "combo",
"name": "Dragunov BnB",
"input": "↓ ↘ → □ , □ □ , → △",
"damage": "265",
"difficulty": "Hard",
"description": "df+2 лаунч, строка, Sledgehammer"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ □ , → △ , □ □",
"damage": "310",
"difficulty": "Hard",
"description": "Лаунч, три удара, Sledgehammer"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — гусарская атака с бронёй"
}
],
"Yoshimitsu": [
{
"category": "combo",
"name": "Sword Stab",
"input": "↓ + □",
"damage": "140",
"difficulty": "Easy",
"description": "d+1 — удар мечом вниз"
},
{
"category": "combo",
"name": "Flea Stance",
"input": "↑ + □ + △",
"damage": "130",
"difficulty": "Easy",
"description": "u+1+2 — стойка блохи"
},
{
"category": "combo",
"name": "Yoshi BnB",
"input": "↓ ↘ → □ , □ □ , ↓ □",
"damage": "255",
"difficulty": "Hard",
"description": "df+2 лаунч, строка, d+1"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ , ↑ + □ + △ , □",
"damage": "300",
"difficulty": "Hard",
"description": "Лаунч, строка, Flea атака"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — телепорт-удар мечом"
}
],
"Zafina": [
{
"category": "combo",
"name": "Tarantula Step",
"input": "← □",
"damage": "140",
"difficulty": "Easy",
"description": "b+1 — акробатический удар"
},
{
"category": "combo",
"name": "Mantis Stance",
"input": "↓ ← □",
"damage": "130",
"difficulty": "Easy",
"description": "db+1 — переход в стойку Mantis"
},
{
"category": "combo",
"name": "Zafina BnB",
"input": "↓ ↘ → □ , □ □ , ← □",
"damage": "260",
"difficulty": "Hard",
"description": "df+2 лаунч, строка, b+1"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ □ , ↓ ← □ , □",
"damage": "305",
"difficulty": "Hard",
"description": "Лаунч, строка, Mantis продолжение"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — мистическая атака с бронёй"
}
],
"Claudio": [
{
"category": "combo",
"name": "Starburst",
"input": "□ □",
"damage": "120",
"difficulty": "Easy",
"description": "1,2 — базовая строка"
},
{
"category": "combo",
"name": "Shining Fist",
"input": "→ □",
"damage": "155",
"difficulty": "Easy",
"description": "f+1 — удар с белым светом"
},
{
"category": "combo",
"name": "Claudio BnB",
"input": "↓ ↘ → □ , □ □ , → □",
"damage": "260",
"difficulty": "Hard",
"description": "df+2 лаунч, строка, Shining Fist"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ □ , → □ , □ □",
"damage": "305",
"difficulty": "Hard",
"description": "Лаунч, строка, Shining Fist финиш"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — экзорцизм с бронёй"
}
],
"Lee": [
{
"category": "combo",
"name": "Silver Sting",
"input": "□ □",
"damage": "115",
"difficulty": "Easy",
"description": "1,2 — быстрая базовая строка"
},
{
"category": "combo",
"name": "Acid Rain",
"input": "△ △ △ △",
"damage": "150",
"difficulty": "Easy",
"description": "2,2,2,2 — серия ударов рукой"
},
{
"category": "combo",
"name": "Lee BnB",
"input": "↓ ↘ → □ , □ □ , △ △ △",
"damage": "265",
"difficulty": "Hard",
"description": "df+2 лаунч, строка, Acid Rain"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ □ , △ △ △ △",
"damage": "310",
"difficulty": "Hard",
"description": "Лаунч, строка, полная Acid Rain"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — элегантная серия с бронёй"
}
],
"Raven": [
{
"category": "combo",
"name": "Shadow Step",
"input": "← □",
"damage": "145",
"difficulty": "Easy",
"description": "b+1 — теневой шаг удар"
},
{
"category": "combo",
"name": "Teleport Strike",
"input": "↓ ↙ ← □",
"damage": "160",
"difficulty": "Easy",
"description": "qcb+1 — телепорт атака"
},
{
"category": "combo",
"name": "Raven BnB",
"input": "↓ ↘ → □ , □ □ , ↓ ↙ ← □",
"damage": "265",
"difficulty": "Hard",
"description": "df+2 лаунч, строка, Teleport"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ □ , ↓ ↙ ← □ , □",
"damage": "310",
"difficulty": "Hard",
"description": "Лаунч, строка, телепорт финиш"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — теневая атака с бронёй"
}
],
"Azucena": [
{
"category": "combo",
"name": "Coffee Rush",
"input": "□ □",
"damage": "115",
"difficulty": "Easy",
"description": "1,2 — быстрая кофейная строка"
},
{
"category": "combo",
"name": "Flower Kick",
"input": "→ ✕",
"damage": "155",
"difficulty": "Easy",
"description": "f+4 — удар ногой с прыжком"
},
{
"category": "combo",
"name": "Azucena BnB",
"input": "↓ ↘ → □ , □ □ , → ✕",
"damage": "260",
"difficulty": "Hard",
"description": "df+2 лаунч, строка, Flower Kick"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ □ , → ✕ , □ □",
"damage": "305",
"difficulty": "Hard",
"description": "Лаунч, строка, Flower Kick финиш"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — латиноамериканский финиш"
}
],
"Shaheen": [
{
"category": "combo",
"name": "Sand Storm",
"input": "□ □",
"damage": "115",
"difficulty": "Easy",
"description": "1,2 — базовая строка"
},
{
"category": "combo",
"name": "Desert Falcon",
"input": "→ ✕",
"damage": "155",
"difficulty": "Easy",
"description": "f+4 — удар пяткой сверху"
},
{
"category": "combo",
"name": "Shaheen BnB",
"input": "↓ ↘ → □ , □ □ , → ✕",
"damage": "260",
"difficulty": "Hard",
"description": "df+2 лаунч, строка, Desert Falcon"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ □ , → ✕ , □ □",
"damage": "305",
"difficulty": "Hard",
"description": "Лаунч, строка, финиш"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — атака с бронёй"
}
],
"Victor": [
{
"category": "combo",
"name": "Fencing Thrust",
"input": "□ □",
"damage": "120",
"difficulty": "Easy",
"description": "1,2 — фехтовальная строка"
},
{
"category": "combo",
"name": "Cavalier",
"input": "→ □",
"damage": "155",
"difficulty": "Easy",
"description": "f+1 — выпад вперёд"
},
{
"category": "combo",
"name": "Victor BnB",
"input": "↓ ↘ → □ , □ □ , → □",
"damage": "260",
"difficulty": "Hard",
"description": "df+2 лаунч, строка, Cavalier"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ □ , → □ , □ □",
"damage": "305",
"difficulty": "Hard",
"description": "Лаунч, строка, Cavalier финиш"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — элегантная французская атака"
}
],
"Kuma": [
{
"category": "combo",
"name": "Bear Swipe",
"input": "□ □",
"damage": "130",
"difficulty": "Easy",
"description": "1,2 — удары медвежьими лапами"
},
{
"category": "combo",
"name": "Salmon Hunter",
"input": "→ □",
"damage": "165",
"difficulty": "Easy",
"description": "f+1 — удар лапой вперёд"
},
{
"category": "combo",
"name": "Bear BnB",
"input": "↓ ↘ → □ , □ □ , → □",
"damage": "265",
"difficulty": "Hard",
"description": "df+2 лаунч, строка, Hunter"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ □ , → □ , □ □",
"damage": "310",
"difficulty": "Hard",
"description": "Лаунч, строка, финиш"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "255",
"difficulty": "Easy",
"description": "Rage Art — медвежья ярость с бронёй"
}
],
"Panda": [
{
"category": "combo",
"name": "Panda Slap",
"input": "□ □",
"damage": "125",
"difficulty": "Easy",
"description": "1,2 — удары панды"
},
{
"category": "combo",
"name": "Bamboo Strike",
"input": "→ □",
"damage": "155",
"difficulty": "Easy",
"description": "f+1 — удар вперёд"
},
{
"category": "combo",
"name": "Panda BnB",
"input": "↓ ↘ → □ , □ □ , → □",
"damage": "260",
"difficulty": "Hard",
"description": "df+2 лаунч, строка, Bamboo Strike"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ □ , → □ , □ □",
"damage": "305",
"difficulty": "Hard",
"description": "Лаунч, строка, финиш"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — атака панды с бронёй"
}
],
"Eddy": [
{
"category": "combo",
"name": "Capoeira Step",
"input": "△ △",
"damage": "120",
"difficulty": "Easy",
"description": "2,2 — capoeira базовая строка"
},
{
"category": "combo",
"name": "Ginga Spin",
"input": "← + △",
"damage": "150",
"difficulty": "Easy",
"description": "b+2 — удар с разворота"
},
{
"category": "combo",
"name": "Eddy BnB",
"input": "↓ ↘ → □ , △ △ , ← + △",
"damage": "255",
"difficulty": "Hard",
"description": "df+2 лаунч, capoeira строка, Ginga"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , △ △ △ , ← + △ , △",
"damage": "305",
"difficulty": "Hard",
"description": "Лаунч, capoeira серия, финиш"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — capoeira вихрь с бронёй"
}
],
"Heihachi": [
{
"category": "combo",
"name": "Iron Palm",
"input": "□ □",
"damage": "125",
"difficulty": "Easy",
"description": "1,2 — базовая Mishima строка"
},
{
"category": "combo",
"name": "EWGF",
"input": "→ N ↓ ↘ □ (perfect)",
"damage": "200",
"difficulty": "Hard",
"description": "Electric Wind God Fist — основной лаунчер"
},
{
"category": "combo",
"name": "WGF Route",
"input": "→ N ↓ ↘ □ , □ □ , ← □",
"damage": "275",
"difficulty": "Hard",
"description": "WGF лаунч, строка, b+1"
},
{
"category": "combo",
"name": "Full BnB",
"input": "→ N ↓ ↘ □ (perfect) , □ □ , → N ↓ ↘ □ (perfect) , □ □",
"damage": "340",
"difficulty": "Hard",
"description": "Двойной EWGF маршрут"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "260",
"difficulty": "Easy",
"description": "Rage Art — огненный Mishima финиш"
}
],
"Anna": [
{
"category": "combo",
"name": "Slap Rush",
"input": "□ □ □",
"damage": "120",
"difficulty": "Easy",
"description": "1,2,1 — быстрая строка"
},
{
"category": "combo",
"name": "Blonde Bomb",
"input": "→ □",
"damage": "155",
"difficulty": "Easy",
"description": "f+2 — боковой удар"
},
{
"category": "combo",
"name": "Anna BnB",
"input": "↓ → △ , □ □ □ , → □",
"damage": "265",
"difficulty": "Hard",
"description": "df+3 лаунч, строка, Blonde Bomb"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ → △ , □ □ □ , → □ , ← + □ ○",
"damage": "310",
"difficulty": "Hard",
"description": "Knee лаунч, строка, командный захват"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — смертоносная грация"
}
],
"Lidia": [
{
"category": "combo",
"name": "Katana Slash",
"input": "□ □",
"damage": "125",
"difficulty": "Easy",
"description": "1,2 — удары катаной"
},
{
"category": "combo",
"name": "Seiken Strike",
"input": "→ □",
"damage": "160",
"difficulty": "Easy",
"description": "f+1 — мощный рывок удар"
},
{
"category": "combo",
"name": "Lidia BnB",
"input": "↓ ↘ → □ , □ □ , → □",
"damage": "265",
"difficulty": "Hard",
"description": "df+2 лаунч, строка, Seiken"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ □ , → □ , □ □",
"damage": "310",
"difficulty": "Hard",
"description": "Лаунч, полная строка, финиш"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "250",
"difficulty": "Easy",
"description": "Rage Art — польская катана с бронёй"
}
],
"Clive": [
{
"category": "combo",
"name": "Phoenix Blaze",
"input": "□ □",
"damage": "125",
"difficulty": "Easy",
"description": "1,2 — огненная базовая строка"
},
{
"category": "combo",
"name": "Ignition",
"input": "→ □",
"damage": "165",
"difficulty": "Easy",
"description": "f+1 — огненный рывок удар"
},
{
"category": "combo",
"name": "Clive BnB",
"input": "↓ ↘ → □ , □ □ , → □",
"damage": "270",
"difficulty": "Hard",
"description": "df+2 лаунч, строка, Ignition"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ □ , → □ , □ □",
"damage": "315",
"difficulty": "Hard",
"description": "Лаунч, строка, Phoenix финиш"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "260",
"difficulty": "Easy",
"description": "Rage Art — Phoenix призыв с бронёй"
}
],
"Armor King": [
{
"category": "combo",
"name": "Shoulder Tackle",
"input": "→ → □",
"damage": "160",
"difficulty": "Easy",
"description": "ff+1 — рывок захват"
},
{
"category": "combo",
"name": "Dark Upper",
"input": "↓ ↘ → □",
"damage": "195",
"difficulty": "Medium",
"description": "df+2 — апперкот лаунчер"
},
{
"category": "combo",
"name": "Armor BnB",
"input": "↓ ↘ → □ , □ □ □ , → → □",
"damage": "275",
"difficulty": "Hard",
"description": "Лаунч, строка, Shoulder"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ □ , ↙ ↓ ↘ → ↗ ↑ □",
"damage": "320",
"difficulty": "Hard",
"description": "Лаунч, строка, Tijuana Twister захват"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "255",
"difficulty": "Easy",
"description": "Rage Art — черный захват с бронёй"
}
],
"Fahkumram": [
{
"category": "combo",
"name": "Muay Thai Combo",
"input": "□ □ □",
"damage": "130",
"difficulty": "Easy",
"description": "1,2,1 — тайский бокс строка"
},
{
"category": "combo",
"name": "Heel Drop",
"input": "↑ ✕",
"damage": "160",
"difficulty": "Easy",
"description": "u+4 — удар каблуком сверху"
},
{
"category": "combo",
"name": "Fahkumram BnB",
"input": "↓ ↘ → □ , □ □ □ , ↑ ✕",
"damage": "270",
"difficulty": "Hard",
"description": "df+2 лаунч, строка, Heel Drop"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ ↘ → □ , □ □ □ , ↑ ✕ , □ □ □",
"damage": "315",
"difficulty": "Hard",
"description": "Лаунч, строка, Heel Drop продолжение"
},
{
"category": "rage",
"name": "Rage Art",
"input": "← + □ + ✕",
"damage": "255",
"difficulty": "Easy",
"description": "Rage Art — разъярённый Muay Thai"
}
]
},
"Guilty Gear Strive": {
"Sol Badguy": [
{
"name": "Gun Flame",
"input": "↓ ↘ → □",
"damage": "130",
"difficulty": "Easy",
"description": "Gun Flame — базовый снаряд",
"category": "combo"
},
{
"name": "Viper Launch",
"input": "→ ↓ ↘ ○",
"damage": "170",
"difficulty": "Easy",
"description": "Volcanic Viper — анти-эйр лаунчер",
"category": "combo"
},
{
"name": "cS Route",
"input": "↓ □ ○, → ↓ ↘ ○",
"damage": "210",
"difficulty": "Medium",
"description": "c.S, 5HS, Volcanic Viper финиш",
"category": "combo"
},
{
"name": "Fafnir Combo",
"input": "□ ○, ↙ ← ↖ ↑ → ○",
"damage": "250",
"difficulty": "Medium",
"description": "5S, 5HS, Fafnir финиш",
"category": "combo"
},
{
"name": "Air Confirm",
"input": "↑ □ ↑ ○, ↓ □ ○, → ↓ ↘ ○",
"damage": "295",
"difficulty": "Hard",
"description": "j.S, j.HS, подтверждение, Viper финиш",
"category": "combo"
},
{
"name": "Full BnB",
"input": "↓ □ ○, ↑ □ ↑ ○, ↓ □ ○, → ↓ ↘ ↓ ↘ → □",
"damage": "360",
"difficulty": "Hard",
"description": "c.S BnB в Tyrant Rave",
"category": "combo"
},
{
"category": "overdrive",
"name": "Tyrant Rave",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "360",
"difficulty": "Medium",
"description": "Overdrive — мощный огненный удар"
}
],
"Ky Kiske": [
{
"name": "Stun Edge",
"input": "↓ ↘ → ○",
"damage": "120",
"difficulty": "Easy",
"description": "Stun Edge — базовый снаряд",
"category": "combo"
},
{
"name": "Vapor Thrust",
"input": "→ ↓ ↘ ○",
"damage": "165",
"difficulty": "Easy",
"description": "Vapor Thrust — анти-эйр",
"category": "combo"
},
{
"name": "cS Starter",
"input": "↓ □ ○, ↓ ↘ → ○",
"damage": "205",
"difficulty": "Medium",
"description": "c.S, 5HS, Stun Edge финиш",
"category": "combo"
},
{
"name": "Dipper Confirm",
"input": "↓ □, ↓ ↘ → △",
"damage": "240",
"difficulty": "Medium",
"description": "c.S, Stun Dipper кансел",
"category": "combo"
},
{
"name": "Air Route",
"input": "↑ □ ↑ ○, ↓ □ ○, → ↓ ↘ ○",
"damage": "285",
"difficulty": "Hard",
"description": "j.S, j.HS, c.S, 5HS, Vapor Thrust",
"category": "combo"
},
{
"name": "Full BnB",
"input": "↓ □ ○, ↑ □ ↑ ○, ↓ □ ○, ↓ ↘ → ↓ ↘ → ○",
"damage": "355",
"difficulty": "Hard",
"description": "c.S BnB в Ride the Lightning (SA)",
"category": "combo"
},
{
"category": "overdrive",
"name": "Ride the Lightning",
"input": "↓ ↘ → ↓ ↘ → ○",
"damage": "360",
"difficulty": "Medium",
"description": "Overdrive — молниеносный рывок"
}
],
"May": [
{
"name": "Mr Dolphin H",
"input": "↓ ↘ → ○",
"damage": "130",
"difficulty": "Easy",
"description": "Mr. Dolphin Horizontal — рывок атака",
"category": "combo"
},
{
"name": "Anchor Toss",
"input": "↓ ↙ ← □",
"damage": "160",
"difficulty": "Easy",
"description": "Overhead Kiss — бросок якорем",
"category": "combo"
},
{
"name": "Dolphin Combo",
"input": "□ ○, ↓ ↘ → ○",
"damage": "210",
"difficulty": "Medium",
"description": "5S, 5HS, Mr. Dolphin финиш",
"category": "combo"
},
{
"name": "Air Dolphin",
"input": "↑ □, ↓ ↘ → ○, □ ○",
"damage": "250",
"difficulty": "Medium",
"description": "j.S, Dolphin, подтверждение",
"category": "combo"
},
{
"name": "Whale Launch",
"input": "↓ □ ○, ↓ ↙ ← ↙ ↓ ↘ → ○",
"damage": "295",
"difficulty": "Hard",
"description": "c.S, 5HS, Giant Baleen финиш",
"category": "combo"
},
{
"name": "Full BnB",
"input": "↑ □ ↑ ○, ↓ □ ○, ↓ ↙ ← ↙ ↓ ↘ → ○",
"damage": "360",
"difficulty": "Hard",
"description": "j.S, j.HS, c.S, Giant Baleen",
"category": "combo"
},
{
"category": "overdrive",
"name": "Great Yamada Attack",
"input": "↓ ↙ ← ↓ ↙ ← ○",
"damage": "360",
"difficulty": "Medium",
"description": "Overdrive — гигантский дельфин"
}
],
"Faust": [
{
"name": "Pogo Stance",
"input": "↓ ↓ □",
"damage": "120",
"difficulty": "Easy",
"description": "Pogo — уникальная стойка на скальпеле",
"category": "combo"
},
{
"name": "Snip Snip",
"input": "□ □",
"damage": "150",
"difficulty": "Easy",
"description": "5P, 5P — базовые быстрые удары",
"category": "combo"
},
{
"name": "Item Toss",
"input": "↓ ↘ → □",
"damage": "110",
"difficulty": "Easy",
"description": "What Could This Be? — бросок предмета",
"category": "combo"
},
{
"name": "Long Reach",
"input": "○, ↓ ↘ → □",
"damage": "200",
"difficulty": "Medium",
"description": "5HS, Item Toss кансел",
"category": "combo"
},
{
"name": "Scalpel Combo",
"input": "□ ○, ↓ ↓ □, □",
"damage": "245",
"difficulty": "Hard",
"description": "5S, 5HS, Pogo, продолжение",
"category": "combo"
},
{
"name": "Full BnB",
"input": "↑ □, ○, ↓ ↘ → ↓ ↘ → □",
"damage": "340",
"difficulty": "Hard",
"description": "j.P, 5HS, Stimulating Fists of Annihilation",
"category": "combo"
},
{
"category": "overdrive",
"name": "Stimulating Fists",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "360",
"difficulty": "Medium",
"description": "Overdrive — серия безумных ударов"
}
],
"Giovanna": [
{
"name": "Septem Voices",
"input": "↓ ↘ → □",
"damage": "130",
"difficulty": "Easy",
"description": "Septem Voices — рывок атака",
"category": "combo"
},
{
"name": "Sol Nascente",
"input": "→ ↓ ↘ □",
"damage": "160",
"difficulty": "Easy",
"description": "Sol Nascente — DP атака",
"category": "combo"
},
{
"name": "cS BnB",
"input": "↓ □ ○, ↓ ↘ → □",
"damage": "205",
"difficulty": "Medium",
"description": "c.S, 5HS, Septem Voices финиш",
"category": "combo"
},
{
"name": "Wolf Combo",
"input": "□ ○, ↓ ↘ → □, □ ○",
"damage": "245",
"difficulty": "Medium",
"description": "5S, 5HS, Septem, подтверждение",
"category": "combo"
},
{
"name": "Air Route",
"input": "↑ □ ↑ ○, ↓ □ ○, ↓ ↘ → □",
"damage": "290",
"difficulty": "Hard",
"description": "j.S, j.HS, c.S, Septem Voices",
"category": "combo"
},
{
"name": "Full BnB",
"input": "↓ □ ○, ↑ □ ↑ ○, ↓ □ ○, ↓ ↘ → ↓ ↘ → □",
"damage": "355",
"difficulty": "Hard",
"description": "c.S BnB в Ventus Ire (SA)",
"category": "combo"
},
{
"category": "overdrive",
"name": "Ventus Ire",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "360",
"difficulty": "Medium",
"description": "Overdrive — волк-атака"
}
],
"Millia Rage": [
{
"category": "combo",
"name": "Tandem Top",
"input": "↓ ↘ → □",
"damage": "130",
"difficulty": "Easy",
"description": "Tandem Top — шпилька ловушка"
},
{
"category": "combo",
"name": "Lust Shaker",
"input": "↓ ↙ ← □",
"damage": "155",
"difficulty": "Easy",
"description": "Lust Shaker — серия волосяных ударов"
},
{
"category": "combo",
"name": "cS BnB",
"input": "↓ □ ○ , ↓ ↘ → □ , → ↓ ↘ ○",
"damage": "210",
"difficulty": "Medium",
"description": "c.S,5HS, Tandem, Septem"
},
{
"category": "combo",
"name": "Air Combo",
"input": "↑ □ ↑ ○ , ↓ □ ○ , ↓ ↙ ← □",
"damage": "255",
"difficulty": "Hard",
"description": "j.S,j.HS, c.S, Lust Shaker"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "330",
"difficulty": "Hard",
"description": "SA финиш — Iron Savior"
},
{
"category": "overdrive",
"name": "Iron Savior",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "350",
"difficulty": "Hard",
"description": "Overdrive — гигантская шпилька"
}
],
"Zato-1": [
{
"category": "combo",
"name": "Eddie Call",
"input": "□",
"damage": "100",
"difficulty": "Easy",
"description": "Вызов Эдди — основа играстиля"
},
{
"category": "combo",
"name": "Break The Law",
"input": "↓ ↘ → □",
"damage": "145",
"difficulty": "Easy",
"description": "Break The Law — снаряд"
},
{
"category": "combo",
"name": "Drunkard Shade",
"input": "↓ ↙ ← □",
"damage": "160",
"difficulty": "Easy",
"description": "Drunkard Shade — отражение"
},
{
"category": "combo",
"name": "Eddie BnB",
"input": "□ , ↓ □ ○ , ↓ ↘ → □ , ↓ □ ○",
"damage": "240",
"difficulty": "Hard",
"description": "Eddie активен, c.S BnB"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ , ↓ □ ○ , ↑ □ ↑ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "315",
"difficulty": "Hard",
"description": "Eddie, c.S, j.S, SA финиш"
},
{
"category": "overdrive",
"name": "Amorphous",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "370",
"difficulty": "Hard",
"description": "Overdrive — массивная тень Эдди"
}
],
"Ramlethal": [
{
"category": "combo",
"name": "Sword Toss",
"input": "↓ ↘ → □",
"damage": "135",
"difficulty": "Easy",
"description": "Bajoneto — бросок меча снаряд"
},
{
"category": "combo",
"name": "Sildo Detruo",
"input": "↓ ↙ ← ○",
"damage": "160",
"difficulty": "Easy",
"description": "Sildo Detruo — нижний меч удар"
},
{
"category": "combo",
"name": "cS BnB",
"input": "↓ □ ○ , ↓ ↘ → □ , ↓ ↙ ← ○",
"damage": "220",
"difficulty": "Medium",
"description": "c.S,5HS,Bajoneto,Sildo"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "310",
"difficulty": "Hard",
"description": "c.S BnB в Calvados"
},
{
"category": "overdrive",
"name": "Calvados",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "360",
"difficulty": "Hard",
"description": "Overdrive — двойной меч финиш"
}
],
"Leo": [
{
"category": "combo",
"name": "Brynhildr",
"input": "→ □",
"damage": "140",
"difficulty": "Easy",
"description": "f+P — рывок удар"
},
{
"category": "combo",
"name": "Zweites Kaltes",
"input": "↓ ↘ → □",
"damage": "165",
"difficulty": "Easy",
"description": "Zweites Kaltes Gestöber — снаряд"
},
{
"category": "combo",
"name": "cS BnB",
"input": "↓ □ ○ , ↓ ↘ → □ , → □",
"damage": "210",
"difficulty": "Medium",
"description": "c.S,5HS,снаряд,Brynhildr"
},
{
"category": "combo",
"name": "BTL BnB",
"input": "← ← , □ ○ , ↓ ↘ → □ , → □",
"damage": "255",
"difficulty": "Hard",
"description": "Backturn строка, снаряд, Brynhildr"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "325",
"difficulty": "Hard",
"description": "c.S BnB в Turbulenz"
},
{
"category": "overdrive",
"name": "Turbulenz",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "360",
"difficulty": "Hard",
"description": "Overdrive — мощный меч финиш"
}
],
"Nagoriyuki": [
{
"category": "combo",
"name": "Fukyo Dash",
"input": "↓ ↘ → □",
"damage": "145",
"difficulty": "Easy",
"description": "Fukyo — рывок вперёд с ударом"
},
{
"category": "combo",
"name": "Shizuriyuki",
"input": "↓ ↘ → ○",
"damage": "170",
"difficulty": "Easy",
"description": "Shizuriyuki — кровяной снаряд"
},
{
"category": "combo",
"name": "cS BnB",
"input": "↓ □ ○ , ↓ ↘ → □ , ↓ ↘ → ○",
"damage": "225",
"difficulty": "Medium",
"description": "c.S,5HS,Fukyo,Shizuriyuki"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "315",
"difficulty": "Hard",
"description": "c.S BnB в Zansetsu"
},
{
"category": "overdrive",
"name": "Zansetsu",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "380",
"difficulty": "Hard",
"description": "Overdrive — гигантский кровяной удар"
}
],
"Potemkin": [
{
"category": "combo",
"name": "Hammer Fall",
"input": "→ (держи) □",
"damage": "150",
"difficulty": "Easy",
"description": "Hammer Fall — рывок с бронёй"
},
{
"category": "combo",
"name": "Garuda Impact",
"input": "↓ ↙ ← △",
"damage": "175",
"difficulty": "Easy",
"description": "Garuda Impact — мощный удар рукой"
},
{
"category": "combo",
"name": "PRC BnB",
"input": "□ ○ , ↓ ↘ → □ , ↓ ↙ ← ↙ ↓ ↘ → □",
"damage": "230",
"difficulty": "Medium",
"description": "5P,5HS,снаряд,Slide Head"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "305",
"difficulty": "Hard",
"description": "c.S BnB в Heavenly Potemkin Buster"
},
{
"category": "overdrive",
"name": "Heavenly P.B.",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "Overdrive — гигантский захват"
}
],
"Chipp": [
{
"category": "combo",
"name": "Alpha Blade",
"input": "↓ ↘ → □",
"damage": "130",
"difficulty": "Easy",
"description": "Alpha Blade — рывок атака"
},
{
"category": "combo",
"name": "Beta Blade",
"input": "→ ↓ ↘ □",
"damage": "155",
"difficulty": "Easy",
"description": "Beta Blade — DP атака"
},
{
"category": "combo",
"name": "cS BnB",
"input": "↓ □ ○ , ↓ ↘ → □ , → ↓ ↘ □",
"damage": "210",
"difficulty": "Medium",
"description": "c.S,5HS,Alpha,Beta"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "295",
"difficulty": "Hard",
"description": "c.S BnB в Zansei Rouga"
},
{
"category": "overdrive",
"name": "Zansei Rouga",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "355",
"difficulty": "Hard",
"description": "Overdrive — финальный ниндзя клон"
}
],
"Axl Low": [
{
"category": "combo",
"name": "Sickle Flash",
"input": "↓ ↘ → □",
"damage": "130",
"difficulty": "Easy",
"description": "Sickle Flash — цепь снаряд"
},
{
"category": "combo",
"name": "Snail",
"input": "↓ ↙ ← □",
"damage": "150",
"difficulty": "Easy",
"description": "Winter Mantis — нижний удар цепью"
},
{
"category": "combo",
"name": "Rensen Route",
"input": "□ ○ , ↓ ↘ → □ , ↓ ↘ → □",
"damage": "210",
"difficulty": "Medium",
"description": "5P,5HS, двойной Sickle"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "300",
"difficulty": "Hard",
"description": "c.S BnB в Sauhoubugeki"
},
{
"category": "overdrive",
"name": "Sauhoubugeki",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "360",
"difficulty": "Hard",
"description": "Overdrive — серия ударов цепями"
}
],
"I-No": [
{
"category": "combo",
"name": "Stroke The Big Tree",
"input": "↓ ↘ → □",
"damage": "135",
"difficulty": "Easy",
"description": "Stroke The Big Tree — воздушный снаряд"
},
{
"category": "combo",
"name": "Chemical Love",
"input": "↓ ↙ ← □",
"damage": "155",
"difficulty": "Easy",
"description": "Chemical Love — горизонтальный снаряд"
},
{
"category": "combo",
"name": "H.C.T BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ ↘ → □",
"damage": "225",
"difficulty": "Medium",
"description": "c.S,j.S,j.HS,Stroke снаряд"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "320",
"difficulty": "Hard",
"description": "c.S BnB в Megalomania"
},
{
"category": "overdrive",
"name": "Megalomania",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "380",
"difficulty": "Hard",
"description": "Overdrive — рок-концерт удар"
}
],
"Goldlewis": [
{
"category": "combo",
"name": "Behemoth Typhoon",
"input": "↓ ↘ → □",
"damage": "170",
"difficulty": "Easy",
"description": "Behemoth Typhoon — секретный гроб"
},
{
"category": "combo",
"name": "Down With The System",
"input": "↓ ↙ ← □",
"damage": "155",
"difficulty": "Easy",
"description": "Down With The System — кулачный удар"
},
{
"category": "combo",
"name": "Coffin BnB",
"input": "□ ○ , ↓ ↘ → □ , ↓ ↘ → □",
"damage": "235",
"difficulty": "Hard",
"description": "5P,5HS, двойной Typhoon"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "305",
"difficulty": "Hard",
"description": "c.S BnB в Burn It Down"
},
{
"category": "overdrive",
"name": "Burn It Down",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "390",
"difficulty": "Hard",
"description": "Overdrive — НЛО финальный удар"
}
],
"Jack-O": [
{
"category": "combo",
"name": "Servant Summon",
"input": "↓ ↘ → □",
"damage": "120",
"difficulty": "Easy",
"description": "Summon Servant — призвать слугу"
},
{
"category": "combo",
"name": "Cheer Turn",
"input": "↓ ↙ ← □",
"damage": "140",
"difficulty": "Easy",
"description": "Cheer Turn Spin — удар с разворота"
},
{
"category": "combo",
"name": "Servant BnB",
"input": "↓ ↘ → □ , ↓ □ ○ , ↓ ↘ → ○",
"damage": "215",
"difficulty": "Medium",
"description": "Слуга, c.S,5HS,Throw"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "295",
"difficulty": "Hard",
"description": "c.S BnB в Heaven or Hell"
},
{
"category": "overdrive",
"name": "Heaven or Hell",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "365",
"difficulty": "Hard",
"description": "Overdrive — армия слуг финиш"
}
],
"Happy Chaos": [
{
"category": "combo",
"name": "Steady Aim",
"input": "↓ ↘ → □",
"damage": "140",
"difficulty": "Easy",
"description": "Gunshot — базовый выстрел из пистолета"
},
{
"category": "combo",
"name": "Focus",
"input": "↓ ↘ → ○",
"damage": "100",
"difficulty": "Easy",
"description": "Focus — перезарядка и усиление"
},
{
"category": "combo",
"name": "Gun BnB",
"input": "□ ○ , ↓ ↘ → □ , ↓ ↘ → □",
"damage": "215",
"difficulty": "Medium",
"description": "5P,5HS, двойной выстрел"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "300",
"difficulty": "Hard",
"description": "c.S BnB в Conclusion"
},
{
"category": "overdrive",
"name": "Conclusion",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "380",
"difficulty": "Hard",
"description": "Overdrive — финальный хаотичный выстрел"
}
],
"Testament": [
{
"category": "combo",
"name": "Exe Beast",
"input": "↓ ↘ → □",
"damage": "135",
"difficulty": "Easy",
"description": "Exe Beast — вызов зверя снаряда"
},
{
"category": "combo",
"name": "Unholy Diver",
"input": "→ ↓ ↘ □",
"damage": "160",
"difficulty": "Easy",
"description": "Unholy Diver — атака с воздуха"
},
{
"category": "combo",
"name": "Stain Route",
"input": "↓ □ ○ , ↓ ↘ → □ , → ↓ ↘ □",
"damage": "220",
"difficulty": "Medium",
"description": "c.S,5HS, Exe Beast, Unholy Diver"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "315",
"difficulty": "Hard",
"description": "c.S BnB в Calamity One"
},
{
"category": "overdrive",
"name": "Calamity One",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "370",
"difficulty": "Hard",
"description": "Overdrive — тёмный зверь финиш"
}
],
"Baiken": [
{
"category": "combo",
"name": "Tatami Gaeshi",
"input": "↓ ↙ ← ○",
"damage": "145",
"difficulty": "Easy",
"description": "Tatami Gaeshi — нижний удар татами"
},
{
"category": "combo",
"name": "Youzansen",
"input": "→ ↓ ↘ □",
"damage": "165",
"difficulty": "Easy",
"description": "Youzansen — диагональный воздушный удар"
},
{
"category": "combo",
"name": "cS BnB",
"input": "↓ □ ○ , ↓ ↙ ← ○ , → ↓ ↘ □",
"damage": "220",
"difficulty": "Medium",
"description": "c.S,5HS,Tatami,Youzansen"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "310",
"difficulty": "Hard",
"description": "c.S BnB в Kenjyu"
},
{
"category": "overdrive",
"name": "Kenjyu",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "360",
"difficulty": "Hard",
"description": "Overdrive — массивный меч финиш"
}
],
"Bridget": [
{
"category": "combo",
"name": "Stop And Dash",
"input": "↓ ↘ → □",
"damage": "130",
"difficulty": "Easy",
"description": "Stop And Dash — йо-йо атака"
},
{
"category": "combo",
"name": "Roger",
"input": "↓ ↙ ← □",
"damage": "150",
"difficulty": "Easy",
"description": "Roger — медведь бросок"
},
{
"category": "combo",
"name": "Yo-Yo BnB",
"input": "↓ □ ○ , ↓ ↘ → □ , ↓ ↙ ← □",
"damage": "215",
"difficulty": "Medium",
"description": "c.S,5HS,Stop And Dash,Roger"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "305",
"difficulty": "Hard",
"description": "c.S BnB в Mighty Roger"
},
{
"category": "overdrive",
"name": "Mighty Roger",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "360",
"difficulty": "Hard",
"description": "Overdrive — гигантский медведь"
}
],
"Sin Kiske": [
{
"category": "combo",
"name": "Hawk Baker",
"input": "↓ ↘ → □",
"damage": "145",
"difficulty": "Easy",
"description": "Hawk Baker — горизонтальный удар флагом"
},
{
"category": "combo",
"name": "Beak Driver",
"input": "→ ↓ ↘ □",
"damage": "170",
"difficulty": "Easy",
"description": "Beak Driver — DP атака флагом"
},
{
"category": "combo",
"name": "cS BnB",
"input": "↓ □ ○ , ↓ ↘ → □ , → ↓ ↘ □",
"damage": "220",
"difficulty": "Medium",
"description": "c.S,5HS,Hawk Baker,Beak Driver"
},
{
"category": "combo",
"name": "Meat BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → □",
"damage": "260",
"difficulty": "Hard",
"description": "c.S, воздушная строка, Hawk Baker"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "320",
"difficulty": "Hard",
"description": "c.S BnB в Tyrant Blast"
},
{
"category": "overdrive",
"name": "Tyrant Blast",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "375",
"difficulty": "Hard",
"description": "Overdrive — взрывной финиш флагом"
}
],
"Bedman?": [
{
"category": "combo",
"name": "Auferstehung",
"input": "↓ ↘ → □",
"damage": "135",
"difficulty": "Easy",
"description": "Auferstehung — кровать рывок"
},
{
"category": "combo",
"name": "Neugier",
"input": "↓ ↙ ← □",
"damage": "150",
"difficulty": "Easy",
"description": "Neugier — нижний удар кроватью"
},
{
"category": "combo",
"name": "Ruhig BnB",
"input": "↓ □ ○ , ↓ ↘ → □ , ↓ ↙ ← □",
"damage": "215",
"difficulty": "Medium",
"description": "c.S,5HS,Auferstehung,Neugier"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "305",
"difficulty": "Hard",
"description": "c.S BnB в Ruhig Ruhig"
},
{
"category": "overdrive",
"name": "Ruhig Ruhig",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "360",
"difficulty": "Hard",
"description": "Overdrive — кровать-вихрь финиш"
}
],
"Asuka R#": [
{
"category": "combo",
"name": "Auto Spell",
"input": "↓ ↘ → □",
"damage": "130",
"difficulty": "Easy",
"description": "Auto Spell — случайное заклинание"
},
{
"category": "combo",
"name": "Bookmark",
"input": "↓ ↙ ← □",
"damage": "155",
"difficulty": "Easy",
"description": "Bookmark — удар книгой"
},
{
"category": "combo",
"name": "Spell BnB",
"input": "↓ □ ○ , ↓ ↘ → □ , ↓ ↙ ← □",
"damage": "215",
"difficulty": "Medium",
"description": "c.S,5HS,Auto Spell,Bookmark"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "300",
"difficulty": "Hard",
"description": "c.S BnB в Code: Egg"
},
{
"category": "overdrive",
"name": "Code: Egg",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "370",
"difficulty": "Hard",
"description": "Overdrive — магический финиш"
}
],
"Queen Dizzy": [
{
"category": "combo",
"name": "Gamma Ray",
"input": "↓ ↘ → □",
"damage": "140",
"difficulty": "Easy",
"description": "Gamma Ray — луч энергии снаряд"
},
{
"category": "combo",
"name": "Ice Field",
"input": "↓ ↙ ← □",
"damage": "155",
"difficulty": "Easy",
"description": "Ice Field — ледяная ловушка"
},
{
"category": "combo",
"name": "cS BnB",
"input": "↓ □ ○ , ↓ ↘ → □ , ↓ ↙ ← □",
"damage": "215",
"difficulty": "Medium",
"description": "c.S,5HS,Gamma Ray,Ice Field"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "310",
"difficulty": "Hard",
"description": "c.S BnB в Gamma Burst"
},
{
"category": "overdrive",
"name": "Gamma Burst",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "380",
"difficulty": "Hard",
"description": "Overdrive — крылатый энергетический взрыв"
}
],
"Venom": [
{
"category": "combo",
"name": "Ball Formation",
"input": "↓ ↘ → □",
"damage": "130",
"difficulty": "Easy",
"description": "Ball — расстановка бильярдных шаров"
},
{
"category": "combo",
"name": "Carcass Raid",
"input": "↓ ↙ ← □",
"damage": "155",
"difficulty": "Easy",
"description": "Carcass Raid — удар по шару"
},
{
"category": "combo",
"name": "Ball BnB",
"input": "↓ ↘ → □ , ↓ □ ○ , ↓ ↙ ← □",
"damage": "215",
"difficulty": "Medium",
"description": "Ball расстановка, c.S,5HS,Carcass"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "305",
"difficulty": "Hard",
"description": "c.S BnB в Stinger Aim"
},
{
"category": "overdrive",
"name": "Stinger Aim",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "365",
"difficulty": "Hard",
"description": "Overdrive — шары со всех сторон"
}
],
"Elphelt": [
{
"category": "combo",
"name": "Miss Charlotte",
"input": "↓ ↘ → □",
"damage": "130",
"difficulty": "Easy",
"description": "Miss Charlotte — выстрел дробовиком"
},
{
"category": "combo",
"name": "Trias!",
"input": "↓ ↙ ← ○",
"damage": "150",
"difficulty": "Easy",
"description": "Trias! — удар букетом цветов"
},
{
"category": "combo",
"name": "Shotgun BnB",
"input": "↓ □ ○ , ↓ ↘ → □ , ↓ ↙ ← ○",
"damage": "210",
"difficulty": "Medium",
"description": "c.S,5HS,Miss Charlotte,Trias"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "295",
"difficulty": "Hard",
"description": "c.S BnB в Bomb Throw"
},
{
"category": "overdrive",
"name": "Red Hail",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "360",
"difficulty": "Hard",
"description": "Overdrive — бомбовый дождь"
}
],
"Unika": [
{
"category": "combo",
"name": "Light Slash",
"input": "□",
"damage": "100",
"difficulty": "Easy",
"description": "P — базовый быстрый удар"
},
{
"category": "combo",
"name": "Energy Ball",
"input": "↓ ↘ → □",
"damage": "135",
"difficulty": "Easy",
"description": "Energy Ball — снаряд"
},
{
"category": "combo",
"name": "cS BnB",
"input": "↓ □ ○ , ↓ ↘ → □ , → ↓ ↘ □",
"damage": "210",
"difficulty": "Medium",
"description": "c.S,5HS,Energy Ball,DP"
},
{
"category": "combo",
"name": "Full BnB",
"input": "↓ □ ○ , ↑ □ ↑ ○ , ↓ □ ○ , ↓ ↘ → ↓ ↘ → □",
"damage": "295",
"difficulty": "Hard",
"description": "c.S BnB в Overdrive"
},
{
"category": "overdrive",
"name": "Overdrive",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "360",
"difficulty": "Hard",
"description": "Overdrive — финальный удар Unika"
}
]
},
"Dragon Ball FighterZ": {
"Goku": [
{
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "150",
"difficulty": "Easy",
"description": "5L 5L 5M 5M 5H — универсальная базовая цепочка",
"category": "combo"
},
{
"name": "Kamehameha",
"input": "↓ ↘ → □",
"damage": "170",
"difficulty": "Easy",
"description": "Kamehameha — базовый снаряд",
"category": "combo"
},
{
"name": "SD Confirm",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕",
"damage": "230",
"difficulty": "Medium",
"description": "BnB стартер, Super Dash, продолжение в воздухе",
"category": "combo"
},
{
"name": "Air Route",
"input": "↑ □ ↑ ○ ↑ △ ↑ ✕, ↓ □ □ ○ ○ △",
"damage": "270",
"difficulty": "Medium",
"description": "Воздушная цепочка, приземление, BnB продолжение",
"category": "combo"
},
{
"name": "Kamehameha Ender",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕, ↓ ↘ → △",
"damage": "310",
"difficulty": "Hard",
"description": "BnB, Super Dash, воздух, Kamehameha финиш",
"category": "combo"
},
{
"name": "Level 3 Route",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕, ↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "BnB в Super Dash, Super Kamehameha (SA)",
"category": "combo"
},
{
"category": "super",
"name": "Super Kamehameha (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "Супер Lvl3 — максимальный урон, кансел из BnB"
}
],
"Vegeta": [
{
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "150",
"difficulty": "Easy",
"description": "5L 5L 5M 5M 5H — базовая цепочка",
"category": "combo"
},
{
"name": "Galick Gun",
"input": "↓ ↘ → ○",
"damage": "170",
"difficulty": "Easy",
"description": "Galick Gun — базовый снаряд",
"category": "combo"
},
{
"name": "SD Confirm",
"input": "↓ □ ○, ↗ □ ○ △ ✕",
"damage": "220",
"difficulty": "Medium",
"description": "2M, 2H, Super Dash, воздушная строка",
"category": "combo"
},
{
"name": "Big Bang Route",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕, ↓ ↙ ← ○",
"damage": "270",
"difficulty": "Medium",
"description": "BnB, Super Dash, Big Bang Attack финиш",
"category": "combo"
},
{
"name": "Corner BnB",
"input": "↓ □ ○, ○, ↗ □ ○ △ ✕, ↓ ↙ ← ○",
"damage": "310",
"difficulty": "Hard",
"description": "2M, 5M, Super Dash, Big Bang",
"category": "combo"
},
{
"name": "Final Flash",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕, ↓ ↘ → ↓ ↘ → ○",
"damage": "400",
"difficulty": "Hard",
"description": "BnB, Super Dash, Final Flash (SA)",
"category": "combo"
},
{
"category": "super",
"name": "Final Flash (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → ○",
"damage": "400",
"difficulty": "Hard",
"description": "Супер Lvl3 — Final Flash в полный экран"
}
],
"Gohan": [
{
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "150",
"difficulty": "Easy",
"description": "Базовая пятиударная цепочка",
"category": "combo"
},
{
"name": "Charge Shot",
"input": "↓ ↘ → □",
"damage": "160",
"difficulty": "Easy",
"description": "Masenko — снаряд сверху вниз",
"category": "combo"
},
{
"name": "SD Confirm",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕",
"damage": "225",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздушная строка",
"category": "combo"
},
{
"name": "Teen Gohan",
"input": "↓ □ ○, ○ ○, ↗ □ ○ △",
"damage": "265",
"difficulty": "Medium",
"description": "2M, 2H, Super Dash, воздух",
"category": "combo"
},
{
"name": "Unlock Route",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕, ↓ ↘ → □",
"damage": "305",
"difficulty": "Hard",
"description": "BnB, Super Dash, Masenko финиш",
"category": "combo"
},
{
"name": "Level 3 Route",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕, ↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "BnB в Father-Son Kamehameha (SA)",
"category": "combo"
},
{
"category": "super",
"name": "Father-Son Kamehameha (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "Супер Lvl3 — командный Kamehameha"
}
],
"Frieza": [
{
"name": "Death Beam",
"input": "↓ ↘ → □",
"damage": "140",
"difficulty": "Easy",
"description": "Death Beam — быстрый снаряд",
"category": "combo"
},
{
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "150",
"difficulty": "Easy",
"description": "Базовая пятиударная цепочка",
"category": "combo"
},
{
"name": "Death Saucer",
"input": "↓ ↙ ← ○",
"damage": "185",
"difficulty": "Medium",
"description": "Death Saucer — снаряд-диск",
"category": "combo"
},
{
"name": "SD Confirm",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕",
"damage": "225",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух",
"category": "combo"
},
{
"name": "Beam Route",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕, ↓ ↘ → □",
"damage": "295",
"difficulty": "Hard",
"description": "BnB, Super Dash, Death Beam финиш",
"category": "combo"
},
{
"name": "Death Ball",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕, ↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "BnB в Supernova (SA)",
"category": "combo"
},
{
"category": "super",
"name": "Supernova (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "Супер Lvl3 — планетарный взрыв"
}
],
"Cell": [
{
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "150",
"difficulty": "Easy",
"description": "Базовая цепочка",
"category": "combo"
},
{
"name": "Energy Field",
"input": "↓ ↘ → □",
"damage": "155",
"difficulty": "Easy",
"description": "Perfect Shot — снаряд",
"category": "combo"
},
{
"name": "Tail Grab",
"input": "↓ ↙ ← □",
"damage": "190",
"difficulty": "Medium",
"description": "Drain Charge — захват хвостом",
"category": "combo"
},
{
"name": "SD Confirm",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕",
"damage": "230",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух",
"category": "combo"
},
{
"name": "Perfect Cell",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕, ↓ ↘ → □",
"damage": "295",
"difficulty": "Hard",
"description": "BnB, Super Dash, Perfect Shot финиш",
"category": "combo"
},
{
"name": "Solar Kamehameha",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕, ↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "BnB в Solar Kamehameha (SA)",
"category": "combo"
},
{
"category": "super",
"name": "Solar Kamehameha (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "Супер Lvl3 — Perfect Cell максимум"
}
],
"Piccolo": [
{
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "145",
"difficulty": "Easy",
"description": "Базовая цепочка",
"category": "combo"
},
{
"name": "Special Beam",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "175",
"difficulty": "Easy",
"description": "Special Beam Cannon — мощный снаряд",
"category": "combo"
},
{
"name": "Arm Extend",
"input": "↓ ↘ → ○",
"damage": "160",
"difficulty": "Easy",
"description": "Light Grenade — растяжение руки",
"category": "combo"
},
{
"name": "SD Confirm",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕",
"damage": "225",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух",
"category": "combo"
},
{
"name": "Hellzone Route",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕, ↓ ↙ ← ↓ ↙ ← □",
"damage": "295",
"difficulty": "Hard",
"description": "BnB, Super Dash, Hellzone Grenade",
"category": "combo"
},
{
"name": "Level 3 Route",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕, ↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "BnB в True Rollout (SA)",
"category": "combo"
},
{
"category": "super",
"name": "True Rollout (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "Супер Lvl3 — гигантская форма"
}
],
"Android 18": [
{
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "148",
"difficulty": "Easy",
"description": "Базовая цепочка",
"category": "combo"
},
{
"name": "Barrier",
"input": "↓ ↙ ← □",
"damage": "140",
"difficulty": "Easy",
"description": "Accel Dance — снаряд-барьер",
"category": "combo"
},
{
"name": "16 Assist",
"input": "↓ ↘ → □",
"damage": "165",
"difficulty": "Easy",
"description": "Infinity Bullet — серия энергошаров",
"category": "combo"
},
{
"name": "SD Confirm",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕",
"damage": "225",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух",
"category": "combo"
},
{
"name": "Combo Route",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕, ↓ ↙ ← □",
"damage": "290",
"difficulty": "Hard",
"description": "BnB, Super Dash, Accel Dance финиш",
"category": "combo"
},
{
"name": "Level 3 Route",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕, ↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "BnB в Pretty Energy Cannon (SA)",
"category": "combo"
},
{
"category": "super",
"name": "Pretty Energy Cannon (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "Супер Lvl3 — массированный энергоудар"
}
],
"Broly": [
{
"name": "Gigantic Strike",
"input": "↓ ↘ → □",
"damage": "175",
"difficulty": "Easy",
"description": "Gigantic Strike — мощный рывок",
"category": "combo"
},
{
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "160",
"difficulty": "Easy",
"description": "Базовая цепочка — медленнее других",
"category": "combo"
},
{
"name": "Eraser Cannon",
"input": "↓ ↙ ← ○",
"damage": "185",
"difficulty": "Medium",
"description": "Eraser Cannon — зелёный энергошар",
"category": "combo"
},
{
"name": "SD Confirm",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕",
"damage": "240",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух",
"category": "combo"
},
{
"name": "Berserk Route",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕, ↓ ↘ → □",
"damage": "310",
"difficulty": "Hard",
"description": "BnB, Super Dash, Gigantic Strike финиш",
"category": "combo"
},
{
"name": "Gigantic Roar",
"input": "□ □ ○ ○ △, ↗ □ ○ △ ✕, ↓ ↘ → ↓ ↘ → □",
"damage": "420",
"difficulty": "Hard",
"description": "BnB в Gigantic Roar (SA) — максимальный урон",
"category": "combo"
},
{
"category": "super",
"name": "Gigantic Roar (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "420",
"difficulty": "Hard",
"description": "Супер Lvl3 — максимальный урон в игре"
}
],
"Trunks": [
{
"category": "combo",
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "150",
"difficulty": "Easy",
"description": "Базовая пятиударная цепочка"
},
{
"category": "combo",
"name": "Burning Attack",
"input": "↓ ↘ → □",
"damage": "165",
"difficulty": "Easy",
"description": "Burning Attack — снаряд"
},
{
"category": "combo",
"name": "SD Confirm",
"input": "□ □ ○ ○ △ , ↗ □ ○ △ ✕",
"damage": "225",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух"
},
{
"category": "combo",
"name": "Sword Route",
"input": "□ □ ○ ○ △ , ↗ □ ○ △ ✕ , ↓ ↘ → ○",
"damage": "290",
"difficulty": "Hard",
"description": "BnB, Super Dash, Heat Dome Attack"
},
{
"category": "super",
"name": "Heat Dome (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → ○",
"damage": "400",
"difficulty": "Hard",
"description": "Супер Lvl3 — удар мечом с разворота"
}
],
"Gotenks": [
{
"category": "combo",
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "150",
"difficulty": "Easy",
"description": "Базовая цепочка"
},
{
"category": "combo",
"name": "Super Ghost",
"input": "↓ ↙ ← □",
"damage": "160",
"difficulty": "Easy",
"description": "Super Ghost Kamikaze — призрак снаряд"
},
{
"category": "combo",
"name": "SD Confirm",
"input": "□ □ ○ ○ △ , ↗ □ ○ △ ✕",
"damage": "225",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух"
},
{
"category": "combo",
"name": "Ghost Route",
"input": "□ □ ○ ○ △ , ↗ □ ○ △ ✕ , ↓ ↙ ← □",
"damage": "290",
"difficulty": "Hard",
"description": "BnB, Super Dash, Ghost Attack"
},
{
"category": "super",
"name": "Splitting Headache (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "Супер Lvl3 — взрывной финиш"
}
],
"Nappa": [
{
"category": "combo",
"name": "Break Strike",
"input": "□ □ ○ ○ △",
"damage": "155",
"difficulty": "Easy",
"description": "Базовая мощная цепочка"
},
{
"category": "combo",
"name": "Blazing Storm",
"input": "↓ ↘ → □",
"damage": "175",
"difficulty": "Easy",
"description": "Blazing Storm — снаряд"
},
{
"category": "combo",
"name": "Saibamen",
"input": "↓ ↙ ← □",
"damage": "130",
"difficulty": "Easy",
"description": "Saibamen Set — вызов сайбаменов"
},
{
"category": "combo",
"name": "SD Confirm",
"input": "□ □ ○ ○ △ , ↗ □ ○ △ ✕",
"damage": "230",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух"
},
{
"category": "super",
"name": "Giant Storm (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "420",
"difficulty": "Hard",
"description": "Супер Lvl3 — гигантская форма"
}
],
"Hit": [
{
"category": "combo",
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "145",
"difficulty": "Easy",
"description": "Базовая цепочка"
},
{
"category": "combo",
"name": "Flash Fist",
"input": "↓ ↘ → □",
"damage": "160",
"difficulty": "Easy",
"description": "Flash Fist Crush — рывок атака"
},
{
"category": "combo",
"name": "Time Skip",
"input": "↓ ↙ ← □",
"damage": "155",
"difficulty": "Easy",
"description": "Time Skip — замедление времени"
},
{
"category": "combo",
"name": "SD Confirm",
"input": "□ □ ○ ○ △ , ↗ □ ○ △ ✕",
"damage": "220",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух"
},
{
"category": "super",
"name": "Pure Progress (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "Супер Lvl3 — убийственная эффективность"
}
],
"Beerus": [
{
"category": "combo",
"name": "God of Destruction",
"input": "□ □ ○ ○ △",
"damage": "150",
"difficulty": "Easy",
"description": "Базовая цепочка"
},
{
"category": "combo",
"name": "Sphere of Destruction",
"input": "↓ ↘ → □",
"damage": "175",
"difficulty": "Easy",
"description": "Sphere of Destruction — снаряд"
},
{
"category": "combo",
"name": "Hakai",
"input": "↓ ↙ ← □",
"damage": "200",
"difficulty": "Easy",
"description": "Hakai — разрушающий удар"
},
{
"category": "combo",
"name": "SD Confirm",
"input": "□ □ ○ ○ △ , ↗ □ ○ △ ✕",
"damage": "235",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух"
},
{
"category": "super",
"name": "Universe of Destruction (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "420",
"difficulty": "Hard",
"description": "Супер Lvl3 — планетарное разрушение"
}
],
"Adult Gohan": [
{
"category": "combo",
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "150",
"difficulty": "Easy",
"description": "Базовая цепочка"
},
{
"category": "combo",
"name": "Senko Blast",
"input": "↓ ↘ → □",
"damage": "165",
"difficulty": "Easy",
"description": "Senko Blast — быстрый снаряд"
},
{
"category": "combo",
"name": "SD Confirm",
"input": "□ □ ○ ○ △ , ↗ □ ○ △ ✕",
"damage": "225",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух"
},
{
"category": "combo",
"name": "Unlock Potential",
"input": "□ □ ○ ○ △ , ↗ □ ○ △ ✕ , ↓ ↘ → △",
"damage": "295",
"difficulty": "Hard",
"description": "BnB, Super Dash, Explosive Madan"
},
{
"category": "super",
"name": "Ultimate Gohan Charge (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "Супер Lvl3 — финальный заряд взрослого Гохана"
}
],
"Bardock": [
{
"category": "combo",
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "150",
"difficulty": "Easy",
"description": "Базовая цепочка"
},
{
"category": "combo",
"name": "Rebellion Spear",
"input": "↓ ↘ → □",
"damage": "165",
"difficulty": "Easy",
"description": "Rebellion Spear — снаряд"
},
{
"category": "combo",
"name": "SD Confirm",
"input": "□ □ ○ ○ △ , ↗ □ ○ △ ✕",
"damage": "225",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух"
},
{
"category": "super",
"name": "Revenger (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "Супер Lvl3 — Final Spirit Cannon"
}
],
"Zamasu": [
{
"category": "combo",
"name": "Holy Light",
"input": "↓ ↘ → □",
"damage": "160",
"difficulty": "Easy",
"description": "Holy Light Grenade — снаряд"
},
{
"category": "combo",
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "150",
"difficulty": "Easy",
"description": "Базовая цепочка"
},
{
"category": "combo",
"name": "SD Confirm",
"input": "□ □ ○ ○ △ , ↗ □ ○ △ ✕",
"damage": "225",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух"
},
{
"category": "super",
"name": "Divine Wrath (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "Супер Lvl3 — божественный гнев"
}
],
"Gogeta": [
{
"category": "combo",
"name": "Stardust Fall",
"input": "↓ ↘ → □",
"damage": "175",
"difficulty": "Easy",
"description": "Stardust Fall — мощный снаряд"
},
{
"category": "combo",
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "155",
"difficulty": "Easy",
"description": "Базовая цепочка"
},
{
"category": "combo",
"name": "SD Confirm",
"input": "□ □ ○ ○ △ , ↗ □ ○ △ ✕",
"damage": "235",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух"
},
{
"category": "super",
"name": "Soul Punisher (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "430",
"difficulty": "Hard",
"description": "Супер Lvl3 — Stardust Breaker"
}
],
"Vegito": [
{
"category": "combo",
"name": "Spirit Sword",
"input": "↓ ↘ → □",
"damage": "175",
"difficulty": "Easy",
"description": "Sword of Hope — Ki лезвие"
},
{
"category": "combo",
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "155",
"difficulty": "Easy",
"description": "Базовая цепочка"
},
{
"category": "combo",
"name": "SD Confirm",
"input": "□ □ ○ ○ △ , ↗ □ ○ △ ✕",
"damage": "235",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух"
},
{
"category": "super",
"name": "Final Kamehameha (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "430",
"difficulty": "Hard",
"description": "Супер Lvl3 — Final Kamehameha"
}
],
"Cooler": [
{
"category": "combo",
"name": "Supernova",
"input": "↓ ↘ → □",
"damage": "165",
"difficulty": "Easy",
"description": "Supernova — мощный снаряд"
},
{
"category": "combo",
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "150",
"difficulty": "Easy",
"description": "Базовая цепочка"
},
{
"category": "combo",
"name": "SD Confirm",
"input": "□ □ ○ ○ △ , ↗ □ ○ △ ✕",
"damage": "225",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух"
},
{
"category": "super",
"name": "Death Flash (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "410",
"difficulty": "Hard",
"description": "Супер Lvl3 — финальная смерть"
}
],
"Kefla": [
{
"category": "combo",
"name": "Gigantic Blast",
"input": "↓ ↘ → □",
"damage": "170",
"difficulty": "Easy",
"description": "Gigantic Blast — мощный снаряд"
},
{
"category": "combo",
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "152",
"difficulty": "Easy",
"description": "Базовая цепочка"
},
{
"category": "combo",
"name": "SD Confirm",
"input": "□ □ ○ ○ △ , ↗ □ ○ △ ✕",
"damage": "230",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух"
},
{
"category": "super",
"name": "Gigantic Rage (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "415",
"difficulty": "Hard",
"description": "Супер Lvl3 — сила двух саянок"
}
],
"Goku Black": [
{
"category": "combo",
"name": "Divine Slash",
"input": "↓ ↘ → □",
"damage": "165",
"difficulty": "Easy",
"description": "Slash — Ki лезвие"
},
{
"category": "combo",
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "150",
"difficulty": "Easy",
"description": "Базовая цепочка"
},
{
"category": "combo",
"name": "SD Confirm",
"input": "□ □ ○ ○ △ , ↗ □ ○ △ ✕",
"damage": "225",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух"
},
{
"category": "super",
"name": "Holy Wrath (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "410",
"difficulty": "Hard",
"description": "Супер Lvl3 — Holy Light Grenade максимум"
}
],
"Android 21": [
{
"category": "combo",
"name": "Conquer Ball",
"input": "↓ ↙ ← □",
"damage": "155",
"difficulty": "Easy",
"description": "Conquer Ball — кражет способности"
},
{
"category": "combo",
"name": "Basic BnB",
"input": "□ □ ○ ○ △",
"damage": "148",
"difficulty": "Easy",
"description": "Базовая цепочка"
},
{
"category": "combo",
"name": "SD Confirm",
"input": "□ □ ○ ○ △ , ↗ □ ○ △ ✕",
"damage": "225",
"difficulty": "Medium",
"description": "BnB, Super Dash, воздух"
},
{
"category": "super",
"name": "Sweet Tooth (Lvl3)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "415",
"difficulty": "Hard",
"description": "Супер Lvl3 — превращает в мармелад"
}
]
},
"Fatal Fury: City of the Wolves": {
"Terry Bogard": [
{
"category": "combo",
"name": "Burn Knuckle Route",
"input": "↓ □ ~ ↓ ↙ ← □",
"damage": "180",
"difficulty": "Easy",
"description": "cr.LP, Burn Knuckle (214LP) — основной быстрый пандж"
},
{
"category": "combo",
"name": "Power Wave BnB",
"input": "□ △ ~ ↓ ↘ → □",
"damage": "210",
"difficulty": "Easy",
"description": "5LP, 5HP, Power Wave (236LP) — зоннинг строка"
},
{
"category": "combo",
"name": "Power Dunk Confirm",
"input": "□ △ ~ → ↓ ↘ ✕",
"damage": "250",
"difficulty": "Medium",
"description": "5LP, 5HP, Power Dunk (623HK) — лаунч финиш"
},
{
"category": "combo",
"name": "Crack Shoot Loop",
"input": "□ △ ~ ↓ ↙ ← ✕ ~ ↓ ↙ ← □",
"damage": "280",
"difficulty": "Medium",
"description": "Crack Shoot (214HK), Burn Knuckle финиш"
},
{
"category": "combo",
"name": "REV BnB",
"input": "□ △ ~ ↓ ↙ ← □ + R2 ~ → ↓ ↘ ✕",
"damage": "320",
"difficulty": "Hard",
"description": "REV Burn Knuckle (214LP+R2), Power Dunk финиш"
},
{
"category": "combo",
"name": "Full S.P.G. Route",
"input": "□ △ ~ ↓ ↙ ← □ + R2 ~ ↓ ↙ ← ✕ + R2 ~ → ↓ ↘ ✕",
"damage": "370",
"difficulty": "Hard",
"description": "Официальный PS Blog маршрут — REV Burn Knuckle, REV Crack Shoot, Power Dunk"
},
{
"category": "rev_art",
"name": "REV Power Wave",
"input": "↓ ↘ → □ + R2",
"damage": "200",
"difficulty": "Easy",
"description": "Усиленный Power Wave — длинный снаряд с нокдауном"
},
{
"category": "rev_art",
"name": "REV Burning Wave",
"input": "↓ ↙ ← ↙ ↓ ↘ → □ + R2",
"damage": "280",
"difficulty": "Medium",
"description": "REV Burning Wave — огненная волна по всему экрану"
},
{
"category": "super",
"name": "Cosmic Strike Geyser",
"input": "↓ ↙ ← ↙ ↓ ↘ → □",
"damage": "420",
"difficulty": "Hard",
"description": "Super — Buster Wolf + финальный гейзер. Официальный финиш из PS Blog"
}
],
"Rock Howard": [
{
"category": "combo",
"name": "Hard Edge Starter",
"input": "↓ □ ~ ↓ ↘ → □",
"damage": "185",
"difficulty": "Easy",
"description": "cr.LP, Hard Edge (236LP) — базовый пандж"
},
{
"category": "combo",
"name": "Rage Run Layup",
"input": "□ △ ~ → △ + R2 ~ ↓ △",
"damage": "220",
"difficulty": "Easy",
"description": "5LP, 5HP, REV Rage Run Type: Layup — угловой давящий маршрут"
},
{
"category": "combo",
"name": "Rising Tackle BnB",
"input": "□ △ ~ ↑ △ ~ ↓ ↘ → □",
"damage": "260",
"difficulty": "Medium",
"description": "5LP, HP Rising Tackle (держи ↓, ↑HP), Reppuu Ken финиш"
},
{
"category": "combo",
"name": "REV Hard Edge Loop",
"input": "□ △ ~ ↓ ↘ → □ + R2 ~ ↑ △ ~ ↓ ↘ → □",
"damage": "300",
"difficulty": "Medium",
"description": "REV Hard Edge, Rising Tackle подхват, Reppuu Ken"
},
{
"category": "combo",
"name": "Full REV Route",
"input": "□ △ ~ ↓ ↘ → □ + R2 ~ → △ + R2 ~ ↑ △ ~ ↓ ↘ → □",
"damage": "355",
"difficulty": "Hard",
"description": "PS Blog маршрут — REV Hard Edge, REV Rage Run Layup, Rising Tackle, Reppuu Ken"
},
{
"category": "combo",
"name": "Corner BnB",
"input": "↓ △ ~ ↓ ↘ → □ + R2 ~ ↑ △ + R2 ~ ↓ ↘ → □",
"damage": "380",
"difficulty": "Hard",
"description": "Угловой маршрут с двойным REV"
},
{
"category": "rev_art",
"name": "REV Shippuu Ken",
"input": "↓ ↘ → △ + R2",
"damage": "210",
"difficulty": "Easy",
"description": "Усиленный снаряд — пробивает гард на близкой дистанции"
},
{
"category": "rev_art",
"name": "REV Rising Tackle",
"input": "↑ △ + R2",
"damage": "260",
"difficulty": "Medium",
"description": "Усиленный Rising Tackle — анти-эйр с огромным хитбоксом"
},
{
"category": "super",
"name": "Raging Storm",
"input": "↙ ↓ ↘ → ↗ ↑ ↖ □",
"damage": "430",
"difficulty": "Hard",
"description": "Финальный супер из PS Blog — геезовский Raging Storm наследника"
}
],
"Mai Shiranui": [
{
"category": "combo",
"name": "Ryuuenbu Starter",
"input": "↓ □ ~ ↓ ↘ → □",
"damage": "170",
"difficulty": "Easy",
"description": "cr.LP, Ryuuenbu (236LP) — базовый снаряд-веер"
},
{
"category": "combo",
"name": "Hana Arashi BnB",
"input": "○ ✕ ~ ↓ ↙ ← ○",
"damage": "210",
"difficulty": "Easy",
"description": "5LK, 5HK, Hana Arashi (214LK) — рывок-удар ногой"
},
{
"category": "combo",
"name": "Sayo Chidori Combo",
"input": "○ ✕ ~ ↓ ↘ → ✕ ~ ↓ ↙ ← ○",
"damage": "255",
"difficulty": "Medium",
"description": "Sayo Chidori (236HK), Hana Arashi финиш"
},
{
"category": "combo",
"name": "REV Ryuuenbu BnB",
"input": "✕ ~ ↓ ↘ → □ + R2 ~ ↓ ↙ ← ✕ + R2",
"damage": "300",
"difficulty": "Medium",
"description": "PS Blog маршрут — REV Ryuuenbu, REV Sayo Chidori"
},
{
"category": "combo",
"name": "Shinobi Full Route",
"input": "✕ ~ ↓ ↘ → □ + R2 ~ ↓ ↙ ← ✕ + R2 ~ ↓ ↙ ← ✕",
"damage": "360",
"difficulty": "Hard",
"description": "Официальный PS Blog маршрут Mai — REV цепочка, финиш Hissatsu Shinobi Bachi"
},
{
"category": "combo",
"name": "Corner REV Route",
"input": "↓ ✕ ~ ↓ ↘ → □ + R2 ~ ↑ ↙ □ ~ ↓ ↙ ← ✕ + R2",
"damage": "390",
"difficulty": "Hard",
"description": "Угловой маршрут с прыжком и двойным REV"
},
{
"category": "rev_art",
"name": "REV Ryuuenbu",
"input": "↓ ↘ → □ + R2",
"damage": "220",
"difficulty": "Easy",
"description": "Усиленный Ryuuenbu — огненный рывок сквозь гард"
},
{
"category": "rev_art",
"name": "REV Hissatsu Shinobi Bachi",
"input": "↓ ↙ ← ✕ + R2",
"damage": "270",
"difficulty": "Medium",
"description": "Усиленный удар ногой — большой нокбэк в угол"
},
{
"category": "super",
"name": "Kagerou no Mai",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "440",
"difficulty": "Hard",
"description": "Super — танцующий огненный финиш, официальный из PS Blog"
}
],
"Tizoc": [
{
"category": "combo",
"name": "Griffon Attack",
"input": "□ △ ~ ↓ ↘ → □",
"damage": "190",
"difficulty": "Easy",
"description": "5LP, 5HP, Griffon Attack (236LP) — рывок захват"
},
{
"category": "combo",
"name": "Bird Dive",
"input": "↑ □ ~ ↓ ↘ → △",
"damage": "230",
"difficulty": "Medium",
"description": "Прыжок, Bird Dive (236HP) — воздушный нырок"
},
{
"category": "combo",
"name": "REV Griffon Route",
"input": "□ △ ~ ↓ ↘ → □ + R2 ~ ↓ ↘ → △",
"damage": "290",
"difficulty": "Medium",
"description": "REV Griffon Attack, HP Griffon финиш"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ ~ ↓ ↘ → □ + R2 ~ ↑ △ ~ ↓ ↘ → □ + R2",
"damage": "350",
"difficulty": "Hard",
"description": "REV Griffon, Bird Dive продолжение, REV финиш"
},
{
"category": "rev_art",
"name": "REV Griffon Attack",
"input": "↓ ↘ → □ + R2",
"damage": "250",
"difficulty": "Easy",
"description": "Усиленный рывок захват с бронёй"
},
{
"category": "super",
"name": "Greatest Griffon Slam",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "430",
"difficulty": "Hard",
"description": "Super — финальный гриффонный захват с slam"
}
],
"Hotaru Futaba": [
{
"category": "combo",
"name": "Ko-bi Kyaku",
"input": "□ △ ~ ↓ ↙ ← ✕",
"damage": "180",
"difficulty": "Easy",
"description": "5LP, 5HP, Ko-bi Kyaku (214HK) — удар ногой скольжение"
},
{
"category": "combo",
"name": "Senkyuuтай BnB",
"input": "↓ □ ~ ↓ ↘ → □ ~ ↓ ↙ ← ✕",
"damage": "220",
"difficulty": "Medium",
"description": "cr.LP, Futaba-ryu (236LP), Ko-bi Kyaku"
},
{
"category": "combo",
"name": "REV Route",
"input": "□ △ ~ ↓ ↘ → □ + R2 ~ ↓ ↙ ← ✕ + R2",
"damage": "285",
"difficulty": "Medium",
"description": "REV Futaba-ryu, REV Ko-bi Kyaku финиш"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ ~ ↓ ↘ → □ + R2 ~ □ △ ~ ↓ ↙ ← ✕ + R2",
"damage": "340",
"difficulty": "Hard",
"description": "REV строка, продолжение, REV Ko-bi Kyaku"
},
{
"category": "rev_art",
"name": "REV Futaba-ryu",
"input": "↓ ↘ → □ + R2",
"damage": "230",
"difficulty": "Easy",
"description": "Усиленный снаряд — пронизывающий удар ладонью"
},
{
"category": "super",
"name": "Sen'en Geki",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "410",
"difficulty": "Hard",
"description": "Super — серия стремительных ударов ладонями"
}
],
"Kevin Rian": [
{
"category": "combo",
"name": "Tackle Rush",
"input": "→ → □",
"damage": "175",
"difficulty": "Easy",
"description": "ff+LP — рывок удар, безопасный подход"
},
{
"category": "combo",
"name": "Jab String",
"input": "□ □ △",
"damage": "200",
"difficulty": "Easy",
"description": "LP, LP, HP — базовая быстрая строка"
},
{
"category": "combo",
"name": "Slide Kick",
"input": "↓ ✕ ~ ↓ ↘ → □",
"damage": "235",
"difficulty": "Medium",
"description": "cr.HK подсечка, REV продолжение"
},
{
"category": "combo",
"name": "REV Tackle BnB",
"input": "□ □ △ ~ → → □ + R2 ~ ↓ ↘ → □",
"damage": "290",
"difficulty": "Hard",
"description": "Строка, REV Tackle Rush, финиш снарядом"
},
{
"category": "rev_art",
"name": "REV Power Tackle",
"input": "→ → □ + R2",
"damage": "240",
"difficulty": "Easy",
"description": "Усиленный рывок — сбивает с ног"
},
{
"category": "super",
"name": "South Town Justice",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "420",
"difficulty": "Hard",
"description": "Super — серия ударов с финальным захватом"
}
],
"Vox Reaper": [
{
"category": "combo",
"name": "Reaper Slash",
"input": "□ △ ~ ↓ ↘ → □",
"damage": "195",
"difficulty": "Easy",
"description": "5LP, 5HP, Reaper Slash (236LP) — косящий удар"
},
{
"category": "combo",
"name": "Shadow Dive",
"input": "↓ □ ~ ↓ ↙ ← △",
"damage": "220",
"difficulty": "Medium",
"description": "cr.LP, Shadow Dive (214HP) — телепорт атака"
},
{
"category": "combo",
"name": "REV Reaper BnB",
"input": "□ △ ~ ↓ ↘ → □ + R2 ~ ↓ ↙ ← △ + R2",
"damage": "290",
"difficulty": "Hard",
"description": "REV Reaper Slash, REV Shadow Dive финиш"
},
{
"category": "rev_art",
"name": "REV Shadow Dive",
"input": "↓ ↙ ← △ + R2",
"damage": "250",
"difficulty": "Medium",
"description": "Усиленный телепорт — удар с тёмной аурой"
},
{
"category": "super",
"name": "Death Harvest",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "430",
"difficulty": "Hard",
"description": "Super — тёмный вихрь ударов со смертной жатвой"
}
],
"B. Jenet": [
{
"category": "combo",
"name": "Frolicking Flora",
"input": "□ △ ~ ↓ ↘ → □",
"damage": "185",
"difficulty": "Easy",
"description": "5LP, 5HP, Frolicking Flora (236LP) — воздушная атака"
},
{
"category": "combo",
"name": "Geyser Breath",
"input": "↓ □ ~ ↓ ↙ ← △",
"damage": "210",
"difficulty": "Easy",
"description": "cr.LP, Geyser Breath (214HP) — удар с водяной волной"
},
{
"category": "combo",
"name": "REV Flora BnB",
"input": "□ △ ~ ↓ ↘ → □ + R2 ~ ↓ ↙ ← △ + R2",
"damage": "280",
"difficulty": "Medium",
"description": "REV Frolicking Flora, REV Geyser Breath"
},
{
"category": "combo",
"name": "Air Juggle Route",
"input": "↑ □ ~ ↓ ↘ → □ + R2 ~ □ △ ~ ↓ ↙ ← △",
"damage": "330",
"difficulty": "Hard",
"description": "j.LP, REV Flora, строка, Geyser финиш"
},
{
"category": "rev_art",
"name": "REV Frolicking Flora",
"input": "↓ ↘ → □ + R2",
"damage": "240",
"difficulty": "Easy",
"description": "Усиленная воздушная атака с большим хитбоксом"
},
{
"category": "super",
"name": "Brise Fatale",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "420",
"difficulty": "Hard",
"description": "Super — пиратский финальный удар с волной"
}
],
"Gato": [
{
"category": "combo",
"name": "Shien Kick",
"input": "□ △ , ↓ ↘ → ✕",
"damage": "195",
"difficulty": "Easy",
"description": "Строка, Shien Kick (QCF+HK)"
},
{
"category": "combo",
"name": "Gou Ryu Sen",
"input": "↓ ↙ ← □",
"damage": "160",
"difficulty": "Easy",
"description": "Gou Ryu Sen — удар ладонью"
},
{
"category": "combo",
"name": "REV BnB",
"input": "□ △ , ↓ ↘ → ✕ + R2 , ↓ ↙ ← □",
"damage": "285",
"difficulty": "Hard",
"description": "REV Shien Kick, Gou Ryu Sen"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ↓ ↘ → ✕ + R2 , □ △ , ↓ ↙ ← □",
"damage": "335",
"difficulty": "Hard",
"description": "Полный BnB Gato"
},
{
"category": "rev_art",
"name": "REV Gou Ryu Sen",
"input": "↓ ↙ ← □ + R2",
"damage": "240",
"difficulty": "Medium",
"description": "Усиленный удар ладонью — сбивает с ног"
},
{
"category": "super",
"name": "Deadly Rave Neo",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "420",
"difficulty": "Hard",
"description": "Super — серия смертоносных ударов"
}
],
"Billy Kane": [
{
"category": "combo",
"name": "Staff Thrust",
"input": "□ △ , ← → □",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Cane Thrust (BF1)"
},
{
"category": "combo",
"name": "Spinning Staff",
"input": "↓ ↙ ← ○",
"damage": "165",
"difficulty": "Easy",
"description": "Whirlwind Staff — круговой удар"
},
{
"category": "combo",
"name": "Fire BnB",
"input": "□ △ , ← → □ + R2 , ↓ ↙ ← ○",
"damage": "280",
"difficulty": "Hard",
"description": "REV Cane Thrust, Spinning Staff"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ← → □ + R2 , □ △ , ↓ ↙ ← ○",
"damage": "325",
"difficulty": "Hard",
"description": "Полный BnB Billy Kane"
},
{
"category": "rev_art",
"name": "REV Cane Thrust",
"input": "← → □ + R2",
"damage": "235",
"difficulty": "Medium",
"description": "Усиленный огненный удар посохом"
},
{
"category": "super",
"name": "Blaze of Glory",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "415",
"difficulty": "Hard",
"description": "Super — огненный вихрь посохом"
}
],
"Kim Dong Hwan": [
{
"category": "combo",
"name": "Air Raid Kick",
"input": "□ △ , ↓ ↘ → ✕",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Air Raid Kick (QCF+HK)"
},
{
"category": "combo",
"name": "Electric Heel",
"input": "↓ ↙ ← ✕",
"damage": "160",
"difficulty": "Easy",
"description": "Electric Heel Kick — удар с электро"
},
{
"category": "combo",
"name": "REV BnB",
"input": "□ △ , ↓ ↘ → ✕ + R2 , ↓ ↙ ← ✕",
"damage": "280",
"difficulty": "Hard",
"description": "REV Air Raid, Electric Heel"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ↓ ↘ → ✕ + R2 , □ △ , ↓ ↙ ← ✕",
"damage": "325",
"difficulty": "Hard",
"description": "Полный BnB Kim Dong Hwan"
},
{
"category": "rev_art",
"name": "REV Air Raid",
"input": "↓ ↘ → ✕ + R2",
"damage": "235",
"difficulty": "Medium",
"description": "Усиленный прыжковый удар ногой"
},
{
"category": "super",
"name": "Hou'ou Kyaku",
"input": "↓ ↘ → ↓ ↘ → ✕",
"damage": "420",
"difficulty": "Hard",
"description": "Super — феникс серия ударов ногой"
}
],
"Marco Rodrigues": [
{
"category": "combo",
"name": "Capoeira Sweep",
"input": "□ △ , ↓ ↙ ← ✕",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Capoeira Sweep (DB+HK)"
},
{
"category": "combo",
"name": "Slide Kick",
"input": "↓ ↘ → ✕",
"damage": "165",
"difficulty": "Easy",
"description": "Slide Kick — подсечка вперёд"
},
{
"category": "combo",
"name": "REV BnB",
"input": "□ △ , ↓ ↙ ← ✕ + R2 , ↓ ↘ → ✕",
"damage": "280",
"difficulty": "Hard",
"description": "REV Sweep, Slide Kick"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ↓ ↙ ← ✕ + R2 , □ △ , ↓ ↘ → ✕",
"damage": "325",
"difficulty": "Hard",
"description": "Полный BnB Marco"
},
{
"category": "rev_art",
"name": "REV Capoeira",
"input": "↓ ↙ ← ✕ + R2",
"damage": "235",
"difficulty": "Medium",
"description": "Усиленный capoeira удар"
},
{
"category": "super",
"name": "Martial Arts Special",
"input": "↓ ↘ → ↓ ↘ → ✕",
"damage": "415",
"difficulty": "Hard",
"description": "Super — микс capoeira и muay thai"
}
],
"Preecha": [
{
"category": "combo",
"name": "Muay Thai Knee",
"input": "□ △ , ↓ ↘ → ○",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Muay Thai Knee (QCF+LK)"
},
{
"category": "combo",
"name": "Tornado Kick",
"input": "↓ ↙ ← ✕",
"damage": "170",
"difficulty": "Easy",
"description": "Tornado Kick — вращающийся удар"
},
{
"category": "combo",
"name": "REV BnB",
"input": "□ △ , ↓ ↘ → ○ + R2 , ↓ ↙ ← ✕",
"damage": "280",
"difficulty": "Hard",
"description": "REV Knee, Tornado Kick"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ↓ ↘ → ○ + R2 , □ △ , ↓ ↙ ← ✕",
"damage": "325",
"difficulty": "Hard",
"description": "Полный BnB Preecha"
},
{
"category": "rev_art",
"name": "REV Knee Rush",
"input": "↓ ↘ → ○ + R2",
"damage": "235",
"difficulty": "Medium",
"description": "Усиленный удар коленом"
},
{
"category": "super",
"name": "Muay Boran Art",
"input": "↓ ↘ → ↓ ↘ → ○",
"damage": "415",
"difficulty": "Hard",
"description": "Super — мастерский muay boran финиш"
}
],
"Kain R. Heinlein": [
{
"category": "combo",
"name": "Schwarze Flame",
"input": "□ △ , ↓ ↘ → □",
"damage": "195",
"difficulty": "Easy",
"description": "Строка, Schwarze Flame — снаряд"
},
{
"category": "combo",
"name": "Himmelsdunk",
"input": "→ ↓ ↘ □",
"damage": "175",
"difficulty": "Easy",
"description": "Himmelsdunk — DP атака"
},
{
"category": "combo",
"name": "REV BnB",
"input": "□ △ , ↓ ↘ → □ + R2 , → ↓ ↘ □",
"damage": "290",
"difficulty": "Hard",
"description": "REV Schwarze, Himmelsdunk"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ↓ ↘ → □ + R2 , □ △ , → ↓ ↘ □",
"damage": "335",
"difficulty": "Hard",
"description": "Полный BnB Kain"
},
{
"category": "rev_art",
"name": "REV Schwarze",
"input": "↓ ↘ → □ + R2",
"damage": "245",
"difficulty": "Medium",
"description": "Усиленный тёмный огненный снаряд"
},
{
"category": "super",
"name": "Schwarzer Strom",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "440",
"difficulty": "Hard",
"description": "Super — тёмная буря тёмных сил"
}
],
"Hokutomaru": [
{
"category": "combo",
"name": "Shuriken Toss",
"input": "□ △ , ↓ ↘ → □",
"damage": "180",
"difficulty": "Easy",
"description": "Строка, Shuriken Toss (QCF+P)"
},
{
"category": "combo",
"name": "Flying Squirrel",
"input": "↑ △ , ↓ ↘ → □",
"damage": "200",
"difficulty": "Medium",
"description": "Прыжок, Shuriken из воздуха"
},
{
"category": "combo",
"name": "REV BnB",
"input": "□ △ , ↓ ↘ → □ + R2 , ↓ ↙ ← ○",
"damage": "270",
"difficulty": "Hard",
"description": "REV Shuriken, ниндзя удар"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ↓ ↘ → □ + R2 , □ △ , ↓ ↙ ← ○",
"damage": "315",
"difficulty": "Hard",
"description": "Полный BnB Hokutomaru"
},
{
"category": "rev_art",
"name": "REV Shuriken",
"input": "↓ ↘ → □ + R2",
"damage": "225",
"difficulty": "Medium",
"description": "Усиленный шурикен — следит за противником"
},
{
"category": "super",
"name": "Exploding Nuts",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "400",
"difficulty": "Hard",
"description": "Super — взрывные орехи по всему экрану"
}
],
"Salvatore Ganacci": [
{
"category": "combo",
"name": "Disco Combo",
"input": "□ △ , ↓ ↘ → ✕",
"damage": "175",
"difficulty": "Easy",
"description": "Строка, танцевальный удар ногой"
},
{
"category": "combo",
"name": "Beat Drop",
"input": "↓ ↙ ← □",
"damage": "160",
"difficulty": "Easy",
"description": "Beat Drop — удар в ритм музыки"
},
{
"category": "combo",
"name": "REV BnB",
"input": "□ △ , ↓ ↘ → ✕ + R2 , ↓ ↙ ← □",
"damage": "265",
"difficulty": "Hard",
"description": "REV Dance Kick, Beat Drop"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ↓ ↘ → ✕ + R2 , □ △ , ↓ ↙ ← □",
"damage": "310",
"difficulty": "Hard",
"description": "Полный BnB Ganacci"
},
{
"category": "rev_art",
"name": "REV Dance Kick",
"input": "↓ ↘ → ✕ + R2",
"damage": "220",
"difficulty": "Medium",
"description": "Усиленный танцевальный удар"
},
{
"category": "super",
"name": "Full Send",
"input": "↓ ↘ → ↓ ↘ → ✕",
"damage": "400",
"difficulty": "Hard",
"description": "Super — диджей финальное выступление"
}
],
"Cristiano Ronaldo": [
{
"category": "combo",
"name": "Bicycle Kick",
"input": "↑ ✕",
"damage": "180",
"difficulty": "Easy",
"description": "Воздушный удар — фирменный scissors kick"
},
{
"category": "combo",
"name": "Power Shot",
"input": "↓ ↘ → ✕",
"damage": "175",
"difficulty": "Easy",
"description": "Power Shot — удар мячом как снаряд"
},
{
"category": "combo",
"name": "SIUUU Combo",
"input": "□ △ , ↑ ✕ , ↓ ↘ → ✕",
"damage": "255",
"difficulty": "Medium",
"description": "Строка, Bicycle Kick, Power Shot"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ↑ ✕ + R2 , □ △ , ↓ ↘ → ✕",
"damage": "300",
"difficulty": "Hard",
"description": "REV Bicycle, строка, Power Shot"
},
{
"category": "rev_art",
"name": "REV Bicycle",
"input": "↑ ✕ + R2",
"damage": "230",
"difficulty": "Medium",
"description": "Усиленный знаменитый Bicycle Kick"
},
{
"category": "super",
"name": "SIUUU!",
"input": "↓ ↘ → ↓ ↘ → ✕",
"damage": "410",
"difficulty": "Hard",
"description": "Super — прыжок SIUUU с финальным ударом"
}
],
"Andy Bogard": [
{
"category": "combo",
"name": "Zan'ei Ken",
"input": "□ △ , ↓ ↘ → □",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Zan'ei Ken (QCF+P) — снаряд"
},
{
"category": "combo",
"name": "Hishoken",
"input": "↓ ↘ → □",
"damage": "160",
"difficulty": "Easy",
"description": "Hishoken — воздушный снаряд"
},
{
"category": "combo",
"name": "REV BnB",
"input": "□ △ , ↓ ↘ → □ + R2 , → ↓ ↘ □",
"damage": "285",
"difficulty": "Hard",
"description": "REV Zan'ei, Kuuhaden финиш"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ↓ ↘ → □ + R2 , □ △ , → ↓ ↘ □",
"damage": "330",
"difficulty": "Hard",
"description": "Полный BnB Andy"
},
{
"category": "rev_art",
"name": "REV Zan'ei Ken",
"input": "↓ ↘ → □ + R2",
"damage": "240",
"difficulty": "Medium",
"description": "Усиленный снаряд — быстрая волна"
},
{
"category": "super",
"name": "Chou Reppadan",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "430",
"difficulty": "Hard",
"description": "Super — серия Shoryudan ударов"
}
],
"Joe Higashi": [
{
"category": "combo",
"name": "Hurricane Upper",
"input": "□ △ , ↓ ↙ ← □",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Hurricane Upper (QCB+P)"
},
{
"category": "combo",
"name": "Slash Kick",
"input": "↓ ↘ → ✕",
"damage": "165",
"difficulty": "Easy",
"description": "Slash Kick — рывок ногой"
},
{
"category": "combo",
"name": "REV BnB",
"input": "□ △ , ↓ ↙ ← □ + R2 , ↓ ↘ → ✕",
"damage": "280",
"difficulty": "Hard",
"description": "REV Hurricane, Slash Kick"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ↓ ↙ ← □ + R2 , □ △ , ↓ ↘ → ✕",
"damage": "325",
"difficulty": "Hard",
"description": "Полный BnB Joe"
},
{
"category": "rev_art",
"name": "REV Hurricane",
"input": "↓ ↙ ← □ + R2",
"damage": "238",
"difficulty": "Medium",
"description": "Усиленный торнадо апперкот"
},
{
"category": "super",
"name": "Screw Upper",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "425",
"difficulty": "Hard",
"description": "Super — гигантский торнадо апперкот"
}
],
"Ken Masters (CotW)": [
{
"category": "combo",
"name": "Hadoken",
"input": "↓ ↘ → □",
"damage": "150",
"difficulty": "Easy",
"description": "Hadoken — классический снаряд SF"
},
{
"category": "combo",
"name": "Shoryuken",
"input": "→ ↓ ↘ □",
"damage": "175",
"difficulty": "Easy",
"description": "Shoryuken — DP атака"
},
{
"category": "combo",
"name": "Tatsumaki BnB",
"input": "□ △ , ↓ ↙ ← △ , → ↓ ↘ □",
"damage": "260",
"difficulty": "Hard",
"description": "Строка, Tatsu, Shoryuken финиш"
},
{
"category": "combo",
"name": "REV BnB",
"input": "□ △ , ↓ ↘ → □ + R2 , → ↓ ↘ □",
"damage": "295",
"difficulty": "Hard",
"description": "REV Hadoken, Shoryuken"
},
{
"category": "rev_art",
"name": "REV Hadoken",
"input": "↓ ↘ → □ + R2",
"damage": "215",
"difficulty": "Medium",
"description": "Усиленный огненный Hadoken"
},
{
"category": "super",
"name": "Shinryuken",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "440",
"difficulty": "Hard",
"description": "Super — SF Shinryuken в CotW стиле"
}
],
"Chun-Li (CotW)": [
{
"category": "combo",
"name": "Lightning Legs",
"input": "○ ○ ○ ○ ○",
"damage": "130",
"difficulty": "Easy",
"description": "Hyakuretsukyaku — серия ударов ногой"
},
{
"category": "combo",
"name": "Kikoken",
"input": "← ↙ ↓ ↘ → □",
"damage": "155",
"difficulty": "Easy",
"description": "Kikoken — снаряд"
},
{
"category": "combo",
"name": "REV BnB",
"input": "□ △ , ○ ○ ○ ○ ○ + R2 , ← ↙ ↓ ↘ → □",
"damage": "275",
"difficulty": "Hard",
"description": "REV Legs, Kikoken"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ↑ △ , ○ ○ ○ ○ ○ + R2 , ← ↙ ↓ ↘ → □",
"damage": "320",
"difficulty": "Hard",
"description": "SBK лаунч, REV Legs, Kikoken"
},
{
"category": "rev_art",
"name": "REV Legs",
"input": "○ ○ ○ ○ ○ + R2",
"damage": "240",
"difficulty": "Medium",
"description": "Усиленные Lightning Legs — нокдаун"
},
{
"category": "super",
"name": "Kikosho (CotW)",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "430",
"difficulty": "Hard",
"description": "Super — Kikosho в CotW стиле"
}
],
"Mr. Big": [
{
"category": "combo",
"name": "Stick Thrust",
"input": "□ △ , ← → □",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Double Strike (BF+P)"
},
{
"category": "combo",
"name": "Big Wheel",
"input": "↓ ↘ → □",
"damage": "165",
"difficulty": "Easy",
"description": "Big Wheel — снаряд посохом"
},
{
"category": "combo",
"name": "REV BnB",
"input": "□ △ , ← → □ + R2 , ↓ ↘ → □",
"damage": "280",
"difficulty": "Hard",
"description": "REV Double Strike, Big Wheel"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ← → □ + R2 , □ △ , ↓ ↘ → □",
"damage": "325",
"difficulty": "Hard",
"description": "Полный BnB Mr. Big"
},
{
"category": "rev_art",
"name": "REV Double Strike",
"input": "← → □ + R2",
"damage": "240",
"difficulty": "Medium",
"description": "Усиленный двойной удар посохами"
},
{
"category": "super",
"name": "Crazy Ivan",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "420",
"difficulty": "Hard",
"description": "Super — финальный удар King of Art of Fighting"
}
],
"Kim Jae Hoon": [
{
"category": "combo",
"name": "Hangetsu Zan",
"input": "□ △ , ↓ ↙ ← ✕",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Hangetsu Zan (DB+HK)"
},
{
"category": "combo",
"name": "Hishou Kyaku",
"input": "↑ ✕",
"damage": "170",
"difficulty": "Easy",
"description": "Hishou Kyaku — прыжок удар ногой"
},
{
"category": "combo",
"name": "REV BnB",
"input": "□ △ , ↓ ↙ ← ✕ + R2 , ↑ ✕",
"damage": "280",
"difficulty": "Hard",
"description": "REV Hangetsu, Hishou Kyaku"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ↓ ↙ ← ✕ + R2 , □ △ , ↑ ✕",
"damage": "325",
"difficulty": "Hard",
"description": "Полный BnB Kim Jae Hoon"
},
{
"category": "rev_art",
"name": "REV Hangetsu",
"input": "↓ ↙ ← ✕ + R2",
"damage": "235",
"difficulty": "Medium",
"description": "Усиленный лунный серп удар"
},
{
"category": "super",
"name": "Hou'ou Tenbu Kyaku",
"input": "↓ ↘ → ↓ ↘ → ✕",
"damage": "425",
"difficulty": "Hard",
"description": "Super — феникс серия ударов ногой"
}
],
"Nightmare Geese": [
{
"category": "combo",
"name": "Reppuken",
"input": "↓ ↘ → □",
"damage": "200",
"difficulty": "Easy",
"description": "Reppuken — мощный снаряд по земле"
},
{
"category": "combo",
"name": "Shinkuu Nage",
"input": "← ↙ ↓ ↘ → □",
"damage": "195",
"difficulty": "Medium",
"description": "Shinkuu Nage — захват"
},
{
"category": "combo",
"name": "Double Reppuken",
"input": "↓ ↘ → △",
"damage": "220",
"difficulty": "Medium",
"description": "Double Reppuken — двойной снаряд"
},
{
"category": "combo",
"name": "REV BnB",
"input": "□ △ , ↓ ↘ → □ + R2 , ← ↙ ↓ ↘ → □",
"damage": "290",
"difficulty": "Hard",
"description": "REV Reppuken, Shinkuu Nage"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ↓ ↘ → □ + R2 , □ △ , ↓ ↘ → △",
"damage": "335",
"difficulty": "Hard",
"description": "Полный BnB Nightmare Geese"
},
{
"category": "rev_art",
"name": "REV Reppuken",
"input": "↓ ↘ → □ + R2",
"damage": "255",
"difficulty": "Medium",
"description": "Усиленный Reppuken — огромный снаряд"
},
{
"category": "super",
"name": "Rashoumon",
"input": "← ↙ ↓ ↘ → ← ↙ ↓ ↘ → □",
"damage": "460",
"difficulty": "Hard",
"description": "Super — легендарный Rashoumon Geese"
}
],
"Blue Mary": [
{
"category": "combo",
"name": "Mary Snatcher",
"input": "□ △ , ↓ ↙ ← □",
"damage": "185",
"difficulty": "Easy",
"description": "Строка, Mary Snatcher (QCB+P)"
},
{
"category": "combo",
"name": "Spin Fall",
"input": "↓ ↘ → ✕",
"damage": "165",
"difficulty": "Easy",
"description": "Spin Fall — вращающийся удар"
},
{
"category": "combo",
"name": "REV BnB",
"input": "□ △ , ↓ ↙ ← □ + R2 , ↓ ↘ → ✕",
"damage": "275",
"difficulty": "Hard",
"description": "REV Snatcher, Spin Fall"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ↓ ↙ ← □ + R2 , □ △ , ↓ ↘ → ✕",
"damage": "320",
"difficulty": "Hard",
"description": "Полный BnB Blue Mary"
},
{
"category": "rev_art",
"name": "REV Snatcher",
"input": "↓ ↙ ← □ + R2",
"damage": "235",
"difficulty": "Medium",
"description": "Усиленный захват"
},
{
"category": "super",
"name": "Mary's Wheel",
"input": "↓ ↘ → ↓ ↘ → □",
"damage": "415",
"difficulty": "Hard",
"description": "Super — вращающийся финальный захват"
}
],
"Wolfgang Krauser": [
{
"category": "combo",
"name": "Blitz Ball",
"input": "↓ ↘ → □",
"damage": "205",
"difficulty": "Easy",
"description": "Blitz Ball — мощный снаряд"
},
{
"category": "combo",
"name": "Kaiser Wave",
"input": "↓ ↘ → △",
"damage": "225",
"difficulty": "Medium",
"description": "Kaiser Wave — полноэкранный снаряд"
},
{
"category": "combo",
"name": "REV BnB",
"input": "□ △ , ↓ ↘ → □ + R2 , ↓ ↘ → △",
"damage": "290",
"difficulty": "Hard",
"description": "REV Blitz Ball, Kaiser Wave"
},
{
"category": "combo",
"name": "Full BnB",
"input": "□ △ , ↓ ↘ → □ + R2 , □ △ , ↓ ↘ → △",
"damage": "335",
"difficulty": "Hard",
"description": "Полный BnB Krauser"
},
{
"category": "rev_art",
"name": "REV Blitz Ball",
"input": "↓ ↘ → □ + R2",
"damage": "255",
"difficulty": "Medium",
"description": "Усиленный Blitz Ball — нокдаун"
},
{
"category": "super",
"name": "Krauser Pressure",
"input": "← ↙ ↓ ↘ → ← ↙ ↓ ↘ → □",
"damage": "450",
"difficulty": "Hard",
"description": "Super — Kaiser Pressure финиш"
}
]
}
};

// ─── Character portrait colours & icons ──────────────────────────────────────
const CHAR_DATA = {
  // MK1 additions
  "Kung Lao":      { bg: ["#2E7D32","#F9A825"], icon: "🎩", label: "KL" },
  "Shang Tsung":   { bg: ["#4A148C","#FF6F00"], icon: "💀", label: "ST" },
  "Kano":          { bg: ["#B71C1C","#37474F"], icon: "🔴", label: "KN" },
  "Ermac":         { bg: ["#1B5E20","#E53935"], icon: "👊", label: "ER" },
  "Quan Chi":      { bg: ["#4A148C","#FFFFFF"], icon: "🔮", label: "QC" },
  "Takeda":        { bg: ["#F57F17","#BF360C"], icon: "⛓️", label: "TK" },
  "Noob Saibot":   { bg: ["#000000","#212121"], icon: "👥", label: "NS" },
  "Cyrax":         { bg: ["#F9A825","#1B5E20"], icon: "🤖", label: "CY" },
  "Sektor":        { bg: ["#B71C1C","#212121"], icon: "🤖", label: "SK" },
  "Omni-Man":      { bg: ["#1A237E","#C62828"], icon: "🦸", label: "OM" },
  "Homelander":    { bg: ["#F9A825","#C62828"], icon: "⚡", label: "HL" },
  "Peacemaker":    { bg: ["#1565C0","#FFFFFF"], icon: "🕊️", label: "PM" },
  // SF6 additions
  "Jamie":         { bg: ["#0D47A1","#FF6F00"], icon: "🥃", label: "JM" },
  "Lily":          { bg: ["#1B5E20","#F9A825"], icon: "🪶", label: "LY" },
  "Honda":         { bg: ["#1A237E","#FFFFFF"], icon: "🏆", label: "HN" },
  "AKI":           { bg: ["#4A148C","#00BCD4"], icon: "🐍", label: "AK" },
  "M. Bison":      { bg: ["#1A237E","#E53935"], icon: "👊", label: "MB" },
  "Terry (SF6)":   { bg: ["#C62828","#FF8F00"], icon: "🐺", label: "TRY" },
  "Mai (SF6)":     { bg: ["#C62828","#FF8F00"], icon: "🦋", label: "MAI" },
  "Elena":         { bg: ["#1B5E20","#F9A825"], icon: "💃", label: "EL" },
  // Tekken 8 additions
  "Alisa":         { bg: ["#E91E63","#F8BBD0"], icon: "🤖", label: "AL" },
  "Feng":          { bg: ["#B71C1C","#37474F"], icon: "🐉", label: "FN" },
  "Dragunov":      { bg: ["#37474F","#B71C1C"], icon: "🎖️", label: "DR" },
  "Yoshimitsu":    { bg: ["#1B5E20","#4A148C"], icon: "⚔️", label: "YS" },
  "Zafina":        { bg: ["#4A148C","#FF8F00"], icon: "🦂", label: "ZF" },
  "Claudio":       { bg: ["#FFFFFF","#1A237E"], icon: "✨", label: "CL" },
  "Lee":           { bg: ["#C0CA33","#37474F"], icon: "💎", label: "LE" },
  "Raven":         { bg: ["#212121","#B71C1C"], icon: "🦅", label: "RV" },
  "Azucena":       { bg: ["#388E3C","#F9A825"], icon: "☕", label: "AZ" },
  "Shaheen":       { bg: ["#1B5E20","#F9A825"], icon: "🌙", label: "SH" },
  "Victor":        { bg: ["#1565C0","#CFB53B"], icon: "🤺", label: "VC" },
  "Kuma":          { bg: ["#795548","#FF8F00"], icon: "🐻", label: "KM" },
  "Panda":         { bg: ["#212121","#FFFFFF"], icon: "🐼", label: "PD" },
  "Eddy":          { bg: ["#1B5E20","#F9A825"], icon: "🥁", label: "ED" },
  "Heihachi":      { bg: ["#212121","#F9A825"], icon: "👴", label: "HH" },
  "Anna":          { bg: ["#880E4F","#F8BBD0"], icon: "🌹", label: "AN" },
  "Lidia":         { bg: ["#FFFFFF","#E53935"], icon: "🗡️", label: "LD" },
  "Clive":         { bg: ["#FF6F00","#212121"], icon: "🔥", label: "CV" },
  "Armor King":    { bg: ["#212121","#6A1B9A"], icon: "👑", label: "AK" },
  "Fahkumram":     { bg: ["#BF360C","#37474F"], icon: "🥊", label: "FK" },
  // DBFZ additions
  "Bardock":       { bg: ["#B71C1C","#FF6F00"], icon: "🔥", label: "BD" },
  "Zamasu":        { bg: ["#4A148C","#FFFFFF"], icon: "👼", label: "ZM" },
  "Gogeta":        { bg: ["#1A237E","#C62828"], icon: "⭐", label: "GG" },
  "Vegito":        { bg: ["#1A237E","#F9A825"], icon: "⚡", label: "VT" },
  "Cooler":        { bg: ["#4A148C","#FFFFFF"], icon: "❄️", label: "CO" },
  "Kefla":         { bg: ["#1B5E20","#F9A825"], icon: "💚", label: "KF" },
  "Goku Black":    { bg: ["#212121","#9C27B0"], icon: "🌹", label: "GB" },
  "Android 21":    { bg: ["#E91E63","#FFFFFF"], icon: "🍬", label: "21" },
  // MK1
  "Scorpion":     { bg: ["#FFB300","#FF6F00"], icon: "💀", label: "SC" },
  "Sub-Zero":     { bg: ["#1565C0","#0D47A1"], icon: "❄️", label: "SZ" },
  "Liu Kang":     { bg: ["#C62828","#B71C1C"], icon: "🔥", label: "LK" },
  "Kitana":       { bg: ["#1976D2","#7B1FA2"], icon: "🪭", label: "KT" },
  "Mileena":      { bg: ["#7B1FA2","#C2185B"], icon: "🦷", label: "ML" },
  "Raiden":       { bg: ["#F9A825","#FFFFFF"], icon: "⚡", label: "RD" },
  "Johnny Cage":  { bg: ["#F9A825","#388E3C"], icon: "🕶️", label: "JC" },
  "Sonya":        { bg: ["#388E3C","#1B5E20"], icon: "🌹", label: "SN" },
  // SF6
  "Ryu":          { bg: ["#C62828","#4A1942"], icon: "👊", label: "RY" },
  "Ken":          { bg: ["#E53935","#F9A825"], icon: "🔥", label: "KN" },
  "Chun-Li":      { bg: ["#1565C0","#F8BBD0"], icon: "🦵", label: "CL" },
  "Cammy":        { bg: ["#2E7D32","#FFD600"], icon: "🎯", label: "CM" },
  "Zangief":      { bg: ["#B71C1C","#37474F"], icon: "💪", label: "ZG" },
  "Guile":        { bg: ["#1565C0","#F9A825"], icon: "🇺🇸", label: "GL" },
  "Luke":         { bg: ["#FF6F00","#37474F"], icon: "🥊", label: "LK" },
  "Juri":         { bg: ["#6A1B9A","#E91E63"], icon: "🦶", label: "JR" },
  // Tekken 8
  "Jin Kazama":   { bg: ["#0D47A1","#212121"], icon: "⚡", label: "JN" },
  "Kazuya":       { bg: ["#212121","#B71C1C"], icon: "😈", label: "KZ" },
  "Paul Phoenix": { bg: ["#FF6F00","#212121"], icon: "✊", label: "PP" },
  "Nina Williams":{ bg: ["#E91E63","#4A148C"], icon: "🌸", label: "NW" },
  "King":         { bg: ["#1B5E20","#FFD600"], icon: "🐆", label: "KG" },
  "Hwoarang":     { bg: ["#C62828","#FF8F00"], icon: "🦵", label: "HW" },
  "Devil Jin":    { bg: ["#4A148C","#212121"], icon: "😈", label: "DJ" },
  "Xiaoyu":       { bg: ["#E91E63","#F8BBD0"], icon: "🌸", label: "XY" },
  // GG Strive
  "Sol Badguy":   { bg: ["#C62828","#FF6F00"], icon: "🗡️", label: "SB" },
  "Ky Kiske":     { bg: ["#1565C0","#F9A825"], icon: "⚔️", label: "KK" },
  "May":          { bg: ["#F06292","#FF8F00"], icon: "⚓", label: "MY" },
  "Faust":        { bg: ["#6D4C41","#37474F"], icon: "🎩", label: "FS" },
  "Millia Rage":  { bg: ["#6A1B9A","#F8BBD0"], icon: "💇", label: "MR" },
  "Zato-1":       { bg: ["#212121","#4A148C"], icon: "🦅", label: "ZT" },
  "Ramlethal":    { bg: ["#FF6F00","#FFFFFF"], icon: "⚔️", label: "RM" },
  "Giovanna":     { bg: ["#1B5E20","#F9A825"], icon: "🐺", label: "GV" },
  // Fatal Fury CotW additions
  "Gato":               { bg: ["#37474F","#B71C1C"], icon: "🥊", label: "GT" },
  "Billy Kane":         { bg: ["#FF6F00","#B71C1C"], icon: "🔥", label: "BK" },
  "Kim Dong Hwan":      { bg: ["#1B5E20","#F9A825"], icon: "⚡", label: "KD" },
  "Marco Rodrigues":    { bg: ["#1565C0","#388E3C"], icon: "🥋", label: "MR" },
  "Preecha":            { bg: ["#BF360C","#1B5E20"], icon: "🥊", label: "PR" },
  "Kain R. Heinlein":   { bg: ["#1A237E","#212121"], icon: "🌑", label: "KN" },
  "Hokutomaru":         { bg: ["#1B5E20","#F9A825"], icon: "🥷", label: "HK" },
  "Salvatore Ganacci":  { bg: ["#880E4F","#FF6F00"], icon: "🎵", label: "SG" },
  "Cristiano Ronaldo":  { bg: ["#C62828","#F9A825"], icon: "⚽", label: "CR" },
  "Andy Bogard":        { bg: ["#FFFFFF","#1565C0"], icon: "🥋", label: "AB" },
  "Joe Higashi":        { bg: ["#FF6F00","#B71C1C"], icon: "🌪️", label: "JH" },
  "Ken Masters (CotW)": { bg: ["#C62828","#FF8F00"], icon: "🔥", label: "KM" },
  "Chun-Li (CotW)":     { bg: ["#1565C0","#F8BBD0"], icon: "🦵", label: "CH" },
  "Mr. Big":            { bg: ["#37474F","#F9A825"], icon: "🎩", label: "MB" },
  "Kim Jae Hoon":       { bg: ["#1B5E20","#FFFFFF"], icon: "🦅", label: "KJ" },
  "Nightmare Geese":    { bg: ["#212121","#B71C1C"], icon: "👹", label: "NG" },
  "Blue Mary":          { bg: ["#1565C0","#F8BBD0"], icon: "🌊", label: "BM" },
  "Wolfgang Krauser":   { bg: ["#4A148C","#212121"], icon: "⚡", label: "WK" },
  // Fatal Fury CotW
  "Terry Bogard":   { bg: ["#e8a020","#c0392b"], icon: "🐺", label: "TRY" },
  "Rock Howard":    { bg: ["#1a237e","#7b1fa2"], icon: "🦅", label: "RCK" },
  "Mai Shiranui":   { bg: ["#c62828","#ff8f00"], icon: "🦋", label: "MAI" },
  "Tizoc":          { bg: ["#1b5e20","#f9a825"], icon: "🦁", label: "TZC" },
  "Hotaru Futaba":  { bg: ["#e91e63","#f8bbd0"], icon: "🌸", label: "HTR" },
  "Kevin Rian":     { bg: ["#1565c0","#37474f"], icon: "🚔", label: "KVN" },
  "Vox Reaper":     { bg: ["#212121","#6a1b9a"], icon: "💀", label: "VOX" },
  "B. Jenet":       { bg: ["#0d47a1","#f9a825"], icon: "🏴‍☠️", label: "BJN" },
  // DBFZ
  "Goku":         { bg: ["#FF8F00","#1565C0"], icon: "🔥", label: "GK" },
  "Vegeta":       { bg: ["#1A237E","#F9A825"], icon: "👑", label: "VG" },
  "Gohan":        { bg: ["#C62828","#FFD600"], icon: "⚡", label: "GH" },
  "Frieza":       { bg: ["#4A148C","#FFFFFF"], icon: "👾", label: "FR" },
  "Cell":         { bg: ["#1B5E20","#F9A825"], icon: "🧬", label: "CL" },
  "Piccolo":      { bg: ["#1B5E20","#C62828"], icon: "👂", label: "PC" },
  "Android 18":   { bg: ["#1565C0","#F8BBD0"], icon: "🤖", label: "18" },
  "Broly":        { bg: ["#1B5E20","#212121"], icon: "💚", label: "BR" },
};

const FIGHTERS_DB = {
  "Mortal Kombat 1": {
    platform: "PS5 / Xbox / PC",
    coverGrad: ["#8B0000","#FF4500","#1a0a00"],
    coverLabel: "MK1",
    coverEmoji: "☠️",
    characters: ["Andy Bogard", "B. Jenet", "Billy Kane", "Blue Mary", "Chun-Li (CotW)", "Cristiano Ronaldo", "Gato", "Hokutomaru", "Hotaru Futaba", "Joe Higashi", "Kain R. Heinlein", "Ken Masters (CotW)", "Kevin Rian", "Kim Dong Hwan", "Kim Jae Hoon", "Mai Shiranui", "Marco Rodrigues", "Mr. Big", "Nightmare Geese", "Preecha", "Rock Howard", "Salvatore Ganacci", "Terry Bogard", "Tizoc", "Vox Reaper", "Wolfgang Krauser"],
  },
  "Street Fighter 6": {
    platform: "PS4/PS5 / Xbox / PC",
    coverGrad: ["#1a1a8c","#e63b2e","#0a0a1a"],
    coverLabel: "SF6",
    coverEmoji: "👊",
    characters: ["AKI", "Akuma", "Blanka", "Cammy", "Chun-Li", "Dee Jay", "Dhalsim", "Ed", "Elena", "Guile", "Honda", "JP", "Jamie", "Juri", "Ken", "Kimberly", "Lily", "Luke", "M. Bison", "Mai (SF6)", "Manon", "Marisa", "Rashid", "Ryu", "Terry (SF6)", "Zangief"],
  },
  "Tekken 8": {
    platform: "PS5 / Xbox / PC",
    coverGrad: ["#0a0a0a","#c0a060","#1a1000"],
    coverLabel: "T8",
    coverEmoji: "⚡",
    characters: ["Alisa", "Anna", "Armor King", "Asuka", "Azucena", "Bryan", "Claudio", "Clive", "Devil Jin", "Dragunov", "Eddy", "Fahkumram", "Feng", "Heihachi", "Hwoarang", "Jack-8", "Jin Kazama", "Jun Kazama", "Kazuya", "King", "Kuma", "Lars", "Law", "Lee", "Leroy", "Lidia", "Lili", "Nina Williams", "Panda", "Paul Phoenix", "Raven", "Reina", "Shaheen", "Steve", "Victor", "Xiaoyu", "Yoshimitsu", "Zafina"],
  },
  "Guilty Gear Strive": {
    platform: "PS4/PS5 / Xbox / PC",
    coverGrad: ["#1a0a2e","#e63b8c","#0a0015"],
    coverLabel: "GGS",
    coverEmoji: "🗡️",
    characters: ["Asuka R#", "Axl Low", "Baiken", "Bedman?", "Bridget", "Chipp", "Elphelt", "Faust", "Giovanna", "Goldlewis", "Happy Chaos", "I-No", "Jack-O", "Ky Kiske", "Leo", "May", "Millia Rage", "Nagoriyuki", "Potemkin", "Queen Dizzy", "Ramlethal", "Sin Kiske", "Sol Badguy", "Testament", "Unika", "Venom", "Zato-1"],
  },
  "Dragon Ball FighterZ": {
    platform: "PS4/PS5 / Xbox / PC / Switch",
    coverGrad: ["#0a1a3e","#ff8c00","#1a0a00"],
    coverLabel: "DBFZ",
    coverEmoji: "🔥",
    characters: ["Adult Gohan", "Android 18", "Android 21", "Bardock", "Beerus", "Broly", "Cell", "Cooler", "Frieza", "Gogeta", "Gohan", "Goku", "Goku Black", "Gotenks", "Hit", "Kefla", "Nappa", "Piccolo", "Trunks", "Vegeta", "Vegito", "Zamasu"],
  },
  "Fatal Fury: City of the Wolves": {
    platform: "PS4/PS5 / Xbox Series / PC",
    coverGrad: ["#0a1520","#e8a020","#3a0a00"],
    coverLabel: "CotW",
    coverEmoji: "🐺",
    characters: ["Andy Bogard", "B. Jenet", "Billy Kane", "Blue Mary", "Chun-Li (CotW)", "Cristiano Ronaldo", "Gato", "Hokutomaru", "Hotaru Futaba", "Joe Higashi", "Kain R. Heinlein", "Ken Masters (CotW)", "Kevin Rian", "Kim Dong Hwan", "Kim Jae Hoon", "Mai Shiranui", "Marco Rodrigues", "Mr. Big", "Nightmare Geese", "Preecha", "Rock Howard", "Salvatore Ganacci", "Terry Bogard", "Tizoc", "Vox Reaper", "Wolfgang Krauser"],
  },
};

// ─── PS SVG Icons ─────────────────────────────────────────────────────────────
function PSSquare({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#C084FC" strokeWidth="1.5" fill="#C084FC18"/>
      <rect x="7" y="7" width="10" height="10" stroke="#C084FC" strokeWidth="1.8" fill="none"/>
    </svg>
  );
}
function PSTriangle({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#34D399" strokeWidth="1.5" fill="#34D39918"/>
      <polygon points="12,6 19,18 5,18" stroke="#34D399" strokeWidth="1.8" fill="none" strokeLinejoin="round"/>
    </svg>
  );
}
function PSCross({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#60A5FA" strokeWidth="1.5" fill="#60A5FA18"/>
      <line x1="7.5" y1="7.5" x2="16.5" y2="16.5" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round"/>
      <line x1="16.5" y1="7.5" x2="7.5" y2="16.5" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}
function PSCircle({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#F87171" strokeWidth="1.5" fill="#F8717118"/>
      <circle cx="12" cy="12" r="5" stroke="#F87171" strokeWidth="1.8" fill="none"/>
    </svg>
  );
}
function PSBumper({ label, size = 22 }) {
  return (
    <svg width={size * 1.5} height={size} viewBox="0 0 36 24" fill="none">
      <rect x="1" y="4" width="34" height="16" rx="5" stroke="#94A3B8" strokeWidth="1.5" fill="#94A3B818"/>
      <text x="18" y="16" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="'Rajdhani',sans-serif" fontWeight="700">{label}</text>
    </svg>
  );
}
function XboxA({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#34D399" strokeWidth="1.5" fill="#34D39918"/>
      <text x="12" y="17" textAnchor="middle" fill="#34D399" fontSize="12" fontFamily="'Segoe UI',sans-serif" fontWeight="700">A</text>
    </svg>
  );
}
function XboxB({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#F87171" strokeWidth="1.5" fill="#F8717118"/>
      <text x="12" y="17" textAnchor="middle" fill="#F87171" fontSize="12" fontFamily="'Segoe UI',sans-serif" fontWeight="700">B</text>
    </svg>
  );
}
function XboxX({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#60A5FA" strokeWidth="1.5" fill="#60A5FA18"/>
      <text x="12" y="17" textAnchor="middle" fill="#60A5FA" fontSize="12" fontFamily="'Segoe UI',sans-serif" fontWeight="700">X</text>
    </svg>
  );
}
function XboxY({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" stroke="#FBBF24" strokeWidth="1.5" fill="#FBBF2418"/>
      <text x="12" y="17" textAnchor="middle" fill="#FBBF24" fontSize="12" fontFamily="'Segoe UI',sans-serif" fontWeight="700">Y</text>
    </svg>
  );
}
function XboxBumper({ label, size = 22 }) {
  return (
    <svg width={size * 1.5} height={size} viewBox="0 0 36 24" fill="none">
      <rect x="1" y="4" width="34" height="16" rx="5" stroke="#94A3B8" strokeWidth="1.5" fill="#94A3B818"/>
      <text x="18" y="16" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="'Rajdhani',sans-serif" fontWeight="700">{label}</text>
    </svg>
  );
}
function DirArrow({ dir, size = 20 }) {
  const arrows = { "↑": "M12 17 L12 7 M7 12 L12 7 L17 12", "↓": "M12 7 L12 17 M7 12 L12 17 L17 12", "←": "M17 12 L7 12 M7 12 L12 7 M7 12 L12 17", "→": "M7 12 L17 12 M17 12 L12 7 M17 12 L12 17" };
  const diag = { "↗": "M8 16 L16 8 M10 8 L16 8 L16 14", "↘": "M8 8 L16 16 M10 16 L16 16 L16 10", "↙": "M16 8 L8 16 M8 10 L8 16 L14 16", "↖": "M16 16 L8 8 M8 14 L8 8 L14 8" };
  const d = arrows[dir] || diag[dir];
  if (!d) return <span style={{ fontSize: size * 0.65, color: "#aaa", lineHeight: 1 }}>{dir}</span>;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d={d} stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );
}

function ButtonToken({ token, controlType }) {
  const s = 22;
  if (controlType === "PS") {
    if (token === "□") return <PSSquare size={s}/>;
    if (token === "△") return <PSTriangle size={s}/>;
    if (token === "✕" || token === "X") return <PSCross size={s}/>;
    if (token === "○") return <PSCircle size={s}/>;
    if (token === "L1") return <PSBumper label="L1" size={s}/>;
    if (token === "L2") return <PSBumper label="L2" size={s}/>;
    if (token === "R1") return <PSBumper label="R1" size={s}/>;
    if (token === "R2") return <PSBumper label="R2" size={s}/>;
  }
  if (controlType === "Xbox") {
    if (token === "A") return <XboxA size={s}/>;
    if (token === "B") return <XboxB size={s}/>;
    if (token === "X") return <XboxX size={s}/>;
    if (token === "Y") return <XboxY size={s}/>;
    if (token === "LB") return <XboxBumper label="LB" size={s}/>;
    if (token === "LT") return <XboxBumper label="LT" size={s}/>;
    if (token === "RB") return <XboxBumper label="RB" size={s}/>;
    if (token === "RT") return <XboxBumper label="RT" size={s}/>;
  }
  if (["↑","↓","←","→","↗","↘","↙","↖"].includes(token)) return <DirArrow dir={token} size={s}/>;
  if (token === "~") return <span style={{ color: "#e63b2e", fontSize: 14, fontWeight: 700, margin: "0 1px" }}>~</span>;
  if (token === "+") return <span style={{ color: "#ff8c00", fontSize: 14, fontWeight: 700, margin: "0 1px" }}>+</span>;
  return <span style={{ color: "#aaa", fontSize: 13, fontFamily: "monospace", margin: "0 1px" }}>{token}</span>;
}

function tokeniseInput(input) {
  // Split on spaces, treat "," as its own token
  const raw = input.split(/(\s+|,)/).filter(s => s && s.trim());
  const tokens = [];
  raw.forEach(part => {
    if (part === ",") { tokens.push(","); return; }
    const chars = [...part];
    let buf = "";
    chars.forEach(ch => {
      if (["↑","↓","←","→","↗","↘","↙","↖"].includes(ch)) {
        if (buf) { tokens.push(buf); buf = ""; }
        tokens.push(ch);
      } else { buf += ch; }
    });
    if (buf) tokens.push(buf);
  });
  return tokens;
}

function ComboInput({ input, controlType }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 4, alignItems: "center", padding: "6px 0" }}>
      {tokeniseInput(input).map((tok, i) => (
        <span key={i} style={{ display: "inline-flex", alignItems: "center" }}>
          <ButtonToken token={tok} controlType={controlType} />
        </span>
      ))}
    </div>
  );
}

function ComboCard({ combo, controlType, index }) {
  return (
    <div style={{
      background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
      border: "1px solid #e63b2e33", borderRadius: 12, padding: "16px 18px", marginBottom: 12,
      position: "relative", overflow: "hidden",
      animation: `fadeSlideIn 0.3s ease ${index * 0.08}s both`
    }}>
      {/* Left accent bar — colored by category */}
      {(() => {
        const catCol = { combo:"#e63b2e,#ff8c00", brutality:"#9333ea,#c026d3", fatality:"#dc2626,#ff0000", super:"#f59e0b,#fbbf24", rage:"#ef4444,#f97316", overdrive:"#06b6d4,#0ea5e9" };
        const grad = catCol[combo.category] || "e63b2e,#ff8c00";
        return <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: `linear-gradient(180deg, #${grad})` }} />;
      })()}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
        <span style={{ fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 15, color: "#ff8c00", textTransform: "uppercase", letterSpacing: 1, flex: 1, marginRight: 8 }}>
          {combo.name}
        </span>
        <div style={{ display: "flex", gap: 5, flexShrink: 0 }}>
          {/* Category badge */}
          {(() => {
            const cfg = { combo:["Комбо","#e63b2e"], brutality:["Бруталити","#9333ea"], fatality:["Фаталити","#dc2626"], super:["Супер","#f59e0b"], rage:["Rage","#ef4444"], overdrive:["OD","#06b6d4"] };
            const [label, col] = cfg[combo.category] || ["?","#666"];
            return <span style={{ fontSize: 10, fontFamily:"'Rajdhani',sans-serif", fontWeight:700, padding:"2px 7px", borderRadius:20, background: col+"22", color: col, border:`1px solid ${col}44` }}>{label}</span>;
          })()}
          {/* Difficulty badge — only for combos */}
          {combo.difficulty && combo.difficulty !== "-" && (
            <span style={{
              fontSize: 10, fontFamily: "'Rajdhani', sans-serif", fontWeight: 600, padding: "2px 7px", borderRadius: 20,
              background: combo.difficulty === "Easy" ? "#2d6a2d" : combo.difficulty === "Medium" ? "#6a4e2d" : "#6a2d2d",
              color: combo.difficulty === "Easy" ? "#6eff6e" : combo.difficulty === "Medium" ? "#ffcc66" : "#ff6666",
            }}>{combo.difficulty}</span>
          )}
        </div>
      </div>
      <ComboInput input={combo.input} controlType={controlType} />
      <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: 11, color: "#444", marginTop: 2, marginBottom: 6 }}>{combo.input}</div>
      <div style={{ fontSize: 12, color: "#888", fontFamily: "'Rajdhani', sans-serif" }}>
        {combo.damage !== "-" && <>💥 {combo.damage} dmg &nbsp;·&nbsp;</>} {combo.description}
      </div>
    </div>
  );
}

// ─── Game Cover — pure SVG ────────────────────────────────────────────────────
function GameCover({ game }) {
  const info = FIGHTERS_DB[game];
  const [c0, c1, c2] = info.coverGrad;
  const id = "gc_" + game.replace(/\s/g,"_");
  return (
    <svg width="60" height="80" viewBox="0 0 60 80" style={{ borderRadius: 8, flexShrink: 0, display: "block" }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor={c0}/>
          <stop offset="60%"  stopColor={c1}/>
          <stop offset="100%" stopColor={c2}/>
        </linearGradient>
      </defs>
      <rect width="60" height="80" rx="8" fill={"url(#"+id+")"}/>
      <line x1="0" y1="20" x2="60" y2="20" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
      <line x1="0" y1="40" x2="60" y2="40" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
      <line x1="0" y1="60" x2="60" y2="60" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
      <text x="30" y="38" textAnchor="middle" fontSize="26" dominantBaseline="middle">{info.coverEmoji}</text>
      <rect x="4" y="58" width="52" height="16" rx="4" fill="rgba(0,0,0,0.5)"/>
      <text x="30" y="69" textAnchor="middle" fill="white" fontSize="9"
        fontFamily="Black Ops One,cursive" letterSpacing="1">{info.coverLabel}</text>
    </svg>
  );
}

// ─── Character Portrait — mapped images and SVG fallback ──────────────────────
const TEKKEN8_PORTRAITS = {
  "Alisa": "/avatars/tekken8/Alisa_New.webp",
  "Anna": "/avatars/tekken8/Anna_New.webp",
  "Armor King": "/avatars/tekken8/Armor_King.webp",
  "Asuka": "/avatars/tekken8/Asuka_New.webp",
  "Azucena": "/avatars/tekken8/Azucena_New.webp",
  "Bryan": "/avatars/tekken8/Bryan_Fury_New.webp",
  "Claudio": "/avatars/tekken8/Claudio_Serafino_New.webp",
  "Clive": "/avatars/tekken8/Clive_Render_3.webp",
  "Devil Jin": "/avatars/tekken8/Devil_Jin_New.webp",
  "Dragunov": "/avatars/tekken8/Sergei_Dragunov_New.webp",
  "Eddy": "/avatars/tekken8/Eddy_Render_V2.webp",
  "Fahkumram": "/avatars/tekken8/Fahkumram_New.webp",
  "Feng": "/avatars/tekken8/Feng_Wei_New.webp",
  "Heihachi": "/avatars/tekken8/Heihachi_Render.webp",
  "Hwoarang": "/avatars/tekken8/Hwoarang_New.webp",
  "Jack-8": "/avatars/tekken8/Jack_8_New.webp",
  "Jin Kazama": "/avatars/tekken8/Jin_New.webp",
  "Jun Kazama": "/avatars/tekken8/Jun_Kazama_New.webp",
  "Kazuya": "/avatars/tekken8/Kazuya_Mishima_New.webp",
  "King": "/avatars/tekken8/King_New.webp",
  "Kuma": "/avatars/tekken8/Kuma_New.webp",
  "Lars": "/avatars/tekken8/Lars_Alexandersson_New.webp",
  "Law": "/avatars/tekken8/Marshall_Law_New.webp",
  "Lee": "/avatars/tekken8/Lee_New.webp",
  "Leroy": "/avatars/tekken8/Leroy_Smith_New.webp",
  "Lidia": "/avatars/tekken8/Lidia_New.webp",
  "Lili": "/avatars/tekken8/Lili_New.webp",
  "Xiaoyu": "/avatars/tekken8/Ling_Xiaoyu_New.webp",
  "Nina Williams": "/avatars/tekken8/Nina_Williams_New.webp",
  "Panda": "/avatars/tekken8/Panda_New.webp",
  "Paul Phoenix": "/avatars/tekken8/Paul_Phoenix_New_2.webp",
  "Raven": "/avatars/tekken8/Raven_New.webp",
  "Reina": "/avatars/tekken8/Reina_New.webp",
  "Shaheen": "/avatars/tekken8/Shaheen_New.webp",
  "Steve": "/avatars/tekken8/Steve_Fox_New.webp",
  "Victor": "/avatars/tekken8/Victor_Chevalier_New.webp",
  "Yoshimitsu": "/avatars/tekken8/Yoshimitsu_New.webp",
  "Zafina": "/avatars/tekken8/Zafina_New.webp"
};

function CharPortrait({ char, game, size = 80 }) {
  const imgUrl = game === "Tekken 8" ? TEKKEN8_PORTRAITS[char] : null;
  const d = CHAR_DATA[char] || { bg: ["#1a1a2e","#333"], icon: "🥷", label: char.slice(0,2).toUpperCase() };

  if (imgUrl) {
    return (
      <div style={{
        width: size,
        height: size,
        borderRadius: 12,
        overflow: "hidden",
        border: "1.5px solid rgba(255,255,255,0.15)",
        background: "#050505",
        margin: "0 auto",
        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        position: "relative"
      }}>
        <img
          src={imgUrl}
          alt={char}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block"
          }}
        />
        {/* Soft overlay on the bottom with label */}
        <div style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          background: "rgba(0,0,0,0.6)",
          padding: "2px 0",
          textAlign: "center"
        }}>
          <span style={{
            color: "white",
            fontSize: 9,
            fontFamily: "Rajdhani,sans-serif",
            fontWeight: 700,
            letterSpacing: 0.5,
            textTransform: "uppercase"
          }}>
            {d.label || char.slice(0, 3)}
          </span>
        </div>
      </div>
    );
  }

  const [c0, c1] = d.bg;
  const id = "cp_" + char.replace(/\s/g,"_");
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" style={{ display: "block", margin: "0 auto" }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={c0}/>
          <stop offset="100%" stopColor={c1}/>
        </linearGradient>
      </defs>
      <rect width="80" height="80" rx="12" fill={"url(#"+id+")"}/>
      <line x1="0" y1="80" x2="80" y2="0" stroke="rgba(255,255,255,0.07)" strokeWidth="20"/>
      <text x="40" y="40" textAnchor="middle" dominantBaseline="middle" fontSize="30">{d.icon}</text>
      <rect x="0" y="58" width="80" height="22" fill="rgba(0,0,0,0.5)"/>
      <text x="40" y="72" textAnchor="middle" fill="white" fontSize="11"
        fontFamily="Rajdhani,sans-serif" fontWeight="700" letterSpacing="1">{d.label}</text>
    </svg>
  );
}

const TEKKEN8_CHAR_DETAILS = {
  "Alisa": {
    title: "Bosconovitch Android",
    country: "Russia",
    style: "High-mobility thruster attacks",
    bio: "An android created by the brilliant Dr. Bosconovitch. She fights with chainsaws and thrusters to protect those she loves."
  },
  "Anna": {
    title: "Cold-Blooded Assassin",
    country: "Ireland",
    style: "Assassination Martial Arts",
    bio: "The younger, rival sister of Nina Williams. She uses lethal strikes and deception to crush her enemies."
  },
  "Armor King": {
    title: "Evil Flower of the Ring",
    country: "Unknown",
    style: "Pro Wrestling",
    bio: "A mysterious masked wrestler who seeks vengeance and thrives in brutal, high-stakes matches."
  },
  "Asuka": {
    title: "Spunky Temple Assistant",
    country: "Japan",
    style: "Kazama Style Traditional Martial Arts",
    bio: "A hot-headed girl who fights to keep the peace in Osaka. Her defensive counters are second to none."
  },
  "Azucena": {
    title: "Coffee Queen",
    country: "Peru",
    style: "Mixed Martial Arts (Striking)",
    bio: "The only daughter of the owner of Ortiz Farm. She fights to promote her family's special coffee blend."
  },
  "Bryan": {
    title: "Harbinger of Chaos",
    country: "USA",
    style: "Kickboxing",
    bio: "A cybernetic zombie cop who lives only for destruction and violence. His heavy punches devastate opponents."
  },
  "Claudio": {
    title: "Banisher of Evil",
    country: "Italy",
    style: "Sirius Exorcism Sorcery",
    bio: "Leader of the Sirius Marksmen. He uses holy starburst energy to purge demonic threats."
  },
  "Clive": {
    title: "Blazing Vanguard",
    country: "Unknown",
    style: "Royal Swordplay",
    bio: "A mysterious newcomer whose fierce and elegant fighting style keeps opponents guessing."
  },
  "Devil Jin": {
    title: "Dark Angel of Death",
    country: "Unknown",
    style: "Advanced Mishima Karate & Devil Gene Powers",
    bio: "Jin Kazama consumed by the Devil Gene. He unleashes laser beams and wings of pure darkness."
  },
  "Dragunov": {
    title: "White Angel of Death",
    country: "Russia",
    style: "Commando Sambo",
    bio: "A silent military officer who executes cold, calculated grapple moves and heavy strikes."
  },
  "Eddy": {
    title: "Indomitable Rhythm",
    country: "Brazil",
    style: "Capoeira",
    bio: "A master of the rhythmic Brazilian martial art Capoeira, combining acrobatic kicks with deceptive dancing."
  },
  "Fahkumram": {
    title: "Titan of Muay Thai",
    country: "Thailand",
    style: "Muay Thai",
    bio: "A towering champion forced to fight to protect his family. His bone-crushing kicks strike with lightning speed."
  },
  "Feng": {
    title: "God Fist",
    country: "China",
    style: "Chinese Martial Arts",
    bio: "A martial arts fanatic obsessed with becoming the strongest warrior on Earth."
  },
  "Heihachi": {
    title: "King of the Iron Fist",
    country: "Japan",
    style: "Mishima Style Fighting Karate",
    bio: "The legendary patriarch of the Mishima Zaibatsu. His devastating electric attacks strike with god-like power."
  },
  "Hwoarang": {
    title: "Blood Talon",
    country: "South Korea",
    style: "Taekwondo",
    bio: "A cocky Taekwondo master who fights using complex, rapid kick combinations."
  },
  "Jack-8": {
    title: "Ultimate Weapon",
    country: "Unknown",
    style: "Brute Force",
    bio: "The newest model of the Jack series androids. He crushes enemies with high-powered heavy cannons."
  },
  "Jin Kazama": {
    title: "Lightning of Fate",
    country: "Japan",
    style: "Traditional Karate",
    bio: "A young warrior seeking to destroy the Mishima bloodline and end the Devil Gene curse."
  },
  "Jun Kazama": {
    title: "Light of Hope",
    country: "Japan",
    style: "Kazama Style Traditional Martial Arts",
    bio: "Jin's mother, who uses pure sacred light and peaceful techniques to purge darkness."
  },
  "Kazuya": {
    title: "Cold-Blooded Overlord",
    country: "Japan",
    style: "Mishima Style Fighting Karate",
    bio: "The ruthless CEO of G Corporation. He commands the Devil Gene to annihilate all opposition."
  },
  "King": {
    title: "Anger of the Beast",
    country: "Mexico",
    style: "Pro Wrestling",
    bio: "A legendary masked priest who wrestles to support orphans around the world."
  },
  "Kuma": {
    title: "Raging Grizzly",
    country: "Japan",
    style: "Heihachi Style Shinken",
    bio: "Heihachi's loyal pet bear and student. He fights using funny but heavy claw attacks."
  },
  "Lars": {
    title: "Lion of the Rebellion",
    country: "Sweden",
    style: "Military Martial Arts",
    bio: "Leader of the Yggdrasil rebel army, fighting to bring peace back to the warring world."
  },
  "Law": {
    title: "Legendary Dragon",
    country: "USA",
    style: "Marshall Martial Arts",
    bio: "A martial artist and restaurant owner who fights to pay off his massive debts."
  },
  "Lee": {
    title: "Silver Demon",
    country: "Japan",
    style: "Martial Arts",
    bio: "An elegant businessman and fighter who values grace and style above all else."
  },
  "Leroy": {
    title: "Grandmaster of Wing Chun",
    country: "USA",
    style: "Wing Chun",
    bio: "A legendary master who cleaned up the streets of New York with elegant rapid punches."
  },
  "Lidia": {
    title: "Prime Minister of Poland",
    country: "Poland",
    style: "Traditional Karate",
    bio: "A noble leader who fights in the tournament to protect her homeland from G Corporation."
  },
  "Lili": {
    title: "Elegant Heiress",
    country: "Monaco",
    style: "Street Fighting & Gymnastics",
    bio: "A wealthy girl who loves street fighting. She views Asuka Kazama as her lifelong rival."
  },
  "Xiaoyu": {
    title: "Dancing Phoenix",
    country: "China",
    style: "Chinese Martial Arts",
    bio: "A cheerful girl who uses agile phoenix stances to evade and strike her opponents."
  },
  "Nina Williams": {
    title: "Silent Assassin",
    country: "Ireland",
    style: "Assassination Martial Arts",
    bio: "A deadly assassin and merc who uses lethal locks and quick strikes to eliminate targets."
  },
  "Panda": {
    title: "Pretty Protector",
    country: "China",
    style: "Heihachi Style Shinken",
    bio: "Xiaoyu's loyal pet panda and bodyguard. She fights using adorable but powerful paw swings."
  },
  "Paul Phoenix": {
    title: "Hot-Blooded American",
    country: "USA",
    style: "Judo & Karate",
    bio: "A tough biker who aims to prove he is the strongest fighter in the universe."
  },
  "Raven": {
    title: "Shadow Agent",
    country: "Unknown",
    style: "Ninjutsu",
    bio: "A secret agent who uses advanced shadow clones and ninjutsu to perform tactical strikes."
  },
  "Reina": {
    title: "Purple Lightning",
    country: "Unknown",
    style: "Taido & Mishima Karate",
    bio: "Meet Reina, the mysterious fighter who uses lightning-quick moves to overwhelm anyone who dares face her. Other than the fact she's a student of the Mishima Polytechnical School, everything else about her is shrouded in mystery."
  },
  "Shaheen": {
    title: "Desert Falcon",
    country: "Saudi Arabia",
    style: "Military Grappling",
    bio: "A bodyguard who seeks justice and truth behind the suspicious death of his close friend."
  },
  "Steve": {
    title: "Counter-Punching Prodigy",
    country: "United Kingdom",
    style: "Boxing",
    bio: "A world-champion boxer who fights using rapid weaving, slips, and heavy counter-hooks."
  },
  "Victor": {
    title: "Refined Founder",
    country: "France",
    style: "Super Spy CQB & Blades",
    bio: "A classy founder of the UN forces. He uses high-tech active swords, pistols, and teleportation."
  },
  "Yoshimitsu": {
    title: "Space Ninja",
    country: "Japan",
    style: "Manji Ninjutsu",
    bio: "Leader of the Manji Clan. He fights using two swords, flying stances, and funny self-healing tricks."
  },
  "Zafina": {
    title: "Stargazer",
    country: "Egypt",
    style: "Ancient Assassination Arts",
    bio: "A spiritual protector who sealed the evil spirit Azazel in her left hand to save the world."
  }
};

function CharacterHeaderCard({ game, char }) {
  const imgUrl = game === "Tekken 8" ? TEKKEN8_PORTRAITS[char] : null;
  const d = CHAR_DATA[char] || { bg: ["#1a1a2e", "#333"], icon: "🥷", label: "" };
  const [c0, c1] = d.bg;

  if (!imgUrl) return null;

  const details = (game === "Tekken 8" && TEKKEN8_CHAR_DETAILS[char]) || {
    title: "Legendary Fighter",
    country: "Unknown",
    style: "Unknown",
    bio: `Meet ${char}, a powerful warrior in the world of ${game}. Master their combos and dominate the arena!`
  };

  const accentColor = c0 !== "#FFFFFF" && c0 !== "#ffffff" && c0 !== "#000000" ? c0 : "#e63b2e";

  return (
    <div style={{
      position: "relative",
      width: "100%",
      marginBottom: 24,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      zIndex: 1,
      overflow: "hidden"
    }}>
      {/* Background radial soft light glow based on character's signature color */}
      <div style={{
        position: "absolute",
        top: "10%",
        width: "300px",
        height: "300px",
        borderRadius: "50%",
        background: `radial-gradient(circle, ${accentColor}33 0%, transparent 70%)`,
        filter: "blur(40px)",
        opacity: 0.6,
        zIndex: 0,
        pointerEvents: "none"
      }} />

      {/* Large character render image with no border/sticker background - full width breakout */}
      <div style={{
        position: "relative",
        width: "calc(100% + 40px)",
        marginLeft: "-20px",
        marginRight: "-20px",
        height: "360px",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        zIndex: 1,
        overflow: "hidden"
      }}>
        <img
          src={imgUrl}
          alt={char}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top",
            display: "block"
          }}
        />
        {/* Transparent bottom gradient to fade character legs into background */}
        <div style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: "140px",
          background: "linear-gradient(to bottom, transparent, #0a0a0f 85%)",
          pointerEvents: "none"
        }} />
      </div>

      {/* Info Content Section - matches reference exactly! */}
      <div style={{
        position: "relative",
        zIndex: 2,
        width: "100%",
        padding: "0 8px",
        marginTop: "-24px" // pulls text slightly over the fading bottom of the image for that integrated overlap!
      }}>
        {/* Name - huge, condensed, hot pink/signature color */}
        <h1 style={{
          fontFamily: "'Black Ops One', cursive",
          fontSize: "44px",
          color: accentColor,
          textTransform: "uppercase",
          lineHeight: "0.95",
          letterSpacing: "-1px",
          margin: "0 0 6px 0",
          textAlign: "left",
          textShadow: "0 2px 8px rgba(0,0,0,0.8)"
        }}>
          {char}
        </h1>

        {/* Title/Subtitle */}
        <div style={{
          fontSize: "17px",
          fontWeight: "700",
          color: "#fff",
          marginBottom: "14px",
          textAlign: "left",
          fontFamily: "'Rajdhani', sans-serif",
          letterSpacing: "0.5px"
        }}>
          {details.title}
        </div>

        {/* Key-Value Info block */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          marginBottom: "14px",
          textAlign: "left",
          fontFamily: "'Rajdhani', sans-serif"
        }}>
          <div style={{ fontSize: "14px", color: "#fff" }}>
            <span style={{ color: "#888", fontWeight: "600" }}>Country of origin:</span> <span style={{ color: accentColor, fontWeight: "700" }}>{details.country}</span>
          </div>
          <div style={{ fontSize: "14px", color: "#fff" }}>
            <span style={{ color: "#888", fontWeight: "600" }}>Fighting style:</span> <span style={{ color: accentColor, fontWeight: "700" }}>{details.style}</span>
          </div>
        </div>

        {/* Description Bio text */}
        <p style={{
          fontSize: "13.5px",
          color: "#aaa",
          lineHeight: "1.45",
          textAlign: "left",
          fontFamily: "'Rajdhani', sans-serif",
          margin: 0,
          background: "rgba(255, 255, 255, 0.015)",
          borderLeft: `3px solid ${accentColor}`,
          padding: "10px 14px",
          borderRadius: "0 8px 8px 0"
        }}>
          {details.bio}
        </p>
      </div>
    </div>
  );
}


// ─── Main App ─────────────────────────────────────────────────────────────────
export default function FightingGuide() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [selectedChar, setSelectedChar] = useState(null);
  const [controlType, setControlType] = useState("PS");
  const [combos, setCombos] = useState([]);
  const [screen, setScreen] = useState("home");

  // Load combos instantly from static table — no API call needed
  const loadCombos = (game, character, control) => {
    const raw = (COMBOS_DB[game] && COMBOS_DB[game][character]) || [];
    // PS uses □△○✕  Xbox maps: □→X  △→Y  ○→B  ✕→A  L1→LB L2→LT R1→RB R2→RT
    if (control === "Xbox") {
      const map = {"□":"X","△":"Y","○":"B","✕":"A","L1":"LB","L2":"LT","R1":"RB","R2":"RT"};
      return raw.map(c => ({
        ...c,
        input: c.input.split(/(\s+|,)/).map(t => map[t] || t).join("")
      }));
    }
    return raw;
  };


  const [activeCategory, setActiveCategory] = useState("all");

  // Categories per game
  const GAME_CATS = {
    "Mortal Kombat 1":     [["all","Все"],["combo","Комбо"],["brutality","Бруталити"],["fatality","Фаталити"]],
    "Street Fighter 6":    [["all","Все"],["combo","Комбо"],["super","Супер-арты"]],
    "Tekken 8":            [["all","Все"],["combo","Комбо"],["rage","Rage Art"]],
    "Guilty Gear Strive":  [["all","Все"],["combo","Комбо"],["overdrive","Overdrive"]],
    "Dragon Ball FighterZ":[["all","Все"],["combo","Комбо"],["super","Суперы"]],
    "Fatal Fury: City of the Wolves":[["all","Все"],["combo","Комбо"],["rev_art","REV Arts"],["super","Супер"]],
  };

  const selectGame = (game) => { setSelectedGame(game); setSelectedChar(null); setCombos([]); setActiveCategory("all"); setScreen("chars"); };
  const selectChar = (char) => { setSelectedChar(char); setCombos(loadCombos(selectedGame, char, controlType)); setActiveCategory("all"); setScreen("combos"); };
  const switchControl = (type) => { setControlType(type); if (selectedChar) setCombos(loadCombos(selectedGame, selectedChar, type)); };

  const PSLegend = () => (
    <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
      <PSSquare size={20}/><PSTriangle size={20}/><PSCircle size={20}/><PSCross size={20}/>
      <PSBumper label="L1" size={20}/><PSBumper label="L2" size={20}/>
      <PSBumper label="R1" size={20}/><PSBumper label="R2" size={20}/>
    </div>
  );
  const XboxLegend = () => (
    <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
      <XboxA size={20}/><XboxB size={20}/><XboxX size={20}/><XboxY size={20}/>
      <XboxBumper label="LB" size={20}/><XboxBumper label="LT" size={20}/>
      <XboxBumper label="RB" size={20}/><XboxBumper label="RT" size={20}/>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", fontFamily: "'Rajdhani', sans-serif", color: "#fff", maxWidth: 480, margin: "0 auto" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=Black+Ops+One&family=Share+Tech+Mono&display=swap');
        @keyframes fadeSlideIn { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:translateY(0) } }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
        ::-webkit-scrollbar { width: 4px } ::-webkit-scrollbar-track { background: #111 } ::-webkit-scrollbar-thumb { background: #e63b2e }
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
      `}</style>

      {/* Header */}
      <div style={{ background: "linear-gradient(180deg, #0a0a0f 0%, transparent 100%)", padding: "20px 20px 0", position: "sticky", top: 0, zIndex: 10, backdropFilter: "blur(10px)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          {screen !== "home" && (
            <button onClick={() => setScreen(screen === "combos" ? "chars" : "home")}
              style={{ background: "none", border: "none", color: "#e63b2e", fontSize: 22, cursor: "pointer", padding: "0 4px 0 0" }}>←</button>
          )}
          <div>
            <div style={{ fontFamily: "'Black Ops One', cursive", fontSize: 22, letterSpacing: 2, color: "#fff", lineHeight: 1 }}>
              FIGHTING<span style={{ color: "#e63b2e" }}>GUIDE</span>
            </div>
            {screen !== "home" && (
              <div style={{ fontSize: 12, color: "#666", letterSpacing: 1 }}>{selectedGame}{selectedChar ? ` · ${selectedChar}` : ""}</div>
            )}
          </div>
        </div>
        <div style={{ display: "flex", background: "#111", borderRadius: 8, padding: 3, marginBottom: 16 }}>
          {["PS", "Xbox"].map(type => (
            <button key={type} onClick={() => switchControl(type)} style={{
              flex: 1, padding: "7px 0", borderRadius: 6, border: "none", cursor: "pointer",
              fontFamily: "'Rajdhani', sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: 1,
              background: controlType === type ? "linear-gradient(135deg, #e63b2e, #ff8c00)" : "transparent",
              color: controlType === type ? "#fff" : "#555", transition: "all 0.2s",
            }}>{type === "PS" ? "PlayStation" : "Xbox"}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 20px 40px" }}>
        {/* HOME */}
        {screen === "home" && (
          <div>
            <div style={{ color: "#666", fontSize: 13, marginBottom: 16, letterSpacing: 1, textTransform: "uppercase" }}>Выбери файтинг</div>
            {Object.entries(FIGHTERS_DB).map(([game, info], i) => (
              <button key={game} onClick={() => selectGame(game)} style={{
                width: "100%", background: "linear-gradient(135deg, #1a1a2e, #16213e)",
                border: "1px solid #e63b2e22", borderRadius: 12, padding: "12px 14px",
                marginBottom: 10, cursor: "pointer", textAlign: "left",
                display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12,
                animation: `fadeSlideIn 0.3s ease ${i * 0.07}s both`, transition: "border-color 0.2s, transform 0.15s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#e63b2e99"; e.currentTarget.style.transform = "translateX(4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#e63b2e22"; e.currentTarget.style.transform = "translateX(0)"; }}
              >
                {/* Text left */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "#fff", marginBottom: 3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{game}</div>
                  <div style={{ fontSize: 11, color: "#666" }}>{info.platform}</div>
                </div>
                {/* Cover right */}
                <GameCover game={game} />
              </button>
            ))}
          </div>
        )}

        {/* CHARS */}
        {screen === "chars" && selectedGame && (
          <div>
            <div style={{ color: "#666", fontSize: 13, marginBottom: 16, letterSpacing: 1, textTransform: "uppercase" }}>Выбери персонажа</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {FIGHTERS_DB[selectedGame].characters.map((char, i) => {
                const imgUrl = selectedGame === "Tekken 8" ? TEKKEN8_PORTRAITS[char] : null;
                const d = CHAR_DATA[char] || { bg: ["#1a1a2e","#333"], icon: "🥷", label: char.slice(0,2).toUpperCase() };
                const [c0, c1] = d.bg;

                if (imgUrl) {
                  return (
                    <button key={char} onClick={() => selectChar(char)} style={{
                      position: "relative",
                      aspectRatio: "1 / 1.25",
                      background: "#050505",
                      border: "1px solid #e63b2e22",
                      borderRadius: 12,
                      overflow: "hidden",
                      cursor: "pointer",
                      padding: 0,
                      animation: `fadeSlideIn 0.3s ease ${i * 0.04}s both`,
                      transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.4)"
                    }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = "#e63b2e"; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 8px 20px rgba(230,59,46,0.3)"; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = "#e63b2e22"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.4)"; }}
                    >
                      {/* Full card background character image */}
                      <img
                        src={imgUrl}
                        alt={char}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          objectPosition: "top center", // perfectly aligns face to top center
                          display: "block"
                        }}
                      />

                      {/* Smooth dark gradient fade at the bottom where name sits */}
                      <div style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        width: "100%",
                        height: "55%",
                        background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.85) 75%, #050505 100%)",
                        pointerEvents: "none",
                        zIndex: 1
                      }} />

                      {/* Full Name at the bottom of the card over gradient */}
                      <div style={{
                        position: "absolute",
                        bottom: "12px",
                        left: "8px",
                        right: "8px",
                        zIndex: 2,
                        fontFamily: "'Rajdhani', sans-serif",
                        fontWeight: 700,
                        fontSize: "13.5px",
                        color: "#fff",
                        textAlign: "center",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                        textShadow: "0 2px 5px rgba(0,0,0,0.9)"
                      }}>
                        {char}
                      </div>
                    </button>
                  );
                }

                // Fallback style for other games with no real portraits
                return (
                  <button key={char} onClick={() => selectChar(char)} style={{
                    position: "relative",
                    aspectRatio: "1 / 1.25",
                    background: `linear-gradient(135deg, ${c0}dd, ${c1}dd)`,
                    border: "1px solid #e63b2e22",
                    borderRadius: 12,
                    overflow: "hidden",
                    cursor: "pointer",
                    padding: 0,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    animation: `fadeSlideIn 0.3s ease ${i * 0.04}s both`,
                    transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.4)"
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "#e63b2e"; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 8px 20px ${c0}44`; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "#e63b2e22"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.4)"; }}
                  >
                    {/* Centered Emoji Icon with drop shadow */}
                    <div style={{ fontSize: "36px", marginBottom: "8px", filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" }}>
                      {d.icon}
                    </div>

                    {/* Dark gradient fade backdrop at the bottom */}
                    <div style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      width: "100%",
                      height: "40%",
                      background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.6) 80%)",
                      pointerEvents: "none",
                      zIndex: 1
                    }} />

                    {/* Full Name at the bottom of the card */}
                    <div style={{
                      position: "absolute",
                      bottom: "12px",
                      left: "8px",
                      right: "8px",
                      zIndex: 2,
                      fontFamily: "'Rajdhani', sans-serif",
                      fontWeight: 700,
                      fontSize: "13.5px",
                      color: "#fff",
                      textAlign: "center",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                      textShadow: "0 2px 4px rgba(0,0,0,0.8)"
                    }}>
                      {char}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* COMBOS */}
        {screen === "combos" && (
          <div>
            {/* Character Header Card */}
            <CharacterHeaderCard game={selectedGame} char={selectedChar} />

            {/* Button legend */}
            <div style={{ marginBottom: 12, padding: "10px 14px", background: "#111", borderRadius: 10 }}>
              {controlType === "PS" ? <PSLegend /> : <XboxLegend />}
              <div style={{ fontSize: 11, color: "#444", marginTop: 6, fontFamily: "'Share Tech Mono', monospace" }}>, = кансел &nbsp;·&nbsp; + одновременно</div>
            </div>

            {/* Category tabs */}
            {selectedGame && GAME_CATS[selectedGame] && (
              <div style={{ display: "flex", gap: 6, marginBottom: 14, overflowX: "auto", paddingBottom: 2 }}>
                {GAME_CATS[selectedGame].map(([key, label]) => {
                  const isActive = activeCategory === key;
                  const catColors = { combo: "#e63b2e", brutality: "#9333ea", fatality: "#dc2626", super: "#f59e0b", rage: "#ef4444", overdrive: "#06b6d4" };
                  const col = catColors[key] || "#e63b2e";
                  return (
                    <button key={key} onClick={() => setActiveCategory(key)} style={{
                      flexShrink: 0, padding: "6px 14px", borderRadius: 20, border: `1.5px solid ${isActive ? col : "#333"}`,
                      background: isActive ? col + "22" : "transparent",
                      color: isActive ? col : "#555",
                      fontFamily: "'Rajdhani',sans-serif", fontWeight: 700, fontSize: 13,
                      cursor: "pointer", transition: "all 0.18s", letterSpacing: 0.5,
                    }}>{label}</button>
                  );
                })}
              </div>
            )}

            {/* Filtered combo list */}
            {(() => {
              const filtered = activeCategory === "all" ? combos : combos.filter(c => c.category === activeCategory);
              if (filtered.length === 0) return (
                <div style={{ textAlign: "center", padding: "60px 0", color: "#444" }}>
                  <div style={{ fontSize: 32 }}>📋</div>
                  <div style={{ marginTop: 8, fontFamily: "'Rajdhani',sans-serif" }}>Нет записей в этой категории</div>
                </div>
              );
              return filtered.map((combo, i) => (
                <ComboCard key={i} combo={combo} controlType={controlType} index={i} />
              ));
            })()}
          </div>
        )}
      </div>
    </div>
  );
}
