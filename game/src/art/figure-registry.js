// Figure registry: art key to drawing, wrapped in the figure frame.
import { figureSvg } from "./figure-frame.js";
import { foxFigure } from "./figure-fox.js";
import { wolfFigure } from "./figure-wolf.js";
import { owlFigure } from "./figure-owl.js";
import { bearFigure } from "./figure-bear.js";
import { batFigure } from "./figure-bat.js";
import { toadFigure } from "./figure-toad.js";
import { stagFigure } from "./figure-stag.js";
import { lynxFigure } from "./figure-lynx.js";
import { moleFigure } from "./figure-mole.js";
import { crowFigure } from "./figure-crow.js";
import { boarFigure } from "./figure-boar.js";
import { mothFigure } from "./figure-moth.js";
import { keeperNightFigure } from "./figure-keeper-night.js";
import { keeperWitchFigure } from "./figure-keeper-witch.js";
import { keeperFoxFigure } from "./figure-keeper-fox.js";

const FIGURES = {
  fox: foxFigure, wolf: wolfFigure, owl: owlFigure, bear: bearFigure,
  bat: batFigure, toad: toadFigure, stag: stagFigure, lynx: lynxFigure,
  mole: moleFigure, crow: crowFigure, boar: boarFigure, moth: mothFigure,
  "keeper-night": keeperNightFigure,
  "keeper-witch": keeperWitchFigure,
  "keeper-fox": keeperFoxFigure,
};

export function figureFor(art, hue, options = {}) {
  const draw = FIGURES[art] || foxFigure;
  return figureSvg(draw(hue), options);
}
