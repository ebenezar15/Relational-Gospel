window.RG = window.RG || {}; var RG = window.RG;
RG.studies = RG.studies || {};

/* Round 62: “Is God controlling all things?” (shared post; author omitted) → Redefining sovereignty */
(function () {
  var S = RG.studies.sovereign; if (!S) return;
  var add = [
    { type: "compare", nav: "Yes or no?", title: "Is God controlling all things? Yes and no answers", note: "A short checklist, with the Scripture behind each answer. Tap a topic.", labels: ["Answer", "Why"],
      items: [
        { topic: "Does God have a plan?", cols: ["👍 Yes.", "“My counsel shall stand.” He works all things toward his purpose in Christ (Isa 46:10; Eph 1:9–11)."] },
        { topic: "Is God all-powerful?", cols: ["👍 Yes.", "“Nothing will be impossible with God” (Luke 1:37; Jer 32:17)."] },
        { topic: "Does God control our decisions?", cols: ["👎 No.", "“Choose life” (Deut 30:19); “you were not willing” (Matt 23:37); people “rejected the purpose of God for themselves” (Luke 7:30)."] },
        { topic: "Is God controlling everything that happens?", cols: ["👎 No.", "He rules over all, but he does not cause evil, sin or rebellion (Jas 1:13; 1 John 1:5)."] },
        { topic: "Is God present and working in everything?", cols: ["👍 Yes.", "He works for good “in all things” with those who love him (Rom 8:28)."] }
      ] },
    { type: "cards", nav: "If he controlled everything…", title: "If God controlled everything, then…", note: "What Scripture shows would not have happened. Tap any.",
      items: [
        { title: "…no angelic rebellion", text: "Scripture speaks of angels who “did not stay within their own position” and of Satan falling “like lightning”.", ref: "Jude 6; Luke 10:18; Rev 12:7–9" },
        { title: "…no fall in Eden", text: "God commanded and warned; Adam and Eve chose otherwise.", ref: "Gen 2:16–17; 3:6" },
        { title: "…heaven already on earth", text: "Jesus taught us to pray “your will be done on earth as it is in heaven”: a prayer that assumes it is not yet.", ref: "Matt 6:10" },
        { title: "…no devil to resist", text: "We are told to resist him, which makes sense only if he acts against God’s will.", ref: "Jas 4:7; 1 Pet 5:8–9; Eph 6:11" },
        { title: "…no one perishing", text: "God is “not wishing that any should perish”, yet people do refuse him.", ref: "2 Pet 3:9; 1 Tim 2:4" }
      ] },
    { type: "flow", nav: "What God gave us instead", title: "Instead of control, God gave us authority and responsibility", note: "What we are told to do, because outcomes are not automatic. Press play.",
      steps: [
        { label: "Authority", tag: "Dominion delegated", text: "Humanity was given dominion; believers are given authority over the enemy’s power.", ref: "Gen 1:28; Luke 10:19; Matt 28:18–20" },
        { label: "Resist the devil", tag: "Stand", text: "“Resist the devil, and he will flee from you.” “Stand against the schemes of the devil.”", ref: "Jas 4:7; Eph 6:10–13" },
        { label: "Renew the mind", tag: "Transformation", text: "“Be transformed by the renewal of your mind.”", ref: "Rom 12:2; Eph 4:23" },
        { label: "Walk in love", tag: "The way of life", text: "“Walk in love, as Christ loved us.”", ref: "Eph 5:2; Gal 5:6" },
        { label: "Prosper in every area", tag: "Wholeness", text: "“I pray that all may go well with you and that you may be in good health, as it goes well with your soul.”", ref: "3 John 2; Josh 1:8; Ps 1:1–3" }
      ] }
  ];
  var at = S.blocks.findIndex(function (b) { return b.type === "quiz"; });
  Array.prototype.splice.apply(S.blocks, [at < 0 ? S.blocks.length : at, 0].concat(add));
  S.qa.push({ id: "control", q: "Is “God is in control” a false teaching?", short: "God is all-powerful and has a plan that will stand, but he does not control every decision or cause every event. If he did, there would have been no angelic rebellion, no fall, no devil to resist and no need to pray for his will on earth. That is why he gave us authority, told us to resist the devil, renew our minds and walk in love. “God is in control” is often said to comfort the suffering; the better comfort is that God is good, present, and working to bring good out of what he did not cause (Rom 8:28).",
    sections: [{ title: "Fair notes", body: ["Calling Satan “Lucifer” comes from Isaiah 14:12, which addresses the king of Babylon; Scripture speaks of Satan’s fall elsewhere (Luke 10:18; Rev 12:9). And while not everyone is a child of God by faith (John 1:12), all people are God’s offspring (Acts 17:28). Reformed Christians hold that God ordains all things without being the author of sin; this study takes the other view."] }], refs: ["Deut 30:19", "Matt 6:10", "Jas 4:7", "Rom 8:28"] });
})();
