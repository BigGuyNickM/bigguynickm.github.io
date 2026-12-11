---
layout: post
title: "Spatial Crafting Algorithm"
date: 2026-11-26
category: coding
featured: false
thumbnail: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795749038/Spatial_Crafting_Algorithm_Ground_ohelxq.webm"
description: "A breakdown of how my spatial crafting algorithm works, from the recipe data, to searching for matching items, to flattening them from 3D into 2D to compare against the recipe."

details:
  Languages Used: "GDScript"
  Programs Used: "Godot 4.6"

toc:
  - label: "Why Spatial Crafting"
    id: "idea"
  - label: "Recipes & Items"
    id: "data"
  - label: "Matching Slots"
    id: "slot-matching"
    sub: true
  - label: "Baking Recipes"
    id: "baking-recipes"
    sub: true
  - label: "The Recipe Lookup"
    id: "recipe-lookup"
    sub: true
  - label: "Starting a Craft"
    id: "trigger"
  - label: "Settling"
    id: "settling"
    sub: true
  - label: "Candidate Recipes"
    id: "candidates"
    sub: true
  - label: "Searching for Matches"
    id: "search"
  - label: "The Pool"
    id: "pool"
    sub: true
  - label: "Backtracking"
    id: "backtracking"
    sub: true
  - label: "Pruning"
    id: "pruning"
    sub: true
  - label: "The Spatial Fit"
    id: "fit"
  - label: "Flattening"
    id: "flattening"
    sub: true
  - label: "Solving"
    id: "solving"
    sub: true
  - label: "Checking the Error"
    id: "error"
    sub: true
  - label: "The Cost"
    id: "performance"

sections:
  - title: "The"
    accent: "Idea"
    label: "Motivation"
    id: "idea"
    blocks:
      - type: text
        id: "why"
        title: "Why Spatial Crafting"
        paragraphs:
          - "I wanted to make a unique physics-based crafting system that's completely free form, with no UI and no strict limits like a crafting table, so the items are just physical objects in the world and you craft by laying them out in the shape of a recipe."
          - "That meant a recipe had to be stored as a shape, and the algorithm had to take items lying around in 3D, at any orientation, and decide whether some of them match it. The original idea is pretty much what I ended up with, I didn't have to rework it along the way."

  - title: "Recipes &"
    accent: "Items"
    label: "The Data"
    id: "data"
    blocks:
      - type: text
        id: "items"
        title: "Items"
        paragraphs:
          - "Every craftable object is an `Item`, which is a `RigidBody3D` with a material and a type. Both are resources, `MaterialType` and `ItemType`, so an item can be something like iron (the material) and sword (the type). I went with resources so I can build them up later, the idea being that a material holds its properties, like flammable, density, and buoyancy, while the type just says what kind of item it is. The crafting algorithm uses both together."

      - type: code
        id: "slot-matching"
        lang: "gdscript"
        code: |
          func matches(item: Item) -> bool:
              if material_type and item.material_type != material_type: return false
              if item_type and item.item_type != item_type: return false
              return true
        description: "A slot only checks the properties it has set, so it can ask for a material, a type, or both."

      - type: text
        id: "recipes"
        title: "Recipes"
        paragraphs:
          - "A `Recipe` stores its layout as a dictionary of 2D positions to `ItemSlot`s. When a recipe is set up, it splits that into an array of offsets and an array of slots, and works out its `bounds_radius`, which is the largest distance between any two slots, widened a bit by the tolerance. Each recipe has its own `tolerance`, which defaults to 0.25, and the search uses the bounds radius to know how far out to look for items."

      - type: text
        id: "baking-recipes"
        title: "Baking Recipes"
        paragraphs:
          - "I don't write the layouts by hand. `RecipeBaker` is a `@tool` node where I lay the items out in 3D as its children, and when I hit Bake it loops through them and saves a recipe. For each item it takes the position relative to the baker and keeps the x and z as the 2D offset, then builds a slot from the item's material and type. It skips items with no material or type, or a position that's already taken, and warns me about both, and the result scene has to have an `Item` as its root or the baker rejects it. The recipe is saved into the recipes folder, where the game loads it at startup."

      - type: video
        id: "baking-video"
        title: "Baking in Action"
        src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795749036/Spatial_Crafting_Algorithm_Baker_ir6ua2.webm"
        description: "Laying the items out in 3D, then hitting Bake to save the layout as a recipe."

      - type: text
        id: "recipe-lookup"
        title: "The Recipe Lookup"
        paragraphs:
          - "At startup, a manager called `CraftManager` loads every recipe file the first time an item registers with it (items register themselves when they're ready), and stores them all in one big dictionary. The key is an item type or a material, and the value is a list of every recipe that has a slot for it, so a recipe with a slot for an ingot gets listed under the ingot type. When a slot has no item type it's filed under its material instead, and a recipe with several slots is listed under each of them, only once per key."
          - "I did this so I never have to search through every recipe to find a match while the game is running. All of that work is done once up front, and later on, getting the recipes an item could be part of is just a lookup, which is much cheaper."

  - title: "Starting a"
    accent: "Craft"
    label: "The Trigger"
    id: "trigger"
    blocks:
      - type: image
        id: "flow"
        title: "Flow"
        src: "https://res.cloudinary.com/dbmhdbjxa/image/upload/v1795753868/Spatial_Crafting_Algorithm_Diagram_quibtc.webp"
        alt: "Diagram of the crafting flow from an item settling to a craft starting"
        description: "The flow from an item settling to a craft starting, with the places an attempt can fail along the way."

      - type: text
        id: "settling"
        title: "Settling"
        paragraphs:
          - "Crafting only starts when an item comes to rest. Each `Item` has a state (active, settled, held, or disabled), and when its physics body falls asleep it becomes settled and, if it's craftable, emits a signal called `craft_requested`. If it wakes back up it goes back to active. `CraftManager` listens to that signal for every item registered with it, and handles it deferred, so it runs at the end of the frame instead of in the middle of the physics step."
          - "The item that just settled becomes the anchor, and every craft attempt has to include it."

      - type: text
        id: "candidates"
        title: "Candidate Recipes"
        paragraphs:
          - "The next step is figuring out which recipes the anchor could be part of, and this is where the lookup from startup pays off. It's just two dictionary lookups, one with the anchor's type and one with its material, with the two lists combined without any duplicates, so only recipes that actually have a slot the anchor can fill ever get looked at."
          - "That list is then sorted by slot count, largest first, so a big recipe doesn't get stolen by a smaller one that uses some of the same items."

  - title: "Searching for"
    accent: "Matches"
    label: "The Search"
    id: "search"
    blocks:
      - type: text
        id: "pool"
        title: "The Pool"
        paragraphs:
          - "Before searching, it works out how far to look, which is the largest bounds radius out of the candidate recipes times the max scale of 1.5, plus the tolerance, since the items could be spread out up to that scale. It then takes every craftable, settled item inside that distance of the anchor, except the anchor, and sorts them closest first. It compares squared distances so there are no square roots, and that list is the pool for the rest of the search. If the pool has fewer items than the recipe needs minus one (the anchor is already counted), the recipe is skipped right away."

      - type: text
        id: "backtracking"
        title: "Backtracking"
        paragraphs:
          - "To match a recipe, it takes the anchor and tries it in every slot it matches, since something like an ingot could fit more than one slot. For each of those it fills in the rest of the slots one at a time, looping through the pool for an item that matches the slot and isn't already used, assigning it, and moving on to the next slot. If the later slots can't be filled, it unassigns that item and tries the next one in the pool, which is the backtracking part. Once every slot has an item it runs the spatial fit, and the first one that fits wins and becomes a craft, otherwise it moves on to the next candidate recipe."

      - type: text
        id: "pruning"
        title: "Pruning"
        paragraphs:
          - "Checking every combination of items would get slow, so before an item is assigned to a slot, it gets checked to see if it could possibly work. This is done by tracking a range of allowed scales (`scale_span`), which starts out as 0.1 to 1.5, the smallest and biggest the recipe is allowed to be scaled. For every item that's already assigned, it compares the distance between the two slots in the recipe (`expected_distance`) against the actual distance between the two items in the world (`actual_distance`). Every pair gives a smaller range of scales that could make those two distances line up, and the range keeps narrowing as more items are assigned."

      - type: code
        id: "pruning-code"
        lang: "gdscript"
        code: |
          scale_span.x = maxf(scale_span.x, (actual_distance - tolerance_slack) / expected_distance)
          scale_span.y = minf(scale_span.y, (actual_distance + tolerance_slack) / expected_distance)
        description: "The x is the low end of the range and the y is the high end, so the low end only ever goes up and the high end only ever goes down. If the low end ends up above the high end, no scale can make the items fit, so that candidate gets thrown out."

      - type: text
        id: "pruning-slack"
        paragraphs:
          - "The slack (`tolerance_slack` in the code) is the recipe's tolerance times a prune factor of 2.0. I made it double because two items can each be off by the tolerance in opposite directions, so the distance between them can be off by twice that, and it keeps the pruning looser than the final check so it only throws out candidates that couldn't pass anyway. Because of this, a failed craft usually ends within the first couple of items."

  - title: "The"
    accent: "Spatial Fit"
    label: "3D to 2D"
    id: "fit"
    blocks:
      - type: video
        id: "fit-video"
        title: "Zero Gravity"
        src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795749037/Spatial_Crafting_Algorithm_Gravity_rksjkt.webm"
        description: "The same fit working in zero gravity. The plane comes from the items themselves, so it doesn't matter which way they're oriented."

      - type: text
        id: "flattening"
        title: "Flattening"
        paragraphs:
          - "Once every slot has an item, the spatial fit checks whether their positions actually match the shape of the recipe. The recipe is flat but the items are lying around in 3D, so the first step is finding a plane through the items and flattening them onto it."
          - "It starts with the center of the items, then takes each item's offset from that center, and the offset farthest from the center is the primary offset, which becomes the first axis of the plane. For the plane's normal it takes the cross product of the primary offset with every other offset and keeps the biggest, which is the item sitting farthest off the line the primary offset makes. If every item is almost in a straight line there's no single plane to pick, so it builds a normal perpendicular to the line using the world up, right, or forward direction, whichever works first. The normal is then flipped so the plane's top faces the world up, which comes from the gravity on the first item, and it falls back to the regular up when there's no gravity."
          - "With the primary offset and the normal, the other axis comes from another cross product, and every item's offset is flattened to 2D by taking its dot product with each axis. The recipe's slot positions get centered the same way, so now there are two lists of 2D points, the real ones from the world and the ideal ones from the recipe."
          - "Since the plane comes from the items themselves, and gravity is only used to pick which side is up, it doesn't care what orientation the items are in, which is why it works on the ground or floating in zero gravity."

      - type: text
        id: "solving"
        title: "Solving"
        paragraphs:
          - "With both lists of 2D points, the next step is finding the rotation and scale that line the recipe up with the real items. It adds up the dot product of each ideal point with its real point (`dot_along`) and the cross product of each ideal point with its real point (`cross_across`), and divides both by the sum of the squared lengths of the ideal points (`squared_norm`), which gives one 2D value that holds the best rotation and scale together. The length of that value is the scale, and it has to be between 0.1 and 1.5 or it gets rejected."

      - type: code
        id: "solving-code"
        lang: "gdscript"
        code: |
          var rotation_scale: Vector2 = Vector2(dot_along, cross_across) / squared_norm
        description: "The best rotation and scale for the whole layout, in one line."

      - type: text
        id: "mirror"
        paragraphs:
          - "This runs twice, once with the recipe as it is and once with it mirrored, which is what lets a flipped layout work."

      - type: text
        id: "error"
        title: "Checking the Error"
        paragraphs:
          - "Next it applies that rotation and scale to every ideal point and compares it to where the real item actually is. The error for each item also includes how far it sits off the plane, so an item floating above or below the layout counts against it too. The biggest error out of all the items has to be under the recipe's tolerance or the fit fails, which is why an item that's offset out of line fails, while a layout that's scaled down and bunched up still passes, since it's the same shape and the scale absorbs the difference."
          - "If it passes, it builds the 3D rotation from the 2D result, undoes the mirror if it was needed, and returns it as a transform at the center of the items, which is where the result appears. After that the items are disabled and removed from the manager, and everything is handed off to a craft job, which handles the animation and spawns the result, but that's outside the scope of this post."

  - title: "The"
    accent: "Cost"
    label: "Performance"
    id: "performance"
    blocks:
      - type: text
        id: "cost"
        title: "Performance"
        paragraphs:
          - "I didn't benchmark this one, since it's a rare event and doesn't take much performance regardless. It only runs when an item settles, which compared to something that runs every frame is very rare, probably every couple thousand frames on average at the quickest, and in a real game it would be minutes apart. On top of that, failed attempts usually end within the first couple of items because of the pruning."
---