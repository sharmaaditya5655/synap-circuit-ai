export const problemCards = [
  {
    icon: "📄",
    title: "Confusing datasheets",
    description:
      "Important hardware details are buried inside long and complex technical documents.",
  },
  {
    icon: "🧩",
    title: "Manual circuit design",
    description:
      "Users still manually connect components, power rails, and signals.",
  },
  {
    icon: "🔌",
    title: "Wiring mistakes",
    description: "Small wiring errors can break the entire hardware system.",
  },
  {
    icon: "🛠️",
    title: "PCB debugging",
    description:
      "Finding problems in hardware takes time, tools, and repeated testing.",
  },
  {
    icon: "⚡",
    title: "Voltage mismatches",
    description:
      "Mixing 5V modules with 3.3V microcontrollers can damage circuits.",
  },
  {
    icon: "💸",
    title: "Expensive PCB failures",
    description:
      "A wrong PCB design can waste money, components, and manufacturing time.",
  },
];

export const solutionPoints = [
  "Converts natural language into circuit architecture",
  "Maps components, power rails, and signal connections",
  "Detects voltage, GPIO, and safety issues",
  "Generates structured BOM, netlist, and design notes",
  "Prepares outputs for PCB and EDA workflows",
];

export const steps = [
  {
    number: "1",
    title: "User Prompt",
    description: "User describes the project in natural language.",
  },
  {
    number: "2",
    title: "Electronics Logic",
    description: "AI analyzes MCUs, sensors, voltage rails and protocols.",
  },
  {
    number: "3",
    title: "Circuit Architecture",
    description: "AI generates components, wiring, power and logic.",
  },
  {
    number: "4",
    title: "Validation",
    description:
      "System checks voltage mismatches, GPIO conflicts and unsafe connections.",
  },
  {
    number: "5",
    title: "PCB Outputs",
    description:
      "Generates BOM, netlist, design notes, diagrams and export files.",
  },
];

export const traditionalWorkflow = [
  "Idea",
  "Research",
  "Datasheets",
  "Manual wiring",
  "Debugging",
  "PCB redesign",
  "Manufacturing",
];

export const synapWorkflow = [
  "Idea",
  "AI Prompt",
  "Instant circuit generation",
  "Validation",
  "Export",
];

export const intelligencePoints = [
  "PCB systems",
  "Embedded hardware",
  "Component relationships",
  "Voltage logic",
  "Power systems",
  "Datasheets",
  "Engineering constraints",
  "PCB workflows",
];

export const useCases = [
  {
    title: "ESP32 Projects",
    description:
      "Generate home automation, sensor, display, relay, and IoT PCB systems.",
  },
  {
    title: "IoT Sensor Boards",
    description:
      "Create low-power sensor nodes with microcontrollers, sensors, and wireless modules.",
  },
  {
    title: "Robotics Controllers",
    description:
      "Plan motor drivers, control logic, power rails, and embedded interfaces.",
  },
  {
    title: "Relay Automation Boards",
    description:
      "Generate relay driver logic, protection, isolation notes, and output terminals.",
  },
  {
    title: "Student Electronics",
    description:
      "Help beginners understand components, connections, and validation steps.",
  },
  {
    title: "Startup Prototypes",
    description:
      "Speed up early hardware architecture before moving into detailed EDA tools.",
  },
];

export const audiences = [
  "Electronics students",
  "PCB beginners",
  "IoT developers",
  "Embedded engineers",
  "Robotics builders",
  "Hardware startup founders",
];

export const roadmap = [
  "AI PCB generation",
  "KiCad export",
  "AI auto-routing",
  "Embedded firmware generation",
  "Thermal analysis",
  "EMI detection",
];

export const faqs = [
  {
    question: "Is SynapCircuit replacing KiCad?",
    answer:
      "No. SynapCircuit helps generate and validate PCB logic faster. KiCad and other EDA tools can still be used for detailed professional PCB work.",
  },
  {
    question: "Can beginners use it?",
    answer:
      "Yes. SynapCircuit is designed to make electronics engineering easier by explaining components, connections, and validation issues clearly.",
  },
  {
    question: "Does it generate real PCB files?",
    answer:
      "The platform is being built toward PCB-ready outputs and KiCad export. Current frontend prepares the workflow for model integration and export systems.",
  },
  {
    question: "Which boards are supported?",
    answer:
      "Initial focus is on common embedded platforms like ESP32, Arduino-style boards, sensors, relays, displays, and IoT modules.",
  },
  {
    question: "Is it free?",
    answer:
      "The early version can offer beta access. Pricing can be added later as the platform matures.",
  },
];