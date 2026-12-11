---
layout: post
title: "Physics Crafting Project"
date: 2026-11-27
category: game
featured: false
thumbnail: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795799846/Crafting_Project_Furnace_Smelt_bxueta.webm"
description: "A breakdown of how my Godot crafting project works, from items, three crafting types, to the craft animations, and the VFX and sound managers."

details:
  Languages Used: "GDScript, Godot Shading Language"
  Programs Used: "Godot 4.6"

toc:
  - label: "The Approach"
    id: "design"
  - label: "The Items"
    id: "base"
  - label: "Impacts"
    id: "impacts"
    sub: true
  - label: "Collision Detection"
    id: "ccd"
    sub: true
  - label: "Process Recipes"
    id: "process"
  - label: "The Furnace"
    id: "smelting"
  - label: "Furnace Off and Lit"
    id: "furnace-states"
    sub: true
  - label: "Burning and Output"
    id: "burning"
    sub: true
  - label: "Breaking"
    id: "breaking"
  - label: "VFX & Sound"
    id: "managers"
  - label: "Why They Exist"
    id: "why-managers"
    sub: true
  - label: "The VFX Manager"
    id: "vfx-manager"
    sub: true
  - label: "The Sound Manager"
    id: "sound-manager"
    sub: true
  - label: "Craft Animations"
    id: "sequences"
  - label: "The Craft Job"
    id: "craft-job"
    sub: true
  - label: "Sequences and Stages"
    id: "stages"
    sub: true
  - label: "Shaders"
    id: "visuals"
  - label: "The Cost"
    id: "cost"

sections:
  - title: "The"
    accent: "Approach"
    label: "Design"
    id: "design"
    blocks:
      - type: text
        id: "approach"
        title: "Everything Is an Event"
        paragraphs:
          - "Since there are no menus, every craft starts from something physical happening to an item in the world: an item settling, an item entering the furnace's detector area, or an item hitting the ground hard enough. So the items report what happened to them, and the crafting, the effects, and the sounds all react to that instead of being called directly."
          - "This post goes through those systems in the order an item meets them: the item base, the simple recipe type, the furnace, breaking, the VFX and sound managers, and the animations that play when a spatial craft matches. The spatial crafting algorithm and the material shader have their own posts, so I only reference them."

  - title: "The"
    accent: "Items"
    label: "Shared Base"
    id: "base"
    blocks:
      - type: text
        id: "items"
        title: "The Item"
        paragraphs:
          - "Every craftable thing is an `Item`, which is a rigid body with a material type and an item type that recipes match against. It also has a display name, and hovering over an item shows its name, material, type, and fuel amount if it has one, which is how the player sees how much fuel something gives."
          - "The state system (active, settled, held, or disabled) is covered in the algorithm post. The one thing to know here is that a disabled item is frozen and ignored, which the `CraftJob` uses later on."

      - type: text
        id: "impacts"
        title: "Impacts"
        paragraphs:
          - "To detect an impact, an item checks how much speed it lost in a physics step along the direction it was travelling. It only counts if the item is touching something and the speed lost is above a minimum, and there's a short cooldown so one hit can't count twice."
          - "A counted impact plays the item's impact sound and emits a signal that other components can listen to, and breaking uses that signal."

      - type: text
        id: "ccd"
        title: "Collision Detection"
        paragraphs:
          - "I turn on continuous collision detection when an item goes over a speed threshold, and when it's thrown, so fast items don't clip through things. It turns back off below a lower threshold, so it doesn't flicker on and off around a single speed."

      - type: text
        id: "test-button"
        title: "Testing Button"
        paragraphs:
          - "To test without building a way to gather items, I made a button that spawns a chosen item, with a spinning preview of that item above it."

  - title: "Process"
    accent: "Recipes"
    label: "The Simple Modes"
    id: "process"
    blocks:
      - type: text
        id: "process-recipes"
        title: "A Second Recipe Type"
        paragraphs:
          - "Smelting and breaking use a second kind of recipe, a `ProcessRecipe`, which maps one input item to a result scene and a count. The spatial recipe has a layout, tolerance, and duration, so this one is much simpler."
          - "The recipes are resource files in separate folders for crafting, smelting, and breaking, which add up to 20 recipes, and the crafting manager loads them from there. The smelting and breaking folders load the first time one is requested, and a lookup returns the first recipe whose input matches the item."

  - title: "The"
    accent: "Furnace"
    label: "Smelting"
    id: "smelting"
    blocks:
      - type: text
        id: "furnace-item"
        title: "A Furnace Is an Item"
        paragraphs:
          - "The furnace is itself an item, so it's crafted like anything else. It has a detector area, and what happens to an item that enters depends on whether the furnace is lit."

      - type: text
        id: "furnace-states"
        title: "Furnace Off and Lit"
        paragraphs:
          - "While the furnace is off, only fuel does anything. An item with a fuel time is consumed to light it, and anything else is ignored, but items that were sitting in the detector get processed once it lights."
          - "While it's lit, each item is checked in order. If it matches a smelt recipe it's consumed and the result is added to an output queue. Otherwise, if it's fuel, it's consumed and adds to the burn time, so fuel stacks. Anything else is consumed and queues ash."

      - type: video
        id: "plank-video"
        title: "Smelting Fuels"
        src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795799844/Crafting_Project_Smelt_Extras_qj1sw3.webm"
        description: "I set it up so a plank is fuel while the furnace is off, but once it's lit the smelt recipe check runs before the fuel check and turns the plank into charcoal, which burns longer."

      - type: text
        id: "burning"
        title: "Burning and Output"
        paragraphs:
          - "The burn time counts down while the furnace is lit, and when it runs out the furnace plays its start animation backwards to turn off. While it's burning, a timer runs and one queued result comes out every 3 seconds, launched from a spawn point at a random speed with a bit of sideways spread. A lot of items give ash, and some give things like gold or iron ingots."
          - "The furnace has a start animation for lighting, an interact animation for when it consumes an item while lit, and a smelt animation for when a result comes out, and the two small ones don't interrupt the start animation. It plays an insert sound when it consumes an item, and consumed items are removed from the crafting list and deleted. The hover info shows the burn time left, the number of queued items, and the smelt progress, which is drawn as a progress bar."

  - title: "Breaking"
    accent: "Things"
    label: "Impact Based"
    id: "breaking"
    blocks:
      - type: text
        id: "breakable"
        title: "The Breakable Component"
        paragraphs:
          - "Breaking is a small component, `BreakableItem`, that can go on any item. It listens for the item's impact signal, and when the impact is above a speed threshold it plays a break sound, spawns a smoke puff, and asks the crafting manager to break the item."
          - "The manager looks up the item's break recipe and spawns the result pieces, scattered slightly around the item, and then the original item is deleted. The number of pieces is the recipe's count times a multiplier, rounded, with a minimum of one."
          - "This is why the VFX and sound managers exist. The item is deleted on break, so the smoke and the sound can't belong to it."

  - title: "VFX &"
    accent: "Sound"
    label: "Effect Managers"
    id: "managers"
    blocks:
      - type: text
        id: "why-managers"
        title: "Why They Exist"
        paragraphs:
          - "When I threw an item into the furnace it made a clang on impact, but the item was deleted the second it touched the furnace's flames, so the clang got cut off, which sounded wrong. VFX had the same problem with breaking. So effects and sounds aren't attached to whatever triggers them, they're requested events that keep going after the caller is gone."
          - "Both managers are autoload singletons. This was my first time doing VFX and I was on a deadline, so both are basic."

      - type: text
        id: "vfx-manager"
        title: "The VFX Manager"
        paragraphs:
          - "At startup, `VFXManager` scans a folder of effect scenes and builds a registry, where each effect is named after its file. You request an effect by name with a transform, and optionally a duration and a node to follow. Effects are pooled instead of being created and freed every time, with a cap on active copies per effect, and when the cap is hit the oldest playing copy gets recycled. Requests too far from the active camera are ignored, and an effect with a node to follow copies its transform every frame and is released if the node is deleted."
          - "The root of an effect scene is a VFX wrapper (`VFX`) with an `AnimationPlayer`, so I can build a complex effect out of multiple particle systems and meshes that are all driven by one animation. When an effect is played with a target duration, the wrapper speeds up or slows down the animation and every particle system to match, which is how one effect fits any recipe's craft time. It finishes a little after that duration so trailing particles can finish, and then it goes back to the pool."

      - type: text
        id: "sound-manager"
        title: "The Sound Manager"
        paragraphs:
          - "`SoundManager` builds its registry the same way, by scanning the sounds folder. A raw audio file becomes a sound with default settings, and a `SoundDef` resource is used for the ones I want to tune. A `SoundDef` holds a list of streams (one is picked at random), a volume and pitch with random variation, a max distance, an attenuation model, a max number of simultaneous instances, and an audio bus. You request a sound by name or definition, at a position, with an optional node to follow and a pitch multiplier."
          - "All sounds share one pool of 3D audio players, and when a sound hits its instance cap the oldest playing one is stopped and its player is reused. I plan to make the sound manager much more advanced later, and it may become its own post then."

  - title: "Craft"
    accent: "Animations"
    label: "After the Match"
    id: "sequences"
    blocks:
      - type: text
        id: "craft-job"
        title: "The Craft Job"
        paragraphs:
          - "The algorithm post ends at the moment a recipe matches, and this is where it picks up. When the algorithm finds a match, it creates a craft job (`CraftJob`) node. Before that, the matched items are disabled (frozen, with collisions off) and removed from the list the crafting manager searches, so nothing else can claim them mid-craft, and the job is placed at the pose the algorithm solved for, lifted slightly so it hovers above the surface."
          - "If one of the items leaves the scene mid-craft, the job cancels, re-enables the rest so they drop back into the world, and frees itself. If the recipe has no animation sequence it finishes immediately, otherwise it plays the sequence over the recipe's duration."
          - "When it finishes, it plays the craft sound, spawns the result, deletes any remaining items, and frees itself. If the recipe makes more than one, the copies are stacked upward so they don't overlap."

      - type: text
        id: "tracks"
        title: "Tracks"
        paragraphs:
          - "A sequence (`CraftSequence`) is a resource on a recipe, made of a list of stages, an optional VFX scene, and a consume time. When it starts it makes a track for every item, which stores the item's original transform and the values the stages change, like position, rotation, shake, orbit, and scale. Every frame the job applies each track to its item, so stages that touch the same item at the same time add together instead of overwriting each other."

      - type: text
        id: "stages"
        title: "Stages"
        paragraphs:
          - "A stage is its own small resource with a start and end between 0 and 1, an easing type, a transition type, and an optional custom curve. The timing is a percentage of the whole craft, so the same sequence works for any craft time and the VFX is stretched to match."
          - "Stages are freeform, so a recipe can use a single converge stage or stack a lot of them. There's converge, explosion, spin, shake, glow, scale, and several more, like ring, sphere, arc, and spiral variants. For example, the items can explode outward, then each one converges into the center with a stagger and gets faster, scaling down to nothing, with glowing or shaking at chosen moments."

      - type: image
        id: "inspector"
        title: "A Sequence in the Inspector"
        src: "https://res.cloudinary.com/dbmhdbjxa/image/upload/v1795826321/Crafting_Project_Sequence_davnm6.webp"
        alt: "A craft sequence resource and its stages in the Godot Inspector"
        description: "A whole craft animation lives in this one resource, and its timing is just the start, end, and easing numbers on each stage. That's why changing a recipe's craft time doesn't mean touching the sequence."

      - type: text
        id: "consume"
        title: "Consuming and VFX"
        paragraphs:
          - "At a set point in the craft the ingredient items are deleted, and by then they've converged and shrunk, so it isn't visible. A sequence can also hold an effect scene with the VFX wrapper as its root, which plays for the same duration, retimed to fit, so it runs alongside the item animation, like a small explosion and shockwave when everything reaches the center and the result appears."
          - "The black hole craft is one sequence where the items explode out, glow, and spiral into a black hole, which collapses into a shockwave and spawns the item."

  - title: "The"
    accent: "Shaders"
    label: "Visuals"
    id: "visuals"
    blocks:
      - type: text
        id: "look"
        title: "The Visual Shaders"
        paragraphs:
          - "The fire is a hand-drawn flame sprite on a camera-facing quad with additive blending, and a scrolling distortion texture multiplied by a mask nudges its texture coordinates so the drawn flame flickers. The smoke particles are 3D models I made, with an unshaded material that dissolves away using a noise texture and a 1D gradient that darkens each particle as it ages."
          - "The black hole is a camera-facing, unshaded quad that samples the screen behind it. A ring-shaped distortion bends the background, and the swirling disk comes from a noise texture sampled in polar coordinates, so it spirals and rotates."
          - "The UI background shader draws a rounded rectangle mathematically from the rect's size, so the corner radius stays exact however the element is resized, and displaces the edge with sine waves for the wobble. The furnace progress bar has diagonal stripes inside it. The items use my channel-packed material shader, which has its own post."

  - title: "The"
    accent: "Cost"
    label: "Performance"
    id: "cost"
    blocks:
      - type: text
        id: "performance"
        title: "Performance"
        paragraphs:
          - "I didn't measure the performance of any of these systems, including the pooling and the distance culling. I'm not too concerned about performance here since its a prototype, but if I use this for an actual game in the future I'll look into optimizing it as much as I can."
---