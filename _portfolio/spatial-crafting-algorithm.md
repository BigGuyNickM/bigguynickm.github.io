---
layout: portfolio-post
title: "Spatial Crafting Algorithm"
date: 2026-11-26
category: coding
tags: [system, algorithm, physics]
sections: [systems]
priority: 1
blog_post: "spatial-crafting-algorithm"
thumbnail: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795749038/Spatial_Crafting_Algorithm_Ground_ohelxq.webm"
description: "A physics-based crafting algorithm for Godot where you craft by laying items out in the right shape in 3D space, with no crafting table or UI."

details:
  Languages Used: "GDScript"
  Programs Used: "Godot"

blocks:
  - type: text
    id: "overview"
    title: "Overview"
    paragraphs:
      - "I wanted to make a unique physics-based crafting system that's completely free form, with no UI and no strict limits like a crafting table. You just lay the items out in the shape of a recipe, and it crafts once they settle."
      - "It works in any orientation, so the items can be laid out on the ground or floating in zero gravity at some odd angle and it still figures out whether they match a recipe. You can spread the items out or bunch them closer together, and a flipped layout works too, as long as the shape is right and each item is within the recipe's tolerance."
      - "Every item has a material and a type (iron and sword, for example), and the recipe slots match on one or both of those. I also made a tool that lets me lay the items out in 3D, hit a button, and bake the layout into a recipe."

  - type: video
    id: "ground"
    title: "On the Ground"
    src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795749038/Spatial_Crafting_Algorithm_Ground_ohelxq.webm"
    description: "Crafting an iron sword on flat ground, starting once the items settle."

  - type: video
    id: "zero-gravity"
    title: "Zero Gravity"
    src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795749037/Spatial_Crafting_Algorithm_Gravity_rksjkt.webm"
    description: "Crafting an iron sword in zero gravity, with the items laid out at an odd angle."

  - type: video
    id: "tolerance"
    title: "Tolerance"
    src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795749035/Spatial_Crafting_Algorithm_Tolerances_cp9dc9.webm"
    description: "Testing the tolerance with the iron sword. On one side the middle ingot is offset so it isn't in line with the others, and the craft fails. On the other side the items are all bunched up and overlapping, and it still crafts."

  - type: video
    id: "recipe-baker"
    title: "Recipe Baker"
    src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795749036/Spatial_Crafting_Algorithm_Baker_ir6ua2.webm"
    description: "The recipe baker. I lay the items out in 3D, hit Bake, and it saves a recipe as a resource in folder. All I need to do is link a result scene and a number of how many it spawns, and it's done. The sequence and duration are part of an animation side of an extended project, so don't worry about them here."
---