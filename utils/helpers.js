// ტოვებს მხოლოდ დაშვებულ ველებს (უცხო ველები უგულებელყოფილია)
export function pick(obj = {}, fields) {
  const result = {};
  for (const field of fields) {
    if (obj[field] !== undefined) result[field] = obj[field];
  }
  return result;
}

// URL-დან მიღებულ :id-ს აქცევს დადებით მთელ რიცხვად. არასწორი ფორმატისას აბრუნებს null-ს
export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}
