---
layout: portfolio-post
title: "3D Animation System"
date: 2026-11-26
category: coding
tags: [system, animation]
sections: [systems]
priority: 1
blog_post: "3d-animation-system"
hero_animated: true
thumbnail: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795728863/Animation_System_1500_zsrcrw.webm"
description: "A custom animation system for Godot 4.6 with a C++ backend, built to handle a lot of rigged characters at once."

details:
  Languages Used: "C++ (GDExtension), GDScript"
  Programs Used: "Godot 4.6"

blocks:
  - type: text
    id: "overview"
    title: "Overview"
    paragraphs:
      - "This project began because I got frustrated with Godot's clunky and slow AnimationTree system, so I decided to make my own."
      - "The heavy lifting happens in a C++ backend, but you set everything up in the Inspector. It isn't limited to bones either. The characters' eyes, for example, are driven through the same Animator."
      - "To test it, I filled a scene with characters that have 32 bones and around 5,060 triangles each. The animation system itself takes about 0.5-0.7 µs per character, but counting the time Godot spends committing the bones afterward, it's about 5-6 µs per character."
      - "In FPS, that's around 200 with 1,000 characters, depending on how many are in LOD range, and around 120 with 1,500. A lot of that frame time goes to rendering, so the per-character numbers are the better benchmark."

  - type: video
    id: "crowd"
    title: "1,500 Characters"
    src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795728863/Animation_System_1500_zsrcrw.webm"
    description: "1,500 rigged characters animating at once through the system."

  - type: video
    id: "close-up"
    title: "Close-Up"
    src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795728843/Animation_System_1_gp5hdd.webm"
    description: "A single character up close."

  - type: image
    id: "inspector"
    title: "Setup"
    src: "https://res.cloudinary.com/dbmhdbjxa/image/upload/v1795736709/Animation_System_Inspector_aqfgel.webp"
    alt: "The Animator node and an action resource in the Godot Inspector"
    description: "The Inspector updates live in the editor, it reads the animation library and the Skeleton3D and auto-fills the dropdowns with the available animations and the specific bones, so there are no string paths to mistype. I have 3 types of animation modes which are Base, Override, and Add."
---