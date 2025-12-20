import { Quarter } from "@/components/ui/quarter-selector";
import { Trade } from "@/components/ui/trade-selector";

export type Platform = "facebook" | "instagram" | "tiktok" | "youtube" | "x";

export interface SocialPost {
  platform: Platform;
  title: string;
  content: string;
  hashtags: string[];
  bestTime: string;
  imagePrompt?: string;
  videoPrompt?: string;
}

export interface Week {
  weekNumber: number;
  posts: SocialPost[];
}

export interface ContentData {
  campaignTitle: string;
  campaignDescription: string;
  months: string[];
  weeks: Week[];
}

const contentDatabase: Record<Trade, Record<Quarter, ContentData>> = {
  hvac: {
    Q1: {
      campaignTitle: "Winter Maintenance & Preparation",
      campaignDescription: "Focus on keeping systems efficient during peak cold and preparing for the spring thaw.",
      months: ["January", "February", "March"],
      weeks: [
        {
          weekNumber: 1,
          posts: [
            {
              platform: "facebook",
              title: "Is Your Filter Dirty?",
              content: "Did you know a clogged air filter can increase your energy bills by up to 15%? ❄️ If you haven't changed yours in 2-3 months, it's time! Clean filters = lower bills + better air quality. Need help? We're here! 🔧",
              hashtags: ["#HVAC", "#EnergyEfficiency", "#HomeComfort", "#WinterMaintenance"],
              bestTime: "Wed 2-4 PM",
              imagePrompt: "Side-by-side comparison of a clean white air filter vs a dirty grey dust-filled air filter"
            },
            {
              platform: "instagram",
              title: "Filter Check Challenge",
              content: "🔍 When was the last time you checked your furnace filter? Tag someone who needs to do this TODAY! A clean filter = saving $$$ 🏠❄️ DM us for a filter check appointment!",
              hashtags: ["#HVACTips", "#FilterChange", "#EnergyBill", "#HomeMaintenanceMatters"],
              bestTime: "Tue 7-9 PM",
              imagePrompt: "Before and after comparison of air filters with price tags showing savings"
            },
            {
              platform: "tiktok",
              title: "Filter Swap in 60 Seconds",
              content: "Did you know changing your AC filter takes literally 1 minute? 🎬 Here's how to do it (and save money!). Winter edition coming at you! ❄️🏠",
              hashtags: ["#DIY", "#HVACTips", "#HomeMaintenance", "#EasierThanYouThink"],
              bestTime: "Thu 4-6 PM",
              videoPrompt: "Fast-paced 60-second video showing step-by-step air filter replacement with on-screen text"
            },
            {
              platform: "youtube",
              title: "Complete Winter Filter Guide - What Size & When to Change",
              content: "In this video, we cover EVERYTHING about your HVAC filters. What size yours needs, when to change it, where to buy, and how it affects your energy bill. Watch to the end for a surprise discount code! 🎬",
              hashtags: ["#HVAC101", "#Homeowner", "#WinterTips", "#SaveOnEnergy"],
              bestTime: "Sun 10 AM",
              videoPrompt: "Professional 8-12 minute tutorial with graphics showing filter sizes, costs, and energy savings"
            },
            {
              platform: "x",
              title: "Winter Warning Signs Your Furnace Needs Help",
              content: "Strange noises from your furnace? 🚨 It might be trying to tell you something! Banging, squealing, or grinding = call us ASAP. Don't wait for a breakdown in -20° weather 🥶 #HVAC #WinterReady",
              hashtags: ["#HVAC", "#WinterPrep", "#FurnaceRepair", "#LocalBusiness"],
              bestTime: "Tue 10 AM",
            }
          ]
        },
        {
          weekNumber: 2,
          posts: [
            {
              platform: "facebook",
              title: "Furnace Sounds You Should Never Ignore",
              content: "Your furnace is trying to talk to you! 👂 Here are the sounds that mean it's time to call a pro:\n• BANGING = loose parts\n• SQUEALING = belt issues\n• GRINDING = bearing problems\n\nIgnoring these = expensive emergency calls! Call us for a FREE inspection today.",
              hashtags: ["#HVAC", "#FurnaceRepair", "#HomeOwner", "#FreeInspection"],
              bestTime: "Thu 1-3 PM",
              imagePrompt: "Acoustic wave visualization with furnace image and warning signs labeled"
            },
            {
              platform: "instagram",
              title: "Is Your Furnace Screaming for Help? 🚨",
              content: "POV: You just heard a weird sound coming from your furnace. Here's what it probably means... Swipe for the fix! 🔥❄️",
              hashtags: ["#HVAC", "#FurnaceRepair", "#HomeMaintenance", "#StayCozy"],
              bestTime: "Wed 6-8 PM",
              imagePrompt: "Infographic with 4-5 furnace sounds and their meanings in trendy design"
            },
            {
              platform: "tiktok",
              title: "Furnace Sounds Ranked by How Scared You Should Be",
              content: "Not all furnace sounds = emergency 🔥 But some DEFINITELY do! Tier ranking your furnace noises from 'totally fine' to 'call us NOW' 📞",
              hashtags: ["#HVAC", "#Homeowner", "#Funny", "#RankingVideo"],
              bestTime: "Fri 5-7 PM",
              videoPrompt: "Quick-cut tier ranking video with actual furnace sound clips and comedic reactions"
            },
            {
              platform: "youtube",
              title: "Common Furnace Noises Explained - When to Panic & When to Relax",
              content: "Scared by weird furnace sounds? This video breaks down EVERY noise your furnace makes and exactly what it means. You'll learn if you need to call us immediately or if you can wait. Super useful info! 🔧",
              hashtags: ["#HVAC", "#Troubleshooting", "#Homeowner", "#FurnaceRepair"],
              bestTime: "Sat 11 AM",
              videoPrompt: "Educational video with sound clips, diagnostic flowcharts, and expert commentary"
            },
            {
              platform: "x",
              title: "Pro Tip: Thermostat Placement Matters! 🌡️",
              content: "Hiding your thermostat near a heat source? That's why your furnace keeps running! Move it away from:\n☀️ Windows\n🔥 Kitchen appliances  \n💨 Air vents\n\nBetter placement = more accurate + lower bills! #HVAC #HomeTips",
              hashtags: ["#HVAC", "#EnergySavings", "#HomeOwnerTips", "#SmartLiving"],
              bestTime: "Mon 9 AM",
            }
          ]
        },
        {
          weekNumber: 3,
          posts: [
            {
              platform: "facebook",
              title: "Spring AC Tune-Up: Beat the Rush!",
              content: "🌱 Spring is coming and so is AC season! Don't be stuck in a 3-week waiting list when your unit breaks down. Book your spring AC tune-up NOW and get:\n✓ FREE filter replacement\n✓ System check\n✓ $50 off repair (if needed)\n\nCall today! Limited slots available.",
              hashtags: ["#ACTuneUp", "#Spring", "#HomeComfort", "#EarlyBird"],
              bestTime: "Tue 10 AM",
              imagePrompt: "Spring scene with AC unit visible, calendar showing March dates, and spring flowers"
            },
            {
              platform: "instagram",
              title: "Spring Maintenance Schedule 📅",
              content: "March Madness isn't the only bracket that matters 😄 Get your AC unit checked before summer! Swipe for what happens at your tune-up appointment →",
              hashtags: ["#ACRepair", "#HomeMaintenance", "#Spring", "#ProTips"],
              bestTime: "Wed 7 PM",
              imagePrompt: "Cute infographic showing maintenance checklist with checkmarks"
            },
            {
              platform: "tiktok",
              title: "POV: You Waited Until July to Fix Your AC",
              content: "Me: Calling for an AC repair in summer 📞\nScheduler: Earliest appointment is in 3 weeks\nMe: *sweating* 😅\n\nProactive homeowner checklist: Schedule in March! ✅",
              hashtags: ["#HVAC", "#Homeowner", "#RelatablenContent", "#ProTips"],
              bestTime: "Thu 6 PM",
              videoPrompt: "Humorous POV-style video showing the pain of waiting vs early scheduling"
            },
            {
              platform: "youtube",
              title: "Spring AC Tune-Up Checklist: Everything We Check",
              content: "Planning to book your spring AC tune-up? This video shows you EXACTLY what we check and why. You'll understand if your unit is in good shape or needs repairs. Knowledge is power! 💪",
              hashtags: ["#HVAC", "#ACRepair", "#Maintenance", "#Homeowner"],
              bestTime: "Sun 2 PM",
              videoPrompt: "Walkthrough of AC unit with technician pointing out components and explaining maintenance"
            },
            {
              platform: "x",
              title: "Cold Spell? Here's Why Your Furnace Is Running Non-Stop ❄️",
              content: "Your furnace running constantly in extreme cold? That's actually NORMAL! It's working to keep you at 68°F outside when it's -10°. If it's 50°F inside = THEN call us! #HVAC #WinterTips #HomeMaintenance",
              hashtags: ["#HVAC", "#WinterTips", "#Homeowner", "#TechSupport"],
              bestTime: "Wed 8 AM",
            }
          ]
        },
        {
          weekNumber: 4,
          posts: [
            {
              platform: "facebook",
              title: "Carbon Monoxide Safety: Protect Your Family ❤️",
              content: "When you turn on your furnace, did you check your CO detector? Carbon monoxide is SILENT and DEADLY. Here's what every homeowner must know:\n✓ Test detectors monthly\n✓ Replace batteries twice yearly\n✓ Install in every bedroom\n✓ Call if alarm goes off\n\nYour family's safety depends on it. We can help! ☎️",
              hashtags: ["#Safety", "#HomeSafety", "#CarbonMonoxide", "#FamilyFirst"],
              bestTime: "Fri 3 PM",
              imagePrompt: "Carbon monoxide detector with family in background, safety emphasis"
            },
            {
              platform: "instagram",
              title: "Your CO Detector Might Be Silent... But Is It Working? 🔇",
              content: "That CO detector on your wall - when did you last test it? (Exactly 🤔) Swipe for the safety checklist every homeowner needs!",
              hashtags: ["#HomeSafety", "#FamilyFirst", "#SafetyTips", "#Homeowner"],
              bestTime: "Mon 8 PM",
              imagePrompt: "Close-up of CO detector with family photo nearby, emotional safety imagery"
            },
            {
              platform: "tiktok",
              title: "Tell Me Your CO Detector Works (Challenge)",
              content: "Just realized you haven't tested your carbon monoxide detector since... ever? Yeah. That's what we're fixing today. Here's how (takes 30 seconds) ⏱️",
              hashtags: ["#Safety", "#HomeMaintenance", "#HealthTip", "#QuickFix"],
              bestTime: "Sat 7 PM",
              videoPrompt: "Quick tutorial on testing CO detector with clear before/after"
            },
            {
              platform: "youtube",
              title: "Carbon Monoxide Safety 101: What Every Homeowner MUST Know",
              content: "This is the MOST IMPORTANT video you'll watch. CO poisoning kills thousands yearly. In this video, we cover: where CO comes from, how to detect it, where detectors should be placed, and when to evacuate. Please watch and share with family!",
              hashtags: ["#Safety", "#CarbonMonoxide", "#HomeSafety", "#EducationalVideo"],
              bestTime: "Mon 9 AM",
              videoPrompt: "Professional PSA-style safety video with expert commentary and statistics"
            },
            {
              platform: "x",
              title: "February Freeze? Your Water Pipes Are in DANGER ❄️💧",
              content: "Temps dropping tonight? Here's what to do:\n✓ Let faucets drip slowly (yes, really!)\n✓ Open cabinet doors under sinks\n✓ Insulate exposed pipes\n✓ Keep garage doors closed\n\nA few minutes now = avoid burst pipes costing $$$! #WinterReady #HomeTips",
              hashtags: ["#WinterWeather", "#HomeMaintenance", "#FrostWarning", "#PreventiveCare"],
              bestTime: "Tue 7 AM",
            }
          ]
        }
      ]
    },
    Q2: {
      campaignTitle: "Cooling Readiness",
      campaignDescription: "Getting AC units ready before the summer heatwaves hit.",
      months: ["April", "May", "June"],
      weeks: [
        {
          weekNumber: 1,
          posts: [
            {
              platform: "facebook",
              title: "It's Too Early to Test Your AC (But You Should Anyway)",
              content: "🌱 It's only 65°F outside, but your AC unit is sitting unused from 8 months! Don't wait for that 95° day in July to discover it doesn't work.\n\nTake 2 minutes NOW to test it:\n1. Set thermostat to cool\n2. Feel the vents\n3. Listen for sounds\n\nNeed help? We're ready! 🔧",
              hashtags: ["#ACMaintenance", "#Spring", "#HomeComfort", "#ProTip"],
              bestTime: "Wed 2 PM",
              imagePrompt: "Spring morning scene with AC unit, thermometer showing mild temperature"
            },
            {
              platform: "instagram",
              title: "Spring AC Reality Check 💨❄️",
              content: "You: In April\nYour AC: ??? (hasn't run in 8 months)\n\nTest it NOW before the heat hits! Here's the 60-second diagnostic → (tap to see!)",
              hashtags: ["#ACRepair", "#Spring", "#HomeMaintenance", "#RealityCheck"],
              bestTime: "Thu 7 PM",
              imagePrompt: "Split-screen showing spring vs summer temperature with AC unit"
            },
            {
              platform: "tiktok",
              title: "Testing Your AC in April vs July 🔥",
              content: "April: Testing AC is optional 😌\nJuly: AC broken, 95°F, sweat everywhere 😵\nMoral: Test it IN APRIL! 📞",
              hashtags: ["#HVAC", "#Homeowner", "#LifeHacks", "#ProTip"],
              bestTime: "Fri 5 PM",
              videoPrompt: "Quick comedic comparison video showing the difference between early and late testing"
            },
            {
              platform: "youtube",
              title: "Spring AC Check-Up: 7-Point Inspection You Can Do Yourself",
              content: "Before you call a pro, check these 7 things on your AC unit yourself. You might not need service at all! And if you do, you'll know exactly what needs fixing. Let's save you money! 💰",
              hashtags: ["#DIY", "#HVAC", "#Summer", "#MoneyTips"],
              bestTime: "Sat 10 AM",
              videoPrompt: "Instructional video with outdoor AC unit inspection checklist"
            },
            {
              platform: "x",
              title: "Spring Storms Mean Your AC Might Need a Reset 🌪️",
              content: "Power surge from yesterday's storm? Your AC breaker might be tripped. Check your electrical panel. See a tripped breaker labeled AC/HVAC? Flip it back on. If it trips again = call us immediately! #HVAC #Storm #HomeOwner",
              hashtags: ["#StormDamage", "#HVAC", "#Electrical", "#HomeTips"],
              bestTime: "Tue 9 AM",
            }
          ]
        },
        {
          weekNumber: 2,
          posts: [
            {
              platform: "facebook",
              title: "Smart Thermostat Upgrade: Save $100+ This Summer",
              content: "🌡️ Traditional thermostat or smart thermostat owner? Smart thermostat users save avg. $130/year!\n\nWhy?\n✓ Learning algorithms\n✓ Remote control via app  \n✓ Geofencing (cooling off when you're gone)\n✓ Energy reports\n\nNest, Ecobee, or Honeywell? We install them all! Call for pricing. 📱",
              hashtags: ["#SmartHome", "#EnergyEfficiency", "#TechUpgrade", "#SaveMoney"],
              bestTime: "Mon 1 PM",
              imagePrompt: "Modern smart thermostat on a wall with app interface displayed on phone"
            },
            {
              platform: "instagram",
              title: "POV: You Got a Smart Thermostat and Your Energy Bill Dropped 📉",
              content: "Girlfriend: 'Why is the AC on when nobody's home?'\nMe with smart thermostat: It's geofenced baby 🤓\nOur energy bill: *goes down* 💚",
              hashtags: ["#SmartHome", "#EnergyEfficiency", "#CoupleSolves", "#TechLife"],
              bestTime: "Fri 8 PM",
              imagePrompt: "Before/after energy bill with smart thermostat on home control screen"
            },
            {
              platform: "tiktok",
              title: "Smart Thermostat ROI: When It Pays for Itself",
              content: "Install a smart thermostat for $400 → Save $130/year on energy → Pays for itself in 3 years → Free savings forever after 📈 Math checks out? You're welcome! 😎",
              hashtags: ["#SmartHome", "#MoneyTips", "#ROI", "#TechGadgets"],
              bestTime: "Wed 6 PM",
              videoPrompt: "Animated video showing thermostat savings calculation and timeline"
            },
            {
              platform: "youtube",
              title: "Nest vs Ecobee vs Honeywell: Which Smart Thermostat Should You Buy?",
              content: "We've installed hundreds of smart thermostats. Here's our honest comparison of the top three brands. You'll learn the pros/cons of each plus which is best for YOUR home. Includes installation costs!",
              hashtags: ["#SmartHome", "#Reviews", "#Comparison", "#HVAC"],
              bestTime: "Sun 3 PM",
              videoPrompt: "Side-by-side comparison video of three thermostat brands with feature lists"
            },
            {
              platform: "x",
              title: "Allergies Acting Up? Air Quality Might Be the Culprit 🤧",
              content: "Spring allergies worse than usual? Dirty AC filters are PUMPING pollen through your house! Fresh filter = better breathing + lower bills. Win-win! Change yours today 🌿 #Allergies #HomeHealth #HVAC",
              hashtags: ["#Allergies", "#AirQuality", "#Health", "#HomeMaintenance"],
              bestTime: "Thu 10 AM",
            }
          ]
        },
        {
          weekNumber: 3,
          posts: [
            {
              platform: "facebook",
              title: "Allergy Season? Your AC Can Help (Or Hurt)",
              content: "🤧 Sneezing non-stop? Your AC might be making it worse!\n\nHere's what to do:\n✓ Change your filter MONTHLY during allergy season (not every 3 months)\n✓ Add a UV light to kill bacteria\n✓ Upgrade to a MERV-13 filter\n✓ Get HEPA filter system\n\nWant to breathe easy? Let's talk! 💨",
              hashtags: ["#Allergies", "#AirQuality", "#Health", "#HomeComfort"],
              bestTime: "Tue 11 AM",
              imagePrompt: "Allergy sufferer looking comfortable indoors with clear air quality visualization"
            },
            {
              platform: "instagram",
              title: "Allergy GONE Because You Finally Changed Your AC Filter",
              content: "Her: Why were you sneezing all month?\nYou: The AC filter was blue-ish green\nHer: That's... dust\n\nAnyway here's how to fix it 🎯",
              hashtags: ["#Allergies", "#HomeFix", "#Relatable", "#HealthTip"],
              bestTime: "Wed 7 PM",
              imagePrompt: "Dirty filter vs clean filter before/after"
            },
            {
              platform: "tiktok",
              title: "POV: You Discovered Your AC Filter is the Reason You're Sneezing",
              content: "POV: You've been suffering for 3 months when the solution was $20 the whole time 😂 This is a PSA to change your filters, people! 📍",
              hashtags: ["#POV", "#LifeHacks", "#AllergySeason", "#HomeMaintenance"],
              bestTime: "Thu 7 PM",
              videoPrompt: "Humorous POV video revealing dirty filter as the allergy culprit"
            },
            {
              platform: "youtube",
              title: "The Hidden AC Upgrade That Changed My Allergies",
              content: "Allergic to everything in spring? We tested 5 different air filtration upgrades. One CHANGED EVERYTHING. Watch to see which one actually works and which ones are marketing BS.",
              hashtags: ["#Allergies", "#HVAC", "#ProductReview", "#HealthTips"],
              bestTime: "Sat 2 PM",
              videoPrompt: "Scientific testing of different air filters with allergy improvement data"
            },
            {
              platform: "x",
              title: "Your AC Runs Better When the Outdoor Unit is Clean 🧹",
              content: "Debris, leaves, grass clippings on your AC unit = inefficient cooling = higher bills. Simple 10-minute clean-up:\n1. Turn off unit\n2. Gently clear debris\n3. Hose it down\n4. Turn back on\n\nDone! #DIY #HVAC #SaveMoney #HomeTips",
              hashtags: ["#DIY", "#HVAC", "#EnergyEfficiency", "#Homeowner"],
              bestTime: "Sat 8 AM",
            }
          ]
        },
        {
          weekNumber: 4,
          posts: [
            {
              platform: "facebook",
              title: "Beat the Heat Wave: AC Service Before June!",
              content: "☀️ Weather forecast shows 90° days coming? Don't wait in the long service line!\n\nBook your AC service THIS WEEK:\n✓ Refrigerant recharge (if needed)\n✓ Coil cleaning\n✓ Compressor check\n✓ All belts & connections\n✓ System test\n\nWe have limited June appointments. Call NOW! ☎️",
              hashtags: ["#ACSeason", "#HeatWave", "#Maintenance", "#BookNow"],
              bestTime: "Mon 9 AM",
              imagePrompt: "Thermometer showing rising temperature with AC unit and cool homeowner"
            },
            {
              platform: "instagram",
              title: "June Heat Wave Survival Guide 🌡️🆘",
              content: "Step 1: Schedule AC service ← (You are here)\nStep 2: Sit in cool air\nStep 3: Dominate summer\n\nTag someone who's still using a box fan 🪭😅",
              hashtags: ["#Summer", "#HeatWave", "#ACSeason", "#Survival"],
              bestTime: "Tue 9 PM",
              imagePrompt: "Comfortable person in cool home vs someone sweating outside"
            },
            {
              platform: "tiktok",
              title: "People Who Booked AC Maintenance in June vs May",
              content: "May AC maintenance people: Chilling (literally) 😎\nJune AC maintenance people: \n*frantically searching for appointments*\n*sitting in car at 1 AM*\n\nBe the May person! 📞",
              hashtags: ["#ACRepair", "#Timing", "#SmartChoice", "#SummerReady"],
              bestTime: "Wed 5 PM",
              videoPrompt: "Comparison of relaxed vs stressed person trying to book AC service"
            },
            {
              platform: "youtube",
              title: "Your AC Service Appointment: What Actually Happens",
              content: "Nervous about your first AC service? Here's exactly what the technician does, how long it takes, and what it costs. No surprises, no upsell pressure. Transparency!",
              hashtags: ["#HVAC", "#Service", "#Homeowner", "#Education"],
              bestTime: "Sun 4 PM",
              videoPrompt: "Walk-through of actual AC service appointment with technician explanations"
            },
            {
              platform: "x",
              title: "Your AC Is 15+ Years Old? Time to Talk About Replacement 🔄",
              content: "AC unit aging? Here's the truth: Replacing before it dies = $$ saved. After it breaks = emergency rates + downtime in heat. We offer financing! Schedule a FREE consultation. #HVAC #HomeOwner #FYI",
              hashtags: ["#HVAC", "#Replacement", "#HomeMaintenance", "#Consulting"],
              bestTime: "Fri 10 AM",
            }
          ]
        }
      ]
    },
    Q3: {
      campaignTitle: "Peak Performance & Efficiency",
      campaignDescription: "Maintaining comfort and efficiency during the hottest months.",
      months: ["July", "August", "September"],
      weeks: [
        {
          weekNumber: 1,
          posts: [
            {
              platform: "facebook",
              title: "Is Your AC Running Constantly? Here's Why (And How to Fix It)",
              content: "☀️ If your AC is running 24/7:\n\n1️⃣ Set thermostat 1-2 degrees HIGHER\n2️⃣ Check if filter is clean\n3️⃣ Close doors to unused rooms\n4️⃣ Close blinds/curtains during heat\n5️⃣ Ensure vents aren't blocked\n\nStill running constantly? Call us - you might need refrigerant! 📞",
              hashtags: ["#HVAC", "#Troubleshooting", "#EnergySavings", "#HeatWave"],
              bestTime: "Tue 10 AM",
              imagePrompt: "Thermometer showing extreme heat with AC unit running, energy bill visible"
            },
            {
              platform: "instagram",
              title: "Your AC Running 24/7? Let's Fix It 🆘",
              content: "Hot take: Your AC shouldn't run ALL THE TIME during summer\n\nActually... that might mean something's wrong! Swipe for the diagnostic checklist →",
              hashtags: ["#HVAC", "#ProTips", "#Troubleshooting", "#SummerSurvival"],
              bestTime: "Wed 8 PM",
              imagePrompt: "Running AC unit with sweat drops and dollar signs"
            },
            {
              platform: "tiktok",
              title: "POV: Your AC Bills Are Higher Than Your Rent",
              content: "POV: You left your thermostat at 62°F and the AC unit outside is SCREAMING 😱 Here's what to actually set it to → #AirconditioningFail #HomeOwner",
              hashtags: ["#AirConditioning", "#FYI", "#HomeTips", "#MoneyTips"],
              bestTime: "Thu 6 PM",
              videoPrompt: "Exaggerated video showing high energy bills next to AC unit"
            },
            {
              platform: "youtube",
              title: "Why Your AC Can't Cool Below 20° Difference From Outside Temp",
              content: "It's 95° outside. You set your AC to 65°. Why isn't it working? Science! In this video, we explain the limits of air conditioning and how to actually stay cool efficiently.",
              hashtags: ["#HVAC", "#Science", "#Education", "#CoolingTips"],
              bestTime: "Sat 11 AM",
              videoPrompt: "Educational video with temperature graphs and AC physics explanations"
            },
            {
              platform: "x",
              title: "Emergency AC Tip: Low on Refrigerant? ⚠️",
              content: "AC not cooling as good as it used to? Could be low refrigerant. Signs:\n• Warm air coming out\n• Ice on outdoor unit\n• Hissing sound\n\nDON'T put Freon in yourself! That's dangerous. Call a pro! #HVAC #Safety #NotADIY",
              hashtags: ["#HVAC", "#Refrigerant", "#Safety", "#ProfessionalHelp"],
              bestTime: "Mon 9 AM",
            }
          ]
        },
        {
          weekNumber: 2,
          posts: [
            {
              platform: "facebook",
              title: "7 Ways to Lower Your AC Bill (That Actually Work)",
              content: "🌞 Tired of insane summer energy bills? Here are 7 PROVEN ways to lower them:\n\n1. Close blinds during day\n2. Set temp 2-3° higher\n3. Use ceiling fans\n4. Close doors to unused rooms\n5. Stop using oven/stove\n6. Seal air leaks\n7. Schedule AC maintenance\n\nAverage savings: $40-80/month! 💰",
              hashtags: ["#EnergySavings", "#SummerTips", "#MoneyTips", "#HomeHacks"],
              bestTime: "Thu 2 PM",
              imagePrompt: "Home interior showing energy-saving tips in action"
            },
            {
              platform: "instagram",
              title: "Energy Bill vs Intelligence 📉🧠",
              content: "Me closing all my blinds during the day:\nMy AC unit: Finally, a worthy opponent\n\nMy energy bill: *drops significantly*\n\nWorth it? Let's gooo 💚",
              hashtags: ["#MoneyTips", "#LifeHacks", "#HomeMaintenance", "#Smart"],
              bestTime: "Fri 7 PM",
              imagePrompt: "Before/after home with blinds showing temperature difference"
            },
            {
              platform: "tiktok",
              title: "Ceiling Fan Direction: Summer vs Winter Edition",
              content: "Did you know your ceiling fan has a DIRECTION? Summer = counterclockwise (pushes cool air down). Winter = clockwise. Mind = blown 🤯 Check yours right now!",
              hashtags: ["#LifeHacks", "#HomeHacks", "#FYI", "#ProTip"],
              bestTime: "Sat 6 PM",
              videoPrompt: "Quick video showing ceiling fan direction switch and effect"
            },
            {
              platform: "youtube",
              title: "Complete Summer Energy Efficiency Guide: Save Money NOW",
              content: "In one month of following this guide, most homeowners save $50+. We break down every trick to keep your AC costs low without sacrificing comfort. Includes the best tools and products that actually work.",
              hashtags: ["#EnergySavings", "#MoneySavingTips", "#HVAC", "#Summer"],
              bestTime: "Sun 5 PM",
              videoPrompt: "Comprehensive guide video showing all energy-saving techniques"
            },
            {
              platform: "x",
              title: "Programmable Thermostat Hack: Set Different Temps for Night",
              content: "Most people don't realize you can set lower temps at NIGHT when you sleep, then raise it during the day. This one trick = $30-50/month savings! Your thermostat has this option. Check manual! 🔥💰 #HVAC #MoneySavings",
              hashtags: ["#MoneyTips", "#HVAC", "#LifeHacks", "#EnergySavings"],
              bestTime: "Tue 10 AM",
            }
          ]
        },
        {
          weekNumber: 3,
          posts: [
            {
              platform: "facebook",
              title: "Mid-Summer AC Check: Is It Running Optimally?",
              content: "🌡️ By mid-summer, your AC unit is working HARD. Quick check:\n\n✓ Is it actually cold coming from vents?\n✓ Any strange sounds?\n✓ Breaker tripping repeatedly?\n✓ Filter black with dirt?\n\nIf ANY are 'yes,' schedule service NOW. Waiting until August = 3-week wait times! 📞",
              hashtags: ["#HVAC", "#Maintenance", "#Troubleshooting", "#SummerReady"],
              bestTime: "Mon 11 AM",
              imagePrompt: "Mid-summer heat wave with comfortable home interior"
            },
            {
              platform: "instagram",
              title: "When Your AC Finally Gives Up (Literally)",
              content: "The AC unit on August 15th at 2 PM during a heat wave:\n'I'm done' ☠️\n\nYou: 'What do you mean done?'\nAC: 'I mean I'm OFF'\n\nProactive maintenance = never happens! 🛠️",
              hashtags: ["#HVAC", "#Maintenance", "#Funny", "#Prevention"],
              bestTime: "Wed 9 PM",
              imagePrompt: "Sad/broken looking AC unit with heat visualization"
            },
            {
              platform: "tiktok",
              title: "POV: You Didn't Maintain Your AC and It Broke in the Heat",
              content: "POV: It's 95°F outside and your AC just died. You're calling for emergency service. It costs 3x more. You hate yourself. Don't be this person! Schedule maintenance in July 🚨",
              hashtags: ["#HVAC", "#Oops", "#POV", "#Lessons"],
              bestTime: "Thu 5 PM",
              videoPrompt: "Dramatic video showing the stress of AC failure during heat wave"
            },
            {
              platform: "youtube",
              title: "Mid-Summer HVAC Inspection Walkthrough",
              content: "What does a professional mid-summer inspection look like? Walk through EXACTLY what we check, test, and measure. This is the most important maintenance visit of the year!",
              hashtags: ["#HVAC", "#Maintenance", "#Professional", "#Inspection"],
              bestTime: "Sat 3 PM",
              videoPrompt: "Professional inspection video with close-ups of components being tested"
            },
            {
              platform: "x",
              title: "Sump Pump Working? Test It NOW Before Late-Summer Storms 💧",
              content: "Most homeowners don't know their sump pump is broken until it's flooded. August storms are coming! Test yours:\n1. Pour water in pit\n2. Should activate & drain\n3. If not = call us NOW\n\nDon't take the risk! #HVAC #Preparedness",
              hashtags: ["#HomeMaintenance", "#Prevention", "#SummerStorms", "#Safety"],
              bestTime: "Wed 8 AM",
            }
          ]
        },
        {
          weekNumber: 4,
          posts: [
            {
              platform: "facebook",
              title: "AC Unit Not Keeping Up? Here's What Could Be Wrong",
              content: "🥵 If your AC can't keep up:\n\nCOMMON REASONS:\n1. Low refrigerant\n2. Dirty evaporator coil\n3. Clogged filter\n4. Thermostat failing\n5. Compressor aging\n\nWe can diagnose for FREE with a phone consultation! Tell us:\n• When did it start?\n• Is air cool or warm?\n• Any sounds?\n\nCall us! 📞",
              hashtags: ["#HVAC", "#Troubleshooting", "#AC", "#FreeConsultation"],
              bestTime: "Tue 10 AM",
              imagePrompt: "Overworked AC unit with diagnostic checklist overlay"
            },
            {
              platform: "instagram",
              title: "Your AC ISN'T Dead Yet (But It's Tired) 😩",
              content: "When your AC is like, 'I'm trying my best but it's hot bro' 🥴\n\nHere's how to help it cope before it totally gives up →",
              hashtags: ["#HVAC", "#SummerProblems", "#ProTips", "#Prevention"],
              bestTime: "Wed 8 PM",
              imagePrompt: "Tired-looking AC unit with comfort stats"
            },
            {
              platform: "tiktok",
              title: "Signs Your AC is About to Fail (Watch for These!)",
              content: "Your AC is literally screaming for help with these 5 signs. Ignore them = replacement time. Catch them = service call ✅ Let's diagnose yours! 🔧",
              hashtags: ["#HVAC", "#Warning", "#Prevention", "#DIY"],
              bestTime: "Fri 6 PM",
              videoPrompt: "Quick-cut video of AC failure warning signs"
            },
            {
              platform: "youtube",
              title: "When Should You Replace vs Repair Your AC Unit?",
              content: "Your AC unit is 12 years old and needs a $2,000 repair. Should you fix it or replace it? We break down the math, lifespan expectations, and efficiency gains. Plus, financing options!",
              hashtags: ["#HVAC", "#Decision", "#Replacement", "#Money"],
              bestTime: "Sun 2 PM",
              videoPrompt: "Decision-making video comparing repair vs replacement costs"
            },
            {
              platform: "x",
              title: "Getting Ready for Fall? AC Season is About to End! 🍂",
              content: "As temps drop in late August/early September, start prepping for heating season. Schedule that furnace inspection NOW before the rush! We get slammed once Oct hits. 📅 #HVAC #Seasonal #Planning",
              hashtags: ["#HVAC", "#Seasonal", "#Preparation", "#FallReady"],
              bestTime: "Sat 9 AM",
            }
          ]
        }
      ]
    },
    Q4: {
      campaignTitle: "Cozy & Safe Heating",
      campaignDescription: "Transitioning to heating season and ensuring safety (CO detectors).",
      months: ["October", "November", "December"],
      weeks: [
        {
          weekNumber: 1,
          posts: [
            {
              platform: "facebook",
              title: "Furnace Season Starts NOW: Be Prepared! 🔥",
              content: "October = Furnace season! Before you turn on heat:\n\n✓ Schedule furnace inspection (DON'T wait until cold snap!)\n✓ Check CO detectors\n✓ Change your air filter\n✓ Seal air leaks around windows\n✓ Bleed radiator lines (if applicable)\n\nWe have October specials! Call now for best scheduling. ☎️",
              hashtags: ["#Heating", "#Fall", "#HomeMaintenance", "#Safety"],
              bestTime: "Mon 10 AM",
              imagePrompt: "Home exterior transitioning to fall with furnace visible"
            },
            {
              platform: "instagram",
              title: "October Weather = Furnace Check Time 🍂🔥",
              content: "The moment you pull out a sweater is the moment you should call us for a furnace inspection 🧥\n\nTag someone who's gonna forget 😂",
              hashtags: ["#Fall", "#HomeMaintenance", "#HVAC", "#PreparedLife"],
              bestTime: "Tue 7 PM",
              imagePrompt: "Cozy fall aesthetic with furnace inspection team"
            },
            {
              platform: "tiktok",
              title: "POV: You Turned on Your Furnace and Smelled Something BURNING",
              content: "POV: October 1st, you turn on heat for the first time since April...\n🔥 Your house: BURNING SMELL\n😱 You: Is this normal?\nYes. But for how long? Let's talk... 🧵",
              hashtags: ["#HVAC", "#Fall", "#Relatable", "#FYI"],
              bestTime: "Wed 6 PM",
              videoPrompt: "Dramatic video showing first heating season smell scare"
            },
            {
              platform: "youtube",
              title: "That Furnace Smell When Heat First Turns On: Is It Safe?",
              content: "We get this call EVERY October. Here's the science: why your furnace smells like burning when you first turn it on, when it's safe vs when you should call, and how to prevent it.",
              hashtags: ["#HVAC", "#Education", "#Safety", "#Furnace"],
              bestTime: "Sat 1 PM",
              videoPrompt: "Educational video explaining furnace startup smell phenomenon"
            },
            {
              platform: "x",
              title: "Carbon Monoxide Detectors: Test Yours TODAY ⚠️",
              content: "Furnace season = CO season. When's the last time you tested your CO detector? (Not reset, TESTED with the button). Do it today. Your family's life depends on it. Seriously. #CO #Safety #HomeOwner #FamilyFirst",
              hashtags: ["#Safety", "#CarbonMonoxide", "#HomeOwner", "#HealthAware"],
              bestTime: "Fri 9 AM",
            }
          ]
        },
        {
          weekNumber: 2,
          posts: [
            {
              platform: "facebook",
              title: "Carbon Monoxide Myths: What You NEED to Know",
              content: "❌ MYTHS ABOUT CO:\n\nMyth 1: 'If there's a leak, I'll smell it'\n→ CO is ODORLESS! That's why detectors exist!\n\nMyth 2: 'One detector is enough'\n→ WRONG! You need one per floor + every bedroom\n\nMyth 3: 'Detectors last forever'\n→ Replace every 5-7 years!\n\nDon't mess around. Your family depends on this! 🛡️",
              hashtags: ["#Safety", "#CarbonMonoxide", "#HomeOwner", "#FamilySafety"],
              bestTime: "Wed 3 PM",
              imagePrompt: "CO detector safety infographic with family in background"
            },
            {
              platform: "instagram",
              title: "This One Thing Could Save Your Family's Life 💚",
              content: "Carbon monoxide detectors aren't just important. They're ESSENTIAL. Here's why → Swipe all the way for what to do if alarm goes off!",
              hashtags: ["#Safety", "#HomeSafety", "#FamilyFirst", "#MustRead"],
              bestTime: "Thu 6 PM",
              imagePrompt: "Life-saving CO detector with heartwarming family image"
            },
            {
              platform: "tiktok",
              title: "This Device Could Literally Save Your Life",
              content: "Your CO detector cost $30. It could save your LIFE. Stop sleeping without one. Seriously, this isn't a joke. Install one tonight 🏠❤️ #Safety #HomeSafety #SaveYourLife",
              hashtags: ["#Safety", "#LifeSaving", "#HomeImprovement", "#PSA"],
              bestTime: "Fri 7 PM",
              videoPrompt: "Serious PSA-style video about CO detector importance"
            },
            {
              platform: "youtube",
              title: "Carbon Monoxide 101: What Every Homeowner Must Know",
              content: "This is the MOST IMPORTANT safety video for your home. Learn where CO comes from, how to detect it, what to do if alarm sounds, and where to place detectors. Your life depends on this knowledge.",
              hashtags: ["#Safety", "#CO", "#Education", "#HomeSafety"],
              bestTime: "Sun 10 AM",
              videoPrompt: "Professional educational video with expert safety expert"
            },
            {
              platform: "x",
              title: "Furnace Maintenance Before Winter: 5-Point Checklist ✓",
              content: "Cold weather coming. Here's what needs doing BEFORE it hits:\n✓ Furnace inspection\n✓ Filter change\n✓ CO detectors tested\n✓ Ductwork sealed\n✓ Thermostat tested\n\nDone it all? You're golden! 👍 #HVAC #Preparation #Winter",
              hashtags: ["#HVAC", "#Maintenance", "#WinterReady", "#Checklist"],
              bestTime: "Mon 9 AM",
            }
          ]
        },
        {
          weekNumber: 3,
          posts: [
            {
              platform: "facebook",
              title: "First Cold Snap: Is Your Furnace Ready?",
              content: "🥶 First freeze of the season is coming! Before it hits:\n\n1. Set thermostat and confirm it turns on\n2. Feel warm air coming from vents\n3. Listen for strange sounds\n4. Check all CO detectors\n5. Note our emergency number! 📞\n\nIf ANYTHING seems wrong, call us BEFORE the cold hits. Waiting = 3-week emergency waits + extra cost!",
              hashtags: ["#Heating", "#Winter", "#Safety", "#Prepared"],
              bestTime: "Tue 11 AM",
              imagePrompt: "Cold weather approaching with furnace running, comfortable home interior"
            },
            {
              platform: "instagram",
              title: "That First Furnace Turn-On Moment 🥶🔥",
              content: "You: *sets furnace to heat for first time*\nFurnace: 'Time to perform for an audience'\nYou: 'Please just work...'\nFurnace: *works* ✅\n\nYou: Convinced yourself it won't break for 3 more years",
              hashtags: ["#Winter", "#HVAC", "#Relatable", "#Humor"],
              bestTime: "Wed 8 PM",
              imagePrompt: "Person celebrating furnace working properly"
            },
            {
              platform: "tiktok",
              title: "Testing Your Furnace in November vs December",
              content: "November: 'Let me test the furnace to make sure it works' ✅\nDecember 24th: 'Why isn't the heat working?!'\n\nBe a November person. Test it NOW 📅",
              hashtags: ["#HVAC", "#Winter", "#ProTip", "#TimeManagement"],
              bestTime: "Thu 5 PM",
              videoPrompt: "Comparison video showing smart vs unprepared furnace testing"
            },
            {
              platform: "youtube",
              title: "First Time Furnace Turn-On: What to Expect (And What's Normal)",
              content: "Don't panic when your furnace sounds weird on first startup. Here's what's normal, what's not, and what requires a phone call. Plus tips for testing and what to listen for.",
              hashtags: ["#HVAC", "#Furnace", "#FirstTime", "#Education"],
              bestTime: "Sat 11 AM",
              videoPrompt: "Tutorial video showing furnace startup with explanation"
            },
            {
              platform: "x",
              title: "Pro Tip: Keep Your Furnace Area Clear! 🚫",
              content: "Blocked furnace = restricted airflow = inefficient heating. Clear around your unit:\n❌ No boxes\n❌ No storage\n❌ No laundry\n✅ 3+ feet of clear space\n\nEasier airflow = better heating + lower bills! #HVAC #HomeMaintenance #ProTip",
              hashtags: ["#HVAC", "#Maintenance", "#EnergyEfficiency", "#HomeTips"],
              bestTime: "Wed 8 AM",
            }
          ]
        },
        {
          weekNumber: 4,
          posts: [
            {
              platform: "facebook",
              title: "Holiday Hosting? Ensure Your Heat Works! 🎄",
              content: "👨‍👩‍👧‍👦 Family coming for the holidays?\n\nNOTHING ruins Thanksgiving like a broken furnace with guests arriving! Final check:\n\n✓ Furnace running smoothly?\n✓ No strange sounds?\n✓ Warm air reaching all rooms?\n✓ CO detectors tested?\n\nIf anything seems off, call us NOW. Don't ruin the holidays! ☎️",
              hashtags: ["#Holiday", "#Heating", "#FamilyTime", "#Prevention"],
              bestTime: "Mon 10 AM",
              imagePrompt: "Cozy holiday home with family gathering, warm fireplace"
            },
            {
              platform: "instagram",
              title: "When Your Furnace Breaks Right Before Family Arrives",
              content: "Me: *guests arrive in 2 hours*\nFurnace: 'Let's be broken!'\nMe: *calls HVAC emergency service*\nMe: *pays $$$$$*\nMorning after: 'I should've scheduled maintenance' 😅",
              hashtags: ["#Holiday", "#Oops", "#ProTips", "#ShouldHave"],
              bestTime: "Tue 9 PM",
              imagePrompt: "Stressed person looking at thermostat with family arriving"
            },
            {
              platform: "tiktok",
              title: "POV: Your Furnace Dies the Day Before Thanksgiving",
              content: "POV: It's November 26th. Your furnace just died. Family arrives tomorrow. Your HVAC guy says 'earliest is next week' 😱\n\nProactive maintenance = saves holidays! 📅",
              hashtags: ["#HVAC", "#Holiday", "#POV", "#LessonLearned"],
              bestTime: "Wed 6 PM",
              videoPrompt: "Dramatic video of furnace failure during holiday panic"
            },
            {
              platform: "youtube",
              title: "Complete Holiday Home Maintenance Checklist (Heat Included!)",
              content: "Before guests arrive, here's EVERYTHING you need to check. We focus on heating/cooling, but we cover windows, insulation, and more. Don't let a system fail ruin your holiday!",
              hashtags: ["#Holiday", "#HVAC", "#Maintenance", "#Checklist"],
              bestTime: "Sat 2 PM",
              videoPrompt: "Comprehensive holiday prep video with checklist animation"
            },
            {
              platform: "x",
              title: "Winter Weather Forecast? Time to Stock Up on Filters! ❄️",
              content: "Cold winter = furnace working hard = filters getting dirty faster. Stock up NOW:\n• Get 3-6 months of filters\n• Store in dry place\n• Mark them with install dates\n• Never run out mid-winter\n\nYou're welcome when you need that last filter! 😎 #HVAC #Smart",
              hashtags: ["#Winter", "#Preparation", "#SmartPlanning", "#HVAC"],
              bestTime: "Fri 9 AM",
            }
          ]
        }
      ]
    }
  },
  // ... Additional trades would follow the same structure
  plumbing: {
    Q1: {
      campaignTitle: "Freeze Protection & Recovery",
      campaignDescription: "Addressing frozen pipes and post-holiday drain clearing.",
      months: ["January", "February", "March"],
      weeks: [
        {
          weekNumber: 1,
          posts: [
            {
              platform: "facebook",
              title: "Frozen Pipe? DON'T Panic - Here's What To Do",
              content: "🥶 Pipe frozen? Follow these steps:\n\n1. Turn off main water valve\n2. Open faucet to release pressure\n3. Apply heat with hair dryer\n4. Never use open flame!\n5. Call us if no thaw in 30 min\n\n**PREVENTION THIS WEEK:**\nLet outdoor faucets drip slowly during freezes! Costs pennies, saves thousands! 💧",
              hashtags: ["#Plumbing", "#Winter", "#FrozenPipes", "#Emergency"],
              bestTime: "Wed 2 PM",
              imagePrompt: "Icicles on frozen outdoor faucet with warning sign"
            },
            {
              platform: "instagram",
              title: "That Panic When Your Pipes Freeze 😱",
              content: "You: *wakes up to no water*\nYou: 'PIPES ARE FROZEN'\nAlso you: *doesn't know what to do*\n\nSwipe for the emergency game plan! →",
              hashtags: ["#Plumbing", "#Winter", "#EmergencyTips", "#HomeOwner"],
              bestTime: "Thu 7 PM",
              imagePrompt: "Worried homeowner looking at frozen pipes"
            },
            {
              platform: "tiktok",
              title: "Frozen Pipes 101: The Quick Fix",
              content: "Your pipes are frozen. You've got 30 minutes. Here's the EXACT steps to unfreeze them (without calling for emergency service): ⏱️",
              hashtags: ["#DIY", "#Plumbing", "#WinterTips", "#EmergencySolution"],
              bestTime: "Fri 6 PM",
              videoPrompt: "Quick-cut instructional video on unfreezing pipes"
            },
            {
              platform: "youtube",
              title: "Frozen Pipe Emergency: Complete Guide to Prevention & Solution",
              content: "We get frozen pipe calls every winter. In this video, we show you EXACTLY how to prevent them and what to do if it happens. Includes insulation methods and why dripping works.",
              hashtags: ["#Plumbing", "#Winter", "#Emergency", "#Education"],
              bestTime: "Sat 10 AM",
              videoPrompt: "Educational video showing prevention methods and emergency solutions"
            },
            {
              platform: "x",
              title: "Pro Tip: Let Faucets Drip During Cold Snaps ❄️💧",
              content: "When temp drops below 20°F overnight, let your faucets drip SLOWLY. Moving water = doesn't freeze. Cost? Maybe $.50/night. Prevents $5,000+ in damage. Easy math! #Plumbing #WinterTips #HomeOwner",
              hashtags: ["#Plumbing", "#ProTip", "#WinterPrep", "#MoneySavings"],
              bestTime: "Tue 8 AM",
            }
          ]
        },
        {
          weekNumber: 2,
          posts: [
            {
              platform: "facebook",
              title: "Post-Holiday Drain Cleaning: YES, Your Drains Are Clogged",
              content: "🎄 After holiday cooking, time to face reality: Your drains are CLOGGED.\n\nWhy? Turkey grease, potato peels, stuffing bits = drain nightmare! 🦃\n\nWHAT TO DO:\n1. Stop pouring grease down drain (freeze it, throw away)\n2. Use drain strainer\n3. Call us for professional cleaning\n\nWe offer POST-HOLIDAY specials! 📞",
              hashtags: ["#Plumbing", "#Drain", "#Holiday", "#Maintenance"],
              bestTime: "Mon 11 AM",
              imagePrompt: "Kitchen sink with drain cleaning video overlay"
            },
            {
              platform: "instagram",
              title: "Drain Status After Holiday Cooking 😅",
              content: "Your sink: *makes that weird gurgling sound*\nYou: 'It's fine'\nYour sink: 'I'm DROWNING in grease'\nYou: 'Ohhhhh'\n\nTime to call the plumber 🚰",
              hashtags: ["#Plumbing", "#Holiday", "#Relatable", "#Oops"],
              bestTime: "Tue 8 PM",
              imagePrompt: "Clogged sink drain with grease visualization"
            },
            {
              platform: "tiktok",
              title: "POV: Your Shower Drains Water at the Speed of Molasses",
              content: "POV: You're showering and the water is pooling around your feet 🛁 It's been 2 weeks since holiday cooking...\n\nYeah, that's grease. Here's how to prevent it next time 🧴",
              hashtags: ["#Plumbing", "#POV", "#Holiday", "#ProTip"],
              bestTime: "Wed 5 PM",
              videoPrompt: "Dramatic video of slow draining water in shower"
            },
            {
              platform: "youtube",
              title: "Holiday Kitchen Plumbing Disasters: Prevention & Solutions",
              content: "Holiday cooking breaks pipes and clogs drains. Here's how to cook like normal without destroying your plumbing. Plus, if you already messed up, here's the fix!",
              hashtags: ["#Plumbing", "#Kitchen", "#Holiday", "#Prevention"],
              bestTime: "Sun 3 PM",
              videoPrompt: "Educational video showing proper kitchen drain care during holidays"
            },
            {
              platform: "x",
              title: "DON'T Pour Grease Down the Drain! Here's Why 🚫",
              content: "Hot grease in sink = liquid now. Cool down = SOLID in pipes = EXPENSIVE CLOG.\n\nHere's the right way:\n1. Let grease cool\n2. Put in container\n3. Throw in trash\n4. Keep pipes happy!\n\n#Plumbing #DontDothis #HomeTips",
              hashtags: ["#Plumbing", "#DrainCare", "#HomeMaintenance", "#CorrectMethod"],
              bestTime: "Fri 9 AM",
            }
          ]
        },
        {
          weekNumber: 3,
          posts: [
            {
              platform: "facebook",
              title: "Water Heater Health Check: Is Yours Aging?",
              content: "❄️ Cold water rushing through freezing weather forces water heaters to work HARD. If yours is over 8 years old, it's struggling!\n\nSIGNS IT'S FAILING:\n✗ Takes forever to heat water\n✗ Rusty water\n✗ Strange noises\n✗ Puddles underneath\n\nWe offer NO-RUSH evaluations. Call! ☎️",
              hashtags: ["#Plumbing", "#WaterHeater", "#Maintenance", "#Inspection"],
              bestTime: "Thu 2 PM",
              imagePrompt: "Water heater in utility room with diagnostic checklist"
            },
            {
              platform: "instagram",
              title: "Your Water Heater Age: A Mystery 🤔",
              content: "You: 'How old is my water heater?'\nAlso you: *has no idea*\n\nThe answer is on a label. Find it! If it's over 10 years old, we should talk 💬",
              hashtags: ["#Plumbing", "#HomeOwner", "#Maintenance", "#FYI"],
              bestTime: "Fri 8 PM",
              imagePrompt: "Close-up of water heater label with age information"
            },
            {
              platform: "tiktok",
              title: "Water Heater Warning Signs You're Ignoring",
              content: "Is your hot water taking FOREVER to arrive? Your water heater is slowly dying. Here's the 4 signs to watch and when to replace (spoiler: sooner than you think!) 🚿",
              hashtags: ["#Plumbing", "#HomeRepair", "#WarningSignss", "#ProTips"],
              bestTime: "Sat 6 PM",
              videoPrompt: "Quick video showing water heater warning signs"
            },
            {
              platform: "youtube",
              title: "Water Heater Lifespan: When to Repair vs Replace",
              content: "Your water heater just started acting weird. Is it worth fixing or time to replace? We break down costs, lifespan expectations, and modern energy-efficient options. Plus financing!",
              hashtags: ["#Plumbing", "#WaterHeater", "#Money", "#Decision"],
              bestTime: "Sun 4 PM",
              videoPrompt: "Decision-making video comparing repair vs replacement"
            },
            {
              platform: "x",
              title: "Sediment Buildup in Water Heater? Flush It NOW ❄️",
              content: "Cold winter = sludgy sediment in water heater tank = less efficiency. Simple fix: Flush the tank! Takes 30 min with pro help. Improves performance + extends life! #Plumbing #Maintenance #WinterReady",
              hashtags: ["#Plumbing", "#Maintenance", "#WinterTips", "#ProTip"],
              bestTime: "Mon 9 AM",
            }
          ]
        },
        {
          weekNumber: 4,
          posts: [
            {
              platform: "facebook",
              title: "March Weather Swap: Prepare Your Plumbing for Spring",
              content: "🌱 March brings rain, snow melt, and ground shifting. Your plumbing needs attention!\n\nSPRING PLUMBING PREP:\n✓ Check sump pump works\n✓ Test outdoor spigots\n✓ Inspect basement for cracks\n✓ Check for water damage\n✓ Clear gutters\n\nCatch issues early = avoid expensive water damage! 💧",
              hashtags: ["#Spring", "#Plumbing", "#Maintenance", "#Prevention"],
              bestTime: "Tue 11 AM",
              imagePrompt: "Home with spring rain and water management systems visible"
            },
            {
              platform: "instagram",
              title: "Spring Rain = Water Leak Season 🌧️",
              content: "You: 'Wow beautiful spring rain'\nYour basement: *starts flooding*\nYou: 'This is fine' 🔥 (it's not fine)\n\nLet's prevent this! Swipe for the prep guide →",
              hashtags: ["#Spring", "#Plumbing", "#Prevention", "#HomeMaintenance"],
              bestTime: "Wed 7 PM",
              imagePrompt: "Rain with spring landscape and home water protection"
            },
            {
              platform: "tiktok",
              title: "Sump Pump Test You MUST Do This Spring",
              content: "April showers don't just bring flowers - they bring FLOODS (if you're not ready). Here's the 2-minute sump pump test that could save your basement 💧",
              hashtags: ["#DIY", "#Spring", "#Prevention", "#Plumbing"],
              bestTime: "Thu 5 PM",
              videoPrompt: "Quick tutorial on sump pump testing"
            },
            {
              platform: "youtube",
              title: "Spring Plumbing Prep: Complete Walkthrough",
              content: "March is the month to prepare your plumbing for spring rains and snow melt. We walk through the entire checklist: gutters, downspouts, sump pumps, basement cracks, and more!",
              hashtags: ["#Spring", "#Plumbing", "#Maintenance", "#Prevention"],
              bestTime: "Sat 1 PM",
              videoPrompt: "Comprehensive walkthrough of spring plumbing preparation"
            },
            {
              platform: "x",
              title: "Gutters Clogged? Water Damage Coming! 🌧️",
              content: "When gutters overflow, water doesn't drain away = soaks into foundation = basement floods. Spring maintenance:\n✓ Clean gutters\n✓ Check downspout extensions\n✓ Ensure slope toward drain\n\nCheap prevention = expensive repairs avoided! #Plumbing #Spring",
              hashtags: ["#Maintenance", "#Prevention", "#Spring", "#ProTip"],
              bestTime: "Fri 8 AM",
            }
          ]
        }
      ]
    },
    Q2: {
      campaignTitle: "Spring Showers & Outdoor Prep",
      campaignDescription: "Preparing sump pumps and outdoor spigots for rain and gardening.",
      months: ["April", "May", "June"],
      weeks: [
        {
          weekNumber: 1,
          posts: [
            {
              platform: "facebook",
              title: "Test Your Sump Pump NOW (Before Flood Season)",
              content: "🌧️ April showers are here! Before the heavy rains come, test your sump pump:\n\n1. Pour water into pit\n2. Listen for pump activation\n3. Watch water level drop\n4. If it doesn't work = CALL US\n\nFailing pumps = basement floods = $$$$ in damage. Don't risk it! ☎️",
              hashtags: ["#Spring", "#Plumbing", "#Prevention", "#WaterDamage"],
              bestTime: "Mon 10 AM",
              imagePrompt: "Basement sump pump pit with water level visualization"
            },
            {
              platform: "instagram",
              title: "Your Sump Pump Hasn't Worked Since... When? 🤷",
              content: "POV: You just realized you have no idea if your sump pump works 😅\n\nLet's fix that! Tap to see how to test it RIGHT NOW",
              hashtags: ["#Plumbing", "#Spring", "#Homeowner", "#DIY"],
              bestTime: "Tue 8 PM",
              imagePrompt: "Confused person in basement looking at sump pump"
            },
            {
              platform: "tiktok",
              title: "POV: Rain Forecast = Immediate Sump Pump Test",
              content: "You: *sees rain in forecast*\nAlso you: 'Better test that sump pump'\n\nHere's how in 2 minutes ⏱️",
              hashtags: ["#Plumbing", "#Spring", "#ProTip", "#Prevention"],
              bestTime: "Wed 6 PM",
              videoPrompt: "Quick sump pump testing tutorial"
            },
            {
              platform: "youtube",
              title: "Sump Pump Testing 101: Complete Guide",
              content: "Does your sump pump actually work? We walk through the complete testing process, what to listen for, what can go wrong, and when to call a pro. Essential spring knowledge!",
              hashtags: ["#Plumbing", "#Prevention", "#Spring", "#DIY"],
              bestTime: "Sat 11 AM",
              videoPrompt: "Educational video on sump pump testing and maintenance"
            },
            {
              platform: "x",
              title: "Backup Sump Pump? YES You Need One 🆘",
              content: "Your main sump pump fails during a storm = flooded basement. With backup pump = protected!\n\nWe install battery-powered backup pumps. Costs less than water damage! Get peace of mind! #Plumbing #Prevention #SmartDecision",
              hashtags: ["#Plumbing", "#Prevention", "#Safety", "#Investment"],
              bestTime: "Thu 9 AM",
            }
          ]
        },
        {
          weekNumber: 2,
          posts: [
            {
              platform: "facebook",
              title: "Outdoor Faucets Leaking? Here's the Easy Fix",
              content: "🚰 Spring = gardening season = outdoor faucets working hard!\n\nIF YOUR OUTDOOR FAUCET DRIPS:\n\n1. Turn it off (fully!)\n2. If still drips = internal valve bad\n3. Super cheap replacement\n4. Takes 10 minutes\n\nDripping faucet = wasting 10,000+ gallons/year! Fix it TODAY! 💧",
              hashtags: ["#Plumbing", "#Spring", "#EaseFix", "#DIY"],
              bestTime: "Tue 11 AM",
              imagePrompt: "Outdoor faucet with water dripping, waste visualization"
            },
            {
              platform: "instagram",
              title: "That Outdoor Faucet That Refuses to Stop Dripping 🌧️",
              content: "You: 'It's just a few drips'\nYour water bill: *is now $200/month*\n\nTrust me, fix the drip 💸",
              hashtags: ["#Plumbing", "#Saving", "#Spring", "#EasyFix"],
              bestTime: "Wed 9 PM",
              imagePrompt: "Slow motion dripping water with cost visualization"
            },
            {
              platform: "tiktok",
              title: "Fix a Leaky Outdoor Faucet in 5 Minutes",
              content: "That outside faucet is wasting your money. Here's how to fix the 90% case (you can't fix): ⏱️",
              hashtags: ["#DIY", "#Plumbing", "#MoneyTips", "#SpringMaint"],
              bestTime: "Thu 6 PM",
              videoPrompt: "Quick fix tutorial for outdoor faucet leak"
            },
            {
              platform: "youtube",
              title: "Leaky Outdoor Faucet: Repair vs Replace Decision",
              content: "Your outdoor faucet is leaking. Is it worth fixing the valve or just replace the whole thing? We break down the decision, show both solutions, and explain which is better in 2024.",
              hashtags: ["#Plumbing", "#DIY", "#Decision", "#Spring"],
              bestTime: "Sun 2 PM",
              videoPrompt: "Instructional video showing faucet repair and replacement"
            },
            {
              platform: "x",
              title: "Garden Hose Ready for Spring? Check for Leaks! 🌱",
              content: "Before attaching hose for spring planting:\n✓ Check where hose connects\n✓ Tighten connection\n✓ Look for cracks in hose\n✓ Test before assuming it works\n\nLeaky hoses = wasted water + failed gardens! #Plumbing #Spring #EasyFix",
              hashtags: ["#Plumbing", "#Spring", "#Gardening", "#ProTip"],
              bestTime: "Fri 10 AM",
            }
          ]
        },
        {
          weekNumber: 3,
          posts: [
            {
              platform: "facebook",
              title: "Bathroom Vanity Refresh: Easy Spring Upgrade",
              content: "🚿 Spring = home refresh time! Bathroom vanity upgrade:\n\nWHY NOW?\n✓ Easy weekend project\n✓ Boosts home value\n✓ Plumbing already there\n✓ Modern faucets = lower water usage\n\nWE INSTALL:\n✓ New vanities\n✓ Updated faucets  \n✓ Finished plumbing\n\nCall for free consultation! 📞",
              hashtags: ["#Spring", "#Bathroom", "#Renovation", "#HomeValue"],
              bestTime: "Wed 2 PM",
              imagePrompt: "Modern bathroom vanity installation"
            },
            {
              platform: "instagram",
              title: "Spring Bathroom Glow-Up 💅🚿",
              content: "Your current vanity: *old af*\nYour dream vanity: *hot*\n\nHere's how easy it is to make the switch this spring → We handle the plumbing part!",
              hashtags: ["#BathroomReno", "#Spring", "#HomeImprovement", "#Inspiration"],
              bestTime: "Thu 7 PM",
              imagePrompt: "Before/after bathroom vanity transformation"
            },
            {
              platform: "tiktok",
              title: "New Bathroom Vanity Installation Transformation",
              content: "POV: You upgraded your bathroom vanity and now you feel like a millionaire 💎 Here's how we did it in 1 day",
              hashtags: ["#BathroomReno", "#DIY", "#Transformation", "#SatisfyingVideo"],
              bestTime: "Fri 5 PM",
              videoPrompt: "Time-lapse bathroom vanity installation"
            },
            {
              platform: "youtube",
              title: "Bathroom Vanity Installation: Professional vs DIY",
              content: "Think you can install a bathroom vanity yourself? Maybe! But here's exactly what professional installation includes that DIY might miss. Plus cost comparison and timeline.",
              hashtags: ["#Plumbing", "#BathroomReno", "#DIY", "#Professional"],
              bestTime: "Sat 3 PM",
              videoPrompt: "Instructional video showing professional bathroom installation"
            },
            {
              platform: "x",
              title: "Modern Faucets = Water Savings 💧",
              content: "New faucets use 25% less water than old ones! New vanity means:\n✓ Water efficiency\n✓ Lower bills\n✓ Modern style\n✓ Higher home value\n\nSpring is the time! Let's upgrade! #Plumbing #EcoFriendly #HomeValue",
              hashtags: ["#WaterConservation", "#EcoFriendly", "#HomeValue", "#Modern"],
              bestTime: "Mon 9 AM",
            }
          ]
        },
        {
          weekNumber: 4,
          posts: [
            {
              platform: "facebook",
              title: "June Water Bill Shock? Here's Why & How to Fix",
              content: "💸 Did your June water bill spike 20%+?\n\nCOMMON CULPRITS:\n✗ Leaking toilet (most common!)\n✗ Underground leak\n✗ Sprinkler system on\n✗ Garden hose on\n✗ Refilling pool\n\nFIX:\n1. Check toilet for leaks\n2. Monitor meter\n3. Call us if unexplained\n\nWe find leaks! 🔍",
              hashtags: ["#Plumbing", "#Summer", "#MoneySavings", "#WaterLeak"],
              bestTime: "Tue 10 AM",
              imagePrompt: "Water meter with increasing bills visualization"
            },
            {
              platform: "instagram",
              title: "Summer Water Bills Be Like 📊",
              content: "You: *sees water bill*\n'I didn't fill a POOL'\nAlso you: *has hidden leak somewhere*\n\nLet's find it! 🔍",
              hashtags: ["#Plumbing", "#Fail", "#WaterBill", "#SummerProblems"],
              bestTime: "Wed 8 PM",
              imagePrompt: "Shocked person looking at water bill"
            },
            {
              platform: "tiktok",
              title: "Water Leak Cost You $200 This Month (And You Didn't Know)",
              content: "POV: Your water bill is inexplicably high and you're about to learn why 🚨 Here's what to check first",
              hashtags: ["#POV", "#WaterLeak", "#Money", "#DetectingLeaks"],
              bestTime: "Thu 6 PM",
              videoPrompt: "Investigation video finding common water leaks"
            },
            {
              platform: "youtube",
              title: "How to Find & Fix Water Leaks: Complete Guide",
              content: "Water bill through the roof but you don't know why? We show you EXACTLY how to find leaks before calling a pro. Includes checking toilets, outdoor lines, and walls.",
              hashtags: ["#Plumbing", "#WaterLeak", "#DIY", "#MoneyTips"],
              bestTime: "Sun 3 PM",
              videoPrompt: "Educational water leak detection guide"
            },
            {
              platform: "x",
              title: "Summer Sprinkler System Leaking? Fix It Now! 🌱",
              content: "Sprinkler systems use 50% of home water in summer! Leaking valves/lines = wasted $$$. Simple repairs:\n✓ Replace valve\n✓ Patch lines\n✓ Adjust spray patterns\n\nKeep your lawn green WITHOUT waste! #Plumbing #Summer #EcoFriendly",
              hashtags: ["#Plumbing", "#Summer", "#EcoFriendly", "#MoneyTips"],
              bestTime: "Fri 9 AM",
            }
          ]
        }
      ]
    },
    Q3: { campaignTitle: "Summer Water Usage", campaignDescription: "Pool and outdoor water needs.", months: ["July", "August", "September"], weeks: [{ weekNumber: 1, posts: [{ platform: "facebook", title: "Water Bill Spikes in Summer", content: "High water usage? Find and fix leaks before the bill arrives.", hashtags: ["#Plumbing", "#Water"], bestTime: "Mon 10 AM" }, { platform: "instagram", title: "Leak Detection Tips", content: "Your water bill is screaming for a reason 📍", hashtags: ["#Plumbing", "#Money"], bestTime: "Tue 8 PM" }, { platform: "tiktok", title: "Find Hidden Water Leaks", content: "These leaks cost hundreds. Here's how to find them.", hashtags: ["#DIY", "#Money"], bestTime: "Wed 6 PM" }, { platform: "youtube", title: "Summer Water Conservation", content: "Save water and money during hot months.", hashtags: ["#Plumbing", "#Environment"], bestTime: "Sun 3 PM" }, { platform: "x", title: "Pool Maintenance & Water Savings", content: "Proper pool maintenance = less water waste + lower bills.", hashtags: ["#Pool", "#Water"], bestTime: "Thu 9 AM" }] }] },
    Q4: { campaignTitle: "Winter Plumbing Safety", campaignDescription: "Freeze protection and holiday prep.", months: ["October", "November", "December"], weeks: [{ weekNumber: 1, posts: [{ platform: "facebook", title: "Winterize Your Plumbing NOW", content: "Before the freeze comes, prepare your outdoor water.", hashtags: ["#Winter", "#Plumbing"], bestTime: "Tue 11 AM" }, { platform: "instagram", title: "Frozen Pipe Prevention 101", content: "Don't let frozen pipes ruin your holiday 🥶", hashtags: ["#Winter", "#Prevention"], bestTime: "Wed 8 PM" }, { platform: "tiktok", title: "Pipe Wrap vs Heat Tape", content: "Which one actually works better for frozen pipes?", hashtags: ["#Winter", "#DIY"], bestTime: "Thu 5 PM" }, { platform: "youtube", title: "Winter Plumbing Protection Guide", content: "Everything you need to do before winter hits.", hashtags: ["#Winter", "#Plumbing"], bestTime: "Sat 4 PM" }, { platform: "x", title: "Holiday Plumbing Prep Checklist", content: "Test drains, check fixtures, prepare for guests! Checklist →", hashtags: ["#Holiday", "#Plumbing"], bestTime: "Fri 10 AM" }] }] },
  },
  electrical: {
    Q1: {
      campaignTitle: "Safety & Efficiency Audit",
      campaignDescription: "Post-holiday safety checks and lighting upgrades.",
      months: ["January", "February", "March"],
      weeks: [
        {
          weekNumber: 1,
          posts: [
            {
              platform: "facebook",
              title: "Holiday Extension Cord Damage? Check Now!",
              content: "⚠️ After unplugging holiday lights, inspect extension cords:\n\n✗ Frayed wires\n✗ Burn marks\n✗ Cracks in insulation\n✗ Broken plugs\n\nDamaged cords = FIRE HAZARD!\n\nIf damaged:\n1. Throw away safely\n2. Don't patch with tape\n3. Replace with new\n\nSafety first! Call if concerned! 🔥",
              hashtags: ["#Electrical", "#Safety", "#Holiday", "#FireSafety"],
              bestTime: "Tue 11 AM",
              imagePrompt: "Damaged electrical cord close-up with warning markers"
            },
            {
              platform: "instagram",
              title: "That Janky Extension Cord from 1997 (Yeah, Throw It Out)",
              content: "You: 'It still works tho'\nAlso that cord: *literally melting*\nAlso also: You need a new one 😅\n\nFire hazards aren't cute 🔥",
              hashtags: ["#Safety", "#HomeMaintenance", "#RealTalk", "#Electrical"],
              bestTime: "Thu 8 PM",
              imagePrompt: "Old worn extension cord next to new one"
            },
            {
              platform: "tiktok",
              title: "That Sketchy Extension Cord Is Not Cute",
              content: "We get it. The extension cord 'still works' but... it really shouldn't. Here's why that's a fire waiting to happen 🔥",
              hashtags: ["#Safety", "#FireHazard", "#HomeSafety", "#PSA"],
              bestTime: "Wed 5 PM",
              videoPrompt: "Safety PSA about damaged extension cords"
            },
            {
              platform: "youtube",
              title: "Extension Cord Safety: What You Need to Know",
              content: "Properly using extension cords seems simple but most people do it wrong. We break down the safety rules, what makes a cord dangerous, and when you need professional electrical work instead.",
              hashtags: ["#Electrical", "#Safety", "#Education", "#FirePrevention"],
              bestTime: "Sat 12 PM",
              videoPrompt: "Educational video on extension cord safety"
            },
            {
              platform: "x",
              title: "GFCI Outlets Prevent 50% of Electrical Injuries ⚡",
              content: "Do your bathrooms/kitchens have GFCI outlets? They cut power in 1/40th of a second if water touches electricity. REQUIRED by code, literally saves lives!\n\nIf you don't have them = safety issue = call us! #Electrical #Safety #Homeowner",
              hashtags: ["#Electrical", "#Safety", "#CodeCompliance", "#LifeSaving"],
              bestTime: "Mon 9 AM",
            }
          ]
        },
        {
          weekNumber: 2,
          posts: [
            {
              platform: "facebook",
              title: "LED Bulbs Save $100+ Per Year (Here's How)",
              content: "💡 Still using old incandescent bulbs? Time to upgrade to LED!\n\nWHY LED?\n✓ Use 75% less energy\n✓ Last 25+ years\n✓ Brighter light\n✓ Save $$$$\n\nREPLACE:\n✓ Ceiling lights\n✓ Table lamps\n✓ Outdoor lights\n✓ Recessed lighting\n\nAverage savings: $130/year! Start NOW! 💰",
              hashtags: ["#LED", "#EnergySavings", "#MoneySavings", "#HomeImprovement"],
              bestTime: "Mon 2 PM",
              imagePrompt: "LED bulb vs incandescent comparison with energy usage"
            },
            {
              platform: "instagram",
              title: "Your Electric Bill vs LED Bulbs 🔌",
              content: "You: *uses old bulbs*\nYour electric bill: 📈📈📈\n\nAlso you after LED upgrade:\nElectric bill: 📉\nYou: 🤑\n\nIt's that simple!",
              hashtags: ["#LED", "#MoneySavings", "#EnergyEfficiency", "#Simple"],
              bestTime: "Tue 7 PM",
              imagePrompt: "Before/after electricity bill comparison"
            },
            {
              platform: "tiktok",
              title: "How Much Money LEDs Actually Save You",
              content: "Replacing your lightbulbs takes 10 minutes. Savings? $100-200 per year. That's a ROI in like... 2 months. Here's the math 📊",
              hashtags: ["#MoneyTips", "#LED", "#Savings", "#Math"],
              bestTime: "Thu 6 PM",
              videoPrompt: "Quick video showing LED savings calculation"
            },
            {
              platform: "youtube",
              title: "Complete LED Conversion Guide: Every Room in Your House",
              content: "Ready to convert your home to LED? This guide walks through EVERY room, recommends specific bulbs for different fixtures, explains lumens vs watts, and shows you the actual savings.",
              hashtags: ["#LED", "#EnergySavings", "#Complete", "#Guide"],
              bestTime: "Sat 2 PM",
              videoPrompt: "Comprehensive LED conversion walkthrough"
            },
            {
              platform: "x",
              title: "Smart LED Bulbs: Dim, Schedule, Control from Phone 📱",
              content: "Smart LEDs + smart switch = control lights from anywhere! Some even:\n✓ Turn on at sunset\n✓ Adjust brightness automatically\n✓ Blink if alarm triggers\n✓ Change color\n\nEnergy + convenience! We install! #Electrical #SmartHome #Future",
              hashtags: ["#SmartHome", "#LED", "#Technology", "#Automation"],
              bestTime: "Wed 9 AM",
            }
          ]
        },
        {
          weekNumber: 3,
          posts: [
            {
              platform: "facebook",
              title: "Electrical Panel 20+ Years Old? Time for a Check",
              content: "⚡ Your electrical panel is the heart of your home's power! If it's 20+ years old:\n\n🚨 RISKS:\n• Breakers failing\n• Fire hazard\n• Can't handle modern loads\n• Code violations\n\n✓ SOLUTION:\n• Free electrical inspection\n• Panel upgrade if needed\n• Code compliance\n• Future-proof your home\n\nCall for safety audit! ☎️",
              hashtags: ["#Electrical", "#Safety", "#HomeInspection", "#CodeCompliance"],
              bestTime: "Wed 10 AM",
              imagePrompt: "Electrical panel inspection by professional electrician"
            },
            {
              platform: "instagram",
              title: "Your Electrical Panel is WHAT Age? 😲",
              content: "You: 'Probably 30 years old?'\nUs: 'Yeah, that explains the constantly tripping breaker'\n\nLet's make sure your panel is safe! 🔌",
              hashtags: ["#Electrical", "#Safety", "#HomeOwner", "#FYI"],
              bestTime: "Thu 8 PM",
              imagePrompt: "Old electrical panel with warning signs"
            },
            {
              platform: "tiktok",
              title: "Electrical Panel Red Flags You're Ignoring",
              content: "Breaker constantly tripping? That shouldn't happen. Hot panel? Nope. Burning smell? ABSOLUTELY NOT.\n\nHere's what they mean and when to PANIC 🚨",
              hashtags: ["#Electrical", "#Safety", "#WarningSignals", "#Beware"],
              bestTime: "Fri 5 PM",
              videoPrompt: "Educational video on electrical panel red flags"
            },
            {
              platform: "youtube",
              title: "When Should You Replace Your Electrical Panel?",
              content: "Not sure if your panel needs upgrading? We walk through what makes a panel unsafe, when replacement is necessary, cost expectations, and future-proofing for electric cars/heat pumps.",
              hashtags: ["#Electrical", "#Panel", "#Upgrade", "#DecisionMaking"],
              bestTime: "Sun 4 PM",
              videoPrompt: "Decision-making video on panel replacement"
            },
            {
              platform: "x",
              title: "Two-Pole Breakers for Dedicated Circuits 🔌",
              content: "High-demand appliances need dedicated circuits with 2-pole breakers:\n✓ Electric water heater\n✓ Range\n✓ AC unit\n✓ Large tools\n\nShared circuits = breaker trips. Dedicated = stable power! #Electrical #ProTip #HomeMaintenance",
              hashtags: ["#Electrical", "#ProTip", "#CircuitBreaker", "#HomeMaintenance"],
              bestTime: "Tue 9 AM",
            }
          ]
        },
        {
          weekNumber: 4,
          posts: [
            {
              platform: "facebook",
              title: "Surge Protectors: Do You Actually Have Them?",
              content: "⚡ One power surge = $10,000 in electronics damage.\n\nPROTECTION OPTIONS:\n\n1. Power strips with surge protection ($15-30)\n   → For TV setups, computers\n\n2. Whole-home surge protector ($200-400)\n   → Protects entire house\n   → Professional installation\n   → Best option!\n\n3. Insurance (not ideal)\n   → Most doesn't cover electronics\n\nLet's protect your investment! 🛡️",
              hashtags: ["#Electrical", "#Protection", "#Electronics", "#Prevention"],
              bestTime: "Tue 11 AM",
              imagePrompt: "Surge protector power strip with connected devices"
            },
            {
              platform: "instagram",
              title: "One Lightning Strike = Goodbye Electronics",
              content: "You: *has no surge protection*\nLightning strike: 'I'm about to end this home's whole circuit'\n\nPlease get surge protection 😅",
              hashtags: ["#Electrical", "#Storm", "#Prevention", "#SmartDecision"],
              bestTime: "Wed 9 PM",
              imagePrompt: "Lightning storm with house and fried electronics concept"
            },
            {
              platform: "tiktok",
              title: "Your Whole House Needs Surge Protection (Not Just Plugs)",
              content: "One surge protector power strip ≠ protected home. Here's why a whole-home surge protector is a MUST if you want to keep your appliances ⚡",
              hashtags: ["#Electrical", "#Protection", "#ProTip", "#Safety"],
              bestTime: "Thu 6 PM",
              videoPrompt: "Educational video on surge protection options"
            },
            {
              platform: "youtube",
              title: "Whole-Home Surge Protection: Why You Need It",
              content: "We've seen power surges destroy appliances, electronics, and wiring. This video explains the causes of surges, the difference between point-of-use vs whole-home protection, and cost/benefit analysis.",
              hashtags: ["#Electrical", "#Protection", "#Education", "#Investment"],
              bestTime: "Sat 11 AM",
              videoPrompt: "Educational video on surge protection installation"
            },
            {
              platform: "x",
              title: "March Spring Storms Coming? Check Your Surge Protection ⚡",
              content: "Spring = thunderstorm season. Your home ready?\n✓ Whole-home surge protector installed?\n✓ Power strips protecting electronics?\n✓ Appliances unplugged when not in use?\n\nStorm prep = peace of mind! #Electrical #Spring #StormReady",
              hashtags: ["#Electrical", "#StormPrep", "#Spring", "#Safety"],
              bestTime: "Fri 9 AM",
            }
          ]
        }
      ]
    },
    Q2: { campaignTitle: "Spring Electrical Prep", campaignDescription: "Summer power needs and outdoor electrical.", months: ["April", "May", "June"], weeks: [{ weekNumber: 1, posts: [{ platform: "facebook", title: "Outdoor Outlet Installation", content: "Summer entertaining needs power! We install weatherproof outlets for your deck, patio, or garden.", hashtags: ["#Electrical", "#Outdoor"], bestTime: "Tue 10 AM" }, { platform: "instagram", title: "Power for Summer", content: "Outdoor outlets = summer BBQs unlocked 🎉", hashtags: ["#Outdoor", "#Summer"], bestTime: "Wed 7 PM" }, { platform: "tiktok", title: "Deck Power Setup", content: "Yes, you can have power on your deck. Here's how.", hashtags: ["#DIY", "#Outdoor"], bestTime: "Thu 6 PM" }, { platform: "youtube", title: "Safe Outdoor Electrical Installation", content: "Everything about adding power outside your home safely.", hashtags: ["#Electrical", "#Outdoor"], bestTime: "Sat 2 PM" }, { platform: "x", title: "GFCI Protection for Outdoor Outlets", content: "All outdoor power needs GFCI protection by code. Stay safe!", hashtags: ["#Electrical", "#Safety"], bestTime: "Fri 9 AM" }] }] },
    Q3: { campaignTitle: "Summer Electrical Demand", campaignDescription: "Managing AC loads and pool power.", months: ["July", "August", "September"], weeks: [{ weekNumber: 1, posts: [{ platform: "facebook", title: "AC Power Needs", content: "Your AC needs dedicated circuits. Overloaded? Call us!", hashtags: ["#AC", "#Electrical"], bestTime: "Mon 10 AM" }, { platform: "instagram", title: "Peak Power Usage", content: "Summer = peak electrical demand. Is your home ready?", hashtags: ["#Summer", "#Electrical"], bestTime: "Tue 8 PM" }, { platform: "tiktok", title: "Why Your Breaker Keeps Tripping", content: "Hot summer + AC running = possible overload. Here's why.", hashtags: ["#HVAC", "#Electrical"], bestTime: "Wed 6 PM" }, { platform: "youtube", title: "Understanding Circuit Breakers", content: "How circuit breakers work and when they trip.", hashtags: ["#Electrical", "#Education"], bestTime: "Sun 3 PM" }, { platform: "x", title: "Smart Power Management in Summer", content: "High AC load? Manage other power use to avoid overload.", hashtags: ["#Electrical", "#Smart"], bestTime: "Thu 9 AM" }] }] },
    Q4: { campaignTitle: "Holiday Lighting Safety", campaignDescription: "Safe holiday electrical setups.", months: ["October", "November", "December"], weeks: [{ weekNumber: 1, posts: [{ platform: "facebook", title: "Safe Holiday Lighting", content: "Professional outdoor lighting installation. We make your home shine safely!", hashtags: ["#Holiday", "#Electrical"], bestTime: "Tue 11 AM" }, { platform: "instagram", title: "Holiday Glow Up", content: "Your house lighting game = about to be amazing ✨", hashtags: ["#Holiday", "#Lights"], bestTime: "Wed 8 PM" }, { platform: "tiktok", title: "Safe Extension Cords for Lights", content: "Not all extension cords are created equal. Here's what you need.", hashtags: ["#Holiday", "#Safety"], bestTime: "Thu 5 PM" }, { platform: "youtube", title: "Professional Holiday Lighting Setup", content: "How to safely decorate your home for holidays.", hashtags: ["#Holiday", "#DIY"], bestTime: "Sat 4 PM" }, { platform: "x", title: "Generator Backup for Holiday Outages", content: "Ice storm coming? A generator ensures your holiday isn't ruined.", hashtags: ["#Holiday", "#Safety"], bestTime: "Fri 10 AM" }] }] },
  },
  gc: {
    Q1: {
      campaignTitle: "Dream & Plan Phase",
      campaignDescription: "Planning renovations while stuck indoors.",
      months: ["January", "February", "March"],
      weeks: [
        {
          weekNumber: 1,
          posts: [
            {
              platform: "facebook",
              title: "Planning Your Dream Kitchen? January is Perfect! 🎯",
              content: "🏠 Stuck indoors in January? PERFECT time to plan your dream kitchen!\n\nWHY PLAN NOW?\n✓ No rush during construction season\n✓ Time to think through design\n✓ Get quotes from contractors\n✓ Financing in place\n✓ Ready to start spring/summer\n\nWE OFFER:\n✓ Free design consultation\n✓ 3D renderings  \n✓ Budget planning\n✓ Timeline estimates\n\nCall to schedule! 📞",
              hashtags: ["#KitchenRemodel", "#PlanningPhase", "#Renovation", "#Dreams"],
              bestTime: "Mon 10 AM",
              imagePrompt: "Beautiful modern kitchen design with architectural drawings"
            },
            {
              platform: "instagram",
              title: "Dream Kitchen in Your Head? Let's Make It REAL",
              content: "You: *scrolling Pinterest at midnight*\nAlso you: 'I want THAT kitchen'\nUs: 'Let's build it!'\n\nDM to start your consultation 🎨",
              hashtags: ["#KitchenRemodel", "#InteriorDesign", "#HomeReno", "#Dreams"],
              bestTime: "Tue 8 PM",
              imagePrompt: "Beautiful kitchen with design inspiration mood board"
            },
            {
              platform: "tiktok",
              title: "Remodeling Your Kitchen Starts With PLANNING (Not Demolition)",
              content: "So many people rush into demo before planning. Here's why the planning phase is THE MOST IMPORTANT part of your kitchen remodel ✅",
              hashtags: ["#KitchenReno", "#PlanningTips", "#HomeImprovement", "#SmartDecisions"],
              bestTime: "Wed 6 PM",
              videoPrompt: "Video showing benefits of planning phase before construction"
            },
            {
              platform: "youtube",
              title: "Kitchen Remodel Planning: Complete Guide From Start to Finish",
              content: "Planning a kitchen remodel? This complete guide covers design principles, budget planning, timeline expectations, and how to work with contractors. Actually, watch this BEFORE calling contractors!",
              hashtags: ["#KitchenReno", "#Planning", "#Complete", "#Guide"],
              bestTime: "Sat 2 PM",
              videoPrompt: "Comprehensive kitchen remodel planning guide video"
            },
            {
              platform: "x",
              title: "Budget Planning Tip: Set Your Kitchen Budget BEFORE Design ✋",
              content: "Biggest reno mistake: Fall in love with $100k design when budget is $50k. REVERSE the process:\n1. Set budget\n2. Design within it  \n3. Make value choices\n4. Build satisfied\n\nLet's get this right! #Renovation #Planning #SmartMoney",
              hashtags: ["#Renovation", "#Budget", "#Planning", "#SmartMoney"],
              bestTime: "Thu 9 AM",
            }
          ]
        },
        {
          weekNumber: 2,
          posts: [
            {
              platform: "facebook",
              title: "Tax Refund Coming? Invest It Into Your Home 💰",
              content: "💵 Getting a tax refund? Here's the smart move:\n\nTOP RENO INVESTMENTS (by ROI):\n1. Kitchen remodel (60% ROI)\n2. Bathroom upgrade (50% ROI)\n3. Roof/siding (80% ROI)\n4. Basement finishing (70% ROI)\n\nREFUND CAN COVER:\n✓ Design phase\n✓ Planning/permits\n✓ Materials deposit\n✓ Down payment\n\nLet's talk strategy! ☎️",
              hashtags: ["#TaxSeason", "#HomeValue", "#Renovation", "#Investment"],
              bestTime: "Tue 11 AM",
              imagePrompt: "Tax refund with home investment visualization"
            },
            {
              platform: "instagram",
              title: "Tax Refund Energy: Invest vs Splurge? 🤔",
              content: "Your tax refund:\nOption A: Vacation 🏖️\nOption B: Kitchen remodel that increases home value ✨\n\nWe recommend B (but your bank account gets a vote 😂)",
              hashtags: ["#TaxSeason", "#SmartMoney", "#HomeValue", "#Decisions"],
              bestTime: "Wed 8 PM",
              imagePrompt: "Vacation vs home renovation comparison"
            },
            {
              platform: "tiktok",
              title: "Tax Refund Reality: Vacation Ends, Home Value Stays",
              content: "That $8,000 tax refund:\nVacation: Gone in a week ✌️\nHome renovation: Adds to home value forever 🏠\n\nJust saying 💭",
              hashtags: ["#TaxSeason", "#Savings", "#Investing", "#RealTalk"],
              bestTime: "Thu 5 PM",
              videoPrompt: "Humorous comparison of tax refund usage"
            },
            {
              platform: "youtube",
              title: "What Home Renovation Gives Best Return on Investment?",
              content: "Not all renovations are created equal. We break down the ROI of common projects, which adds value, and which is just for looks. Plan smart with your tax refund!",
              hashtags: ["#Renovation", "#ROI", "#MoneyTips", "#SmartInvesting"],
              bestTime: "Sat 3 PM",
              videoPrompt: "Data-driven video on renovation ROI"
            },
            {
              platform: "x",
              title: "Kitchen Remodel ROI: Spend $60k, Add $36k Value",
              content: "Still not sure about that kitchen remodel? 60% ROI means your $60k investment adds $36k to home value. Plus you get to enjoy it for years! That's smart money! 💰 #Renovation #Investment #SmartDecision",
              hashtags: ["#Renovation", "#ROI", "#Investment", "#HomeValue"],
              bestTime: "Fri 10 AM",
            }
          ]
        },
        {
          weekNumber: 3,
          posts: [
            {
              platform: "facebook",
              title: "Basement Finishing: Turn Dead Space Into Living Space 🏠",
              content: "⬇️ Your basement is sitting there unused. Time to change that!\n\nBASEMENT OPTIONS:\n✓ Home theater\n✓ Guest suite\n✓ Fitness room\n✓ Home office\n✓ Man cave/she shed\n✓ Playroom\n✓ Wet bar\n\nWHY FINISH NOW?\n✓ Winter is perfect (no outdoor work)\n✓ Add major value\n✓ Use immediately\n✓ Financing available\n\nLet's design it! 📞",
              hashtags: ["#BasementFinishing", "#Renovation", "#AddValue", "#LivingSpace"],
              bestTime: "Wed 2 PM",
              imagePrompt: "Finished basement with theater setup and lighting"
            },
            {
              platform: "instagram",
              title: "Your Basement Right Now vs After Finishing",
              content: "Current: Spiders, pipes, concrete 🕷️\nAfter: Amazing living space ✨\n\nQuick before/after tour? Swipe →",
              hashtags: ["#BasementReno", "#BeforeAfter", "#Transformation", "#HomeImprovement"],
              bestTime: "Thu 8 PM",
              imagePrompt: "Before/after finished basement"
            },
            {
              platform: "tiktok",
              title: "Finished Basement Tour: What $80k Gets You",
              content: "This finished basement cost $80k and the homeowner uses it EVERY day. Here's the breakdown of what we included 🎬",
              hashtags: ["#BasementTour", "#Renovation", "#HomeImprovement", "#WorthIt"],
              bestTime: "Fri 6 PM",
              videoPrompt: "Time-lapse basement finishing project"
            },
            {
              platform: "youtube",
              title: "Complete Basement Finishing Guide: From Planning to Living",
              content: "Want to finish your basement but don't know where to start? We walk through every step: planning, permits, waterproofing, framing, electrical, HVAC, finishing touches, and cost breakdown.",
              hashtags: ["#BasementReno", "#Complete", "#Guide", "#HowTo"],
              bestTime: "Sat 1 PM",
              videoPrompt: "Comprehensive basement finishing walkthrough"
            },
            {
              platform: "x",
              title: "Basement Finishing ROI: $80k Investment = +$55k Home Value",
              content: "Finish basement for $80k? That adds ~$55k value instantly! Plus it gives you:\n✓ Extra living space\n✓ Rental income potential\n✓ Immediate enjoyment\n✓ Smart investment\n\nWorth it? Absolutely! 🏡 #Renovation #Investment #ROI",
              hashtags: ["#Renovation", "#BasementReno", "#Investment", "#ROI"],
              bestTime: "Mon 9 AM",
            }
          ]
        },
        {
          weekNumber: 4,
          posts: [
            {
              platform: "facebook",
              title: "Spring Outdoor Projects: Deck, Siding, Windows 🌱",
              content: "🌞 January planning = Spring starting! Book outdoor projects NOW:\n\nDECK BUILDING (4-8 weeks)\n→ Design in Jan/Feb\n→ Build Mar-May\n→ Summer vibes!\n\nSIDING REPLACEMENT\n→ Biggest value add\n→ Spring weather perfect\n→ Book now for summer slot\n\nWINDOW REPLACEMENT\n→ Custom orders needed\n→ 6-week lead time\n→ Install spring/early summer\n\nWhat interests you? 📞",
              hashtags: ["#SpringProjects", "#Deck", "#Siding", "#Windows"],
              bestTime: "Thu 11 AM",
              imagePrompt: "Outdoor deck with modern design and landscaping"
            },
            {
              platform: "instagram",
              title: "Spring Outdoor Dream 🌱☀️",
              content: "You in January: 'I'll plan my deck'\nYou in April: 'Why did nobody start yet?'\n\nPlan NOW, build spring! 📐",
              hashtags: ["#OutdoorLiving", "#Spring", "#DeckBuilding", "#Planning"],
              bestTime: "Fri 8 PM",
              imagePrompt: "Beautiful spring backyard with new deck"
            },
            {
              platform: "tiktok",
              title: "Booking a Deck Build in January = Summer Vibes Guaranteed",
              content: "If you want a deck done by summer, you NEED to book in January. Here's why the timeline matters 📅",
              hashtags: ["#Deck", "#Planning", "#Timeline", "#ProTip"],
              bestTime: "Sat 6 PM",
              videoPrompt: "Video explaining seasonal deck building timeline"
            },
            {
              platform: "youtube",
              title: "Outdoor Project Timeline: When to Plan for Spring/Summer Builds",
              content: "When should you book your deck, siding, or window project? This video breaks down the timeline for every major outdoor renovation so you don't miss your window!",
              hashtags: ["#OutdoorProjects", "#Timeline", "#Planning", "#SmartScheduling"],
              bestTime: "Sun 2 PM",
              videoPrompt: "Educational video on project timelines"
            },
            {
              platform: "x",
              title: "Deck Design Trends 2025: What's Hot Right Now 🔥",
              content: "Designing your deck? 2025 trends:\n✓ Multi-level designs\n✓ Composite materials\n✓ Built-in seating\n✓ Outdoor kitchens\n✓ Lighting features\n✓ Eco-friendly materials\n\nLet's build something beautiful! #Deck #Design #2025Trends",
              hashtags: ["#DeckDesign", "#Trends", "#OutdoorLiving", "#ModernDesign"],
              bestTime: "Wed 9 AM",
            }
          ]
        }
      ]
    },
    Q2: { campaignTitle: "Spring Construction Boom", campaignDescription: "Deck, siding, and outdoor projects launch.", months: ["April", "May", "June"], weeks: [{ weekNumber: 1, posts: [{ platform: "facebook", title: "Deck Building Season Starts", content: "Spring weather = perfect for deck builds. Book now!", hashtags: ["#Deck", "#Spring"], bestTime: "Tue 10 AM" }, { platform: "instagram", title: "Outdoor Dreams Come True", content: "Deck building szn activated 🎨", hashtags: ["#Deck", "#Outdoor"], bestTime: "Wed 8 PM" }, { platform: "tiktok", title: "Deck Build Time-Lapse", content: "Watch your dream deck come to life.", hashtags: ["#Deck", "#TimeLapse"], bestTime: "Thu 6 PM" }, { platform: "youtube", title: "Spring Reno Timeline Planning", content: "When to book projects for summer completion.", hashtags: ["#Renovation", "#Planning"], bestTime: "Sat 2 PM" }, { platform: "x", title: "Siding Replacement Spring Special", content: "Refresh your home's look this spring. We're booking now!", hashtags: ["#Spring", "#Renovation"], bestTime: "Fri 9 AM" }] }] },
    Q3: { campaignTitle: "Summer Project Execution", campaignDescription: "Outdoor living upgrades in full swing.", months: ["July", "August", "September"], weeks: [{ weekNumber: 1, posts: [{ platform: "facebook", title: "Your Deck is Almost Ready", content: "Summer entertaining season arriving. Your outdoor space ready?", hashtags: ["#Outdoor", "#Summer"], bestTime: "Mon 10 AM" }, { platform: "instagram", title: "Summer Hosting Goals", content: "Backyard goals 🌞", hashtags: ["#Summer", "#Entertaining"], bestTime: "Tue 8 PM" }, { platform: "tiktok", title: "Outdoor Kitchen Tour", content: "This outdoor kitchen is making us jealous.", hashtags: ["#Outdoor", "#Kitchen"], bestTime: "Wed 6 PM" }, { platform: "youtube", title: "Outdoor Living Inspiration", content: "Amazing outdoor space designs for summer.", hashtags: ["#Outdoor", "#Inspiration"], bestTime: "Sun 3 PM" }, { platform: "x", title: "Pool Safety & Maintenance Tips", content: "Keep your pool safe and clean all summer long.", hashtags: ["#Pool", "#Summer"], bestTime: "Thu 9 AM" }] }] },
    Q4: { campaignTitle: "Holiday Home Refresh", campaignDescription: "Interior updates for holiday hosting.", months: ["October", "November", "December"], weeks: [{ weekNumber: 1, posts: [{ platform: "facebook", title: "Guest Room Remodel", content: "Family visiting for holidays? Perfect guest space needed!", hashtags: ["#Holiday", "#Renovation"], bestTime: "Tue 11 AM" }, { platform: "instagram", title: "Holiday Ready Home", content: "Your home about to be guest-ready ✨", hashtags: ["#Holiday", "#Home"], bestTime: "Wed 8 PM" }, { platform: "tiktok", title: "Quick Bathroom Upgrades", content: "Small changes = big impact for holiday guests.", hashtags: ["#Bathroom", "#Holiday"], bestTime: "Thu 5 PM" }, { platform: "youtube", title: "Holiday Hosting Home Prep", content: "Prepare your home for holiday entertaining.", hashtags: ["#Holiday", "#Entertaining"], bestTime: "Sat 4 PM" }, { platform: "x", title: "Flooring Upgrades for the Holidays", content: "New floors = easier cleaning and better looks for guests.", hashtags: ["#Holiday", "#Flooring"], bestTime: "Fri 10 AM" }] }] },
  },
  led: {
    Q1: {
      campaignTitle: "Energy Savings & Indoor Upgrades",
      campaignDescription: "Smart LED retrofits for residential and commercial spaces - winter efficiency focus.",
      months: ["January", "February", "March"],
      weeks: [
        {
          weekNumber: 1,
          posts: [
            { platform: "facebook", title: "Replace Incandescent with LED - Save 75% on Lighting Bills! 💡", content: "🔦 Still using old incandescent bulbs? Time to switch!\n\nHere's what you're losing EVERY MONTH:\n❌ Incandescent: $40/month lighting costs\n✅ LED upgrade: $10/month\n\nPAY BACK in under 1 year. Then it's FREE light for 25+ years!\n\nWe install smart LED systems for residential & commercial.\n📞 Call for FREE energy audit!", hashtags: ["#LEDLighting", "#EnergySavings", "#SmartHome", "#BillsDown"], bestTime: "Mon 10 AM", imagePrompt: "Before/after comparison of incandescent vs LED bulbs with cost savings visualization" },
            { platform: "instagram", title: "Your Lighting Bill Could Be HALF What It Is", content: "Old bulbs = $$$\nLED bulbs = 💰💰\n\nFact: LED uses 75% less energy. Your wallet will thank you! 🙌 DM to schedule a lighting audit 💡", hashtags: ["#LEDLighting", "#MoneySaving", "#SmartHome", "#EnergySmart"], bestTime: "Tue 8 PM", imagePrompt: "Elegant LED-lit modern living room compared to dim incandescent room" },
            { platform: "tiktok", title: "How Much Are You Wasting on OLD Lightbulbs?", content: "That 60W incandescent bulb costs you $10/year just to run. LED? 75¢/year. That's $9.25 per bulb WASTED. How many bulbs in your home? 🤔", hashtags: ["#LEDTips", "#MoneyHack", "#EnergyEfficiency", "#SmartSpending"], bestTime: "Wed 6 PM", videoPrompt: "Quick calculation video showing cost difference between bulb types" },
            { platform: "youtube", title: "Complete LED Retrofit Guide: Residential vs Commercial Installations", content: "Switching to LED? We break down everything: what types work best, installation costs, payback periods, commercial vs residential differences, and tax incentives you might qualify for!", hashtags: ["#LEDGuide", "#EnergyEfficiency", "#SmartHome", "#Savings"], bestTime: "Sat 2 PM", videoPrompt: "Comprehensive 10-minute guide with before/after installations" },
            { platform: "x", title: "Commercial LED Conversion = 40% Energy Reduction 📊", content: "For businesses: LED upgrades typically cut lighting energy by 40-50%. With 24/7 operation, ROI hits in 18 months. Then it's pure savings. Let's talk numbers 📞 #LED #Commercial #SmartBusiness", hashtags: ["#LED", "#Commercial", "#ROI", "#Business"], bestTime: "Thu 9 AM" }
          ]
        },
        {
          weekNumber: 2,
          posts: [
            { platform: "facebook", title: "Commercial Lighting ROI: The Numbers Don't Lie 📈", content: "Business Owners: Your lights are burning money.\n\nTypical ROI on Warehouse/Office LED Retrofit:\n• Energy Reduction: 60%\n• Maintenance Savings: 90% (No bulb changes for 10 years!)\n• Payback Period: 12-18 months\n\nAfter that? It's pure profit. Stop waiting. Start saving.", hashtags: ["#BusinessOwner", "#ROI", "#SmartInvestment", "#CommercialRealEstate"], bestTime: "Tue 11 AM", imagePrompt: "Infographic showing ROI curve for commercial LED upgrade" },
            { platform: "instagram", title: "Warehouse Lighting Upgrade: Before vs After 🏭", content: "Dim, yellow warehouse lights vs Bright, crisp LED. Productivity ⬆️ Safety ⬆️ Energy Bills ⬇️. Swipe to see the difference! 👉", hashtags: ["#Warehouse", "#IndustrialDesign", "#BusinessUpgrade", "#Efficiency"], bestTime: "Wed 9 AM", imagePrompt: "Split screen of warehouse: dim/yellow old lights vs bright/white LED lights" },
            { platform: "tiktok", title: "Why Businesses Are Switching to LED (It's Not Just Eco-Friendly)", content: "Sure, it helps the planet 🌍. But really? It saves MASSIVE cash 💰. Commercial LED retrofit explained in 30 seconds.", hashtags: ["#BusinessTips", "#MoneySaving", "#Entrepreneur", "#SmartBusiness"], bestTime: "Thu 1 PM", videoPrompt: "Fast-paced walkthrough of a commercial facility highlighting energy waste vs savings" },
            { platform: "youtube", title: "LED Lighting ROI Calculator for Business Owners", content: "How to calculate exactly when your LED upgrade will pay for itself. We walk through a real client example: initial cost, rebates, energy savings, and maintenance elimination.", hashtags: ["#BusinessFinance", "#ROI", "#CommercialLighting", "#SmallBusiness"], bestTime: "Mon 10 AM", videoPrompt: "Screen recording of ROI calculator with voiceover explanation" },
            { platform: "x", title: "Maintenance Managers: Stop Changing Ballasts! 🛑", content: "Tired of the lift rental? Tired of flickering tubes? LED retrofit means ZERO maintenance for 50,000+ hours (10+ years). Calculate the labor savings! 👷‍♂️ #FacilitiesManagement #Maintenance #LED", hashtags: ["#Facilities", "#Maintenance", "#ProTips", "#Industrial"], bestTime: "Fri 8 AM" }
          ]
        },
        {
          weekNumber: 3,
          posts: [
            { platform: "facebook", title: "Understanding Light Color: Warm vs Cool White 💡", content: "Confused by 2700K vs 5000K? Here's the cheat sheet:\n\n🔥 Warm White (2700K-3000K): Cozy, relaxing. Best for Living Rooms, Bedrooms.\n❄️ Cool White (4000K): Clean, bright. Best for Kitchens, Bathrooms.\n☀️ Daylight (5000K): Alert, sharp. Best for Garages, Offices, Commercial.\n\nDon't mix them up! We design lighting plans that feel right. 🏠", hashtags: ["#InteriorDesign", "#LightingDesign", "#HomeTips", "#Renovation"], bestTime: "Thu 2 PM", imagePrompt: "Color temperature scale graphic showing room examples for each Kelvin value" },
            { platform: "instagram", title: "Why Your Living Room Feels Like a Hospital 🏥➡️🏠", content: "Did you put 'Daylight' bulbs in your relaxing space? Rookie mistake! 😅 Keep the cool light in the kitchen, warm light in the lounge. Swipe for the guide! ➡️", hashtags: ["#InteriorDesign", "#LightingTips", "#CozyHome", "#DesignMistakes"], bestTime: "Sun 7 PM", imagePrompt: "Side-by-side photo of same room with harsh blue light vs cozy warm light" },
            { platform: "tiktok", title: "Kelvin Scale Explained: Stop Buying the Wrong Bulbs", content: "2700K? 5000K? What does it mean? I'm gonna explain light color temperature so your house doesn't look like a dentist's office. 🦷🙅‍♂️", hashtags: ["#LightingHack", "#HomeDecor", "#LearnOnTikTok", "#DIY"], bestTime: "Tue 6 PM", videoPrompt: "Creator changing light bulbs to show drastic difference in room mood" },
            { platform: "youtube", title: "Lighting Design 101: Color Temperature & CRI Explained", content: "Why do some LED lights make food look gray? It's CRI (Color Rendering Index). We explain Kelvin temperature and CRI so you can choose the perfect lighting for every room in your house.", hashtags: ["#LightingDesign", "#InteriorDesign", "#HomeImprovement", "#Education"], bestTime: "Sat 11 AM", videoPrompt: "Educational deep dive with visual examples of different CRI and Kelvin ratings" },
            { platform: "x", title: "Pro Tip: Dimmable LEDs Need Compatible Dimmers! ⚠️", content: "Flickering LEDs? Buzzing sounds? You probably have old incandescent dimmers. LEDs require specific 'CL' or 'ELV' dimmers. Upgrade the switch when you upgrade the bulb! #Electrical #Lighting #ProTip", hashtags: ["#Electrical", "#Troubleshooting", "#SmartHome", "#DIY"], bestTime: "Wed 10 AM" }
          ]
        },
        {
          weekNumber: 4,
          posts: [
            { platform: "facebook", title: "Smart Lighting: Set the Scene 🎬", content: "Imagine this: One tap on your phone for 'Movie Night'.\n\nLights dim to 20%.\nKitchen lights turn off.\nAccent lights turn blue.\n\nThis isn't the future - it's affordable smart LED technology we install TODAY. Compatible with Alexa, Google, HomeKit. ✨", hashtags: ["#SmartHome", "#Tech", "#HomeTheater", "#Convenience"], bestTime: "Fri 5 PM", imagePrompt: "Family watching movie with ambient blue LED lighting behind TV" },
            { platform: "instagram", title: "Lighting Control at Your Fingertips 📱", content: "Forgot to turn the lights off? Do it from bed. Or from work. Smart switches > Dumb switches. 🧠💡 DM for a quote!", hashtags: ["#SmartHome", "#TechUpgrade", "#ModernLiving", "#LazyHacks"], bestTime: "Mon 8 PM", imagePrompt: "Hand holding smartphone controlling room lights with app interface" },
            { platform: "tiktok", title: "Automating Your Morning with Smart Lights ☀️", content: "Wake up to a gradual sunrise simulation, not a jarring alarm. Smart LEDs can fade up slowly to wake you naturally. 🌅✨", hashtags: ["#Wellness", "#SmartHome", "#MorningRoutine", "#Tech"], bestTime: "Sun 9 AM", videoPrompt: "Morning routine vlog showing lights gradually brightening" },
            { platform: "youtube", title: "Top 5 Smart Lighting Ecosystems Compared", content: "Philips Hue vs Lutron Caseta vs WiZ vs Govee. Which system is right for your home? We compare reliability, cost, and features of the top smart lighting brands.", hashtags: ["#SmartHome", "#TechReview", "#Comparison", "#Automation"], bestTime: "Wed 6 PM", videoPrompt: "Review video with products on table and app demonstrations" },
            { platform: "x", title: "Security Hack: Vacation Mode Lighting ✈️", content: "Going away? Smart lighting 'Vacation Mode' randomly toggles lights to mimic human presence. Way better than a static timer. Burglars can't tell you're gone. #Security #SmartHome #TravelTips", hashtags: ["#HomeSecurity", "#Travel", "#TechTips", "#Safety"], bestTime: "Thu 9 AM" }
          ]
        }
      ]
    },
    Q2: {
      campaignTitle: "Spring Landscape & Outdoor Lighting",
      campaignDescription: "Transform outdoor spaces with accent lighting and smart controls for residential and commercial properties.",
      months: ["April", "May", "June"],
      weeks: [
        {
          weekNumber: 1,
          posts: [
            { platform: "facebook", title: "Landscape Lighting: Curb Appeal at NIGHT 🌙", content: "Your home looks amazing during the day... what about at night? 🏠\n\n✨ Professional landscape LED lighting adds:\n• Security (motion sensors)\n• Curb appeal (+$5-15K home value)\n• Entertaining space ready\n• Safety on walkways\n\nWe design, install & maintain. Residential & Commercial. Free consultation! 🌿", hashtags: ["#LandscapeLighting", "#CurbAppeal", "#HomeValue", "#Security"], bestTime: "Tue 10 AM", imagePrompt: "Beautifully lit home exterior at night with uplighting and pathway lighting" },
            { platform: "instagram", title: "Your Backyard is About to Look Amazing 🌟", content: "Landscape lighting = next level outdoor vibes ✨🏡 Perfect for summer entertaining. Check DM for portfolio! 🔗", hashtags: ["#LandscapeLighting", "#Outdoor", "#Spring", "#HomeGoals"], bestTime: "Wed 8 PM", imagePrompt: "Professional landscape lighting highlighting garden features" },
            { platform: "tiktok", title: "The $200 Upgrade That Changed Our Home", content: "Installing outdoor accent lighting on our deck. Budget-friendly. Game-changing. 10/10 would light again 💡✨", hashtags: ["#DIY", "#Outdoor", "#HomeImprovement", "#Lighting"], bestTime: "Thu 6 PM", videoPrompt: "Time-lapse of outdoor lighting installation with final reveal" },
            { platform: "youtube", title: "Professional Landscape Lighting Design & Installation", content: "We're installing a complete landscape lighting system for a residential property. See design planning, installation process, and how to use smart controls to manage lighting schedules.", hashtags: ["#LandscapeLighting", "#Outdoor", "#Design", "#DIY"], bestTime: "Sun 3 PM", videoPrompt: "Professional installation walkthrough with design elements explained" },
            { platform: "x", title: "Commercial Property Managers: Outdoor LED = Lower Energy Bills + Better Security", content: "Commercial landscapes need security lighting. LED cuts that cost by 50%. Smart controls = automated dusk-to-dawn operation. Better security, better margins. 📊 #Commercial #LED #PropertyManagement", hashtags: ["#Commercial", "#LED", "#PropertyManagement", "#Security"], bestTime: "Fri 9 AM" }
          ]
        },
        {
          weekNumber: 2,
          posts: [
            { platform: "facebook", title: "Dark Spots = Danger Spots 🛡️", content: "A dark home is a target. A well-lit home is a deterrent.\n\nMotion-sensor floodlights are:\n1. Inexpensive\n2. Effective\n3. Energy efficient (only on when needed)\n\nProtect your family and property. We install high-output LED security lighting. Book today! 🔒", hashtags: ["#HomeSecurity", "#Safety", "#PeaceOfMind", "#OutdoorLighting"], bestTime: "Mon 11 AM", imagePrompt: "Security camera view showing bright illumination when motion detected" },
            { platform: "instagram", title: "Criminals Hate This One Trick (Literally) 🚫", content: "The #1 thing burglars avoid? LIGHT. 💡 Flood your perimeter with motion-activated LEDs. Sleep better tonight. 😴", hashtags: ["#SecurityTip", "#HomeSafety", "#Lighting", "#Protection"], bestTime: "Thu 7 PM", imagePrompt: "Exterior of home illuminated by security lights at night" },
            { platform: "tiktok", title: "Testing Motion Sensor Lights vs Teenagers", content: "Watch how sensitive these new LED motion sensors are! No sneaking past these. (Sorry kids! 😂) 🏃‍♂️💨💡", hashtags: ["#Security", "#Funny", "#HomeHacks", "#Parenting"], bestTime: "Sat 8 PM", videoPrompt: "Funny video of someone trying to sneak past sensor and getting spotlighted" },
            { platform: "youtube", title: "Best Outdoor Security Lights 2025: Ring vs Arlo vs Standard LED", content: "Do you need a camera/light combo or just a bright floodlight? We test the top security lighting options for brightness, detection range, and ease of use.", hashtags: ["#Security", "#TechReview", "#HomeSafety", "#Comparison"], bestTime: "Wed 5 PM", videoPrompt: "Nighttime testing of different security lights showing coverage areas" },
            { platform: "x", title: "Dusk-to-Dawn Sensors: Set It and Forget It ☀️🌙", content: "Stop remembering to flip the porch switch! Photocell sensors turn lights ON at sunset and OFF at sunrise automatically. Simple. Smart. Safe. #Automation #HomeMaintenance #Lighting", hashtags: ["#SmartHome", "#Automation", "#Convenience", "#Tech"], bestTime: "Tue 8 AM" }
          ]
        },
        {
          weekNumber: 3,
          posts: [
            { platform: "facebook", title: "Pathway Lighting: Safety Meets Style 👣", content: "Trip hazards hidden in the dark? Not on our watch!\n\nPathway lighting guides guests safely to your door while highlighting your landscaping. 🌷\n\nOptions:\n• Solar (Good for sunny spots)\n• Low Voltage Wired (Best for reliability/brightness)\n\nLet's design your walkway! ✍️", hashtags: ["#LandscapeDesign", "#Safety", "#CurbAppeal", "#OutdoorLiving"], bestTime: "Wed 10 AM", imagePrompt: "Elegant stone walkway illuminated by low-voltage path lights" },
            { platform: "instagram", title: "Don't Let Guests Trip in the Dark! 🤕", content: "Nothing ruins a dinner party like a sprained ankle. 🚑 Light up those steps and walkways! It looks bougie AND keeps everyone safe. ✨", hashtags: ["#HostessTips", "#SafetyFirst", "#LandscapeArchitecture", "#Garden"], bestTime: "Fri 6 PM", imagePrompt: "Close up of illuminated garden steps with plants" },
            { platform: "tiktok", title: "Solar vs Wired Landscape Lights: The Truth", content: "Thinking about those $5 solar lights from the big box store? Wait! Watch this brightness comparison first. Wired low-voltage is worth the investment! ⚡💪", hashtags: ["#Landscaping", "#Comparison", "#HomeImprovement", "#RealTalk"], bestTime: "Mon 5 PM", videoPrompt: "Side-by-side brightness test of cheap solar light vs professional wired fixture" },
            { platform: "youtube", title: "How to Install Low Voltage Landscape Lighting (DIY Guide)", content: "Want to install pro-grade path lights yourself? It's easier than you think! We show you how to run the wire, connect the transformer, and position fixtures for the best look.", hashtags: ["#DIY", "#Landscaping", "#Tutorial", "#HomeProject"], bestTime: "Sat 9 AM", videoPrompt: "Step-by-step installation tutorial in a garden setting" },
            { platform: "x", title: "HOA Compliance: We Know the Rules 📋", content: "Need outdoor lighting but worried about the HOA? We design 'Dark Sky' compliant systems that direct light DOWN, not UP or into neighbor's windows. approved! ✅ #HOA #Landscaping #LightingDesign", hashtags: ["#HOA", "#Neighborhood", "#Design", "#Compliance"], bestTime: "Thu 11 AM" }
          ]
        },
        {
          weekNumber: 4,
          posts: [
            { platform: "facebook", title: "The Art of Uplighting: Highlighting Architecture 🏛️", content: "Transform your home into an estate.\n\nUplighting focuses on:\n• Architectural columns\n• Mature trees 🌳\n• Stone textures\n\nIt adds depth, drama, and serious value. See our portfolio of transformations! 👇", hashtags: ["#Architecture", "#Design", "#LuxuryHome", "#CurbAppeal"], bestTime: "Thu 1 PM", imagePrompt: "Stunning two-story home with columns and trees dramatically uplisted" },
            { platform: "instagram", title: "Tree Lighting: From 'Bush' to 'Sculpture' 🌳✨", content: "Lighting a tree from below creates magic. Shadows, texture, drama. Your garden deserves to show off at night too! 🌑", hashtags: ["#GardenDesign", "#Nature", "#Art", "#LandscapeLighting"], bestTime: "Sun 8 PM", imagePrompt: "Large oak tree illuminated from base showing texture of bark and leaves" },
            { platform: "tiktok", title: "Lighting Tricks: 'Grazing' vs 'Washing' Walls", content: "Want that textured stone wall to POP? You need to 'graze' it with light. Here's the difference between lighting techniques professional designers use. 🎨", hashtags: ["#DesignHacks", "#LightingDesign", "#Architecture", "#LearnOnTikTok"], bestTime: "Wed 7 PM", videoPrompt: "Demonstration of moving a light fixture closer/further from wall to change effect" },
            { platform: "youtube", title: "Designing a Landscape Lighting Plan: Where to Place Fixtures", content: "Don't just stick lights randomly in the ground! We teach you the principles of lighting design: focal points, balance, depth, and coherence. Plan like a pro.", hashtags: ["#DesignMasterclass", "#Landscaping", "#Education", "#ProTips"], bestTime: "Sat 2 PM", videoPrompt: "Designer sketching lighting plan over a photo of a house" },
            { platform: "x", title: "Commercial Signage: Is Your Business Invisible at Night? 🌑", content: "If they can't see your sign, they can't find you. LED sign lighting is cheap advertising that works 24/7. Let's brighten up your brand! 💡 #Marketing #SmallBusiness #Branding", hashtags: ["#BusinessVisibility", "#Marketing", "#Signage", "#LED"], bestTime: "Mon 9 AM" }
          ]
        }
      ]
    },
    Q3: {
      campaignTitle: "Summer Entertainment & Patio Lighting",
      campaignDescription: "RGB color-changing and smart lighting for summer entertaining and outdoor events.",
      months: ["July", "August", "September"],
      weeks: [
        {
          weekNumber: 1,
          posts: [
            { platform: "facebook", title: "Summer Entertaining = Smart Outdoor Lighting 🎉", content: "Hosting this summer? Here's what professional lighting does:\n\n🏖️ Set mood: Warm colors for cozy dinners\n🎵 Party mode: Color-changing RGB lights\n🔌 Smart control: Phone app from anywhere\n⏰ Auto-schedule: Turn on/off on your timeline\n🎭 Scene setting: Movie night? Dinner? Game day?\n\nWe install & program! Residential & Commercial. Let's make your space amazing!", hashtags: ["#OutdoorLighting", "#SmartHome", "#Entertaining", "#Summer"], bestTime: "Mon 10 AM", imagePrompt: "Elegant outdoor patio with warm ambient lighting and dining setup" },
            { platform: "instagram", title: "Vibes: Unlocked 🎨✨", content: "Smart RGB lighting for outdoor entertaining. Match your mood, match your party. Control from your phone. We're obsessed. 🔥", hashtags: ["#OutdoorLighting", "#SmartHome", "#SummerVibes", "#Entertaining"], bestTime: "Tue 8 PM", imagePrompt: "Colorful RGB-lit outdoor entertainment space with guests" },
            { platform: "tiktok", title: "Smart Patio Lighting Transformed Our Summer Entertaining", content: "Installed smart RGB lighting on our patio. Literally changes colors. Can control from phone. Summer entertaining = LEVELED UP 🎉✨", hashtags: ["#SmartHome", "#Outdoor", "#Lighting", "#GameChanger"], bestTime: "Wed 6 PM", videoPrompt: "Quick demo of color-changing lights with phone control" },
            { platform: "youtube", title: "Smart RGB Outdoor Lighting System - Full Installation & Setup", content: "We're installing a complete smart lighting system with color-changing RGB capability, smartphone controls, and automation scheduling. See how it works and learn the installation process.", hashtags: ["#SmartLighting", "#Outdoor", "#Installation", "#Technology"], bestTime: "Sat 4 PM", videoPrompt: "Complete installation with app demonstration and automation setup" },
            { platform: "x", title: "Restaurants & Bars: Programmable Outdoor Lighting = Better Ambiance + 30% Energy Savings", content: "Create mood scenes: warm/intimate for dinner service, bright/energetic for happy hour, color-changing for events. Smart scheduling cuts energy 30%. Better customer experience, better bottom line 📊 #Restaurant #Hospitality", hashtags: ["#Restaurant", "#Hospitality", "#LED", "#SmartBusiness"], bestTime: "Thu 9 AM" }
          ]
        },
        {
          weekNumber: 2,
          posts: [
            { platform: "facebook", title: "Pool Lighting: Safety & Aesthetics 🏊‍♂️", content: "Night swim? 🌙 Make it safe AND stunning.\n\nWe upgrade old pool lights to modern LED:\n• 10x longer life\n• Multi-color options\n• Low voltage safety\n• Less energy use\n\nDon't swim in the dark! Call for a quote.", hashtags: ["#PoolLife", "#SummerFun", "#Safety", "#OutdoorLiving"], bestTime: "Thu 11 AM", imagePrompt: "Glowing swimming pool at night with blue LED underwater lights" },
            { platform: "instagram", title: "Night Swim Vibes 🌊💙", content: "There's nothing like a pool glowing at night. Upgrade to color LED and choose your vibe. Blue? Green? Magenta? You decide. 🎨", hashtags: ["#PoolSide", "#NightSwim", "#SummerNights", "#Design"], bestTime: "Fri 8 PM", imagePrompt: "Artistic shot of pool water illuminated in vibrant colors" },
            { platform: "tiktok", title: "Old Halogen Pool Light vs New LED 💡", content: "Watch us replace this old, yellow, energy-hogging pool light with a crisp, color-changing LED. The difference is WILD. 🤯", hashtags: ["#PoolUpgrade", "#BeforeAndAfter", "#Satisfying", "#SummerPrep"], bestTime: "Tue 5 PM", videoPrompt: "Removal of old bulb and installation of new LED with color test" },
            { platform: "youtube", title: "How to Upgrade Your Pool Lights to LED (Safe & Easy)", content: "Can you retro-fit LED lights into existing pool niches? YES! We explain the voltage requirements, gasket sealing, and controller options for a modern pool upgrade.", hashtags: ["#PoolMaintenance", "#Upgrade", "#DIY", "#Summer"], bestTime: "Sat 10 AM", videoPrompt: "Technician replacing pool light fixture on pool deck" },
            { platform: "x", title: "Fountains & Water Features: Make Them Glow ⛲", content: "Water features disappear at night without light. Submersible LED spots make moving water sparkle. Add drama to your garden pond or fountain instantly! #Landscaping #WaterFeature #GardenDesign", hashtags: ["#Garden", "#WaterFeature", "#Design", "#Outdoor"], bestTime: "Wed 9 AM" }
          ]
        },
        {
          weekNumber: 3,
          posts: [
            { platform: "facebook", title: "Bistro Lights: The Ultimate Party Starter 🍷", content: "Want that 'outdoor cafe' feel in your backyard? String lights (Bistro lights) are the answer.\n\nDon't buy the cheap ones that break in a month! We install professional-grade, permanent string lighting on tension wires.\n\n✓ Wind resistant\n✓ UV resistant\n✓ Perfectly draped\n✓ Lasts for years\n\nGet the look! ✨", hashtags: ["#BistroLights", "#OutdoorDining", "#PatioDecor", "#SummerParty"], bestTime: "Fri 2 PM", imagePrompt: "Backyard dinner party under warm string lights hanging from poles" },
            { platform: "instagram", title: "Every Backyard Needs String Lights. Period. ✨", content: "Instant ambiance. It just feels magical. 🪄 We do professional installs so no drooping wires! DM for booking. 📅", hashtags: ["#StringLights", "#BackyardInspo", "#CozyVibes", "#SummerNights"], bestTime: "Sat 7 PM", imagePrompt: "Cozy fire pit area illuminated by overhead string lights" },
            { platform: "tiktok", title: "DIY String Lights vs Pro Install (Expectation vs Reality)", content: "Expectation: Pinterest perfect. Reality: Tangled mess, sagging wires, broken bulbs. 😫 Let us handle the height and tension! 🪜✅", hashtags: ["#ExpectationVsReality", "#Lighting", "#Outdoors", "#Funny"], bestTime: "Mon 6 PM", videoPrompt: "Comedic comparison of sagging DIY lights vs tight professional install" },
            { platform: "youtube", title: "How to Hang Outdoor String Lights Like a Pro", content: "The secret is TENSION WIRE (Guide Wire). We show you how to anchor, tension, and hang commercial grade string lights that withstand storms and look perfect for years.", hashtags: ["#Tutorial", "#DIY", "#OutdoorLiving", "#ProTips"], bestTime: "Wed 4 PM", videoPrompt: "Instructional video on installing guide wires and hanging lights" },
            { platform: "x", title: "Event Venues: Lighting is Your Best Sales Tool 💍", content: "Brides want 'twinkle'. Corporate events want 'branding'. Controllable RGB wash lighting and permanent string lights increase your venue booking rate. Invest in atmosphere! #EventProfs #WeddingVenue #Lighting", hashtags: ["#Events", "#Wedding", "#BusinessGrowth", "#Atmosphere"], bestTime: "Tue 10 AM" }
          ]
        },
        {
          weekNumber: 4,
          posts: [
            { platform: "facebook", title: "Mid-Summer Maintenance: Keep It Shining ✨", content: "Summer bugs + Dirt = Dim lights.\n\nQuick maintenance tip for outdoor lights:\n1. Wipe lenses with damp cloth\n2. Trim back overgrown plants blocking light\n3. Check for exposed wires from gardening\n4. Re-aim fixtures if bumped\n\nNeed a service call? We do maintenance packages! 🛠️", hashtags: ["#Maintenance", "#OutdoorLighting", "#SummerTips", "#HomeCare"], bestTime: "Tue 9 AM", imagePrompt: "Hands cleaning an outdoor light fixture lens with cloth" },
            { platform: "instagram", title: "Why Are My Lights So Dim? 🕷️🌿", content: "Spiders and plants love your lights too! 😅 A quick clean-up makes them bright again. Swipe for the maintenance checklist! ✅", hashtags: ["#Cleaning", "#HomeMaintenance", "#Gardening", "#Lighting"], bestTime: "Thu 6 PM", imagePrompt: "Before/after cleaning dirty outdoor light fixture" },
            { platform: "tiktok", title: "Trimming Plants Around Your Lights ✂️", content: "Your bushes grew 3 feet and now your $5k lighting system is invisible. Time to prune! Let there be light! 🌿💡", hashtags: ["#Landscaping", "#Gardening", "#Satisfying", "#Maintenance"], bestTime: "Sat 10 AM", videoPrompt: "Time-lapse of trimming overgrown bushes to reveal lighting fixtures" },
            { platform: "youtube", title: "Troubleshooting Outdoor Lighting: Common Issues", content: "One light out? Whole section out? Blinking? We walk through common low-voltage lighting problems and how to troubleshoot connections, bulbs, and transformers.", hashtags: ["#Troubleshooting", "#Repair", "#DIY", "#Help"], bestTime: "Sun 1 PM", videoPrompt: "Technician using multimeter to test connections and voltage" },
            { platform: "x", title: "Salt Air & Corrosion: Coastal Lighting Tips 🌊", content: "Live near the coast? Brass fixtures are your friend. Aluminum will corrode. If your lights are crumbling, upgrade to solid brass or composite. Buy it once, buy it right! #CoastalLiving #Durability #HomeTips", hashtags: ["#Coastal", "#Materials", "#Quality", "#Construction"], bestTime: "Fri 11 AM" }
          ]
        }
      ]
    },
    Q4: {
      campaignTitle: "Holiday Lighting & Interior Upgrades",
      campaignDescription: "Professional holiday displays and smart interior lighting for year-round comfort.",
      months: ["October", "November", "December"],
      weeks: [
        {
          weekNumber: 1,
          posts: [
            { platform: "facebook", title: "Professional Holiday Lighting Installation 🎄✨", content: "🎅 This holiday season, let PROFESSIONALS handle the lights!\n\nWhy hire us:\n✓ Safe installation (no ladder injuries!)\n✓ Professional design for maximum impact\n✓ Durable LED lights = 50K+ hour lifespan\n✓ Smart timers: turn on/off automatically\n✓ Weather-resistant & code compliant\n✓ Storage & maintenance included\n\nResidential & Commercial displays. Book now! Spots filling up! 🎁", hashtags: ["#HolidayLighting", "#Seasonal", "#SafeInstallation", "#Professional"], bestTime: "Tue 11 AM", imagePrompt: "Beautifully lit home exterior with professional holiday light display" },
            { platform: "instagram", title: "Your House is About to Be the Neighborhood MVP 🏠✨", content: "Holiday lighting goals right here 🎄 Professional installation = zero stress. All the curb appeal. DM to book! 📍", hashtags: ["#HolidayLighting", "#HomeDecor", "#Seasonal", "#FestiveSeason"], bestTime: "Wed 8 PM", imagePrompt: "Stunning holiday light display with festive decorations" },
            { platform: "tiktok", title: "We Installed Our Neighbors' Holiday Lights & They Look INSANE", content: "Professional holiday lighting setup. No ladder falls. No tangled cords. Just beautiful. This is the way. 🎄✨", hashtags: ["#HolidayLighting", "#HomeDecor", "#Professional", "#Seasonal"], bestTime: "Thu 5 PM", videoPrompt: "Time-lapse of holiday light installation with final reveal at dusk" },
            { platform: "youtube", title: "Professional Holiday Light Installation: Design to Completion", content: "We design and install a complete professional holiday light display. See how we plan the layout, safety considerations, installation process, and smart timer setup for automatic on/off.", hashtags: ["#HolidayLighting", "#Installation", "#Professional", "#Seasonal"], bestTime: "Sat 4 PM", videoPrompt: "Professional installation walkthrough with design planning and final result" },
            { platform: "x", title: "Corporate Holiday Displays: Professional LED Installation for Retail & Office Buildings", content: "Retail spaces need impressive holiday lighting. Our commercial installations: safe, energy-efficient, programmable, and stunning. Let customers know you're celebrating! 🎄 #Retail #Corporate #Holiday", hashtags: ["#Retail", "#Corporate", "#HolidayLighting", "#Business"], bestTime: "Fri 10 AM" }
          ]
        },
        {
          weekNumber: 2,
          posts: [
            { platform: "facebook", title: "Don't Be 'That' House (The Dark One) 🏠", content: "The holidays are coming fast! 🏃‍♂️ Our installation schedule is 80% FULL.\n\nDon't wait until December 1st.\n\nSecure your spot now for:\n• Roofline lights\n• Tree wrapping\n• Wreaths & Garland\n• Landscape highlights\n\nCall/Text to reserve! 📅", hashtags: ["#HolidayPrep", "#BookNow", "#ChristmasLights", "#LocalService"], bestTime: "Mon 9 AM", imagePrompt: "Calendar with December dates crossed out showing urgency" },
            { platform: "instagram", title: "Holiday Schedule Filling Up! ⏳", content: "Want lights up before Thanksgiving? You need to book TODAY. 🦃 Swipe to see last year's favorite projects! ➡️", hashtags: ["#HolidaysAreComing", "#BookNow", "#SmallBusiness", "#Decor"], bestTime: "Wed 7 PM", imagePrompt: "Carousel of best holiday lighting projects from previous year" },
            { platform: "tiktok", title: "Clark Griswold vs Professional Install 💡", content: "You COULD spend 3 weekends freezing on a ladder... OR you could drink cocoa while we do it in 3 hours. Choice is yours! ☕😉", hashtags: ["#ChristmasVacation", "#Funny", "#ProVsDIY", "#HolidayHacks"], bestTime: "Fri 6 PM", videoPrompt: "Funny skit comparing stressed dad on ladder vs relaxed dad watching pros work" },
            { platform: "youtube", title: "Safe Holiday Lighting: Don't Overload Your Circuits!", content: "How many lights can you plug into one outlet? We explain amperage, watts, and how to balance your holiday load so you don't trip breakers (or start fires). Safety first! 🚒", hashtags: ["#Safety", "#Electrical", "#HolidayTips", "#Education"], bestTime: "Sat 11 AM", videoPrompt: "Technician explaining electrical panel and safe load calculations" },
            { platform: "x", title: "Commercial LED Tip: Timers Save Money ⏰", content: "Don't leave holiday lights on 24/7! Set timers to off at 2 AM. Save 30% on energy. Extends bulb life. We install smart astronomical timers that adjust with sunset automatically. #Efficiency #Business #Smart", hashtags: ["#EnergyTips", "#Commercial", "#Holiday", "#SmartTech"], bestTime: "Thu 10 AM" }
          ]
        },
        {
          weekNumber: 3,
          posts: [
            { platform: "facebook", title: "Permanent Holiday Lighting: Never Hang Lights Again! ♾️", content: "Imagine: Holiday lights that stay up all year but are INVISIBLE during the day.\n\n• App controlled colors (Halloween 🎃, July 4th 🇺🇸, Christmas 🎄)\n• Installed in track under soffit\n• 50,000 hour life\n• One-time investment\n\nAsk about our Permanent RGB Systems! ✨", hashtags: ["#PermanentLighting", "#TechUpgrade", "#SmartHome", "#Innovation"], bestTime: "Wed 12 PM", imagePrompt: "House exterior showing different color schemes for different holidays" },
            { platform: "instagram", title: "Halloween? Christmas? Game Day? One System. 🎨", content: "Why hang lights 3 times a year? Permanent track lighting does it ALL. Change colors instantly. Your house is ready for every party. 🎉", hashtags: ["#SmartLighting", "#HolidayDecor", "#Tech", "#HomeGoals"], bestTime: "Fri 8 PM", imagePrompt: "Video clip cycling through holiday colors on house exterior" },
            { platform: "tiktok", title: "Invisible Holiday Lights? Yes, It's Real. 👻", content: "Look at the roofline... see anything? NOPE. Now watch this... *clicks button* BOOM. Lights. Permanent installation. Mind blown. 🤯", hashtags: ["#TechTok", "#HomeImprovement", "#Lighting", "#Wow"], bestTime: "Sat 9 AM", videoPrompt: "Close up of track system invisible by day, turning on at night" },
            { platform: "youtube", title: "Permanent Holiday Lighting System Tour & Review", content: "Is permanent track lighting worth the cost? We tour a home with a system installed 2 years ago. See how it held up, how the app works, and if the homeowners regret it (Spoiler: They love it).", hashtags: ["#Review", "#PermanentLights", "#HomeTour", "#Investment"], bestTime: "Sun 2 PM", videoPrompt: "Homeowner interview and system demonstration" },
            { platform: "x", title: "Real Estate Value: Permanent Lighting Adds Appeal 🏠", content: "Permanent exterior lighting isn't just a toy - it's a home feature. Adds security lighting + architectural accent + holiday capability. Increases curb appeal and resale value. Smart investment. #RealEstate #HomeValue", hashtags: ["#RealEstate", "#Investment", "#HomeFeatures", "#SmartHome"], bestTime: "Tue 9 AM" }
          ]
        },
        {
          weekNumber: 4,
          posts: [
            { platform: "facebook", title: "Hosting the Holidays? Set the Mood Inside 🕯️", content: "Guests are coming! Is your home lighting welcoming or harsh?\n\nQuick Interior Upgrades:\n• Under-cabinet kitchen lighting (for food prep & ambiance)\n• Art lighting (highlight family photos)\n• Dimmer switches (instant mood control)\n\nSmall changes = Big impact. 🦃🎄", hashtags: ["#InteriorDesign", "#Hosting", "#HolidayPrep", "#Kitchen"], bestTime: "Mon 11 AM", imagePrompt: "Warm, cozy kitchen with under-cabinet lighting and holiday food layout" },
            { platform: "instagram", title: "Kitchen Goals: Under Cabinet Lighting ✨", content: "The #1 upgrade for your kitchen? LED tape light under the cabinets. Functional for chopping, beautiful for hosting. DM to install before the big dinner! 🍽️", hashtags: ["#KitchenDesign", "#Lighting", "#Renovation", "#ChefLife"], bestTime: "Thu 7 PM", imagePrompt: "Modern kitchen showing countertop illumination from under cabinets" },
            { platform: "tiktok", title: "Lighting Your Holiday Dinner: Do's and Don'ts 🍽️", content: "Don't: Overhead glare 😵. Do: Dimmers, candles, and accent light 😌. Make your guests look good (and the food too!). Lighting tips for hosts! 🥂", hashtags: ["#HostingTips", "#Holidays", "#Design", "#Atmosphere"], bestTime: "Wed 5 PM", videoPrompt: "Comedic 'bad lighting' dinner vs 'good lighting' dinner scene" },
            { platform: "youtube", title: "DIY LED Strip Lighting for Shelves and Cabinets", content: "Want to add that cool glow to your bookshelves or kitchen cabinets? We show you how to cut, connect, and stick LED tape light for a professional look without the wires showing.", hashtags: ["#DIY", "#InteriorDesign", "#Tutorial", "#LED"], bestTime: "Sat 10 AM", videoPrompt: "Close-up tutorial on cutting and connecting LED strip lights" },
            { platform: "x", title: "Last Minute Gift Idea: Smart Bulbs 🎁", content: "Need a gift? A 4-pack of smart color bulbs is perfect. Fun, useful, energy saving. Great for teenagers' rooms or dad's man cave. 💡 #GiftGuide #Tech #Holidays", hashtags: ["#Gifts", "#Tech", "#SmartHome", "#Ideas"], bestTime: "Fri 12 PM" }
          ]
        }
      ]
    }
  }
};

export function getContent(trade: Trade, quarter: Quarter): ContentData {
  return contentDatabase[trade][quarter];
}
