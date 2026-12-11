---
layout: post
title: "Procedural Material Shader"
date: 2026-11-27
category: coding
featured: false
thumbnail: "https://res.cloudinary.com/dbmhdbjxa/video/upload/v1795756141/Procedural_Material_Shader_Metal_eykqrt.webm"
description: "A breakdown of my procedural material shader, which builds materials like metal, wood, and stone out of one channel-packed texture, with toon lighting on top."

details:
  Languages Used: "Godot Shading Language"
  Programs Used: "Godot 4.6"

toc:
  - label: "Why Procedural"
    id: "idea"
  - label: "The Brush Texture"
    id: "texture"
  - label: "Channels"
    id: "channels"
    sub: true
  - label: "Distortion"
    id: "distortion"
    sub: true
  - label: "Mapping & Color"
    id: "mapping"
  - label: "Toon Lighting"
    id: "toon"
  - label: "Halftones"
    id: "halftone"
    sub: true
  - label: "Light Offset"
    id: "light-offset"
    sub: true
  - label: "Specular & Rim"
    id: "highlights"
  - label: "How It Holds Up"
    id: "results"
  - label: "LOD"
    id: "lod"
    sub: true

sections:
  - title: "Why"
    accent: "Procedural"
    label: "Motivation"
    id: "idea"
    blocks:
      - type: text
        id: "why"
        title: "Why I Made It"
        paragraphs:
          - "I didn't want to make a separate texture for every asset I need for my game, so I made this prototype to see if I could get a bunch of different materials out of one texture. I also just like making procedural systems, and a whole material system that comes from a single texture is pretty cool to me."

  - title: "The"
    accent: "Brush Texture"
    label: "The Texture"
    id: "texture"
    blocks:
      - type: image
        id: "brush-texture"
        title: "Brush Texture"
        src: "https://res.cloudinary.com/dbmhdbjxa/image/upload/v1795756286/Procedural_Material_Shader_Brush_Texture_gydhvf.webp"
        alt: "The channel-packed brush texture used by the shader"
        description: "The channel-packed brush texture, where each color channel holds its own pattern."

      - type: text
        id: "channels"
        title: "Channels"
        paragraphs:
          - "The core of the shader is a channel-packed brush texture, where the red, green, and blue channels each hold their own brush pattern. I could pack a fourth one into the alpha channel too if I wanted to, but I haven't needed it yet. The texture is 2048x2048, which is bigger than I'd normally go, but since this one texture builds the materials for several objects, I can get away with it."
          - "Every channel gets its own scale and its own threshold, so the same pattern can be zoomed in or out, and made harder edged or softer. The red channel is the base, and the green and blue channels get combined onto it one after the other using a blend mode (mix, multiply, lighten, or darken) and an opacity, which is how the three patterns stack up into one. Contrast and brightness can then be adjusted on the combined result."

      - type: text
        id: "distortion"
        title: "Distortion"
        paragraphs:
          - "There's also a distortion noise that warps where the texture gets sampled, with its own strength and scale. This is what I'm using for wood right now, since warping a basic brush texture with noise gives a pretty good wood look, for both bark and planks."

  - title: "Mapping &"
    accent: "Color"
    label: "The Look"
    id: "mapping"
    blocks:
      - type: text
        id: "uv-mapping"
        title: "Mapping"
        paragraphs:
          - "The texture is mapped onto the object's UVs, with a scale and offset I can change, and there's also a triplanar version that maps it in world space instead."

      - type: text
        id: "gradient"
        title: "Color Gradient"
        paragraphs:
          - "After the channels are combined, every pixel has a single value between 0 and 1, which gets turned into color using a 1D gradient. Dark parts of the pattern pick colors from one end of the gradient and bright parts from the other, so a different gradient gives a completely different material from the same pattern. I can also shift the hue and change the saturation on top of that."
          - "The pattern value is also used to bump the surface normal a little, so the pattern reacts to the lighting instead of being flat."

  - title: "Toon"
    accent: "Lighting"
    label: "Shading"
    id: "toon"
    blocks:
      - type: text
        id: "light-ramp"
        title: "Light Ramp"
        paragraphs:
          - "For the lighting I went with a basic toon shading setup. How much a surface faces the light picks a spot on a second 1D gradient, the light ramp, instead of getting a smooth falloff. I use two light ramps right now. One has a blue shadow and a white lit part, split at the halfway point, so anything past halfway away from the light gets a blue shadow and the lit parts keep their true color, and the other is a red version for warm shadows."
          - "The shadow color gets combined with the surface color using a blend mode (mix, multiply, color burn, or overlay) and a strength, so I can change how it looks. There's also a setting for how much of the brush pattern shows through in the shadows, which can go from a flat color to the full texture."

      - type: text
        id: "halftone"
        title: "Halftones"
        paragraphs:
          - "Halftones can be blended in between the light and shadow parts, using a dot pattern in screen space, and I can change the size of the dots and where in the lighting they start."

      - type: text
        id: "light-offset"
        title: "Light Offset"
        paragraphs:
          - "The light offset is a noise texture that shifts where the light turns into shadow, so the seam between them isn't a perfectly straight line."

  - title: "Specular &"
    accent: "Rim"
    label: "Highlights"
    id: "highlights"
    blocks:
      - type: text
        id: "specular-rim"
        title: "Specular and Rim"
        paragraphs:
          - "The last part is the specular highlight and the rim light. The rim is driven by a fresnel, so the edges of an object that face away from the camera light up, and it can be hidden on the shadowed side. The specular is driven through the camera by default, so a bright toon highlight catches the contours of an object no matter where you're looking at it from, and there's an option to use the scene's lights instead, or both."
          - "This is what makes the metal materials work, since a strong, sharp highlight and rim gives a really stylized metal look. If I tone down the strength and size it reads as plastic, and toning it down even more gives matte looks, which are great for materials like stone, wood, iron, and grass. All of it comes from one texture and some shader work."

  - title: "How It"
    accent: "Holds Up"
    label: "Results"
    id: "results"
    blocks:
      - type: text
        id: "lod"
        title: "LOD"
        paragraphs:
          - "I LOD it so it doesn't cost more than it needs to. As an object gets farther from the camera, the bump, halftones, rim, and specular all fade out and stop being calculated once they're fully faded, so objects far away only do the texture mapping and the basic toon shading."

      - type: text
        id: "verdict"
        title: "Results"
        paragraphs:
          - "It holds up very well and looks super good in game. I haven't checked the performance yet though, so I can't say how it compares to a regular textured material."
          - "Right now I'm only using a basic texture with a textured brush. Pattern materials like bricks can't be done with distortion alone, so I'll be making material-specific channel-packed textures for those, and for things like wood, with the knots in one channel and the grain in another."
---