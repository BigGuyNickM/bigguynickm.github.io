---
layout: portfolio-post
title: "Procedural Material Shader"
date: 2026-11-27
category: coding
tags: [shader]
sections: [systems]
priority: 1
blog_post: "procedural-material-shader"
thumbnail: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795756141/Procedural_Material_Shader_Metal_eykqrt.webm"
description: "A toon shader for Godot that makes procedural materials like metal, wood, and stone out of one channel-packed brush texture."

details:
  Languages Used: "Godot Shading Language"
  Programs Used: "Godot 4.6"

blocks:
  - type: text
    id: "overview"
    title: "Overview"
    paragraphs:
      - "This shader builds procedural materials for the items in my game out of one channel-packed brush texture, so I don't have to make a separate texture for every asset."
      - "Each color channel of the texture holds its own brush pattern, and every channel has its own scale and threshold, so you can change and blend them together to get different looks. The result gets mapped onto the object's UVs (there's also a triplanar version that maps it in world space) and turned into color using a 1D gradient."
      - "On top of that I added toon lighting, which uses another gradient to color the shadows, with optional halftones and a noise offset that breaks up the line between the light and shadow. There's also a specular highlight that follows the camera and a rim light, and with those you can get a stylized metal look, or tone them down for matte materials like wood and stone."

  - type: image
    id: "brush-texture"
    title: "Brush Texture"
    src: "https://res.cloudinary.com/dbmhdbjxa/image/upload/v1795756286/Procedural_Material_Shader_Brush_Texture_gydhvf.webp"
    alt: "The channel-packed brush texture used by the shader"
    description: "The texture the shader works from, with a different brush pattern packed into each color channel."

  - type: video
    id: "metal"
    title: "Metal"
    src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795756141/Procedural_Material_Shader_Metal_eykqrt.webm"
    description: "A gold sword, showing off the metal material."

  - type: video
    id: "wood"
    title: "Wood"
    src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795756145/Procedural_Material_Shader_Wood_rraubq.webm"
    description: "A wood axe, showing off the wood material."

  - type: video
    id: "stone"
    title: "Stone"
    src: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795756144/Procedural_Material_Shader_Stone_dlwiwb.webm"
    description: "Stone, showing off the stone material. All three materials come from the same texture, only the settings are different."
---