---
layout: post
title: "3D Animation System"
date: 2026-11-26
category: coding
featured: false
thumbnail: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795728863/Animation_System_1500_zsrcrw.webm"
description: "How I built a custom animation system for Godot 4.6 with a C++ backend. I got fed up with AnimationTree, so I made something simpler, then optimized it until it could handle thousands of rigged characters."

details:
  Languages Used: "C++ (GDExtension), GDScript"
  Programs Used: "Godot 4.6"

toc:
  - label: "The Problem"
    id: "problem"
  - label: "The Animator"
    id: "animator"
  - label: "Router"
    id: "router"
    sub: true
  - label: "Scene Tree"
    id: "scene-tree"
    sub: true
  - label: "Eyes"
    id: "eyes"
    sub: true
  - label: "Three Versions"
    id: "versions"
  - label: "How It Works"
    id: "how-it-works"
  - label: "The Three Pieces"
    id: "pieces"
    sub: true
  - label: "Merging the Animator and Driver"
    id: "merging"
    sub: true
  - label: "Actions, Not State Machines"
    id: "actions"
  - label: "Inside the Backend"
    id: "backend"
  - label: "Baking Clips"
    id: "baking"
    sub: true
  - label: "Solving Poses"
    id: "solving"
    sub: true
  - label: "Scaling Up"
    id: "scaling"

sections:
  - title: "The"
    accent: "Problem"
    label: "Motivation"
    id: "problem"
    blocks:
      - type: text
        id: "why"
        title: "Why I Built It"
        paragraphs:
          - "I started this project because Godot's AnimationTree was annoying to work with. The node setup is clunky and a lot of it doesn't make sense to me, so I wanted to build something incredibly simple where I could play any animation whenever I wanted and blend it with another one without wiring up a bunch of connections."
          - "Once I got going I realized I could optimize it quite a bit too, so the goal grew into seeing if I could make it faster than Godot's own animation system."
          - "It also fit perfectly with an idea I already had, a rig-agnostic animator component. A few weeks before this I made a mock-up of it, where the animator sits inside an entity and player or AI scripts just ask it for generic actions like walking, without caring what kind of rig is inside. The same script can drive a humanoid, a dog, or a dinosaur, and if the rig doesn't have that action, nothing happens. I mocked it up on top of AnimationTree, but AnimationTree was so annoying to work with that I decided to build my own system, with the Animator built right into it."
          - "Below is a link to a talk by Bertrand Bordage, where they discuss how unperformant Godot's animation methods are."

      - type: link
        id: "talk"
        title: "Why AnimationPlayers Get Expensive"
        label: "GodotCon 2026"
        description: "Bertrand Bordage's talk on animating 1,000 rigged characters in Godot. His abstract points out that even 100 AnimationPlayers with basic rigging can already lag a lot."
        url: "https://talks.godotengine.org/godotcon-ams-2026/talk/RXLHDR/"
        button: "View the Talk"

  - title: "The"
    accent: "Animator"
    label: "Rig-Agnostic Router"
    id: "animator"
    blocks:
      - type: text
        id: "router"
        title: "A Generic Router"
        paragraphs:
          - "The Animator was the starting point, and it does two jobs: it's the instance that talks to the animation system, and it's a generic router for animation requests."
          - "Player or AI scripts can request generic actions like walking or leaning, and each Animator component checks whether it has the requested action."

      - type: code
        id: "router-code"
        lang: "gdscript"
        code: |
          animator.play(&"walking")
          animator.set_blend(&"walking", input_vector)
          animator.set_blend(&"lean", lean_vector)
        description: "Calls from a player script, which doesn't care about whats in the Animator."

      - type: text
        id: "router-rules"
        paragraphs:
          - "If the rig has an action registered under that name it plays, and if it doesn't, the request silently fails with no errors or crashes. That means the same player script can talk to an Animator holding a humanoid, a dog, or a dinosaur without knowing which one it is."
          - "Since the Animator is a component inside the entity, you can also swap it out at runtime, and as long as the animation names are generic and shared between rigs, the movement and combat scripts should keep working without changing a line."

      - type: image
        id: "scene-tree"
        title: "Scene Tree"
        src: "https://res.cloudinary.com/dbmhdbjxa/image/upload/v1795728840/Animation_System_Scene_Tree_pbirqc.webp"
        alt: "The scene tree of a character using the Animator"
        description: "The whole setup is an Animator node with a Skeleton3D as its child, and the character meshes under that. I wanted the scene tree to be as simple as possible, so anything that isn't strictly bone animations just goes inside the Animator as a sibling of the Skeleton3D. These extra components register their animation paths with the Animator at startup, which means there's no extra wiring outside of that specific component. The color randomizer in the picture is a tiny one that just grabs the mesh's material and sets a random color at startup, for testing purposes."

      - type: text
        id: "eyes"
        title: "Eyes"
        paragraphs:
          - "The eyes are the best example of a non-bone animation. Every character shares one ShaderMaterial that reads from a 2x2 atlas with four eye states (open, blink, squint, and dead)."
          - "The eyes also blink on their own at random times so a crowd never blinks in sync, and using the animation paths lets gameplay force a state, like a squint during a jump or locking them to dead."

  - title: "Three"
    accent: "Versions"
    label: "History"
    id: "versions"
    blocks:
      - type: text
        id: "timeline"
        title: "Timeline"
        paragraphs:
          - "This went through three versions, so here's a rough timeline of how the performance changed."
          - "v1 was all GDScript and ran at about 90 FPS with 1 entity, and v2 was still GDScript and ran at about 80 FPS with 100 entities, which was pretty poor performance for what I wanted. At that point, I decided to try to get GDExtension working and use C++ to speed up the system."
          - "v3 is the C++ version I'm using now, and it runs at about 200 FPS with 1,000 entities (depending on how many are in LOD range) and about 120 FPS with 1,500."

      - type: note
        id: "benchmark-note"
        title: "About the Numbers"
        text: "A lot of the frame time goes to rendering, so FPS is only a rough comparison. I only have per-entity timings for the current version, which are about 0.5-0.7 µs per entity for the system itself and 5-6 µs once Godot finishes committing the bones, while v1 and v2 only have FPS."

  - title: "How It"
    accent: "Works"
    label: "The System"
    id: "how-it-works"
    blocks:
      - type: image
        id: "diagram"
        title: "System Flow"
        src: "https://res.cloudinary.com/dbmhdbjxa/image/upload/v1795728840/Animation_System_Diagram_qfct56.webp"
        alt: "Diagram of how animation requests flow from the Animator to the AnimationServer"
        description: "How a request travels from a gameplay script down to the skeleton."

      - type: text
        id: "pieces"
        title: "The Three Pieces"
        paragraphs:
          - "The system is split into three pieces, with a clear boundary between GDScript and C++."
          - "The `Animator` is a GDScript node and the per-entity component from earlier, which registers its rig with the backend and routes requests to it."
          - "The `AnimationManager` is a GDScript autoload that registers every Animator in the game and collects their requests, then once per frame it hands everything to the server with a single `step(delta)` call. It also has global pause, LOD, and telemetry controls. Consolidating the talk between gscript and c++ to one call per frame was a great performance gain, so I planned for that from the start, which is why I even made a manager singleton in the first place."
          - "The `AnimationServer` is the C++ GDExtension backend. It stores the baked clips, tracks every active animator, handles culling and LOD, solves poses on worker threads, and writes the results back to the skeletons. Inside the server, animators are kept in flat arrays with IDs recycled through a free list."

      - type: text
        id: "merging"
        title: "Merging the Animator and Driver"
        paragraphs:
          - "In the original GDScript versions I had a separate Animator and thing I called AnimDriver, which handled playback and skeleton mapping and was basically my first take on the manager."
          - "Once the backend moved to C++ I realized I could merge them. The state tracking and pose math moved down into C++, which let the Animator shrink into a thin node, and the AnimDriver got replaced by the AnimationManager that registers every Animator and dispatches their requests into the server. That cut a lot of duplicate code and kept the scene tree flat."

  - title: "Actions,"
    accent: "Not State Machines"
    label: "Design Choice"
    id: "actions"
    blocks:
      - type: text
        id: "actions-text"
        title: "Why Actions"
        paragraphs:
          - "In AnimationTree you build a state machine, so every state needs connections to the others and every transition needs wiring. I think my setup is a lot cleaner, since I can tell any animation to play at any time and it can blend with whatever else is playing, with almost no setup."
          - "Each animation is an action, and every action sits on a channel and has a blend mode. Channels are used for layering animations, such as a lean animation on top of walking. The blend modes are Base, Override, and Add, where Base is used for the base actions like idle, walk, jump, etc. Override would be used for things like emotes, and Add is used for stuff like leaning."
          - "There are two kinds of action resources: a single-clip action that plays one animation, and a Blend2D action that holds several clips and blends between them using an input vector, which is how the walking clips follow the movement direction."
          - "A `@tool` script uses `_validate_property()` to read the rig's animation library and skeleton while you're in the editor, then fills in dropdowns for the clips and bone names (for bone masks), so setting up an action never involves typing a name by hand."
          - "A non-looping action can chain into another one through `next_action_id`, and once a new layer on a channel reaches full weight, the older layers under it get pruned so nothing keeps costing time after it stopped mattering."

  - title: "Inside the"
    accent: "Backend"
    label: "Baking & Blending"
    id: "backend"
    blocks:
      - type: text
        id: "baking"
        title: "Baking Clips"
        paragraphs:
          - "When a clip is registered, the `Animation Server` converts Godot's Animation resource into a read-only buffer. This only happens once at startup, so every frame after that is cheap."
          - "First it samples the tracks at a fixed rate called `bake_fps` (24 by default), so at runtime there's no searching through keyframe curves, just an array lookup and one lerp (or quaternion blend) between two neighboring samples."
          - "Next it prunes static tracks by comparing every frame to the skeleton's rest pose, and any bone that never moves gets removed from the clip entirely."
          - "Finally it quantizes, packing the position, rotation, and scale values that survive into smaller buffers. That uses less memory and keeps more of the data in the CPU cache."

      - type: text
        id: "solving"
        title: "Solving Poses"
        paragraphs:
          - "For each animator, the `Animation Server` evaluates a flat stack of layers."
          - "Base and Override layers use Blend2D, which weights each clip by `1 / d²` (d is the distance from the current input to that clip's spot on the grid) and normalizes the weights so they add up to 1, so closer clips count more and the weight drops off fast. Bone masks are bitsets that get expanded down the hierarchy from the root bones when an action is registered, so nothing has to be figured out at runtime."
          - "Add mode works with deltas instead of full poses, so each sample is compared to the skeleton's rest pose (for rotations that's `rest.inverse() * sample`) and the Blend2D weights use a directional dot product instead. That way an input of (0, 0) gives zero change, and a lean on Channel 1 can sit on top of any base animation on Channel 0."

  - title: "Scaling"
    accent: "Up"
    label: "Performance"
    id: "scaling"
    blocks:
      - type: text
        id: "scaling-text"
        title: "Crowd Optimizations"
        paragraphs:
          - "`AnimationServer::step()` runs a three-stage pipeline to keep big crowds fast."
          - "`Culling and LOD:` Visibility and distance LOD bands only refresh every few frames instead of every frame, and each entity starts with a random time offset so the updates never all land on the same frame. Offscreen entities still advance their action timers so gameplay logic stays accurate, but they skip the pose math and skeleton writes completely."
          - "`Threading:` Once the number of active entities passes a threshold, the server splits them into chunks and hands them to Godot's `WorkerThreadPool`, and each worker reuses a `thread_local` scratch buffer so there's no heap allocation per frame and no locks to fight over."
          - "`Writing back:` This was the last big change I made. At first I was sending the bone data back to the GDScript side to set the poses, but then I realized it would be faster to do it in C++. Now, after the workers finish, the main thread writes only the bones that entity's registered actions actually animate back to the Skeleton3D. After this, Godot takes over and does the rest of the work, which funnily enough is where a majority of the performance drops come from."
---