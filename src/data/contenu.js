import * as fr from "./salles";

const contenus = { fr };

export const getContenu = (langue) => contenus[langue] || contenus.fr;