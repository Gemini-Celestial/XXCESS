/**
 * Course outlines, as supplied by the society (first semester, 2026/2027 session).
 * Levels 300 are not in yet. To add or fix a course, edit its entry; the page picks it up by code.
 * `plan` is the study advice seniors gave for that course.
 */
export type Outline = {
  code: string;
  title?: string;
  lecturers?: string;
  topics: string[];
  grading?: string[];
  plan?: string[];
  texts?: string[];
  /** Google Drive folder with the class slides and materials. */
  materials?: string;
  /** YouTube playlist or similar. */
  videos?: string;
};

export const outlines: Outline[] = [
  // ---------- 100 level (faculty-wide courses, CCMAS curriculum) ----------
  {
    code: "PHY-CM 101",
    materials: "https://drive.google.com/drive/folders/11ifY-iJWZti6qJWp8kChSpGPrVUA56-S",
    topics: ["Units and dimensions", "Vectors and scalars, differentiation of vectors", "Kinematics", "Newton’s laws of motion", "Inertial frames", "Impulse, force and momentum", "Applications of Newtonian machines", "Conservation principles in physics", "Conservation of linear momentum, kinetic energy and work", "Rotational motion, torque", "Vector product", "Moment", "Rotation of coordinate axes and angular momentum", "Polar coordinates", "Conservation of angular momentum", "Moment of inertia", "Gyroscopes and precession", "Gravitation"],
    texts: ["Adewale’s Physics"],
  },
  {
    code: "PHY-CM 103",
    materials: "https://drive.google.com/drive/folders/11nDtF1zxYQhA1f23soIwJvmNNOXQ-MbF",
    topics: ["Heat and temperature (temperature scales)", "Gas laws, general gas equation", "Thermal conductivity, first law of thermodynamics (heat, work and internal energy, reversibility)", "Thermodynamic processes (adiabatic, isothermal, isobaric)", "Second law of thermodynamics (heat engines and entropy)", "Zeroth law of thermodynamics", "Kinetic theory of gases, molecular collisions and mean free path", "Elasticity (Hooke’s law, Young’s, shear and bulk moduli)", "Hydrostatics (pressure, buoyancy, Archimedes’ principle)", "Hydrodynamics", "Bernoulli’s equation and incompressible fluid flow", "Surface tension (adhesion, cohesion, viscosity, capillarity, drops and bubbles)"],
    texts: ["Adewale’s Physics"],
  },
  {
    code: "CHM-CM 101",
    materials: "https://drive.google.com/drive/folders/124qhVSSSnATBiTRPPnZduWyIwZI3Lu3B",
    topics: ["Atoms, molecules, elements and compounds, and chemical reactions", "Modern electronic theory of atoms", "Electronic configuration, periodicity and building up of the periodic table", "Hybridisation and shapes of simple molecules", "Valence forces; structure of solids", "Chemical equations and stoichiometry; chemical bonding and intermolecular forces; kinetic theory of matter", "Elementary thermochemistry, rates of reaction, equilibrium and thermodynamics", "Acids, bases and salts", "Properties of gases", "Redox reactions and introduction to electrochemistry", "Radioactivity"],
    texts: ["Raymond Chang, Chemistry", "Chemistry by Aristotle", "James McMurry, Chemistry"],
  },
  {
    code: "MTH 101",
    materials: "https://drive.google.com/drive/folders/12tzc5AsWB7UlHmuqPGDZpV2GHVeu_bdQ",
    topics: ["Set theory", "Real numbers", "Mathematical induction", "Sequences and series", "Theory of quadratic equations", "Binomial theorem", "Complex numbers", "Circular measure", "Trigonometric identities and equations"],
    texts: ["Just the Maths", "Engineering Maths (K. A. Stroud)"],
  },
  {
    code: "GET 101",
    materials: "https://drive.google.com/drive/folders/12Bs3SVyVQIx67gKclryQln6Rr3zU6R1u",
    topics: ["History, evolution and philosophy of science, engineering and technology", "The engineering profession: the engineering family, professional bodies and societies", "Engineers’ code of conduct and ethics, and engineering literacy", "Sustainable Development Goals (SDGs), innovation, infrastructure and nation building", "Safety and risk analysis in engineering practice", "Engineering competency skills: curriculum overview, technical, soft and digital skills", "Guest seminars and invited lecturers from engineering professional associations"],
  },
  {
    code: "GET 102",
    materials: "https://drive.google.com/drive/folders/146jiYCDoYeWqbKVEcul1MhhShWffyGYG",
    topics: ["Introduction to drawing instruments and their proper use", "Use of scales, linework, lettering and dimensioning", "Geometrical constructions including tangents, normals, polygons", "Loci, including paths of points of simple mechanisms and cam profiles", "Orthographic projections of simple objects in first and third angles", "Isometric and oblique projections", "Isometric projections from orthographic projections"],
    texts: ["Pick & Parker"],
  },
  {
    code: "GET 103",
    materials: "https://drive.google.com/drive/folders/12cRdsvzw2KUFk4xGcZ6CTqGtk2-SJGMj",
    topics: ["Geometric representation of vectors in 1 to 3 dimensions, components, direction cosines, addition and scalar multiplication, linear independence, scalar and vector products, differentiation and integration of vectors", "Two-dimensional coordinate geometry: straight lines, circles, parabola, ellipse, hyperbola, tangents, normals", "Kinematics of a particle: components of velocity and acceleration in a plane, force, momentum, laws of motion under gravity, projectiles and resisted vertical motion, elastic string and simple pendulum, impulse, impact of two smooth spheres and of a sphere on a smooth surface"],
    texts: ["Just the Maths", "Engineering Maths (K. A. Stroud)"],
  },

  // ---------- 200 level (faculty-wide courses, CCMAS curriculum) ----------
  {
    code: "GET 201",
    materials: "https://drive.google.com/drive/folders/19KfWU8YLfMxFDzfOSiGYnXB3fdMe5gy9",
    title: "Applied Electricity",
    topics: ["Introduction to circuit analysis, lumped circuit modelling, device laws, Kirchhoff’s laws, current and voltage sources, I-V characteristics", "Series and parallel circuits, network theorems and circuit analysis techniques", "Nodal analysis with super nodes and mesh analysis with super mesh", "Linearity, superposition and source transformation", "Thevenin and Norton equivalent circuits and maximum power transfer", "Dependent sources, amplifiers and op-amp circuits (negative feedback, inverting, adder, subtractor)", "Capacitors and RC circuits, inductors and RL circuits, energy storage and step response", "Time constant, PWM, op-amp RC circuits, positive feedback, oscillators, second-order transients", "Source-free series and parallel RLC circuits and transient energy storage", "Driven series and parallel RLC circuits with step and impulse response", "Sinusoidal steady state, frequency response, complex impedance, RLC resonators, filters and Q factor"],
    texts: ["Agarwal and Lang (2005), Foundations of Analog and Digital Electronic Circuits", "Fundamentals of Electric Circuits by Sadiku (6th edition)"],
  },
  { code: "GET 203", materials: "https://drive.google.com/drive/folders/1LXSeUTxHDA1PqMoFHdlvYDwt4x_Uzr9u", title: "Engineering Graphics & Solid Modelling II", topics: [] },
  {
    code: "GET 205",
    materials: "https://drive.google.com/drive/folders/1spUeetMvvXZyGw35wR_sEdm-dxjDHxy0",
    title: "Fluid Mechanics",
    topics: ["Introduction, classification of fluid flows and properties of fluids", "Pressure and fluid statics", "Fluid kinematics", "Dynamics of a flow field", "Flow measurement", "Conservation equations in CFD"],
    texts: ["Rajput"],
  },
  {
    code: "GET 209",
    materials: "https://drive.google.com/drive/folders/1znjzSw9hexcPUKD2OqhkJ_DX-uwT5xEj",
    title: "Engineering Mathematics",
    topics: ["Limits, continuity and differentiation", "Introduction to linear first order ODEs", "Partial and total derivatives", "Composite functions", "Matrices and determinants", "Vector algebra: vector calculus and directional derivatives"],
    texts: ["Higher Engineering Mathematics (H. K. Dass)", "Higher Engineering Mathematics, 8th edition (John Bird)", "Advanced Engineering Mathematics, 10th edition (Erwin Kreyszig)", "Engineering Maths (K. A. Stroud)"],
  },
  {
    code: "GET 211",
    materials: "https://drive.google.com/drive/folders/1dMkK2UlwD0Bp9kVvX4QbBMcq0Kc55Ugs",
    title: "Computing & Software Engineering",
    topics: ["Introduction to Python", "Data types", "Comments, variables and assignments", "Conditional statements", "Lists, tuples and loops", "Functions", "Dictionaries and sets", "Introduction to computing and software engineering"],
  },
  {
    code: "ENT 211",
    materials: "https://drive.google.com/drive/folders/1MO4MzkFASEP9Nf9BTRLAlzJ0NXP2N_xJ",
    title: "Entrepreneurship",
    topics: ["Understanding entrepreneurship", "Entrepreneurial thinking and innovation", "Enterprise formation and networking", "Contemporary entrepreneurship issues", "Entrepreneurship in Nigeria"],
  },
  {
    code: "LAG-GET 207",
    materials: "https://drive.google.com/drive/folders/1VU6XLvDBaMwly8MkiOuZyyDfOmTUZMR1",
    title: "Applied Mechanics",
    topics: ["Fundamentals of mechanics", "Forces in a plane and in space", "Equivalent systems of forces, equilibrium of bodies in two and three dimensions", "Distributed forces, centroid, centre of mass", "Analysis of simple structures and machine parts", "Friction", "Moments of inertia", "Principle of virtual work", "Kinematics of a particle: rectilinear and curvilinear motion", "Kinetics of particles: force, mass and acceleration; work and energy; impulse and momentum", "Kinematics of rigid bodies", "Kinetics of rigid bodies: forces and acceleration; work and energy; impulse and momentum"],
    texts: ["Vector Mechanics for Engineers: Statics and Dynamics, 12th edition (Beer and Johnston)"],
  },
  {
    code: "EEG 213",
    videos: "https://youtube.com/playlist?list=PLnaqhMnlnYLx9QuDXQt3JwY2Ti8GypUfS",
    title: "Signals & Systems",
    topics: ["Definitions of signals and systems, elements of signal processing, digital and analogue signals, classification of signals, concepts of frequency, ADC, DAC", "Discrete time signals, discrete time systems, linear time invariant systems", "Convolution, correlation of signals, system characteristics, impulse response", "Block diagrams, CT Fourier transform, difference and differential equations, CT signal analysis using the Fourier transform, FT of periodic signals, FT and the sampling theorem", "Laplace transforms, system and transfer functions, poles and zeros of CT systems", "z-transform, transfer function in DT systems", "Signals and systems applications in communication and control systems"],
  },

  // ---------- 400 level ----------
  {
    code: "CEG 410",
    title: "Structural Analysis II",
    topics: ["Statically indeterminate structures", "Moment distribution method for frames, sidesway", "Settlement of supports", "Slope-deflection method of analysis of frames and beams", "Theory of indeterminate arches"],
    grading: ["Exam", "Test", "Snap test", "Attendance"],
    plan: ["Use Hibbeler or Rajput", "Read ahead of each class", "Solve past questions"],
  },
  {
    code: "CEG 412",
    title: "Design of Steel Structures",
    topics: ["Theory and practice of steel design", "Flexural behaviour of stable beam systems: determinate and indeterminate systems", "Stability: axial stability, stability of plates, torsion, loading and bending", "Behaviour of bracing systems: deflection, dynamic behaviour of building systems", "Developing the design of a ductile frame", "Design of steel superstructures, masts, towers, overhead storage reservoirs such as water tanks and oil tanks, and steel pedestrian bridges", "Design of offshore steel structures using BS codes, other modern codes and software"],
    grading: ["Exam", "Test", "Studio"],
    plan: ["Go through past questions for an idea of which textbooks to read", "Pay attention in class", "Be dedicated to the studio works", "Solve questions to get familiar with the BS codes", "Solve past questions"],
  },
  {
    code: "CEG 414",
    title: "Foundation Engineering I",
    topics: ["Soil exploration", "Sampling and in-situ testing techniques", "Bearing capacity", "Stress distribution and settlement", "Design of shallow and deep foundations, including pile load test", "Pile group behaviour", "Lateral earth pressures", "Field trips to construction sites"],
    grading: ["Exam", "Test", "Lab"],
    plan: ["Attend classes", "Read the slides", "Solve past questions and submit them for vetting"],
  },
  {
    code: "CEG 415",
    title: "Urban Drainage Planning & Design",
    topics: ["Natural drainage system", "Primary, secondary and tertiary drainage systems", "Open and closed drainage systems", "Sizing and designing of drainage appurtenances", "Drainage of urban coastal centres", "Airport drainage and planning"],
    grading: ["Exam", "Test", "Snap test"],
    plan: ["Attend classes", "Read the slides", "Solve past questions"],
  },
  {
    code: "CEG 419",
    title: "Environmental Engineering I",
    topics: ["Environmental impact of population growth and energy demand; water resources (source selection, intake, pumps and reservoir); water chemistry; water quality standards; environmental microbiology; wastewater characteristics; receiving water quality and dissolved oxygen budgets; water pollution abatement; sludge, solids and hazardous waste management; introduction to air and noise pollution", "Environmental engineering laboratory: physical, chemical and biological treatment systems; review of water-quality standards", "Impurities in natural waters and the design and treatment processes for their removal: aeration, water softening, coagulation, flocculation, sedimentation, filtration, disinfection, taste and odour control, corrosion control", "Site visits to industries practising water and wastewater treatment", "Water and wastewater engineering laboratory: wastewater characteristics, sources and effects of pollution, physical, chemical and biological wastewater treatment processes, waste sludge management", "Natural drainage system; primary, secondary and tertiary drainage; open and closed drainage; sizing and designing of drainage appurtenances; drainage of urban coastal centres; airport drainage and planning"],
    grading: ["Exam", "Test", "Snap test", "Term paper", "Assignments", "Lab", "Attendance"],
    plan: ["Attend classes", "Read the slides ahead of class", "Study and solve past questions", "Write down the extra points made in class and read them"],
  },
  {
    code: "CEG 438",
    title: "Transportation Engineering II",
    topics: ["Permanent ways", "Turnouts, side tracks and yards", "Locomotives, trains, resistance and velocity profile", "Channel regulation, ports and harbours", "Pipeline transportation, tramways and belt conveyors"],
    grading: ["Exam", "Test", "Assignments"],
    plan: ["Study the slides", "Read the lecturer’s textbook and attempt its questions", "Study and solve past questions"],
  },
  {
    code: "GEG 411",
    title: "Technical Communications",
    topics: ["Oral communication: public speaking skills with effective use of visual aids and statistical and technical information", "Principles of effective communication in interpersonal and mass communication", "Effective reading skills: extracting main ideas and reading for specific information through speed reading", "Written communication skills: technical report writing, proposal writing, citation and referencing styles"],
    grading: ["Exam", "Test"],
    plan: ["Read and study the slides closely", "Study and answer past questions"],
  },
  {
    code: "GEG 412",
    title: "Numerical Methods in Engineering",
    topics: ["Solution of algebraic and transcendental equations by iteration", "Finite differences", "Difference equations", "Interpolation, splines", "Numerical solution of systems of linear equations", "Ill-conditioning; matrix analysis: methods of matrix inversion", "Numerical evaluation of eigenvalues", "Numerical integration applied to the error function and elliptic integrals"],
    grading: ["Exam", "Test", "Snap tests"],
    plan: ["Study the slides", "Use H. K. Dass and K. A. Stroud", "Study and solve past questions"],
  },
  {
    code: "GEG 413",
    title: "Advanced Engineering Statistics",
    topics: ["Some aspects of probability theory: random events, frequency analysis, data reduction techniques, random variables, distribution and density functions, expectation and other moments", "Discrete distributions: binomial, Poisson, multinomial", "Continuous distributions: normal, chi-square, t, F and gamma", "Sampling theory, estimation of population parameters, statistical tests", "Regression analysis and analysis of variance"],
    grading: ["Exam", "Test", "Assignments"],
    plan: ["Study the notes", "Use Schaum’s and solve the examples", "Study and solve past questions"],
  },

  // ---------- 500 level ----------
  {
    code: "CEG 513",
    title: "Surface Water Hydrology",
    lecturers: "Dr Echeta / Prof. Aiyesimoju",
    topics: ["The hydrological cycle", "Precipitation, infiltration, evaporation, groundwater, surface run-off, floods and droughts", "Physical and statistical analysis related to hydrological processes", "Flood routing techniques", "Hydrological system analysis", "Unit hydrograph theory"],
  },
  {
    code: "CEG 514",
    title: "Foundation Engineering II",
    lecturers: "Dr Adedokun / Dr Apata",
    topics: ["Stability of slopes", "Design of earth retaining structures and sheet piles (concrete and steel) using BS and modern codes", "Soil-structure interaction", "Lateral and pull-out loading of deep foundations", "Foundations for offshore structures such as oil platforms", "Pile-driving dynamics", "Foundations for special structures and structured excavation"],
  },
  {
    code: "CEG 516",
    title: "Environmental Engineering II",
    lecturers: "Prof. Akanmu / Dr Balogun-Adeleye",
    topics: ["Source selection: intake, pumps and reservoir", "Introduction to water distribution", "Principles of surface water treatment and groundwater treatment to meet potable water standards, including aeration", "Sedimentation and filtration techniques", "Iron and manganese removal"],
  },
  {
    code: "CEG 517",
    title: "Traffic Engineering",
    lecturers: "Dr Adeboje / Dr Apata",
    topics: ["Traffic studies and analysis", "Traffic legislation", "Traffic flow theory and capacity analysis", "Traffic control devices and design of traffic signals"],
  },
  {
    code: "CEG 530",
    title: "Embankment Dam Engineering",
    lecturers: "Dr Adedokun / Dr Apata",
    topics: ["Principles of analysis and design for earth and rock fill dams", "Materials and construction methods", "Internal and external stability", "Seepage and drainage", "Performance monitoring"],
  },
  {
    code: "CEG 531",
    title: "Structural Analysis III",
    lecturers: "Dr Olonade / Dr Afolabi",
    topics: ["Energy methods in structural mechanics", "Matrix methods of structural analysis", "Flexibility and stiffness methods", "Elastic instability", "Limit state analysis of frames"],
  },
  {
    code: "CEG 533",
    title: "Environmental Management",
    lecturers: "Dr Balogun-Adeleye / Prof. Longe",
    topics: ["Environmental management: definition, history, triggers, barriers and roles of stakeholders", "Environmental pollution: sources, effects on the environment and economy, measures to abate and control pollution", "Theories and concepts of the green environment", "Environmental risks and assessments", "Environmental management tools: EIA (basic elements, procedures, legislation, methodologies and measures for implementation), ECM (environmental compliance monitoring), EA (environmental audit)", "Capacity building through global environmental partnerships and alliances; environmental policy management"],
  },
  {
    code: "CEG 534",
    title: "Urban Transportation",
    lecturers: "Dr Apata / Dr Adeboje",
    topics: ["Traffic studies and analysis", "Traffic legislation", "Traffic flow theory and capacity analysis", "Traffic control devices and design of traffic signals"],
  },
  {
    code: "CEG 577",
    title: "Project I",
    lecturers: "Dr Oyelade",
    topics: ["The student elects to do an in-depth study of a given problem in any major area of civil and environmental engineering (structures, water resources, environment, geotechnics, highway and transportation). The project is spread over two semesters."],
  },
  {
    code: "ECN 471",
    title: "Engineering Economics",
    topics: ["Project development and financial analysis", "Market analysis and demand estimation", "Investigation and technical aspects of project development and financial analysis", "Criteria for project choice", "Project financing", "Determination of economic and social profitability"],
  },
];

export const outlineFor = (code: string) => outlines.find((o) => o.code === code);
