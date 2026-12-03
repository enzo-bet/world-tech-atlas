// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  lang: { n: "Programming languages", count: 274, min: 10, person: 0, f: ["Paradigm", "Designed by", "Influenced by"] },
  os: { n: "Operating systems", count: 368, min: 8, person: 0, f: ["Developer", "Written in", "Based on"] },
  software: { n: "Software and apps", count: 367, min: 25, person: 0, f: ["Developer", "Runs on", "Written in"] },
  online: { n: "Social networks and online services", count: 115, min: 20, person: 0, f: ["Owner", "Founded by"] },
  device: { n: "Phones, computers and consoles", count: 961, min: 10, person: 0, f: ["Made by", "Runs", "Chip"] },
  chip: { n: "Chips, hardware and supercomputers", count: 1581, min: 8, person: 0, f: ["Made by", "Part of"] },
  robot: { n: "Robots", count: 176, min: 6, person: 0, f: ["Made by"] },
  invention: { n: "Inventions and technologies", count: 371, min: 20, person: 0, f: ["Invented by", "Used for"] },
  standard: { n: "Standards, protocols and file formats", count: 426, min: 15, person: 0, f: ["Developer", "Part of"] },
  algo: { n: "Algorithms, paradigms and AI models", count: 322, min: 12, person: 0, f: ["Invented by", "Used for"] },
  malware: { n: "Computer viruses and malware", count: 76, min: 6, person: 0, f: ["Made by", "Targets"] },
  company: { n: "Tech companies", count: 108, min: 15, person: 0, f: ["Founded by", "Headquarters", "Products"] },
  inventor: { n: "Inventors", count: 591, min: 25, person: 1, f: ["Known for", "Awards"] },
  coder: { n: "Computer scientists and programmers", count: 794, min: 15, person: 1, f: ["Known for", "Awards"] }
};
