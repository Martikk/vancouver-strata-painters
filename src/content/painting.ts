export const paintingPages = [
  {
    slug: "residential-painting",
    name: "Residential painting",
    description: "Interior painting for houses, townhomes and condos in Metro Vancouver. Plan a single room, a home repaint or a rental suite turnover.",
    intro: "Repaint one bedroom, bring the same finish through an open-plan home or get a rental suite ready for the next tenant.",
    image: "left 12%",
    sections: [
      ["Rooms and finishes", "Start with the rooms you want painted. A living room with high ceilings and a hall with several doors may have similar floor areas but need different work. Mark which ceilings, baseboards and doors should be included."],
      ["Condos and apartments", "Share any elevator booking windows, access rules and approved work hours. If you’re moving in, include your possession date and the day furniture arrives."],
      ["Rental suite turnovers", "Give us the move-out and move-in dates, plus any nail holes, stains or damaged trim you’ve noticed. We can review the prep work and drying time before confirming the schedule."],
    ],
    question: "How can I compare colours before choosing?",
    answer: "Use a photo of your room in the calculator to preview a colour. Then check a physical sample on two walls in daylight and with your evening lights on.",
  },
  {
    slug: "commercial-painting",
    name: "Commercial painting",
    description: "Plan an office, shop or reception area repaint in Metro Vancouver. Request an interior painting quote around staff access and opening hours.",
    intro: "Tell us which part of your business needs painting and when staff and customers need access. We’ll review the work area and timing with you.",
    image: "right 15%",
    sections: [
      ["Offices and meeting rooms", "List the rooms, partitions, doors and frames in scope. Note any fixed desks or equipment that limit access and which rooms need to stay available for meetings."],
      ["Shops and reception areas", "Flag high-contact surfaces around counters, entrances and displays. Include any brand colour specifications, existing finish codes and dates for display changes."],
      ["Planning around opening hours", "Send your opening hours, delivery windows and landlord requirements. If the space must stay open, identify areas that could be closed in sequence so we can discuss phasing."],
    ],
    question: "Does the calculator include after-hours work?",
    answer: "The range assumes standard access. For work outside business hours, high walls or specialist finishes, request a quote that accounts for those conditions.",
  },
  {
    slug: "strata-painting",
    name: "Strata painting",
    description: "Interior painting for Metro Vancouver strata councils and property managers. Get a scoped quote for a hallway, lobby or individual suite.",
    intro: "Bring a defined painting project to your next council meeting. We quote individual common areas and suites. We don’t repaint entire buildings.",
    image: "right 88%",
    sections: [
      ["Hallways and lobbies", "Name the floor and the start and end points of the work. Identify door frames, baseboards and common doors separately so council can compare the same surfaces across quotes."],
      ["Colours and building access", "Share the strata’s paint schedule, including colour codes and sheen. Tell us which entrances must stay available and how much notice residents need."],
      ["Preparing for a council vote", "Include your meeting date, the person who can approve the scope and any documentation requirements. Use the printable summary to record outstanding questions before the vote."],
    ],
    question: "Can we request a quote for just one suite?",
    answer: "Yes. For a suite turnover, include the handover dates and any repair needs. For a shared area, specify the floor and boundaries of the work instead.",
  },
] as const;


export const localPages = [{
  slug: "metro-vancouver",
  name: "Interior painting across Metro Vancouver",
  city: "Metro Vancouver",
  description: "Check availability for interior painting in Metro Vancouver. Plan access, move dates and building approvals for a home, shop, suite or strata common area.",
  intro: "Start with the municipality, neighbourhood and rooms you want painted. We’ll confirm availability at your address before you book a walkthrough.",
  image: "left 88%",
  sections: [
    ["Moving into a condo", "If the building requires elevator reservations, include your available time slots, the key handover date and the first furniture delivery. Note where equipment can be unloaded and whether the concierge needs advance notice."],
    ["Planning a rental turnover", "Share the dates the outgoing tenant leaves and the next tenant arrives. Identify any repairs or colour changes and whether the suite will be empty for the full painting window."],
    ["Keeping a business open", "Mark the entrance customers use, the route staff need and any areas that can close for a few hours. Include your building’s permitted work times and any delivery restrictions."],
    ["Getting a strata decision", "For a shared hallway or lobby, include the floor, boundaries and the next council meeting date. Send colour codes if council has a finish schedule. We handle individual spaces, not full-building repaints."],
  ],
  question: "Can I check the budget before a walkthrough?",
  answer: "Yes. Enter the floor area of the rooms in the calculator and choose the surfaces. For a hallway with many doors or a high lobby ceiling, request a separate assessment.",
}];

export const guides = [
  {
    slug:"vancouver-interior-painting-cost", name:"What does interior painting cost in Vancouver?",
    description:"Compare a bedroom, an 800 sq ft condo and a separate trim allowance using Vancouver painting rates in Canadian dollars.",
    intro:"Two quotes for the same condo can differ by the price of a ceiling. Start with the floor area of the rooms being painted, then price each additional surface separately.",
    image:"center", sections:[
      ["A 12 × 10 ft bedroom","Multiply 12 by 10 for 120 sq ft of floor area. At the published benchmark of $2–$3 per square foot for walls, the arithmetic gives $240–$360 before tax. A minimum visit charge can make a single room more expensive. Ask for the minimum before budgeting."],
      ["An 800 sq ft condo","Walls alone come to $1,600–$2,400. Adding 800 sq ft of flat ceilings at $1–$2 adds $800–$1,600. That puts walls and ceilings together at $2,400–$4,000 before tax, excluding doors and trim. Leave out any rooms that will stay as they are."],
      ["Measure trim separately","For 90 linear feet of baseboard, allow another $90–$180 at $1–$2 per foot. Measure along each run and skip door openings. Ask whether window casings and frames are separate items."],
      ["Comparing bids","Ask each painter to list patching, primer, product, coat count, parking and furniture handling. A tall stairwell or a corridor lined with doors needs a walkthrough because floor area alone misses much of the labour."]
    ], question:"Are these Harbourline prices?",answer:"These examples use another local painter’s public rates as a planning reference. Request a written quote for your actual scope.",
    source:"https://ebpainting.ca/painting-pricing-vancouver/",reference:"Even Better Painting pricing guide"
  },
  {
    slug:"vancouver-condo-painting-preparation",name:"Preparing a Vancouver condo for painting",
    description:"Plan a rental turnover or move-in around elevator bookings, repairs, finish approvals and key handover in Metro Vancouver.",
    intro:"Work backwards from the first furniture delivery. A move-in can use the same elevator, parking bay and hallway the painter needs to pack out.",
    image:"center", sections:[
      ["Before booking the elevator","Ask the building manager which hours apply to trades and whether loading requires a separate booking. Confirm the route from the bay to the suite and who can provide a fob. Reserve time for equipment leaving as well as arriving."],
      ["When the outgoing tenant leaves","Photograph each wall in daylight and mark holes, adhesive residue and damaged trim. Agree which fixtures stay and which repairs belong in the painting scope. Report damp patches to management before scheduling a finish coat."],
      ["For an occupied apartment","Choose one room to keep available. Pack valuables and clear small items from window ledges. Agree in writing who moves the bed, protects the floor and returns heavy furniture. Keep a clear route to the exit."],
      ["At handover","Review corners and repaired patches under the lights you normally use. Record the manufacturer, colour code, product and sheen for each surface. Check product instructions for when furniture can touch the wall and when cleaning can begin."]
    ],question:"What should I send with my request?",answer:"Include the neighbourhood, room list, vacancy dates, permitted hours and the first delivery time. Highlight any fixed elevator window.",
    source:"/strata-painting",reference:"Planning individual strata spaces"
  },
  {
    slug:"choosing-interior-paint-vancouver",name:"Choosing paint for Metro Vancouver interiors",
    description:"Compare matte, satin and semi-gloss finishes for walls, ceilings and trim under daylight and evening lighting.",
    intro:"A colour chip shows the hue. A larger sample in the room also shows how window light, flooring and nearby cabinets change what you see.",
    image:"center",sections:[
      ["Test both sides of the room","Paint a movable sample board with the proposed product. Place it by the window, then beside a shaded doorway. Check it on an overcast morning and again under the lamps you use at night. Keep the board upright for a wall colour."],
      ["Ceilings and long walls","Try flat paint on a ceiling where side light reveals patches. On a long living room wall, compare matte and eggshell across a repaired area. Check reflected glare from the sofa as well as from the doorway."],
      ["Busy hallways and doors","For a shared corridor, compare the product’s cleaning instructions and touch-up guidance. Test satin on trim and semi-gloss on a door before committing to the whole run. Extra reflection can make dents easier to see."],
      ["Bathrooms and kitchens","Look for a product specifically rated for the room conditions. Ask the painter to identify the existing coating and specify a compatible primer where required. Save the product label with your approved sample."]
    ],question:"Can I approve a colour from Paint Studio?",answer:"Use the render to narrow your choices. Approve a physical sample under the actual room lighting before ordering paint.",
    source:"https://www.benjaminmoore.com/en-ca/interior-exterior-paints-stains/how-to-advice/painting-101/choosing-paint-finish",reference:"Benjamin Moore guide to paint finishes"
  }
];

const areas = [
  ["vancouver","Vancouver","Downtown suite access","For a West End move, confirm the loading entrance, maximum vehicle height and elevator times. A street address alone may lead to the lobby instead of the loading bay.","Kitsilano rental handover","List which rooms retain their colour. If the living room and hallway share a continuous wall, mark a corner where the new colour can end."],
  ["burnaby","Burnaby","Metrotown condo ceilings","Mark ceiling drops and bulkheads on the floor plan. Specify whether their vertical faces match the walls or ceiling so estimates include the same surfaces.","Brentwood retail refresh","Separate the storefront from the stockroom. List fixed shelving and identify which panels can be cleared before the work window."],
  ["richmond","Richmond","Steveston townhouse stairs","Photograph the stairwell from both landings. Include the highest point and any handrail or stringer you want finished separately.","City Centre offices","Mark glass partitions and built-in cabinetry on a room plan. Ask for a separate allowance for filling old signage holes behind reception."],
  ["north-shore","North Vancouver and West Vancouver","City and District of North Vancouver","Specify the municipality and floor level. For a Lower Lonsdale lobby, mark a route to the lifts and the exact wall where the common-area scope ends.","West Vancouver daylight","For a living room with broad glazing, inspect a sample from both ends of the room. Ask to review patched areas in side light before the final coat."],
  ["tri-cities","Coquitlam, Port Coquitlam and Port Moody","Coquitlam and Port Moody suites","For an open kitchen and living area, sketch where cabinet runs end. Decide whether the ceiling continues through the entry before using floor area as a guide.","Port Coquitlam, Anmore and Belcarra","For a house with an occupied secondary suite, agree on separate entry times. Identify any connecting stairwell and assign it to one scope to avoid counting it twice."],
  ["new-westminster","New Westminster","Uptown apartment trim","Count door faces separately from frames. Note which side of the entry door belongs in the suite scope and verify building requirements for the corridor side.","Quayside common rooms","For an amenity room, check the booking calendar and allow for reopening after painting. Include the kitchen nook and storage doors explicitly if needed."],
  ["surrey-delta","Surrey, Delta and White Rock","Surrey and White Rock homes","For a phased repaint, group bedrooms by the nights they can be vacant. Price shared corridors once and identify where work can pause between phases.","Delta and Tsawwassen First Nation","Include the correct jurisdiction and site contact. For commercial units, separate tenant walls from shared entries and request approval for any change to the latter."],
  ["langley","Langley City and Township","City of Langley storefronts","Measure the paintable sections between display windows. Specify whether the backs of display units stay in place and which walls must be complete before restocking.","Township of Langley homes","List vaulted rooms separately from standard bedrooms. Provide a ceiling height and photographs of beams so access and woodwork can be assessed independently."],
  ["maple-ridge-pitt-meadows","Maple Ridge and Pitt Meadows","Maple Ridge basement suites","Show any exposed pipes, soffits and access panels. Specify whether utility areas are excluded and how far the new finish extends up the entry stairs.","Pitt Meadows workspaces","Mark furniture that cannot move on the plan. Divide shared desks into groups and confirm when each group can be cleared and returned."]
];
for(const [slug,city,first,a,second,b] of areas){
  localPages.push({slug:slug+"-interior-painting",city,name:"Interior painting in "+city,
    description:first+". "+a,intro:a,image:"center",sections:[[second,b],["Scope checklist for "+city, "Send the room dimensions, surfaces, existing finish and access window. We’ll check availability at the address before arranging a visit."]],
    question:"How should I budget for "+first.toLowerCase()+"?",answer:"Use Paint Studio for standard rooms. Describe unusual access, repairs and custom finishes separately for a written estimate."});
}
localPages[0].sections.push(["Bowen Island and Electoral Area A","Include your location and any ferry, campus or restricted access arrangements. Confirm travel feasibility and costs before scheduling."]);
