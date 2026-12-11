---
layout: post
title: "2D Skill Tree"
date: 2026-10-08
category: game
featured: false
thumbnail: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1796847905/Skill_Tree_Branch_Completion_pfowov.webm"
description: "A breakdown of how my 2D skill tree prototype works, including the radial layout, the graph, the neighbor pricing, and the VFX."

details:
  Languages Used: "GDScript, Godot Shading Language"
  Programs Used: "Godot 4.6"

toc:
  - label: "The Trees"
    id: "trees"
  - label: "Locking Choices"
    id: "choices"
    sub: true
  - label: "Tiers and Special Nodes"
    id: "tiers"
    sub: true
  - label: "The Radial Layout"
    id: "layout"
  - label: "The Graph"
    id: "graph"
  - label: "Coloring the Graph"
    id: "graph-color"
    sub: true
  - label: "Neighboring Trees"
    id: "neighbors"
  - label: "The Juice"
    id: "juice"
  - label: "Tree Effects"
    id: "tree-effects"
    sub: true

sections:
  - title: "The"
    accent: "Trees"
    label: "Structure"
    id: "trees"
    blocks:
      - type: text
        id: "tree-scenes"
        paragraphs:
          - "The prototype is four separate skill trees that use common fantasy RPG themes, which are damage (a sword), speed (a lightning bolt), health (a heart), and protection (a shield). Each one is laid out in the shape of its theme and has about 20 skills."
          - "Each tree is its own scene, with the root skill (the starting one) at the top and all of the connected skills trickling downwards and outwards from it, like a traditional skill tree. Lines are then drawn between the skills to show which ones connect to each other. All of the lines are generated through code, but the skill-node positions were set by hand."

      - type: image
        id: "full-tree"
        title: "All Four Trees"
        src: "https://res.cloudinary.com/dbmhdbjxa/image/upload/v1796847905/Skill_Tree_Full_Tree_gwee0v.webp"
        alt: "All four skill trees fully completed"
        description: "All four trees completed."

      - type: text
        id: "choices"
        title: "Locking Choices"
        paragraphs:
          - "Skills are revealed when the skill before them is bought. If three skills get revealed and I buy one of them, the other two get locked, which swaps their icon to a lock, sets their color to gray, and stops me from interacting with them. This makes picking a path lock you out of the others."

      - type: video
        id: "branches-video"
        title: "Branching Paths"
        src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1796847905/Skill_Tree_Branches_i6pmok.webm"
        description: "Buying skills in the damage tree, with the other options locking as I pick a path."

      - type: text
        id: "tiers"
        title: "Tiers and Special Nodes"
        paragraphs:
          - "As a tree progresses, its color scheme shifts to darker colors and gradients. Each tree has spots where the paths split into different branches that lock out whole sections, and spots where every path converges into one before splitting again."
          - "Those are the 'special' nodes, and they begin the next tier of the color scheme and use gradients instead of flat colors. They're also typically multi-buy (3 to 6 purchases depending on the tier or balancing), where the price and buff scale with how many times you've bought it, and the next paths only get revealed once it's done. Each tree has about 2 to 4 of them."

  - title: "The"
    accent: "Radial Layout"
    label: "Placement"
    id: "layout"
    blocks:
      - type: text
        id: "placement"
        paragraphs:
          - "In the main scene, each tree is positioned on a circle, rotated to match its spot, and connected to its neighbors by a line. Since the whole tree is rotated, every skill inside it is counter-rotated so it's oriented correctly in global space."
          - "The positions are calculated from however many trees there are, so I could add as many more as I want. After they're placed, I then generate a polygon in the center of them with as many vertices as there are trees, which is the `graph`"

  - title: "The"
    accent: "Graph"
    label: "Visualizing"
    id: "graph"
    blocks:
      - type: text
        id: "points"
        paragraphs:
          - "The `graph` is inspired by the stand graph in JoJo's Bizarre Adventure, which shows how prominent each stat of a stand is. Mine does the same for how your skills are split between the trees."
          - "Each point moves outward based on the ratio that tree contributes to all of the skills you own. For example, if I buy 3 skills in tree X, 1 in tree Y, and 0 in tree Z, X's point moves out to 75% of the graph's bounds radius, Y's moves out to 25%, and Z's stays at 0%. The bounds radius is slightly smaller than the radius the trees are positioned on."
          - "This is the ratio of the skills that are active, not the total skills available. When nothing is bought the points stay at a minimum radius, so the graph starts as a small polygon in the center instead of being infinitely small."

      - type: text
        id: "graph-color"
        title: "Coloring the Graph"
        paragraphs:
          - "The polygon is colored to match the dominant tree, which is red for damage, blue for shield, pink for health, and yellow for speed. On a tie it goes to the first tree, and for the color to change, a tree has to overcome the current dominant one instead of just tying with it."

      - type: video
        id: "graph-video"
        title: "The Graph in Action"
        src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1796847906/Skill_Tree_Graph_xpgibk.webm"
        description: "Buying skills in different trees, with the graph changing as the skills get split between them."

  - title: "Neighboring"
    accent: "Trees"
    label: "Cost and Lockout"
    id: "neighbors"
    blocks:
      - type: text
        id: "neighbor-cost"
        paragraphs:
          - "The cost of the trees comes from the nen graph in Hunter x Hunter. Their power system lies on a hexagonal chart, with a 'nen type' on each vertex, and the farther a nen type is from yours, the harder it is to use. The type on the opposite side is almost impossible to use."
          - "Every skill costs skill points, which is 10 for every skill right now since balancing a price for each node would take a while, but each node can already have its own. When you buy the very first skill in the game (the starting skill of any of the four trees), it makes the other three trees more expensive. Each tree has a multiplier that all of the skills inside it get multiplied by."
          - "It's index based, and since the trees are connected to their neighbors around the circle, the trees directly next to the first one get 2x, and beyond that it goes to 3x, 4x, and so on. I can also set it to lock out trees past a certain distance, so in the four tree setup I could make the tree opposite the first one completely locked, with no skills purchasable from it at all."

  - title: "The"
    accent: "Juice"
    label: "Polish"
    id: "juice"
    blocks:
      - type: text
        id: "node-effects"
        paragraphs:
          - "On top of basic effects like nodes growing and shrinking when you hover and click them, there's a lot of VFX. Hovered nodes rock back and forth in an idle animation and have a gleam shader run over them. Buying a skill plays particles, shockwaves, confetti, sparks, and glow, and a popup shows above the node with how much the skill gave, like \"+1.0 skill\". There's sound for the clicks, the purchases, and the VFX too."

      - type: text
        id: "tree-effects"
        title: "Tree Effects"
        paragraphs:
          - "Special nodes and the final node of a tree also trigger effects that play across the whole tree. There are three of them."
          - "`Propagate` reveals the entire tree when you buy the final node, so you can see all of the nodes you missed in the locked branches. It traces the whole tree network out from the node you bought, so it looks like a wave of nodes being revealed, or like the tree is growing."
          - "`Branch Ripple` traces back from the node you just bought to the first skill in the tree, along each skill you bought on the way. Starting with the one you just bought, each node does a shrink then grow pop, then there's a short delay before the next one does it, until it gets back to the start."
          - "`Line Pulse` also traces back to the first skill, but it draws a glowing circle that moves along the lines connecting the skills you bought, which highlights the path took to get to the skill just bought."

      - type: video
        id: "completion-video"
        title: "Completing a Tree"
        src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1796847905/Skill_Tree_Branch_Completion_pfowov.webm"
        description: "Completing the health tree, showing the effects from buying the final node."
---