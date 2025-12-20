import { Quarter } from "@/components/ui/quarter-selector";
import { Trade } from "@/components/ui/trade-selector";

export interface ContentData {
  campaignTitle: string;
  campaignDescription: string;
  posts: {
    title: string;
    description: string;
    imagePrompt: string;
  }[];
}

const contentDatabase: Record<Trade, Record<Quarter, ContentData>> = {
  hvac: {
    Q1: {
      campaignTitle: "Winter Maintenance & Preparation",
      campaignDescription: "Focus on keeping systems efficient during peak cold and preparing for the spring thaw.",
      posts: [
        {
          title: "Is Your Filter Dirty?",
          description: "Remind homeowners that a clogged filter increases energy bills by up to 15%.",
          imagePrompt: "Side-by-side comparison of a clean white air filter vs a dirty grey dust-filled air filter",
        },
        {
          title: "Winter Warning Signs",
          description: "Educate clients on strange noises or smells that indicate a furnace breakdown is imminent.",
          imagePrompt: "Close up of a thermostat showing a cold temperature with a blurred background of a cozy living room",
        },
        {
          title: "The Spring Pre-Check",
          description: "Book early for spring AC tune-ups to beat the rush.",
          imagePrompt: "Technician hand holding a checklist clipboard in front of an outdoor AC unit",
        },
      ],
    },
    Q2: {
      campaignTitle: "Cooling Readiness",
      campaignDescription: "Getting AC units ready before the summer heatwaves hit.",
      posts: [
        {
          title: "Beat the Heat",
          description: "Don't wait until the first 90-degree day to test your AC.",
          imagePrompt: "Bright sun shining on a modern home exterior with an air conditioning unit visible",
        },
        {
          title: "Smart Thermostat Upgrades",
          description: "Showcase the savings of installing a Nest or Ecobee before summer.",
          imagePrompt: "Modern smart thermostat on a wall displaying a cool temperature",
        },
        {
          title: "Allergy Season Defense",
          description: "Promote indoor air quality solutions for spring pollen.",
          imagePrompt: "A happy family breathing fresh air in a clean bright living room",
        },
      ],
    },
    Q3: {
      campaignTitle: "Peak Performance & Efficiency",
      campaignDescription: "Maintaining comfort and efficiency during the hottest months.",
      posts: [
        {
          title: "Mid-Summer Checkup",
          description: "Is your system running constantly? It might need a recharge.",
          imagePrompt: "HVAC technician with gauges checking an outdoor condenser unit on a sunny day",
        },
        {
          title: "Energy Saving Tips",
          description: "Simple tricks (blinds, fans) to help your AC work less.",
          imagePrompt: "Ceiling fan spinning in a modern bedroom with sunlight streaming through blinds",
        },
        {
          title: "Emergency Services",
          description: "Remind them you are available 24/7 if the AC dies.",
          imagePrompt: "Service van parked in a driveway at sunset with headlights on",
        },
      ],
    },
    Q4: {
      campaignTitle: "Cozy & Safe Heating",
      campaignDescription: "Transitioning to heating season and ensuring safety (CO detectors).",
      posts: [
        {
          title: "Furnace Start-Up",
          description: "The 'burning smell' is normal for 5 minutes, but not forever.",
          imagePrompt: "Warm cozy living room with a fireplace and soft lighting",
        },
        {
          title: "Carbon Monoxide Safety",
          description: "Test your detectors when you turn on the heat.",
          imagePrompt: "Close up of a carbon monoxide detector with a green light indicator",
        },
        {
          title: "Holiday Comfort",
          description: "Ensure the house is warm for guests.",
          imagePrompt: "Festive holiday living room with family gathering in warm lighting",
        },
      ],
    },
  },
  plumbing: {
    Q1: {
      campaignTitle: "Freeze Protection & Recovery",
      campaignDescription: "Addressing frozen pipes and post-holiday drain clearing.",
      posts: [
        {
          title: "Prevent Frozen Pipes",
          description: "Tips for dripping faucets during cold snaps.",
          imagePrompt: "Icicles hanging from an outdoor faucet in winter",
        },
        {
          title: "Post-Holiday Drain Clean",
          description: "Did the holiday grease clog the sink? We can clear it.",
          imagePrompt: "Clean sparkling kitchen sink with chrome faucet",
        },
        {
          title: "Water Heater Health",
          description: "Cold water forces your heater to work harder. Flush it now.",
          imagePrompt: "Water heater in a utility room with a blue flame visible",
        },
      ],
    },
    Q2: {
      campaignTitle: "Spring Showers & Outdoor Prep",
      campaignDescription: "Preparing sump pumps and outdoor spigots for rain and gardening.",
      posts: [
        {
          title: "Sump Pump Test",
          description: "April showers bring... flooded basements? Not if you test your pump.",
          imagePrompt: "Sump pump in a basement pit with clean pipes",
        },
        {
          title: "Garden Hose Ready",
          description: "Check for leaks in outdoor faucets before planting season.",
          imagePrompt: "Green garden hose coiled neatly on a brick wall with water droplets",
        },
        {
          title: "Bathroom Refresh",
          description: "Upgrade fixtures for a fresh spring look.",
          imagePrompt: "Modern bathroom vanity with a sleek waterfall faucet",
        },
      ],
    },
    Q3: {
      campaignTitle: "Summer Conservation & Care",
      campaignDescription: "Water usage efficiency and addressing summer clogging issues.",
      posts: [
        {
          title: "Save on Water Bills",
          description: "Fixing that running toilet can save $100s.",
          imagePrompt: "Close up of a modern toilet tank mechanism",
        },
        {
          title: "Garbage Disposal DOs/DON'Ts",
          description: "Summer BBQs mean risky food scraps. Educate homeowners.",
          imagePrompt: "Kitchen sink drain with fresh lemons and ice cubes",
        },
        {
          title: "Sewer Line Health",
          description: "Tree roots grow fast in summer. Check for backups.",
          imagePrompt: "Plumber using a sewer camera inspection tool",
        },
      ],
    },
    Q4: {
      campaignTitle: "Holiday Hosting Prep",
      campaignDescription: "Ensuring all systems can handle extra guests and cooking.",
      posts: [
        {
          title: "Guest-Ready Bathrooms",
          description: "Fix that embarrassing slow drain before family arrives.",
          imagePrompt: "Pristine guest bathroom with fresh towels and soap",
        },
        {
          title: "The Grease Grinch",
          description: "Don't pour turkey grease down the drain!",
          imagePrompt: "Warning graphic of grease being poured into a sink drain",
        },
        {
          title: "Winterize Outdoor Taps",
          description: "Disconnect hoses before the first freeze.",
          imagePrompt: "Hand disconnecting a garden hose from an outdoor spigot with autumn leaves",
        },
      ],
    },
  },
  electrical: {
    Q1: {
      campaignTitle: "Safety & Efficiency Audit",
      campaignDescription: "Post-holiday safety checks and lighting upgrades.",
      posts: [
        {
          title: "Post-Holiday Cord Check",
          description: "Inspect outlets for damage after unplugging holiday lights.",
          imagePrompt: "Close up of an electrical outlet being tested with a multimeter",
        },
        {
          title: "LED Upgrades",
          description: "Brighten the dark winter days and save money.",
          imagePrompt: "Modern recessed LED lighting in a kitchen",
        },
        {
          title: "Panel Safety",
          description: "Is your panel over 20 years old? Time for a check.",
          imagePrompt: "Open electrical panel box with neat colorful wiring",
        },
      ],
    },
    Q2: {
      campaignTitle: "Outdoor Living Power",
      campaignDescription: "Preparing for outdoor entertainment and storms.",
      posts: [
        {
          title: "Landscape Lighting",
          description: "Illuminate your garden and pathways for spring.",
          imagePrompt: "Beautifully lit garden path at twilight",
        },
        {
          title: "Surge Protection",
          description: "Spring storms bring lightning. Protect your electronics.",
          imagePrompt: "Whole home surge protector device installed on a panel",
        },
        {
          title: "Ceiling Fan Install",
          description: "Get ready for summer cooling.",
          imagePrompt: "Modern ceiling fan spinning in a living room",
        },
      ],
    },
    Q3: {
      campaignTitle: "High Demand Management",
      campaignDescription: "Handling AC loads and outdoor power needs.",
      posts: [
        {
          title: "Pool & Spa Safety",
          description: "Ensure GFCI protection for all water-adjacent power.",
          imagePrompt: "Sparkling backyard pool with lighting at night",
        },
        {
          title: "Overloaded Circuits?",
          description: "Tripping breakers with ACs running? You need a dedicated line.",
          imagePrompt: "Hand resetting a circuit breaker switch",
        },
        {
          title: "EV Charger Install",
          description: "Summer road trips are better with a fast charger at home.",
          imagePrompt: "Electric vehicle charging station mounted on a garage wall",
        },
      ],
    },
    Q4: {
      campaignTitle: "Holiday Lighting & Heating",
      campaignDescription: "Safe holiday displays and heating support.",
      posts: [
        {
          title: "Safe Holiday Lighting",
          description: "Don't chain too many extension cords. We install outdoor outlets.",
          imagePrompt: "House exterior decorated with tasteful holiday lights at dusk",
        },
        {
          title: "Generator Install",
          description: "Prepare for winter ice storms and power outages.",
          imagePrompt: "Whole home standby generator next to a house",
        },
        {
          title: "Space Heater Safety",
          description: "Dedicated circuits for supplemental heating.",
          imagePrompt: "Cozy electric fireplace in a modern bedroom",
        },
      ],
    },
  },
  gc: {
    Q1: {
      campaignTitle: "Dream & Plan Phase",
      campaignDescription: "Planning renovations while stuck indoors.",
      posts: [
        {
          title: "Kitchen Remodel Planning",
          description: "Now is the time to design your dream kitchen for summer build.",
          imagePrompt: "Architectural blueprints rolled out on a table with a kitchen photo",
        },
        {
          title: "Basement Finishing",
          description: "Add usable square footage while it's cold outside.",
          imagePrompt: "Bright finished basement with home theater setup",
        },
        {
          title: "Tax Season ROI",
          description: "Invest your refund into home value.",
          imagePrompt: "Modern home exterior with 'Sold' sign in foreground",
        },
      ],
    },
    Q2: {
      campaignTitle: "Exterior Transformation",
      campaignDescription: "Decks, siding, and roofing as weather clears.",
      posts: [
        {
          title: "Deck Season is Coming",
          description: "Book your deck build now to enjoy it by July.",
          imagePrompt: "New wooden deck with outdoor furniture and grill",
        },
        {
          title: "Siding & Curb Appeal",
          description: "Refresh your home's look for spring.",
          imagePrompt: "House with new blue siding and fresh landscaping",
        },
        {
          title: "Window Replacements",
          description: "Let the light in and keep the heat out.",
          imagePrompt: "Interior view looking out through a large modern window",
        },
      ],
    },
    Q3: {
      campaignTitle: "Outdoor Living & Maintenance",
      campaignDescription: "Maximizing outdoor usage and roof checks.",
      posts: [
        {
          title: "Outdoor Kitchens",
          description: "Take your BBQ game to the next level.",
          imagePrompt: "Luxury outdoor kitchen with stone countertop and stainless grill",
        },
        {
          title: "Roof Inspection",
          description: "Check for storm damage before winter comes.",
          imagePrompt: "Roofer inspecting shingles on a house roof",
        },
        {
          title: "Sunroom Additions",
          description: "Enjoy the outdoors without the bugs.",
          imagePrompt: "Sunroom extension with glass walls and comfortable seating",
        },
      ],
    },
    Q4: {
      campaignTitle: "Interior Updates for Holidays",
      campaignDescription: "Quick interior wins before hosting.",
      posts: [
        {
          title: "Guest Bath Remodel",
          description: "A quick refresh before the in-laws arrive.",
          imagePrompt: "Small elegant powder room with new vanity and mirror",
        },
        {
          title: "Flooring Upgrades",
          description: "New hardwood or LVP for the high traffic season.",
          imagePrompt: "Installer laying down new hardwood flooring planks",
        },
        {
          title: "Insulation Check",
          description: "Keep the heat in and bills down.",
          imagePrompt: "Attic insulation being installed between rafters",
        },
      ],
    },
  },
};

export function getContent(trade: Trade, quarter: Quarter): ContentData {
  return contentDatabase[trade][quarter];
}
