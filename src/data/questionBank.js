// NeuroPlan knowledge graph + question bank.
// TOPICS maps each of the 14 JEE topics to its subject and how many of the
// 30 test questions belong to it. QUESTION_BANK holds 8 hand-written,
// vetted JEE-level MCQs per topic — used as the offline fallback whenever
// AI-generated questions are unavailable or invalid. SPRINT_TASKS holds the
// pre-written 30-minute study plan tasks for each topic.

export const TOPICS = {
  // Physics
  Kinematics: { subject: "Physics", slots: 2 },
  "Laws of Motion": { subject: "Physics", slots: 2 },
  "Rotational Mechanics": { subject: "Physics", slots: 3 },
  Electrostatics: { subject: "Physics", slots: 3 },
  // Chemistry
  "Mole Concept": { subject: "Chemistry", slots: 2 },
  "Atomic Structure": { subject: "Chemistry", slots: 2 },
  "Organic Chemistry": { subject: "Chemistry", slots: 3 },
  "Chemical Bonding": { subject: "Chemistry", slots: 2 },
  Thermodynamics: { subject: "Chemistry", slots: 1 },
  // Maths
  "Limits & Continuity": { subject: "Maths", slots: 2 },
  Integrals: { subject: "Maths", slots: 3 },
  "Matrices & Determinants": { subject: "Maths", slots: 2 },
  Probability: { subject: "Maths", slots: 2 },
  "Coordinate Geometry": { subject: "Maths", slots: 1 },
};

export const SUBJECT_ORDER = ["Physics", "Chemistry", "Maths"];

export const QUESTION_BANK = {
  Kinematics: [
    {
      text: "A particle moves with initial velocity 10 m/s and acceleration 2 m/s\u00b2. What is its velocity after 5 seconds?",
      options: { A: "20 m/s", B: "15 m/s", C: "25 m/s", D: "30 m/s" },
      correct: "A",
    },
    {
      text: "A ball is thrown vertically upward with a speed of 20 m/s. Taking g = 10 m/s\u00b2, how long does it take to return to the point of projection?",
      options: { A: "1 s", B: "2 s", C: "4 s", D: "8 s" },
      correct: "C",
    },
    {
      text: "A car travels the first half of a journey at 40 km/h and the second half at 60 km/h. What is its average speed for the entire journey?",
      options: { A: "50 km/h", B: "48 km/h", C: "45 km/h", D: "52 km/h" },
      correct: "B",
    },
    {
      text: "A body starts from rest and moves with uniform acceleration. If it covers 100 m in 10 s, what is its acceleration?",
      options: { A: "1 m/s\u00b2", B: "2 m/s\u00b2", C: "10 m/s\u00b2", D: "20 m/s\u00b2" },
      correct: "B",
    },
    {
      text: "A projectile is fired at an angle of 45\u00b0 with speed 20 m/s. Taking g = 10 m/s\u00b2, what is its maximum height?",
      options: { A: "5 m", B: "10 m", C: "20 m", D: "40 m" },
      correct: "A",
    },
    {
      text: "Two trains, each of length 100 m, moving in opposite directions with speeds 20 m/s and 30 m/s, cross each other. What is the time taken to cross?",
      options: { A: "2 s", B: "4 s", C: "5 s", D: "10 s" },
      correct: "B",
    },
    {
      text: "A particle moving along the x-axis has position x = 2t\u00b2 + 3t (in metres, t in seconds). What is its velocity at t = 2 s?",
      options: { A: "8 m/s", B: "11 m/s", C: "7 m/s", D: "5 m/s" },
      correct: "B",
    },
    {
      text: "A stone dropped from a tower reaches the ground in 4 s. Taking g = 10 m/s\u00b2, what is the height of the tower?",
      options: { A: "40 m", B: "80 m", C: "160 m", D: "20 m" },
      correct: "B",
    },
  ],
  "Laws of Motion": [
    {
      text: "A block of mass 5 kg rests on a frictionless surface. A horizontal force of 20 N is applied to it. What is the acceleration of the block?",
      options: { A: "2 m/s\u00b2", B: "4 m/s\u00b2", C: "5 m/s\u00b2", D: "0.25 m/s\u00b2" },
      correct: "B",
    },
    {
      text: "A 2 kg block is pulled by a string over a frictionless pulley with a 3 kg block hanging on the other side (Atwood machine). Taking g = 10 m/s\u00b2, what is the acceleration of the system?",
      options: { A: "2 m/s\u00b2", B: "10 m/s\u00b2", C: "5 m/s\u00b2", D: "1 m/s\u00b2" },
      correct: "A",
    },
    {
      text: "A rocket ejects gas at a rate of 50 kg/s with an exhaust velocity of 400 m/s relative to the rocket. What is the thrust force generated?",
      options: { A: "8000 N", B: "20000 N", C: "400 N", D: "2000 N" },
      correct: "B",
    },
    {
      text: "A block of mass 10 kg is placed on a rough horizontal surface with coefficient of friction 0.4. Taking g = 10 m/s\u00b2, what is the minimum horizontal force needed to just move the block?",
      options: { A: "4 N", B: "40 N", C: "10 N", D: "100 N" },
      correct: "B",
    },
    {
      text: "Two blocks of masses 4 kg and 6 kg are connected by a string and placed on a frictionless table. A force of 20 N is applied to the 6 kg block, pulling both. What is the tension in the connecting string?",
      options: { A: "8 N", B: "12 N", C: "20 N", D: "6 N" },
      correct: "A",
    },
    {
      text: "A man of mass 60 kg stands on a weighing scale inside a lift accelerating upward at 2 m/s\u00b2. Taking g = 10 m/s\u00b2, what reading does the scale show?",
      options: { A: "600 N", B: "480 N", C: "720 N", D: "60 N" },
      correct: "C",
    },
    {
      text: "A body of mass 2 kg is acted upon by two forces: 6 N to the east and 8 N to the north. What is the magnitude of the resultant acceleration?",
      options: { A: "5 m/s\u00b2", B: "7 m/s\u00b2", C: "10 m/s\u00b2", D: "14 m/s\u00b2" },
      correct: "A",
    },
    {
      text: "A spring balance shows a reading of 49 N for a body of mass 5 kg hanging from it in an elevator. Taking g = 9.8 m/s\u00b2, what is the state of the elevator?",
      options: {
        A: "Accelerating upward",
        B: "Accelerating downward",
        C: "Moving with constant velocity (or at rest)",
        D: "In free fall",
      },
      correct: "C",
    },
  ],
  "Rotational Mechanics": [
    {
      text: "A uniform disc of mass M and radius R rotates about an axis through its center, perpendicular to its plane. What is its moment of inertia?",
      options: { A: "MR\u00b2", B: "(1/2)MR\u00b2", C: "(2/5)MR\u00b2", D: "(2/3)MR\u00b2" },
      correct: "B",
    },
    {
      text: "A solid sphere rolls without slipping down an incline of height h. What is its speed at the bottom (in terms of g and h)?",
      options: {
        A: "\u221a(2gh)",
        B: "\u221a(gh)",
        C: "\u221a((10/7)gh)",
        D: "\u221a((4/3)gh)",
      },
      correct: "C",
    },
    {
      text: "A torque of 10 N\u00b7m is applied to a wheel with moment of inertia 2 kg\u00b7m\u00b2, starting from rest. What is its angular velocity after 4 seconds?",
      options: { A: "5 rad/s", B: "10 rad/s", C: "20 rad/s", D: "40 rad/s" },
      correct: "C",
    },
    {
      text: "What is the moment of inertia of a thin uniform rod of mass M and length L about an axis through its centre, perpendicular to the rod?",
      options: { A: "ML\u00b2/12", B: "ML\u00b2/3", C: "ML\u00b2/2", D: "ML\u00b2" },
      correct: "A",
    },
    {
      text: "A figure skater spinning with arms outstretched has moment of inertia I and angular velocity \u03c9. She pulls her arms in, reducing her moment of inertia to I/2. What is her new angular velocity (by conservation of angular momentum)?",
      options: { A: "\u03c9/2", B: "\u03c9", C: "2\u03c9", D: "4\u03c9" },
      correct: "C",
    },
    {
      text: "A wheel of radius 0.5 m rolls without slipping with a linear speed of 4 m/s. What is its angular speed?",
      options: { A: "2 rad/s", B: "4 rad/s", C: "8 rad/s", D: "0.5 rad/s" },
      correct: "C",
    },
    {
      text: "A uniform ring of mass M and radius R rotates about its central axis. What is its kinetic energy if its angular velocity is \u03c9?",
      options: {
        A: "(1/2)MR\u00b2\u03c9\u00b2",
        B: "MR\u00b2\u03c9\u00b2",
        C: "(1/4)MR\u00b2\u03c9\u00b2",
        D: "(1/2)M\u03c9\u00b2",
      },
      correct: "A",
    },
    {
      text: "A force of 10 N is applied perpendicular to a wrench at a distance of 0.3 m from a bolt. What is the torque produced?",
      options: { A: "3 N\u00b7m", B: "0.3 N\u00b7m", C: "30 N\u00b7m", D: "10.3 N\u00b7m" },
      correct: "A",
    },
  ],
  Electrostatics: [
    {
      text: "Two point charges of +2 \u00b5C and +8 \u00b5C are separated by 0.3 m in vacuum. What is the magnitude of the electrostatic force between them? (k = 9 \u00d7 10\u2079 N\u00b7m\u00b2/C\u00b2)",
      options: { A: "1.6 N", B: "16 N", C: "0.16 N", D: "160 N" },
      correct: "A",
    },
    {
      text: "The electric field due to an infinite line charge with linear charge density \u03bb at a perpendicular distance r is given by:",
      options: {
        A: "\u03bb / (2\u03c0\u03b5\u2080r)",
        B: "\u03bb / (4\u03c0\u03b5\u2080r\u00b2)",
        C: "\u03bb / (2\u03b5\u2080)",
        D: "\u03bb r / (2\u03c0\u03b5\u2080)",
      },
      correct: "A",
    },
    {
      text: "A parallel plate capacitor has capacitance C when the plate separation is d. If the separation is doubled and a dielectric of constant K = 4 fills the gap, what is the new capacitance?",
      options: { A: "C", B: "2C", C: "4C", D: "C/2" },
      correct: "B",
    },
    {
      text: "The electric potential at a distance r from a point charge Q is V. What is the potential at a distance 2r from the same charge?",
      options: { A: "V/2", B: "V/4", C: "2V", D: "4V" },
      correct: "A",
    },
    {
      text: "Three capacitors of 2 \u00b5F, 3 \u00b5F, and 6 \u00b5F are connected in series. What is the equivalent capacitance?",
      options: { A: "11 \u00b5F", B: "1 \u00b5F", C: "6 \u00b5F", D: "0.5 \u00b5F" },
      correct: "B",
    },
    {
      text: "A charge of +5 \u00b5C is placed in a uniform electric field of magnitude 2 \u00d7 10\u2074 N/C. What is the force experienced by the charge?",
      options: { A: "0.1 N", B: "1 N", C: "10 N", D: "0.01 N" },
      correct: "A",
    },
    {
      text: "Inside a uniformly charged hollow conducting sphere, the electric field is:",
      options: {
        A: "Maximum at the center",
        B: "Zero everywhere inside",
        C: "Same as on the surface",
        D: "Inversely proportional to distance from center",
      },
      correct: "B",
    },
    {
      text: "Two identical conducting spheres with charges +6 \u00b5C and -2 \u00b5C are brought into contact and then separated. What is the charge on each sphere now?",
      options: { A: "+6 \u00b5C and -2 \u00b5C", B: "+4 \u00b5C and +4 \u00b5C", C: "+2 \u00b5C each", D: "0 \u00b5C each" },
      correct: "C",
    },
  ],
  "Mole Concept": [
    {
      text: "How many moles of CO\u2082 are produced when 22 g of CO\u2082 reacts completely? (Molar mass of CO\u2082 = 44 g/mol). What is the number of moles of CO\u2082 present in 22 g?",
      options: { A: "0.5 mol", B: "1 mol", C: "2 mol", D: "0.25 mol" },
      correct: "A",
    },
    {
      text: "What is the number of molecules present in 4.4 g of CO\u2082? (Molar mass = 44 g/mol, Avogadro's number = 6.022 \u00d7 10\u00b2\u00b3)",
      options: {
        A: "6.022 \u00d7 10\u00b2\u00b3",
        B: "6.022 \u00d7 10\u00b2\u00b2",
        C: "1.2044 \u00d7 10\u00b2\u00b3",
        D: "3.011 \u00d7 10\u00b2\u00b2",
      },
      correct: "B",
    },
    {
      text: "What volume (in litres at STP) is occupied by 0.5 mol of an ideal gas? (Molar volume at STP = 22.4 L/mol)",
      options: { A: "22.4 L", B: "44.8 L", C: "11.2 L", D: "5.6 L" },
      correct: "C",
    },
    {
      text: "What is the percentage composition of carbon by mass in methane (CH\u2084)? (Molar mass: C = 12, H = 1, CH\u2084 = 16 g/mol)",
      options: { A: "25%", B: "50%", C: "75%", D: "12%" },
      correct: "C",
    },
    {
      text: "How many grams of NaOH (molar mass = 40 g/mol) are needed to prepare 500 mL of a 0.2 M solution?",
      options: { A: "2 g", B: "4 g", C: "8 g", D: "1 g" },
      correct: "B",
    },
    {
      text: "What is the empirical formula of a compound containing 40% carbon, 6.7% hydrogen, and 53.3% oxygen by mass? (Atomic masses: C = 12, H = 1, O = 16)",
      options: { A: "CH\u2082O", B: "CH\u2083O", C: "C\u2082H\u2084O\u2082", D: "CHO" },
      correct: "A",
    },
    {
      text: "In the reaction N\u2082 + 3H\u2082 \u2192 2NH\u2083, if 2 mol of N\u2082 reacts completely with excess H\u2082, how many moles of NH\u2083 are formed?",
      options: { A: "2 mol", B: "3 mol", C: "4 mol", D: "6 mol" },
      correct: "C",
    },
    {
      text: "What is the molarity of a solution containing 5.85 g of NaCl (molar mass = 58.5 g/mol) dissolved in 1 litre of solution?",
      options: { A: "0.1 M", B: "1 M", C: "0.5 M", D: "5.85 M" },
      correct: "A",
    },
  ],
  "Atomic Structure": [
    {
      text: "According to Bohr's model, what is the radius of the first orbit (n=1) of a hydrogen atom? (Given Bohr radius a\u2080 = 0.529 \u00c5)",
      options: { A: "0.529 \u00c5", B: "1.058 \u00c5", C: "0.2645 \u00c5", D: "2.116 \u00c5" },
      correct: "A",
    },
    {
      text: "What is the maximum number of electrons that can be accommodated in the M shell (n=3)?",
      options: { A: "8", B: "18", C: "32", D: "2" },
      correct: "B",
    },
    {
      text: "Which set of quantum numbers is NOT possible for an electron?",
      options: {
        A: "n=2, l=1, m=0",
        B: "n=3, l=2, m=-2",
        C: "n=2, l=2, m=0",
        D: "n=1, l=0, m=0",
      },
      correct: "C",
    },
    {
      text: "What is the electronic configuration of the chlorine atom (Z = 17)?",
      options: {
        A: "2, 8, 7",
        B: "2, 8, 8",
        C: "2, 7, 8",
        D: "8, 8, 1",
      },
      correct: "A",
    },
    {
      text: "According to Bohr's model, what is the energy of an electron in the n = 2 orbit of a hydrogen atom? (E\u2081 = -13.6 eV)",
      options: { A: "-13.6 eV", B: "-6.8 eV", C: "-3.4 eV", D: "-1.51 eV" },
      correct: "C",
    },
    {
      text: "What is the de Broglie wavelength associated with an electron accelerated through a potential difference, given that increasing the accelerating voltage causes the wavelength to:",
      options: { A: "Increase", B: "Decrease", C: "Remain unchanged", D: "First increase then decrease" },
      correct: "B",
    },
    {
      text: "Which of the following represents the correct order of filling of orbitals according to the Aufbau principle?",
      options: {
        A: "1s, 2s, 2p, 3s, 3p, 4s, 3d",
        B: "1s, 2s, 2p, 3s, 3d, 3p, 4s",
        C: "1s, 2s, 3s, 2p, 3p, 4s, 3d",
        D: "1s, 2p, 2s, 3s, 3p, 3d, 4s",
      },
      correct: "A",
    },
    {
      text: "How many unpaired electrons are present in the ground state electronic configuration of nitrogen (Z = 7)?",
      options: { A: "1", B: "2", C: "3", D: "0" },
      correct: "C",
    },
  ],
  "Organic Chemistry": [
    {
      text: "Which of the following is the correct IUPAC name for CH\u2083-CH(OH)-CH\u2083?",
      options: { A: "Propan-1-ol", B: "Propan-2-ol", C: "Propanal", D: "Propanone" },
      correct: "B",
    },
    {
      text: "In an SN1 reaction, the rate of reaction depends on the concentration of:",
      options: {
        A: "Both substrate and nucleophile",
        B: "Nucleophile only",
        C: "Substrate only",
        D: "Neither substrate nor nucleophile",
      },
      correct: "C",
    },
    {
      text: "Which reagent is used to distinguish between an aldehyde and a ketone?",
      options: {
        A: "Tollens' reagent",
        B: "Sodium metal",
        C: "Dilute HCl",
        D: "Bromine water (decolorization test)",
      },
      correct: "A",
    },
    {
      text: "What type of isomerism is shown by butan-1-ol and butan-2-ol?",
      options: { A: "Chain isomerism", B: "Position isomerism", C: "Functional isomerism", D: "Geometrical isomerism" },
      correct: "B",
    },
    {
      text: "Which of the following alkyl halides undergoes SN2 reaction fastest?",
      options: { A: "(CH\u2083)\u2083C-Br (tertiary)", B: "CH\u2083-Br (methyl)", C: "(CH\u2083)\u2082CH-Br (secondary)", D: "CH\u2083CH\u2082Br (primary, longer chain)" },
      correct: "B",
    },
    {
      text: "What is the product formed when ethene reacts with HBr (Markovnikov addition)?",
      options: { A: "Ethyl bromide (bromoethane)", B: "1,2-dibromoethane", C: "Ethane", D: "Vinyl bromide" },
      correct: "A",
    },
    {
      text: "Which functional group is present in carboxylic acids?",
      options: { A: "-CHO", B: "-COOH", C: "-OH", D: "-CO-" },
      correct: "B",
    },
    {
      text: "Which of the following compounds shows geometrical (cis-trans) isomerism?",
      options: { A: "But-1-ene", B: "But-2-ene", C: "Propene", D: "Ethene" },
      correct: "B",
    },
  ],
  "Chemical Bonding": [
    {
      text: "According to VSEPR theory, what is the shape of the NH\u2083 molecule?",
      options: {
        A: "Tetrahedral",
        B: "Trigonal planar",
        C: "Pyramidal (trigonal pyramidal)",
        D: "Linear",
      },
      correct: "C",
    },
    {
      text: "Which of the following molecules has a zero dipole moment despite having polar bonds?",
      options: { A: "H\u2082O", B: "NH\u2083", C: "CO\u2082", D: "HCl" },
      correct: "C",
    },
    {
      text: "What is the hybridization of the carbon atom in ethyne (C\u2082H\u2082)?",
      options: { A: "sp\u00b3", B: "sp\u00b2", C: "sp", D: "dsp\u00b2" },
      correct: "C",
    },
    {
      text: "What type of bond is formed in NaCl?",
      options: { A: "Covalent bond", B: "Ionic bond", C: "Metallic bond", D: "Coordinate bond" },
      correct: "B",
    },
    {
      text: "What is the shape of the CH\u2084 molecule according to VSEPR theory?",
      options: { A: "Square planar", B: "Tetrahedral", C: "Trigonal pyramidal", D: "Linear" },
      correct: "B",
    },
    {
      text: "Which of the following has the highest lattice energy?",
      options: { A: "NaCl", B: "MgO", C: "KCl", D: "CsCl" },
      correct: "B",
    },
    {
      text: "What is the bond order of the O\u2082 molecule according to molecular orbital theory?",
      options: { A: "1", B: "2", C: "3", D: "1.5" },
      correct: "B",
    },
    {
      text: "Which of the following is an example of a coordinate (dative) bond?",
      options: { A: "H\u2082 molecule", B: "NaCl", C: "NH\u2084\u207a ion (formation from NH\u2083 and H\u207a)", D: "Cl\u2082 molecule" },
      correct: "C",
    },
  ],
  Thermodynamics: [
    {
      text: "For an isothermal process involving an ideal gas, what is the change in internal energy (\u0394U)?",
      options: {
        A: "\u0394U = nC\u1d65\u0394T (positive)",
        B: "\u0394U = 0",
        C: "\u0394U = Q only",
        D: "\u0394U = W only",
      },
      correct: "B",
    },
    {
      text: "A system absorbs 200 J of heat and does 50 J of work on the surroundings. What is the change in internal energy of the system?",
      options: { A: "150 J", B: "250 J", C: "-150 J", D: "-250 J" },
      correct: "A",
    },
    {
      text: "Which of the following is an example of an exothermic process?",
      options: { A: "Melting of ice", B: "Combustion of methane", C: "Vaporization of water", D: "Sublimation of dry ice" },
      correct: "B",
    },
    {
      text: "For an adiabatic process, which of the following is true?",
      options: { A: "Q = 0", B: "\u0394U = 0", C: "W = 0", D: "\u0394H = 0" },
      correct: "A",
    },
    {
      text: "What is the standard enthalpy of formation of an element in its most stable state under standard conditions?",
      options: { A: "Always positive", B: "Always negative", C: "Zero", D: "Equal to its atomic mass" },
      correct: "C",
    },
    {
      text: "According to the first law of thermodynamics, the relationship between \u0394U, q, and w is given by:",
      options: { A: "\u0394U = q + w", B: "\u0394U = q - w", C: "\u0394U = q \u00d7 w", D: "\u0394U = q / w" },
      correct: "A",
    },
    {
      text: "Which thermodynamic quantity determines the spontaneity of a reaction at constant temperature and pressure?",
      options: { A: "Enthalpy (H)", B: "Entropy (S)", C: "Gibbs free energy (G)", D: "Internal energy (U)" },
      correct: "C",
    },
    {
      text: "For the reaction A \u2192 B, if \u0394H = -50 kJ/mol and \u0394S = -100 J/(K\u00b7mol), at what condition would the reaction be spontaneous (\u0394G < 0)?",
      options: { A: "At high temperatures only", B: "At low temperatures only", C: "At all temperatures", D: "Never spontaneous" },
      correct: "B",
    },
  ],
  "Limits & Continuity": [
    {
      text: "Evaluate: lim(x\u21920) (sin x) / x",
      options: { A: "0", B: "1", C: "\u221e", D: "Does not exist" },
      correct: "B",
    },
    {
      text: "Evaluate: lim(x\u2192\u221e) (3x\u00b2 + 2x) / (x\u00b2 + 1)",
      options: { A: "0", B: "1", C: "3", D: "\u221e" },
      correct: "C",
    },
    {
      text: "For the function f(x) = (x\u00b2 - 4)/(x - 2) for x \u2260 2, and f(2) = k, what value of k makes f(x) continuous at x = 2?",
      options: { A: "0", B: "2", C: "4", D: "Cannot be made continuous" },
      correct: "C",
    },
    {
      text: "Evaluate: lim(x\u21920) (e^x - 1) / x",
      options: { A: "0", B: "1", C: "e", D: "Does not exist" },
      correct: "B",
    },
    {
      text: "Evaluate: lim(x\u21921) (x\u00b3 - 1) / (x - 1)",
      options: { A: "1", B: "2", C: "3", D: "0" },
      correct: "C",
    },
    {
      text: "What is the value of lim(x\u21920) (1 - cos x) / x\u00b2?",
      options: { A: "0", B: "1/2", C: "1", D: "2" },
      correct: "B",
    },
    {
      text: "If f(x) = |x|, then f(x) is:",
      options: {
        A: "Continuous and differentiable everywhere",
        B: "Continuous everywhere but not differentiable at x = 0",
        C: "Discontinuous at x = 0",
        D: "Neither continuous nor differentiable at x = 0",
      },
      correct: "B",
    },
    {
      text: "Evaluate: lim(x\u2192\u221e) (1 + 1/x)^x",
      options: { A: "0", B: "1", C: "e", D: "\u221e" },
      correct: "C",
    },
  ],
  Integrals: [
    {
      text: "Evaluate: \u222b x\u00b2 dx",
      options: {
        A: "x\u00b3/3 + C",
        B: "x\u00b3 + C",
        C: "2x + C",
        D: "x\u00b3/2 + C",
      },
      correct: "A",
    },
    {
      text: "Evaluate the definite integral: \u222b\u2080^\u03c0 sin x dx",
      options: { A: "0", B: "1", C: "2", D: "\u03c0" },
      correct: "C",
    },
    {
      text: "Evaluate: \u222b (1/x) dx",
      options: { A: "x + C", B: "ln|x| + C", C: "1/x\u00b2 + C", D: "-1/x + C" },
      correct: "B",
    },
    {
      text: "Evaluate: \u222b e^(2x) dx",
      options: { A: "e^(2x) + C", B: "2e^(2x) + C", C: "(1/2)e^(2x) + C", D: "e^x + C" },
      correct: "C",
    },
    {
      text: "Evaluate the definite integral: \u222b\u2080\u00b9 x\u00b2 dx",
      options: { A: "1/2", B: "1/3", C: "1", D: "2/3" },
      correct: "B",
    },
    {
      text: "Using integration by parts, evaluate: \u222b x e^x dx",
      options: { A: "x e^x - e^x + C", B: "x e^x + e^x + C", C: "e^x + C", D: "x e^x + C" },
      correct: "A",
    },
    {
      text: "Evaluate: \u222b sec\u00b2x dx",
      options: { A: "sec x + C", B: "tan x + C", C: "cot x + C", D: "-cot x + C" },
      correct: "B",
    },
    {
      text: "What does the definite integral \u222b\u2090^b f(x) dx represent geometrically (for f(x) \u2265 0)?",
      options: {
        A: "The slope of f(x) at x = a",
        B: "The area under the curve f(x) between x = a and x = b",
        C: "The value of f(x) at x = b",
        D: "The rate of change of f(x)",
      },
      correct: "B",
    },
  ],
  "Matrices & Determinants": [
    {
      text: "If A is a 2\u00d72 matrix [[2,0],[0,3]], what is det(A)?",
      options: { A: "5", B: "6", C: "1", D: "0" },
      correct: "B",
    },
    {
      text: "For a square matrix A of order n, if det(A) = 0, then A is called:",
      options: { A: "Identity matrix", B: "Singular matrix", C: "Orthogonal matrix", D: "Symmetric matrix" },
      correct: "B",
    },
    {
      text: "If A = [[1,2],[3,4]], what is the value of A\u2032 (transpose of A) at position (1,2) (row 1, column 2)?",
      options: { A: "2", B: "3", C: "1", D: "4" },
      correct: "B",
    },
    {
      text: "What is the order of the product matrix AB if A is a 2\u00d73 matrix and B is a 3\u00d74 matrix?",
      options: { A: "2\u00d74", B: "3\u00d73", C: "4\u00d72", D: "2\u00d73" },
      correct: "A",
    },
    {
      text: "If A is a square matrix such that A\u00b2 = A, then A is called:",
      options: { A: "Orthogonal matrix", B: "Idempotent matrix", C: "Involutory matrix", D: "Nilpotent matrix" },
      correct: "B",
    },
    {
      text: "For the matrix A = [[3,0],[0,3]], what is A\u207b\u00b9 (the inverse of A)?",
      options: { A: "[[3,0],[0,3]]", B: "[[1/3,0],[0,1/3]]", C: "[[0,3],[3,0]]", D: "[[-3,0],[0,-3]]" },
      correct: "B",
    },
    {
      text: "If A is a 3\u00d73 matrix with det(A) = 5, what is det(2A)?",
      options: { A: "10", B: "20", C: "40", D: "5" },
      correct: "C",
    },
    {
      text: "A system of linear equations has a unique solution if and only if the determinant of the coefficient matrix is:",
      options: { A: "Zero", B: "Non-zero", C: "Negative", D: "Equal to 1" },
      correct: "B",
    },
  ],
  Probability: [
    {
      text: "A fair die is rolled once. What is the probability of getting a number greater than 4?",
      options: { A: "1/2", B: "1/3", C: "2/3", D: "1/6" },
      correct: "B",
    },
    {
      text: "Two coins are tossed simultaneously. What is the probability of getting at least one head?",
      options: { A: "1/4", B: "1/2", C: "3/4", D: "1" },
      correct: "C",
    },
    {
      text: "If P(A) = 0.4, P(B) = 0.3, and A and B are mutually exclusive events, what is P(A \u222a B)?",
      options: { A: "0.12", B: "0.7", C: "0.1", D: "1" },
      correct: "B",
    },
    {
      text: "A bag contains 5 red and 3 blue balls. One ball is drawn at random. What is the probability that it is red?",
      options: { A: "3/8", B: "5/8", C: "1/8", D: "5/3" },
      correct: "B",
    },
    {
      text: "If P(A) = 0.5 and P(B) = 0.4 and A, B are independent events, what is P(A \u2229 B)?",
      options: { A: "0.9", B: "0.1", C: "0.2", D: "0.45" },
      correct: "C",
    },
    {
      text: "What is the probability of getting exactly 2 heads when 3 fair coins are tossed?",
      options: { A: "1/8", B: "3/8", C: "1/2", D: "1/4" },
      correct: "B",
    },
    {
      text: "A card is drawn at random from a standard deck of 52 cards. What is the probability that it is a king or a queen?",
      options: { A: "1/13", B: "2/13", C: "4/13", D: "8/13" },
      correct: "B",
    },
    {
      text: "If the probability that event A does not occur is 0.3, what is P(A)?",
      options: { A: "0.3", B: "0.7", C: "1", D: "0" },
      correct: "B",
    },
  ],
  "Coordinate Geometry": [
    {
      text: "What is the distance between the points (3, 4) and (7, 1)?",
      options: { A: "5", B: "4", C: "6", D: "7" },
      correct: "A",
    },
    {
      text: "What is the slope of the line passing through the points (2, 3) and (4, 7)?",
      options: { A: "1", B: "2", C: "1/2", D: "4" },
      correct: "B",
    },
    {
      text: "What is the equation of a circle with center (0,0) and radius 5?",
      options: {
        A: "x\u00b2 + y\u00b2 = 5",
        B: "x\u00b2 + y\u00b2 = 25",
        C: "x + y = 25",
        D: "x\u00b2 + y\u00b2 = 10",
      },
      correct: "B",
    },
    {
      text: "What are the coordinates of the midpoint of the line segment joining (2, 3) and (6, 7)?",
      options: { A: "(4, 5)", B: "(8, 10)", C: "(2, 2)", D: "(3, 4)" },
      correct: "A",
    },
    {
      text: "What is the equation of a line with slope 2 passing through the point (1, 3)?",
      options: { A: "y = 2x + 1", B: "y = 2x - 1", C: "y = 2x + 3", D: "y = x + 2" },
      correct: "A",
    },
    {
      text: "What is the area of a triangle with vertices at (0,0), (4,0), and (0,3)?",
      options: { A: "6", B: "12", C: "7", D: "3.5" },
      correct: "A",
    },
    {
      text: "Two lines with slopes m\u2081 = 2 and m\u2082 = -1/2 are:",
      options: { A: "Parallel", B: "Perpendicular", C: "Coincident", D: "Neither parallel nor perpendicular" },
      correct: "B",
    },
    {
      text: "What is the y-intercept of the line 3x + 2y = 12?",
      options: { A: "4", B: "6", C: "12", D: "3" },
      correct: "B",
    },
  ],
};

// Sprint task lists per topic (3 tasks each, ~30 min total)
export const SPRINT_TASKS = {
  Kinematics: [
    "Revise the three equations of motion (v=u+at, s=ut+\u00bdat\u00b2, v\u00b2=u\u00b2+2as) and write them from memory \u2014 10 min",
    "Solve 5 problems on relative velocity and projectile motion \u2014 15 min",
    "Make a quick formula sheet for 1D and 2D motion \u2014 5 min",
  ],
  "Laws of Motion": [
    "Re-derive Newton's second and third laws with one real-life example each \u2014 10 min",
    "Solve 4 problems on Atwood machines and connected blocks \u2014 15 min",
    "List common mistakes in free-body diagrams and review them \u2014 5 min",
  ],
  "Rotational Mechanics": [
    "Memorize moments of inertia for disc, ring, sphere, and rod \u2014 10 min",
    "Solve 5 problems combining torque, angular momentum, and rolling motion \u2014 15 min",
    "Practice deriving rolling without slipping condition (v = R\u03c9) \u2014 5 min",
  ],
  Electrostatics: [
    "Revise Coulomb's law, electric field, and potential formulas \u2014 10 min",
    "Solve 5 numerical problems on capacitors and field due to charge distributions \u2014 15 min",
    "Draw field line diagrams for dipole, sphere, and line charge \u2014 5 min",
  ],
  "Mole Concept": [
    "Revise mole-mass-volume-particle conversions with 3 quick examples \u2014 10 min",
    "Solve 5 stoichiometry problems involving limiting reagent \u2014 15 min",
    "Memorize molar masses of common compounds (CO\u2082, H\u2082O, NaCl, etc.) \u2014 5 min",
  ],
  "Atomic Structure": [
    "Revise Bohr's model formulas for radius, energy, and velocity of electron \u2014 10 min",
    "Solve 5 problems on quantum numbers and electronic configuration \u2014 15 min",
    "Make a chart of (n, l, m, s) rules and exceptions \u2014 5 min",
  ],
  "Organic Chemistry": [
    "Revise IUPAC nomenclature rules with 5 practice molecules \u2014 10 min",
    "Solve 5 problems on reaction mechanisms (SN1, SN2, addition, elimination) \u2014 15 min",
    "Make flashcards for named reactions and reagents \u2014 5 min",
  ],
  "Chemical Bonding": [
    "Revise VSEPR theory and shapes for AX2 to AX6 molecules \u2014 10 min",
    "Solve 5 problems identifying hybridization and bond angles \u2014 15 min",
    "Compare dipole moments of 5 common molecules \u2014 5 min",
  ],
  Thermodynamics: [
    "Revise the first law of thermodynamics and sign conventions \u2014 10 min",
    "Solve 5 problems on isothermal, adiabatic, and isochoric processes \u2014 15 min",
    "Summarize \u0394U, q, w for each type of process in a table \u2014 5 min",
  ],
  "Limits & Continuity": [
    "Revise standard limit formulas (sin x/x, (e^x-1)/x, etc.) \u2014 10 min",
    "Solve 5 problems on limits involving 0/0 and \u221e/\u221e forms \u2014 15 min",
    "Practice checking continuity and differentiability at a point \u2014 5 min",
  ],
  Integrals: [
    "Revise standard integration formulas and substitution method \u2014 10 min",
    "Solve 5 problems on definite integrals and properties \u2014 15 min",
    "Practice integration by parts on 3 problems \u2014 5 min",
  ],
  "Matrices & Determinants": [
    "Revise properties of determinants and matrix operations \u2014 10 min",
    "Solve 5 problems on inverse of a matrix and solving linear equations \u2014 15 min",
    "Practice finding adjoint and transpose for 3x3 matrices \u2014 5 min",
  ],
  Probability: [
    "Revise basic probability rules, conditional probability, and Bayes' theorem \u2014 10 min",
    "Solve 5 problems on combinations and probability distributions \u2014 15 min",
    "Practice 3 problems on independent vs mutually exclusive events \u2014 5 min",
  ],
  "Coordinate Geometry": [
    "Revise distance, section, and slope formulas \u2014 10 min",
    "Solve 5 problems on equations of lines and circles \u2014 15 min",
    "Practice finding the area of a triangle using coordinates \u2014 5 min",
  ],
};
