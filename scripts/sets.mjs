/** Which sets this module has. What the rest of the code needs to know about them is in scripts/looks. */

export const MODULE_ID = "sogrom-dnd-dice-legends-villains";

/** The sets, by the series they're from. Each is a folder under `assets/dice`. */
export const GROUPS = {
  Legends: ["mordenkainen", "bigby", "tasha", "elminster", "drizzt", "raistlin", "jarlaxle", "bahamut", "ravenqueen", "ladyofpain", "babayaga", "dungeonmaster"],
  Villains: ["strahd", "vecna", "acererak", "tiamat", "lolth", "orcus", "demogorgon", "lordsoth", "venger", "szasstam", "xanathar", "zariel"]
};
