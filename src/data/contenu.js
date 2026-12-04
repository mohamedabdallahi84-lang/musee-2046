import * as fr from "./salles";
import * as en from "./salles.en";
import * as ar from "./salles.ar";

const contenus = { fr, en, ar };

export const getContenu = (langue) => contenus[langue] || contenus.fr;