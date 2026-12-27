import type { CharacterBook } from "@/lib/characters/character-cards"

/**
 * El crimen y el castigo (Discover). Hand-written, stored once: a tap costs no AI call.
 *
 * Every `after` is a short phrase that occurs exactly once in this edition, at or after the point
 * where the book itself gives the fact away. Lines without one must be safe on first meeting.
 */
export const CRIMEN_Y_CASTIGO: CharacterBook = {
  // A street in St. Petersburg, not Catalina Ivanovna.
  notCharacters: ["canal Catalina"],
  characters: [
    {
      name: "Raskolnikoff",
      aliases: ["Rodión Romanovitch", "Rodia"],
      variants: ["Rodión Romanovitch Raskolnikoff", "Rodión"],
      facts: [
        { text: "The main character: a poor young student in St. Petersburg." },
        { after: "Mi querido Rodia", text: "Dunia's older brother. His mother and sister call him Rodia." },
        { after: "la dejó caer sobre la cabeza de la vieja", text: "Killed the pawnbroker Alena Ivanovna with an axe." },
        { after: "descargó sobre Isabel un golpe terrible", text: "Also killed her sister Isabel, who walked in on him." },
        { after: "¿Lo has adivinado?", text: "Confessed the murders to Sonia." },
        { after: "Yo soy quien asesinó a hachazos", text: "Turned himself in to the police." },
        { after: "condenado a trabajos forzados (segunda categoría)", text: "Serving a hard-labor sentence in Siberia." },
      ],
    },
    {
      name: "Alena Ivanovna",
      facts: [
        { text: "The old pawnbroker Raskolnikoff brings his things to." },
        { after: "hermana de Alena Ivanovna, la usurera", text: "Isabel's sister." },
        { after: "la dejó caer sobre la cabeza de la vieja", text: "Killed by Raskolnikoff." },
      ],
    },
    {
      name: "Isabel Ivanovna",
      variants: ["Isabel"],
      facts: [
        { text: "Keeps the old pawnbroker's apartment clean." },
        { after: "hermana de Alena Ivanovna, la usurera", text: "Alena Ivanovna's sister." },
        { after: "descargó sobre Isabel un golpe terrible", text: "Killed by Raskolnikoff when she came home at the wrong moment." },
      ],
    },
    {
      name: "Marmeladoff",
      aliases: ["Simón Zakharovitch"],
      variants: ["Simón Ivanovitch Marmeladoff", "Simón Ivanovitch", "Simón Zakharitch", "Simón Zaharitch Marmeladoff", "Simón Zaharitch", "Simón"],
      facts: [
        { text: "A talkative civil servant Raskolnikoff meets in a tavern." },
        { after: "entonces fué cuando me di a la bebida", text: "Drinks away the family's money. Married to Catalina Ivanovna, and Sonia's father." },
        { after: "se ha dejado aplastar por un coche", text: "Run over by a carriage while drunk." },
        { after: "El desdichado expiró en los brazos de su hija", text: "Died in Sonia's arms." },
      ],
    },
    {
      name: "Catalina Ivanovna",
      variants: ["Catalina", "señora Marmeladoff"],
      facts: [
        { text: "Marmeladoff's wife, an officer's well-educated daughter who has fallen into poverty." },
        { after: "se encontró sola con tres hijos pequeños", text: "Has three small children from her first marriage. Sonia's stepmother." },
        { after: "El desdichado expiró en los brazos de su hija", text: "Now Marmeladoff's widow, and seriously ill." },
        { after: "lanzó un suspiro profundo y expiró", text: "Died of her illness." },
      ],
    },
    {
      name: "Sonia",
      aliases: ["Sofía Semenovna", "Sonetchka"],
      variants: ["Sofía Semenovna Marmeladoff", "Semenovna Marmeladoff", "Sonia Semenovna", "Sofía"],
      facts: [
        { text: "Marmeladoff's daughter from his first marriage." },
        { after: "Vive en casa de Kapernumoff", text: "Forced into prostitution to support the family. Rents a room from the tailor Kapernumoff." },
        { after: "ha dejado el billete de cien rublos a Sonia Semenovna", text: "Ludjin tried to frame her as a thief." },
        { after: "¿Lo has adivinado?", text: "The first person Raskolnikoff told about the murders." },
        { after: "fuerza irresistible le arrojó a los pies de la joven", text: "Followed Raskolnikoff to Siberia. They love each other." },
      ],
    },
    {
      name: "Poletchka",
      aliases: ["Polenka"],
      facts: [
        { text: "Catalina Ivanovna's oldest child, a girl of about ten." },
        { after: "conseguir la admisión de los tres niños en muy buen asilo", text: "Placed in an orphanage with the two younger ones, paid for by Svidrigailoff." },
      ],
    },
    {
      // The edition slips and calls her plain "Alena" in the street scene; the pawnbroker is
      // always "Alena Ivanovna", which is matched first.
      name: "Lida",
      aliases: ["Lidotshka", "Lena"],
      variants: ["Alena"],
      facts: [{ text: "Catalina Ivanovna's youngest daughter." }],
    },
    { name: "Kolia", facts: [{ text: "Catalina Ivanovna's little boy." }] },
    {
      name: "Pulkeria Alexandrovna",
      variants: ["Pulkeria", "Alexandrovna Raskolnikoff"],
      facts: [
        { text: "Raskolnikoff and Dunia's mother." },
        { after: "se vió acometida de una fiebre alta y murió", text: "Died of a fever after her son was sent to Siberia." },
      ],
    },
    {
      name: "Dunia",
      aliases: ["Advocia Romanovna", "Dunetchka"],
      variants: ["Advocia", "Dunetshka", "Romanovna Raskolnikoff"],
      facts: [
        { text: "Raskolnikoff's younger sister." },
        { after: "hizo a Dunetchka proposiciones deshonrosas", text: "Worked for the Svidrigailoff family, where the husband tried to seduce her." },
        { after: "El novio, Pedro Petrovitch Ludjin", text: "Engaged to Ludjin." },
        { after: "giró sobre sus talones, y desapareció, llevándose en el corazón", text: "Broke off the engagement." },
        { after: "Dunia se casó con Razumikin", text: "Married Razumikin." },
      ],
    },
    {
      name: "Razumikin",
      aliases: ["Demetrio Prokofitch"],
      variants: ["Demetrio"],
      facts: [
        { text: "Raskolnikoff's friend from university." },
        { after: "He traído aquí dos veces a Zosimoff", text: "Looked after Raskolnikoff while he was ill." },
        { after: "Dunia se casó con Razumikin", text: "Married Dunia." },
      ],
    },
    {
      name: "Ludjin",
      aliases: ["Pedro Petrovitch"],
      variants: ["Pedro Petrovitch Ludjin", "Pedro"],
      facts: [
        { text: "A lawyer and official who is engaged to Dunia. A distant relative of Marfa Petrovna." },
        { after: "giró sobre sus talones, y desapareció, llevándose en el corazón", text: "Thrown out by the family, so the wedding is off. Blames Raskolnikoff." },
        { after: "ha dejado el billete de cien rublos a Sonia Semenovna", text: "Caught planting money on Sonia to make her look like a thief." },
      ],
    },
    {
      name: "Svidrigailoff",
      aliases: ["Arcadio Ivanovitch"],
      variants: ["Arcadio Ivanovitch Svidrigailoff", "Arcadio"],
      facts: [
        { text: "Head of the household where Dunia was working." },
        { after: "hizo a Dunetchka proposiciones deshonrosas", text: "Marfa Petrovna's husband. Tried to seduce Dunia." },
        { after: "¿No sabes que Marfa Petrovna ha muerto?", text: "Now a widower." },
        { after: "Permítame usted que me presente: Arcadio Ivanovitch", text: "Has come to St. Petersburg and introduced himself to Raskolnikoff." },
        { after: "Lo confesó todo a la joven: es un asesino", text: "Knows Raskolnikoff's secret and used it to pressure Dunia." },
        { after: "Svidrigailoff oprimió el gatillo", text: "Shot himself." },
      ],
    },
    {
      name: "Marfa Petrovna",
      variants: ["Marfa", "señora Svidrigailoff", "Marfa Petrovna Svidrigailoff", "Petrovna Svidrigailoff"],
      facts: [
        { text: "Svidrigailoff's wife." },
        { after: "El novio, Pedro Petrovitch Ludjin", text: "Blamed Dunia at first, then made peace with her and introduced her to Ludjin." },
        { after: "¿No sabes que Marfa Petrovna ha muerto?", text: "Died suddenly." },
        { after: "Marfa Petrovna le ha legado 3.000 rublos", text: "Left Dunia 3,000 rubles." },
      ],
    },
    {
      name: "Anastasia",
      facts: [{ text: "The cook and only servant in the house where Raskolnikoff rents his room." }],
    },
    {
      name: "Praskovia Pavlovna",
      aliases: ["Pashenka", "señora Zarnitzin"],
      variants: ["Praskovia Pavlona", "Praskovia Paulovna", "Praskovia", "viuda Zarnitzin", "Zarnitzin"],
      facts: [
        { text: "Raskolnikoff's landlady. He owes her rent." },
        { after: "me comprometí a casarme con su hija", text: "Raskolnikoff was once engaged to her daughter." },
      ],
    },
    {
      name: "Zosimoff",
      facts: [{ text: "Razumikin's friend, the doctor who treats Raskolnikoff." }],
    },
    {
      name: "Zametoff",
      aliases: ["Alejandro Grigorievitch"],
      variants: ["Alejandro Grigorievitch Zametoff", "Alejandro"],
      facts: [{ text: "The head clerk at the police station." }],
    },
    {
      name: "Porfirio Petrovitch",
      variants: ["Porfirio"],
      facts: [
        { text: "The examining magistrate, and a distant relative of Razumikin." },
        { after: "desea manifestar al juez de instrucción encargado del proceso", text: "In charge of the pawnbroker's murder case." },
        { after: "vaya a denunciarse. He venido aquí para darle este consejo", text: "Told Raskolnikoff he knows he did it, and advised him to confess." },
      ],
    },
    {
      name: "Ilia Petrovitch",
      aliases: ["Pólvora"],
      variants: ["Ilia"],
      facts: [
        { text: "A hot-tempered officer at the police station." },
        { after: "Usted hacía señas al ayudante Pólvora", text: "Nicknamed Pólvora, \"Gunpowder\", for his temper." },
        { after: "Yo soy quien asesinó a hachazos", text: "The officer Raskolnikoff confessed to." },
      ],
    },
    {
      name: "Nikodim Fomitch",
      variants: ["Nikodim"],
      facts: [{ text: "The police chief, and Ilia Petrovitch's boss." }],
    },
    {
      name: "Lebeziatnikoff",
      aliases: ["Andrés Semenovitch"],
      variants: ["Andrés Semenovitch Lebeziatnikoff", "Andrés Semenitch Lebeziatnikoff", "Andrés Semenitch", "Andrés"],
      facts: [
        { text: "According to Marmeladoff, the man who beat his wife a month ago." },
        { after: "Andrés Semenitch Lebeziatnikoff, que es empleado en un ministerio", text: "Works in a ministry. Ludjin is staying with him." },
        { after: "ha dejado el billete de cien rublos a Sonia Semenovna", text: "Spoke up for Sonia: he saw Ludjin plant the money." },
      ],
    },
    {
      name: "Amalia Ivanovna",
      aliases: ["Amalia Ludvigovna", "señora Lippevechzel"],
      variants: ["Amalia Ludvigovna Lippevechzel", "Amalia", "Lippevechzel"],
      facts: [{ text: "The Marmeladoffs' landlady." }],
    },
    {
      name: "Kapernumoff",
      facts: [{ text: "The tailor who rents Sonia her room." }],
    },
    {
      name: "Mikolka",
      until: "Mikolai, un obrero pintor",
      facts: [{ text: "The horse's owner in Raskolnikoff's dream." }],
    },
    {
      name: "Mikolai",
      aliases: ["Mikolka"],
      from: "Mikolai, un obrero pintor",
      facts: [
        { text: "A house painter who pawned a pair of earrings just after the murders." },
        { after: "¡Yo soy el asesino!—dijo bruscamente Mikolai", text: "Confessed to the murders, though he didn't commit them." },
      ],
    },
    {
      name: "Mitrey",
      aliases: ["Mitka"],
      from: "Mikolai, un obrero pintor",
      facts: [{ text: "A house painter who works with Mikolai." }],
    },
    {
      name: "Koch",
      variants: ["Kosch"],
      facts: [
        { text: "A visitor who came to the pawnbroker's door." },
        { after: "Ni Koch ni Pestriakoff vieron a los pintores", text: "Questioned by the police as a witness, along with Pestriakoff." },
      ],
    },
    {
      name: "Pestriakoff",
      facts: [{ text: "The student who was at the pawnbroker's door with Koch." }],
    },
  ],
}
