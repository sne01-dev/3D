# Orbit • animation library

![Blender preview of five characters and ten environment models](Preview.png)

## New models

| Folder | Files | Designs |
|---|---:|---|
| [Characters](Characters) | 150 | 50 couriers, 50 explorers, 50 skaters |
| [Nature](Nature) | 150 | 30 each of wind trees, mushrooms, quartz clusters, cacti and floating meadows |
| [Space](Space) | 150 | 30 each of couriers, satellites, planets, landers and observatories |

The [three model sheets](Sheets) guide 13 design families. Variants share parts and differ in proportions, accessories, colors or layout. The preview is a Blender workbench render of 15 example models.

Characters use separate rigid parts with named pivots and a three-second Greeting clip. Rotate the shoulder, elbow, wrist, hip, knee, ankle and head nodes to pose them. They have no skinned armature or facial blend shapes. Nature and space models are static.

## Rebuild

Run `node Orbit/build.cjs` from the repository root to regenerate the 450 new GLBs. This overwrites generated models. Run `node Orbit/check.cjs` to check their buffer sizes, indices, node trees and animation targets. Math rounding may differ between runtimes. The [new model catalog](models.csv) records the published Git hashes.

## Restyled originals

[Restyled](Restyled) contains 455 alternate looks for the original [characters and animals](../catalog.csv) and [environment](../Environment/catalog.csv) by Quaternius. The CC0 sources remain in their original folders. This pass changes materials and adds warm highlights and cool shadows through vertex colors. Geometry, rigs and animation tracks are retained. Some viewers may ignore vertex colors.

See [restyled file hashes](restyled.csv). To regenerate these versions from the original folders, run `node Orbit/restyle.cjs`. It overwrites the restyled copies only.
