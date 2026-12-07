const BOARDS = [
  { id: "0-1", level: 0, topic: "Finesse", title: "Lead toward the queen",
    contract: "3NT", need: 4, lead: "H9",
    clue: "West overcalled in spades.",
    N: ["SA", "SQ", "S3", "H2"], S: ["S5", "S4", "S2", "HA"],
    layouts: [ { W: ["SK", "S9", "H9", "H4"], E: ["SJ", "ST", "H8", "H3"] } ],
    solution: [
      "Win the heart lead with the ace in your hand. This keeps the lead in the South hand.",
      "Lead a low spade from South toward dummy's A Q. West is known to hold the king, so West must play before dummy.",
      "Play the queen when West plays low. The finesse wins.",
      "Cash the ace, which captures the king, and your last spade is high." ] }
];
if (typeof module !== "undefined") module.exports = BOARDS;
