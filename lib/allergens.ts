// Turkish Food Codex Annex 1, 14 regulated allergen groups. Namespaced tags require no schema changes.
export type MenuLang="tr"|"en"|"ru";
export const allergens=[
  {
    "id": "gluten",
    "tr": "Gluten içeren tahıllar",
    "en": "Gluten-containing cereals",
    "ru": "Злаки с глютеном",
    "path": "M12 22V3 M12 8Q4 8 4 3Q12 2 12 8 M12 12Q4 12 4 7Q12 7 12 12 M12 16Q4 16 4 11Q12 11 12 16 M12 8Q20 8 20 3Q12 2 12 8 M12 12Q20 12 20 7Q12 7 12 12 M12 16Q20 16 20 11Q12 11 12 16"
  },
  {
    "id": "crustaceans",
    "tr": "Kabuklular",
    "en": "Crustaceans",
    "ru": "Ракообразные",
    "path": "M19 5Q9 1 5 9Q1 16 10 19L14 16Q7 15 9 10Q11 6 16 9L19 5ZM14 16L19 20L21 15L16 13 M5 9L9 10 M5 14L9 13 M10 19L12 15 M16 6L20 2 M19 7L23 5"
  },
  {
    "id": "eggs",
    "tr": "Yumurta",
    "en": "Eggs",
    "ru": "Яйца",
    "path": "M12 3C8 3 4 11 4 15a8 8 0 0 0 16 0C20 11 16 3 12 3Z"
  },
  {
    "id": "fish",
    "tr": "Balık",
    "en": "Fish",
    "ru": "Рыба",
    "path": "M2 12Q10 3 17 10L22 6V18L17 14Q10 21 2 12Z M7 11h.1"
  },
  {
    "id": "peanuts",
    "tr": "Yer fıstığı",
    "en": "Peanuts",
    "ru": "Арахис",
    "path": "M8 3C2 3 1 10 6 13C3 20 11 24 15 18C21 20 25 13 19 10C22 4 14 0 11 5Z M7 7l3 3m4-4 3 3m-8 6 3 3m3-5 3 2"
  },
  {
    "id": "soy",
    "tr": "Soya",
    "en": "Soybeans",
    "ru": "Соя",
    "path": "M3 20C1 7 10 2 21 3C21 15 14 23 3 20Z M5 19L18 6 M9 10q-4 0-4 5 M14 9q0 5-5 6 M18 12q-1 5-6 5"
  },
  {
    "id": "milk",
    "tr": "Süt (laktoz dahil)",
    "en": "Milk (including lactose)",
    "ru": "Молоко (включая лактозу)",
    "path": "M8 2h8v4l3 4v12H5V10l3-4V2ZM8 6h8M5 10h14M9 15h6"
  },
  {
    "id": "nuts",
    "tr": "Sert kabuklu meyveler",
    "en": "Tree nuts",
    "ru": "Орехи",
    "path": "M12 2C4 3 3 9 5 15q3 7 7 7t7-7C21 9 20 3 12 2Z M12 3q-5 8 0 18m0-18q5 8 0 18"
  },
  {
    "id": "celery",
    "tr": "Kereviz",
    "en": "Celery",
    "ru": "Сельдерей",
    "path": "M10 22h4l2-12H8l2 12ZM12 10V3 M12 9Q4 10 3 3Q10 2 12 9 M12 9Q20 10 21 3Q14 2 12 9 M12 13v7"
  },
  {
    "id": "mustard",
    "tr": "Hardal",
    "en": "Mustard",
    "ru": "Горчица",
    "path": "M8 3h8v4H8z M7 7h10l2 4v10H5V11Z M9 13h6 M9 17h6"
  },
  {
    "id": "sesame",
    "tr": "Susam",
    "en": "Sesame",
    "ru": "Кунжут",
    "path": "M4 5q5-5 6 1q-2 5-6-1Z M14 3q6 0 5 5q-5 3-5-5Z M5 14q-5 4 1 6q5-1-1-6Z M13 12q5-4 6 1q-1 6-6-1Z M15 20q4-5 6-1q0 5-6 1Z"
  },
  {
    "id": "sulphites",
    "tr": "Kükürt dioksit ve sülfitler",
    "en": "Sulphur dioxide and sulphites",
    "ru": "Диоксид серы и сульфиты",
    "path": "M8 3h8 M10 3v7L4 19q-1 3 2 3h12q3 0 2-3l-6-9V3 M7 15h10 M9 18h.1 M14 19h.1"
  },
  {
    "id": "lupin",
    "tr": "Acı bakla",
    "en": "Lupin",
    "ru": "Люпин",
    "path": "M12 22V3 M12 4Q4 2 7 9Q11 11 12 6 M12 8Q20 5 18 12Q14 15 12 10 M12 13Q4 10 6 17Q10 20 12 15 M12 18l6-3"
  },
  {
    "id": "molluscs",
    "tr": "Yumuşakçalar",
    "en": "Molluscs",
    "ru": "Моллюски",
    "path": "M12 22L2 12Q-1 6 5 7Q4 1 10 4Q12 0 14 4Q20 1 19 7Q25 6 22 12L12 22ZM12 22L5 7M12 22L10 4M12 22L14 4M12 22L19 7"
  }
] as const;
const prefix="b12:allergen:", review=prefix+"reviewed";
export function regularTags(tags?:readonly string[]|null){return (tags||[]).filter(t=>!t.startsWith(prefix));}
export function selectedAllergens(tags?:readonly string[]|null){return allergens.filter(a=>(tags||[]).includes(prefix+a.id));}
export function allergensReviewed(tags?:readonly string[]|null){return (tags||[]).includes(review);}
export function itemTagsFromForm(form:FormData){
 const tags=regularTags(String(form.get("tags")||"").split(",").map(t=>t.trim()).filter(Boolean));
 const chosen=new Set(form.getAll("allergen").map(String));
 return [...tags,...allergens.filter(a=>chosen.has(a.id)).map(a=>prefix+a.id),...(form.get("allergens_reviewed")==="on"?[review]:[])];
}
