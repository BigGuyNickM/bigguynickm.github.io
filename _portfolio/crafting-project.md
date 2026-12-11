---
layout: portfolio-post
title: "Physics Crafting Project"
date: 2026-11-27
category: game
tags: [system, physics, 3d-game]
sections: [projects]
priority: 1
blog_post: "crafting-project"
thumbnail: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795799846/Crafting_Project_Furnace_Smelt_bxueta.webm"
description: "A physics-based crafting project for Godot where everything is a rigid body in the world, with spatial crafting, smelting, and breaking."

details:
  Languages Used: "GDScript, Godot Shading Language"
  Programs Used: "Godot 4.6"

blocks:
  - type: text
    id: "overview"
    title: "Overview"
    paragraphs:
      - "This is a crafting project I made in Godot 4.6 for a class, where everything is physical. Items are rigid bodies in the world and there are no inventory menus, and there are three ways to craft: laying items out in the shape of a recipe, throwing them into a furnace to smelt them, and throwing them into the ground hard enough to break them. In total there are 20 recipes in this prototype."
      - "The spatial crafting runs on its own algorithm and the items use my own material shader, and both have their own posts. Once a spatial craft matches, an animation sequence and a VFX play before the result spawns."
      - "This was my first time doing VFX and I was on a deadline, so I didn't get much done beyond some crafting animations and a few particle effects like fire and smoke."

  - type: children
    id: "connected"
    title: "Connected Posts"
    posts: ["spatial-crafting-algorithm", "procedural-material-shader"]

  - type: video
    id: "throw"
    title: "Throwing"
    src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795799836/Crafting_Project_Throw_i9os5d.webm"
    description: "Throwing a piece of coal, showing off the throw mechanic."

  - type: video
    id: "break"
    title: "Breaking"
    src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795799834/Crafting_Project_Break_entnr8.webm"
    description: "Slamming a log into the ground hard enough breaks it into wood planks. This is one method of crafting, and is the reason I implemented the throwing mechanic."

  - type: video
    id: "furnace"
    title: "Furnace"
    src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795799846/Crafting_Project_Furnace_Smelt_bxueta.webm"
    description: "Crafting a campfire, then a furnace, then throwing in a piece of coal to light it and an iron ore, which comes out as an iron ingot. This shows off a bit of the spatial crafting and the smelting."

  - type: video
    id: "smelt-extras"
    title: "Fuel and Charcoal"
    src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795799844/Crafting_Project_Smelt_Extras_qj1sw3.webm"
    description: "Crafting a torch and using it as fuel to light the furnace. A wood plank would normally work as fuel too, but since the furnace is already lit it gets smelted into charcoal instead, which fuels more than most items."

  - type: video
    id: "smelt-fail"
    title: "Smelting the Wrong Thing"
    src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795799844/Crafting_Project_Smelt_Fail_n1lrri.webm"
    description: "Throwing the wrong item into the furnace turns it into useless ash, so you have to be careful what you smelt."

  - type: video
    id: "sword"
    title: "Spatial Crafting"
    src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795799844/Crafting_Project_Sword_z0sumd.webm"
    description: "Crafting a gold sword from 2 ingots and a stick. Check out the crafting algorithm post for a more indepth explanation of how this works."

  - type: video
    id: "black-hole"
    title: "Black Hole Sequence"
    src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795826318/Crafting_Project_VFX_nsntlw.webm"
    description: "A VFX sequence of a black hole. I use this for some crafting sequence animations for specific recipes. This was my first attempt at 3D VFX."
---