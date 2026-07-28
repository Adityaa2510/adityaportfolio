// The "play" command in the terminal drops the visitor into this small text
// adventure: infiltrate E-Corp's network, find a keycard and a password, and
// breach the mainframe. To extend it, add a new room object to ROOMS and wire
// an exit to it from an existing room.

export const STARTING_ROOM = 'outer_perimeter';

export const ROOMS = {
  outer_perimeter: {
    name: 'Outer Perimeter',
    description: "Fluorescent lines of packet-glow trace the walls of this liminal space — the seam between E-Corp's public login page and its inner network. A single door pulses north.",
    exits: { north: 'firewall_gate' }
  },
  firewall_gate: {
    name: 'Firewall Gate',
    description: "A firewall stands here, humming with quiet menace. It won't let you deeper without a keycard. There's a dead vending machine to the west, its screen flickering.",
    exits: { south: 'outer_perimeter', west: 'vending_alcove', north: 'server_farm' },
    locked: {
      direction: 'north',
      requires: 'keycard',
      lockedMessage: 'The firewall throws you back. ACCESS DENIED — a keycard is required to go further.'
    }
  },
  vending_alcove: {
    name: 'Vending Alcove',
    description: "An old snack machine, dark except for one dying LED. Something metallic glints in the dispenser tray.",
    exits: { east: 'firewall_gate' },
    items: ['keycard'],
    examine: {
      machine: "The machine's been dead for years. Whatever's stuck in the tray still catches the light."
    }
  },
  server_farm: {
    name: 'Server Farm',
    description: "Rows of server racks stretch into the dark, each one breathing warm air and blinking amber. One terminal nearby is still logged in from someone's last shift.",
    exits: { south: 'firewall_gate', north: 'mainframe_core' },
    examine: {
      terminal: "A sticky note is taped to the monitor: 'temp pass = CONTROLISANILLUSION — change me!!'",
      racks: "Endless rows of humming metal. Nothing useful here."
    },
    revealsPassword: 'terminal'
  },
  mainframe_core: {
    name: 'Mainframe Core',
    description: "You stand before E-Corp's mainframe core. A password prompt blinks patiently, waiting.",
    exits: { south: 'server_farm' }
  }
};

export const WIN_MESSAGE = `ACCESS GRANTED.

The mainframe's lights dim, then flood green. Somewhere, a thousand routine transactions quietly stop being routine.

Control was always an illusion — you just proved it.

[ QUEST COMPLETE // fsociety recruitment: PENDING ]
Type "play" to jack back in and explore again, or "quit" to leave the network.`;
