"""Open a moved GLB in a separate stock Blender process and exercise its imported controls."""

import hashlib
import json
import math
from pathlib import Path
import sys
import tempfile

import bpy
import numpy as np
from mathutils import Matrix, Vector


def main():
    model, report = map(Path, sys.argv[sys.argv.index("--") + 1 :])
    assert bpy.app.version[:3] == (4, 5, 3)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    assert bpy.ops.import_scene.gltf(filepath=str(model)) == {"FINISHED"}
    scene = bpy.context.scene
    # Blender also creates a mesh object for its bone display shape.
    meshes = [
        o
        for o in scene.objects
        if o.type == "MESH" and any(m.type == "ARMATURE" for m in o.modifiers)
    ]
    (rig,) = [o for o in scene.objects if o.type == "ARMATURE"]
    (mesh,) = meshes
    keys = mesh.data.shape_keys
    assert {"blinkLeft", "blinkRight", "aa"} <= set(keys.key_blocks.keys())
    assert {"Body", "Neck"} <= set(rig.data.bones.keys())
    assert any(m.type == "ARMATURE" and m.object == rig for m in mesh.modifiers)
    assert {"Front artwork", "Head surface", "Body surface"} <= {
        s.name for s in mesh.material_slots
    }
    images = [image for image in bpy.data.images if image.packed_file]
    assert len(images) == 1 and min(images[0].size) >= 32
    actions = [a.name for a in bpy.data.actions]
    assert "Head turn" in actions and any("윙크" in name for name in actions), (
        "E_GLB_ACTION"
    )
    for owner in (mesh, rig, keys):
        owner.animation_data_clear()
    bone = rig.pose.bones["Neck"]
    bone.rotation_mode = "XYZ"

    def points():
        bpy.context.view_layer.update()
        evaluated = mesh.evaluated_get(bpy.context.evaluated_depsgraph_get())
        coords = np.empty(len(evaluated.data.vertices) * 3, dtype=np.float32)
        evaluated.data.vertices.foreach_get("co", coords)
        return coords.reshape(-1, 3)

    def neutral():
        bone.matrix_basis = Matrix.Identity(4)
        for key in list(keys.key_blocks)[1:]:
            key.value = 0

    neutral()
    rest = points()
    playback = {}
    for name in ("Head turn", "윙크"):
        action = bpy.data.actions[name]
        bone.rotation_mode = "QUATERNION"
        for owner, kind in ((rig, "OBJECT"), (keys, "KEY")):
            anim = owner.animation_data_create()
            anim.action = action
            anim.action_slot = next(
                slot for slot in action.slots if slot.target_id_type == kind
            )
        scene.frame_set(0)
        start_pose = points()
        scene.frame_set(math.ceil(action.frame_range[1]))
        displacement = float(np.linalg.norm(points() - start_pose, axis=1).max())
        assert displacement > 1e-5
        playback[name] = displacement
        scene.frame_set(0)
        points()
        rig.animation_data_clear()
        keys.animation_data_clear()
        neutral()
    bone.rotation_mode = "XYZ"
    deltas = {}
    for name in ("blinkLeft", "blinkRight", "aa", "Neck"):
        minimum = math.inf
        previous = rest
        for i in range(1, 21):
            if name == "Neck":
                bone.rotation_euler.z = 0.35 * i / 20
            else:
                keys.key_blocks[name].value = i / 20
            current = points()
            assert np.linalg.norm(current - previous, axis=1).max() > 1e-6
            previous = current
            change = np.linalg.norm(current - rest, axis=1)
            minimum = min(minimum, float(change.max()))
            assert minimum > 1e-6
        deltas[name] = minimum
        bone.rotation_euler.z = 0
        if name != "Neck":
            keys.key_blocks[name].value = 0
        assert np.max(np.abs(points() - rest)) < 1e-5
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 3
    scene.render.resolution_x = scene.render.resolution_y = 192
    scene.render.resolution_percentage = 100
    scene.render.film_transparent = True
    scene.view_settings.view_transform = "Standard"
    camera = bpy.data.objects.new(
        "Independent camera", bpy.data.cameras.new("Independent camera")
    )
    scene.collection.objects.link(camera)
    camera.data.type = "ORTHO"
    camera.data.ortho_scale = 2.45
    scene.camera = camera
    for location in [(0, -4, 3), (1, 3, 2)]:
        light = bpy.data.objects.new("Area", bpy.data.lights.new("Area", "AREA"))
        scene.collection.objects.link(light)
        light.location = location
        light.rotation_euler = (-light.location).to_track_quat("-Z", "Y").to_euler()
        light.data.energy = 170
        light.data.size = 3

    def render(angle, folder):
        camera.location = Vector((math.sin(angle) * 4, -math.cos(angle) * 4, 0))
        camera.rotation_euler = (-camera.location).to_track_quat("-Z", "Y").to_euler()
        scene.render.filepath = str(folder / "frame.png")
        bpy.ops.render.render(write_still=True)
        image = bpy.data.images.load(scene.render.filepath, check_existing=False)
        try:
            pixels = np.empty(len(image.pixels), np.float32)
            image.pixels.foreach_get(pixels)
            return (pixels.reshape(-1, 4) * 255).clip(0, 255).astype(np.uint8)
        finally:
            bpy.data.images.remove(image)

    with tempfile.TemporaryDirectory() as folder:
        folder = Path(folder)
        front = render(0, folder)
        rear = render(math.pi, folder)
        keys.key_blocks["blinkLeft"].value = 1
        keys.key_blocks["aa"].value = 1
        bone.rotation_euler.z = 0.34
        posed = render(0, folder)
        changed = lambda a, b: int(
            np.any(np.abs(a.astype(np.int16) - b) > 8, axis=1).sum()
        )
        assert (front[:, 3] > 180).sum() > 300 and (front[:, 3] == 0).sum() > 500
        assert changed(front, rear) > 100 and changed(front, posed) > 15
    result = {
        "target": "Blender 4.5.3",
        "sha256": hashlib.sha256(model.read_bytes()).hexdigest(),
        "passed": True,
        "meshVertices": len(rest),
        "bones": list(rig.data.bones.keys()),
        "actions": actions,
        "packedImages": len(images),
        "actionPlaybackDisplacements": playback,
        "stepsPerControl": 20,
        "eachStepChangedVertices": True,
        "minimumDisplacement": deltas,
        "rearPixelSha256": hashlib.sha256(rear.tobytes()).hexdigest(),
        "frontVisiblePixels": int((front[:, 3] > 180).sum()),
        "frontRearChangedPixels": changed(front, rear),
        "frontPoseChangedPixels": changed(front, posed),
        "returnedToNeutral": True,
    }
    with report.open("x", encoding="utf8") as stream:
        json.dump(result, stream, ensure_ascii=False)


main()
