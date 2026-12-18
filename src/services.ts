// Service pages are generated from this list. One page per keyword cluster.
// Text fields accept [link text](/path/) for internal links.
// Copy rule: plain, specific, written for South Shore houses. No invented numbers or prices.
import panel from './assets/photos/clamp-meter-tools.jpg';
import generator from './assets/photos/generator-inlet-siding.jpg';
import ev from './assets/photos/ev-charger-cedar-wall.jpg';
import oldHouse from './assets/photos/greenbush-benjamin-james-house.jpg';
import lighting from './assets/photos/kitchen-pendant-lighting.jpg';
import repair from './assets/photos/wall-outlet.jpg';
import heatPump from './assets/photos/heat-pump-mini-split.jpg';
import remodel from './assets/photos/kitchen-remodel-in-progress.jpg';
import smoke from './assets/photos/smoke-alarm-ceiling.jpg';
import type { ImageMetadata } from 'astro';

export interface Service {
  slug: string;
  name: string; // nav + list label
  noun: string; // with article, for question headings: 'a panel upgrade'
  h1: string;
  title: string; // <title>
  description: string; // meta description
  short: string; // one line for the homepage list
  image: ImageMetadata;
  imageAlt: string;
  caption?: string; // shown under the photo; HTML allowed (photo credits)
  answer: string; // answer-first opening paragraph
  signs: { heading: string; items: string[] };
  includes: string[];
  local: { heading: string; body: string[] };
  cost: string[]; // what drives the price (no invented numbers)
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: 'panel-upgrades',
    name: 'Panel and service upgrades',
    noun: 'a panel upgrade',
    h1: 'Electrical panel upgrades in Scituate, MA',
    title: 'Panel Upgrades in Scituate, MA | Scituate Electrical',
    description:
      'Panel and service upgrades in Scituate, MA: fuse box and Federal Pacific replacement, 100 to 200 amp service, and room for a heat pump or EV charger.',
    short: 'Fuse boxes, full panels, 100 to 200 amp service, room for a heat pump or an EV charger.',
    image: panel,
    imageAlt: 'Clamp meter, pliers, and wire laid out on a work surface',
    answer:
      'Most panel upgrades we see in Scituate start with one of three things: an old fuse box, a panel with no open spaces left, or a new heat pump or EV charger that the existing service can’t carry. We look at what you have, do a load calculation, and tell you whether you need a new panel, more service from the utility, or neither.',
    signs: {
      heading: 'Do you need a panel upgrade?',
      items: [
        'You still have screw-in fuses, or a mix of fuses and breakers.',
        'The panel is a Federal Pacific Stab-Lok or a Zinsco. Both have a long record of breakers that don’t trip when they should.',
        'Every slot is full and someone has doubled up circuits with tandem breakers.',
        'Breakers trip when the dryer and the microwave run at the same time.',
        'You’re adding a heat pump, an induction range, a hot tub, or an EV charger.',
        'Your insurance company or a home inspector flagged the panel.',
      ],
    },
    includes: [
      'A load calculation, so the size of the new service is based on your house and not a guess.',
      'Coordination with the utility for the disconnect and reconnect.',
      'The permit and the town inspection.',
      'A typed panel directory. Every breaker labeled with what it actually feeds.',
      'Grounding and bonding brought up to the current Massachusetts Electrical Code.',
    ],
    local: {
      heading: 'Panels near the water',
      body: [
        'Salt air is hard on outdoor meter sockets and on panels in damp basements and garages. Rust on the bus bar or the main lugs is something we check on every coastal house, especially in Humarock, Minot, and along Front Street.',
        'If your house is in a flood zone, the panel’s location matters as much as its size. A basement panel that took water in a storm should be replaced, not dried out, and it may be worth moving it up a floor while the work is being done anyway.',
      ],
    },
    cost: ['Whether you need a new panel only, or new service from the utility too (meter socket, service cable, and mast).', 'The panel’s location. Moving it, say out of a flood-prone basement, adds wire and labor.', 'How many circuits need to be cleaned up, relabeled, or brought up to code when they move to the new panel.', 'Grounding work, like new ground rods or bonding to the water pipe.'],
    faqs: [
      {
        q: 'How long does a panel upgrade take?',
        a: 'The panel swap itself is usually one day, with the power off for part of it. The longer part is scheduling the utility and the inspection, which we handle.',
      },
      {
        q: 'Do I need 200 amps?',
        a: 'Not always. A house with gas heat and no EV may be fine on 100 or 150 amps. Adding a [heat pump](/heat-pumps/) or an [EV charger](/ev-chargers/) changes the math. The load calculation answers it. We would rather tell you that you don’t need the bigger service than sell you one.',
      },
      {
        q: 'Is a Federal Pacific panel really a problem?',
        a: 'Yes. Independent testing found many Stab-Lok breakers fail to trip under overload. If you have one, we recommend replacing it whether or not it has caused trouble yet.',
      },
    ],
  },
  {
    slug: 'generators',
    name: 'Standby generators',
    noun: 'a generator install',
    h1: 'Standby generator installation in Scituate, MA',
    title: 'Generator Installation in Scituate, MA | Scituate Electrical',
    description:
      'Standby generators and portable generator inlets for Scituate and South Shore homes. Transfer switches, permits, and placement above flood water.',
    short: 'Whole-house standby units, transfer switches, and inlets for a portable generator.',
    image: generator,
    imageAlt: 'Gray electrical box mounted on vinyl siding outside a house',
    answer:
      'When a nor’easter takes the power out in Scituate, it can stay out for days. A standby generator starts on its own a few seconds after the grid drops. A portable generator with a proper inlet and interlock is the cheaper option, and it beats running extension cords through a window. We install both and help you pick.',
    signs: {
      heading: 'Standby or portable: which fits your house?',
      items: [
        'Standby: you want the whole house, or the well pump, sump, heat, and fridge, without going outside in a storm.',
        'Standby: someone at home relies on medical equipment.',
        'Portable with an inlet: you already own a generator and want to stop using cords.',
        'Portable with an inlet: you only need a few circuits for a day or two.',
      ],
    },
    includes: [
      'Sizing based on what you actually want running.',
      'An automatic transfer switch for standby units, or an inlet and interlock for portables.',
      'Placement that meets clearances from windows, doors, and vents, and sits above expected flood water.',
      'Coordination with a licensed gas fitter for the gas line. In Massachusetts, gas piping has to be done by one.',
      'The electrical permit, the town inspection, and a test run with you watching.',
    ],
    local: {
      heading: 'Placement on the coast',
      body: [
        'A generator pad that floods is a generator that won’t start. Near the harbor, the marshes, and the beaches, we look at the flood map before we pick a spot, and we raise the pad when the ground is low.',
        'Salt spray also shortens the life of the unit. On houses right on the water we talk about which side of the house is sheltered and how often the unit should be serviced. If a storm already damaged the service on your house, see [storm repairs](/repairs/).',
      ],
    },
    cost: ['Standby or portable. An inlet and interlock for a portable is a fraction of a standby install.', 'Generator size, which depends on whether you want the whole house or a few circuits.', 'Distance from the generator to the panel and to the gas meter or propane tank.', 'The concrete or composite pad, and whether it needs to be raised.'],
    faqs: [
      {
        q: 'Can I just plug my generator into a dryer outlet?',
        a: 'No. Back-feeding through an outlet can energize the street lines and injure a line worker, and it can start a fire in your house. An inlet with an interlock or a transfer switch is the safe way to do it.',
      },
      {
        q: 'Natural gas or propane?',
        a: 'If you have a gas line, natural gas is usually simplest. If you don’t, propane from a tank works well. We work with the gas fitter either way.',
      },
    ],
  },
  {
    slug: 'ev-chargers',
    name: 'EV chargers',
    noun: 'an EV charger install',
    h1: 'EV charger installation in Scituate, MA',
    title: 'EV Charger Installation in Scituate, MA | Scituate Electrical',
    description:
      'Level 2 EV charger installation in Scituate, MA. Load check first, a dedicated circuit, permit, and inspection. We install the charger you pick.',
    short: 'Level 2 chargers in the garage or the driveway, with a load check first.',
    image: ev,
    imageAlt: 'Wall-mounted EV charger with its cable coiled on a cedar wall',
    answer:
      'A Level 2 charger adds roughly 20 to 30 miles of range per hour, enough to refill most cars overnight. The question in an older house is whether the panel and service can carry it. We check the load first, then install the charger on its own circuit with a permit.',
    signs: {
      heading: 'What to know before you buy a charger',
      items: [
        'Check where you park. The charger goes on the wall closest to the car’s charge port.',
        'Hardwired chargers are usually better than plug-in ones for outdoor installs in salt air.',
        'If your panel is full or you’re on 100 amp service, a load-managing charger may avoid a service upgrade.',
        'Your utility may offer a rebate. We’ll tell you what paperwork they ask for.',
      ],
    },
    includes: [
      'A load calculation on your existing service.',
      'A dedicated circuit sized to the charger.',
      'Outdoor-rated fittings and weatherproof covers for driveway installs.',
      'The permit and the town inspection.',
    ],
    local: {
      heading: 'Detached garages and long runs',
      body: [
        'Plenty of houses here have a detached garage or a barn set back from the house. Long runs mean bigger wire, and sometimes a trench. We price that honestly up front instead of finding it halfway through.',
      ],
    },
    cost: ['Distance from the panel to where you park. A charger on the other side of the garage wall is the simple case.', 'Whether the panel has room, or needs a load-managing charger or an upgrade.', 'Indoor versus outdoor install, and whether the wire runs through finished walls or a trench.'],
    faqs: [
      {
        q: 'Will I need a panel upgrade for an EV charger?',
        a: 'Sometimes. Many houses have the capacity already. When they don’t, a load-managing charger or a smaller circuit is often enough. The load calculation tells us. If the panel is full, see [panel upgrades](/panel-upgrades/).',
      },
      {
        q: 'Do you supply the charger?',
        a: 'We can, or we can install one you already bought.',
      },
    ],
  },
  {
    slug: 'old-house-wiring',
    name: 'Old-house rewiring',
    noun: 'a rewire',
    h1: 'Knob and tube and old wiring replacement in Scituate, MA',
    title: 'Knob & Tube Rewiring in Scituate, MA | Scituate Electrical',
    description:
      'Knob and tube removal and rewiring for older Scituate homes. Two-prong outlets, ungrounded circuits, and room-by-room rewires with minimal wall damage.',
    short: 'Knob and tube, two-prong outlets, cloth wire, and rewires done room by room.',
    image: oldHouse,
    imageAlt: 'The Capt. Benjamin James House, a shingled colonial in Greenbush, Scituate',
    caption: 'Capt. Benjamin James House, Greenbush. Photo: <a href="https://commons.wikimedia.org/wiki/File:Capt._Benjamin_James_House.jpg" rel="nofollow">Electrachrome</a>, CC BY-SA 3.0',
    answer:
      'A lot of Scituate’s houses were built long before anyone plugged in a space heater, and some still have knob and tube or cloth-covered wire behind the plaster. We find out what’s there, tell you what needs to go now and what can wait, and rewire through attics, basements, and closets so the walls take as little damage as possible.',
    signs: {
      heading: 'Is your wiring overdue?',
      items: [
        'Two-prong outlets, or three-prong outlets with no ground behind them.',
        'Porcelain knobs and tubes in the attic or basement.',
        'Lights that dim when something else turns on.',
        'Warm switch plates or outlet covers.',
        'An insurance company that won’t renew because of the wiring.',
        'Extension cords doing the job of outlets.',
      ],
    },
    includes: [
      'A walk-through with a written list of what we found, by room.',
      'Rewiring in stages if you’d rather spread out the cost.',
      'GFCI and AFCI protection where the code calls for it.',
      'Patching notes for your plasterer or painter, or we coordinate it.',
      'The permit and the town inspection.',
    ],
    local: {
      heading: 'Plaster, attics, and additions',
      body: [
        'Many houses here have been added onto two or three times. That usually means three generations of wiring in one house. We trace each circuit back to the panel before quoting so the price covers what’s actually in the walls.',
      ],
    },
    cost: ['How much of the house still has old wiring. We find out before we price it.', 'Access. Open attics and unfinished basements make it faster. Finished ceilings on both floors make it slower.', 'Plaster versus drywall, and who does the patching.', 'Whether the [panel](/panel-upgrades/) needs to be replaced at the same time.'],
    faqs: [
      {
        q: 'Do I have to rewire the whole house at once?',
        a: 'No. We usually start with the circuits that carry the most load, like the kitchen, bathrooms, and laundry, and work outward.',
      },
      {
        q: 'Can I just swap two-prong outlets for three-prong?',
        a: 'Not without a ground behind them. The code allows a GFCI on an ungrounded circuit as a fix, labeled as such, but it isn’t the same as a real ground. We explain the options.',
      },
    ],
  },
  {
    slug: 'heat-pumps',
    name: 'Heat pump wiring',
    noun: 'a heat pump hookup',
    h1: 'Heat pump electrical work in Scituate, MA',
    title: 'Heat Pump Wiring in Scituate, MA | Scituate Electrical',
    description:
      'Heat pump and mini-split wiring in Scituate, MA: load checks, dedicated circuits, outdoor disconnects, and panel upgrades when your service can’t carry it.',
    short: 'Circuits, disconnects, and load checks for heat pumps and mini-splits.',
    image: heatPump,
    imageAlt: 'Mini-split heat pump unit mounted on a bracket against vinyl siding',
    answer:
      'On most heat pump jobs, the HVAC company sets the equipment and an electrician runs the power. Each outdoor unit needs its own circuit and a disconnect within sight of it, and a whole-house system can be the biggest electrical load an older house has ever had. We check the panel first, then wire it so your installer can start up on schedule.',
    signs: {
      heading: 'Does your panel have room for a heat pump?',
      items: [
        'Each outdoor unit needs its own 240-volt circuit.',
        'Switching from oil or gas to heat pumps adds a large load the house never carried before.',
        'A full panel or 100 amp service may need load management or a [service upgrade](/panel-upgrades/).',
        'Ducted systems with backup electric heat strips add more load on the coldest days.',
      ],
    },
    includes: [
      'A load calculation before your HVAC contract is signed, if you want one.',
      'Dedicated circuits sized to the equipment’s nameplate.',
      'An outdoor disconnect within sight of each unit.',
      'Wet-location fittings that hold up to salt air.',
      'The permit and the town inspection, timed to your installer’s schedule.',
    ],
    local: {
      heading: 'Outdoor units near the water',
      body: [
        'Disconnects and conduit on the ocean side of a house corrode fast. We mount them where they stay dry and serviceable and use fittings rated for wet locations.',
        'Mass Save heat pump rebates usually run through your HVAC installer. We handle the electrical side and give them whatever they need from us.',
      ],
    },
    cost: ['How many outdoor units and indoor heads the system has.', 'Distance from the panel to each outdoor unit.', 'Whether the panel has room, or the job needs a [panel upgrade](/panel-upgrades/) first.'],
    faqs: [
      {
        q: 'Can my HVAC company do the wiring?',
        a: 'Some HVAC companies have an electrician on staff; many don’t. Either way, the circuit back to your panel needs an electrical permit. We work with whoever is installing your system.',
      },
      {
        q: 'Do I need a panel upgrade for a heat pump?',
        a: 'Not always. It depends on your service size and what else it carries. A load calculation answers it before anyone orders equipment.',
      },
    ],
  },
  {
    slug: 'lighting',
    name: 'Lighting',
    noun: 'a lighting install',
    h1: 'Lighting installation in Scituate, MA',
    title: 'Lighting Installation in Scituate, MA | Scituate Electrical',
    description:
      'Recessed lights, kitchen pendants, under-cabinet lighting, dimmers, and outdoor and dock lighting for homes in Scituate and the South Shore.',
    short: 'Recessed and kitchen lighting, LED retrofits, dimmers, and outdoor and dock lights.',
    image: lighting,
    imageAlt: 'Kitchen island lit by two pendant lights and recessed ceiling lights',
    answer:
      'Good lighting is mostly about placement. We lay out recessed lights so they light the counters and not the back of your head, put pendants at the right height over the island, and match dimmers to the bulbs so nothing flickers or hums.',
    signs: {
      heading: 'What lighting do we install?',
      items: [
        'Recessed lights, including thin LED wafers that work in old ceilings with little space above.',
        'Kitchen pendants, under-cabinet lights, and island circuits.',
        'Dimmers and smart switches that work with the bulbs you have.',
        'Porch, landscape, and motion-sensor security lights.',
        'LED retrofits for old recessed cans, fluorescent fixtures, and outdoor floodlights.',
        'Dock and boathouse lighting with fittings rated for wet, salty air.',
      ],
    },
    includes: [
      'A layout before we cut a single hole.',
      'Fixture recommendations if you want them, or we install yours.',
      'Clean holes and a vacuum before we leave.',
      'The permit where one is required.',
    ],
    local: {
      heading: 'Outdoor fixtures near the water',
      body: [
        'Cheap outdoor fixtures corrode fast within a mile of the ocean. We point you to fixtures with marine-grade finishes and sealed fittings, and we use weatherproof boxes that hold up.',
      ],
    },
    cost: ['Number of fixtures and whether there is attic access above them.', 'New circuits versus tapping an existing one.', 'Fixtures you supply versus ones we source.'],
    faqs: [
      {
        q: 'Can you add recessed lights without tearing up the ceiling?',
        a: 'Usually, yes. We fish wire between holes and through the attic when there is access. Plaster ceilings take more care, and we will tell you up front if patching is likely. If the old wiring itself is the problem, see [old-house rewiring](/old-house-wiring/).',
      },
    ],
  },
  {
    slug: 'remodels',
    name: 'Remodels and additions',
    noun: 'remodel wiring',
    h1: 'Electrician for remodels and additions in Scituate, MA',
    title: 'Remodel Electrician in Scituate, MA | Scituate Electrical',
    description:
      'Electrical work for kitchen and bathroom remodels, additions, and finished basements in Scituate, MA. Load checks, new circuits, permits, and inspections.',
    short: 'Kitchens, bathrooms, additions, and finished basements, wired to current code.',
    image: remodel,
    imageAlt: 'Kitchen in the middle of a remodel, with cabinets and counters covered in plastic',
    answer:
      'A remodel is the cheapest time to fix wiring, because the walls are already open. We work with you or your contractor from the start: check whether the [panel](/panel-upgrades/) can carry the new load, lay out circuits and outlets before the drywall goes up, and pass the rough and final inspections on schedule so the rest of the job doesn’t wait on us.',
    signs: {
      heading: 'What remodel work do we wire?',
      items: [
        'Kitchens: countertop and island circuits, appliance circuits, under-cabinet and recessed [lighting](/lighting/).',
        'Bathrooms: a dedicated circuit, GFCI protection, exhaust fans, heated floors, and vanity lights.',
        'Additions, dormers, and sunrooms, including the load check for the whole house.',
        'Finished basements and bonus rooms over the garage.',
        'Garage and workshop circuits, and wiring for a sauna, hot tub, or pool equipment.',
        'In-law apartments and other living space added to a house.',
      ],
    },
    includes: [
      'A walk-through of the plans, with you or your builder, before demo.',
      'A load calculation so the new rooms don’t overload the panel.',
      'Rough wiring scheduled around the framers, plumbers, and insulators.',
      'Old wiring in the opened walls flagged, so you can decide while it’s easy to reach.',
      'The permit, the rough inspection, and the final inspection.',
    ],
    local: {
      heading: 'Opening up an old house',
      body: [
        'Remodels in Scituate’s older houses often turn up cloth-covered wire, ungrounded circuits, or knob and tube once the walls come down. We tell you what we find right away and price replacing it while the framing is open, which costs far less than [rewiring later](/old-house-wiring/).',
        'In flood zones near the harbor and the marsh, new outlets, panels, and equipment in basements and low floors may need to go higher than you’d expect. We check before rough wiring starts.',
      ],
    },
    cost: ['How many new circuits the rooms need, and whether the panel has space for them.', 'Whether the service has to be upgraded to carry an addition.', 'Open walls versus fishing wire through finished ones.', 'How much old wiring turns up once demo starts.'],
    faqs: [
      {
        q: 'Do I need an electrician before the contractor starts?',
        a: 'It helps. A quick look at the panel and the plans before demo tells you whether the house can carry the new kitchen or addition, and avoids a surprise service upgrade halfway through.',
      },
      {
        q: 'Can my general contractor pull the electrical permit?',
        a: 'No. In Massachusetts, electrical permits are pulled by a licensed electrician, who is responsible for the work passing inspection.',
      },
    ],
  },
  {
    slug: 'safety-upgrades',
    name: 'Smoke alarms and surge protection',
    noun: 'a safety upgrade',
    h1: 'Smoke alarms and surge protection in Scituate, MA',
    title: 'Smoke & CO Alarms in Scituate, MA | Scituate Electrical',
    description:
      'Hardwired smoke and carbon monoxide alarms, whole-house surge protection, and GFCI and AFCI updates for Scituate homes, including before a home sale.',
    short: 'Hardwired smoke and CO alarms, whole-house surge protection, and GFCI updates.',
    image: smoke,
    imageAlt: 'Round white smoke alarm mounted on a ceiling',
    answer:
      'Smoke and carbon monoxide alarms, surge protection, and GFCI and AFCI breakers are the cheapest electrical work that protects a house. We replace old or missing alarms with hardwired, interconnected ones, add a whole-house surge protector at the panel, and bring outlets near water up to current code.',
    signs: {
      heading: 'Is your house due for safety updates?',
      items: [
        'Smoke alarms more than ten years old, or ones that chirp no matter what battery you use.',
        'Battery-only alarms that don’t set each other off.',
        'No carbon monoxide alarm, but a gas or oil boiler, a fireplace, or an attached garage.',
        'You’re selling the house and need the fire department’s smoke and CO inspection.',
        'Electronics or appliance boards that keep failing after storms.',
        'No GFCI outlets in the kitchen, bathrooms, basement, garage, or outside.',
      ],
    },
    includes: [
      'Hardwired, interconnected smoke and CO alarms with battery backup.',
      'Alarm placement that meets the rules for a home sale inspection.',
      'A surge protective device installed at the main panel.',
      'GFCI and AFCI protection where the code calls for it.',
      'The permit where one is required.',
    ],
    local: {
      heading: 'Selling a house in Scituate',
      body: [
        'Massachusetts requires a smoke and carbon monoxide inspection by the local fire department before a home changes hands. The rules depend on when the house was built or last renovated, and older alarms often don’t pass. We install what the house needs so the Scituate Fire Department can sign off before the closing.',
        'Lightning and grid switching after nor’easters send surges into houses here. A surge protector at the panel protects the furnace board, the appliances, and the [generator](/generators/) transfer equipment, not just the TV.',
      ],
    },
    cost: ['How many alarms the house needs, and whether there is wiring to the old ones.', 'Attic and basement access for running new interconnect wire.', 'Whether the panel has room for a surge protector, or needs [replacing](/panel-upgrades/) anyway.'],
    faqs: [
      {
        q: 'Do I need carbon monoxide alarms?',
        a: 'In Massachusetts, yes, if the house has anything that burns fuel, such as a gas or oil boiler, a gas stove, a fireplace, or an attached garage. The state requires CO alarms on every level of those homes.',
      },
      {
        q: 'Is surge protection required?',
        a: 'The current electrical code requires a whole-house surge protector when a home’s service is replaced or upgraded. For other houses it’s optional, and inexpensive to add while we’re at the panel.',
      },
    ],
  },
  {
    slug: 'repairs',
    name: 'Repairs and troubleshooting',
    noun: 'an electrical repair',
    h1: 'Electrical repair and troubleshooting in Scituate, MA',
    title: 'Electrical Repair in Scituate, MA | Scituate Electrical',
    description:
      'Electrical repair for Scituate homes: breakers that keep tripping, dead outlets, flickering lights, warm switches, and storm-damaged masts and meter sockets.',
    short: 'Dead outlets, tripping breakers, flickering lights, and storm damage.',
    image: repair,
    imageAlt: 'White electrical outlet on a painted wall',
    answer:
      'Most repair calls come down to a loose connection, a failed device, or a circuit carrying more than it should. We find the cause instead of resetting the breaker and leaving. After storms, we also repair service masts and meter sockets pulled off by falling limbs so the utility can reconnect you.',
    signs: {
      heading: 'What are the most common repair calls?',
      items: [
        'A breaker that trips again right after you reset it.',
        'Half the outlets in a room went dead.',
        'Lights flicker or dim for no clear reason.',
        'A burning smell, buzzing, or a scorched outlet. Turn that circuit off and call.',
        'The service mast or meter got pulled off the house in a storm.',
        'A GFCI that won’t reset.',
      ],
    },
    includes: [
      'Testing to find the cause, not just the symptom.',
      'A clear explanation of what failed and why.',
      'A price before we fix anything beyond the diagnosis.',
    ],
    local: {
      heading: 'After a storm',
      body: [
        'When a tree takes down the wires to your house, the utility repairs their side but the mast, the meter socket, and the wiring on the house are yours. That part has to be fixed by an electrician and inspected before they can turn you back on. We prioritize those calls. If outages are a pattern at your house, a [generator inlet or standby generator](/generators/) is worth a look.',
      ],
    },
    cost: ['Most of the cost is finding the problem. Simple failed devices are quick.', 'Storm damage to the mast or meter socket is priced as its own job, and insurance often covers it.'],
    faqs: [
      {
        q: 'Is a warm outlet an emergency?',
        a: 'Treat it as one. Stop using it, turn off the breaker, and have it looked at. Heat at an outlet usually means a loose or failing connection.',
      },
    ],
  },
];
