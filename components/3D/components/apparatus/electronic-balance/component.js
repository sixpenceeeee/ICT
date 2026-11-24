import { Gj, j } from "../../_shared/runtime.js";

export function ElectronicBalance({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, grams = 108.5, text, onClick, ...rest }) {
  const displayText = text ?? (typeof grams === "number" ? grams.toFixed(3) + " g" : String(grams));
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Gj, { ...rest, at: [0, 0, 0], text: displayText, onClick })
  );
}

export const Component = ElectronicBalance;
export default ElectronicBalance;
