"""
Floor plan visualization with architectural drawing style:
- External walls (black, thick)
- Internal walls (dark gray, centered)
- Doors with swing arcs
- Room labels with areas
"""

import json
import math
import random
import matplotlib.pyplot as plt
import matplotlib.patches as patches
from shapely.geometry import LineString, Polygon as ShapelyPolygon
from shapely.ops import unary_union

# -----------------------------
# Configuration
# -----------------------------
WALL_THICKNESS = 0.12   # meters
DOOR_LENGTH = 0.7       # meters
MIN_CORNER_GAP = 0.2    # meters
SWING_ANGLE_DEG = 90    # door swing arc angle

# -----------------------------
# Load JSON data
# -----------------------------
# Option 1: Load from file
# with open('your_floor_plan.json', 'r') as f:
#     house_data = json.load(f)

# Option 2: Paste JSON directly
json_string = '''
{"rooms":[{"id":"bedroom1","roomType":"bedroom","floorPolygon":[{"x":0.0,"z":10.67},{"x":4.27,"z":10.67},{"x":4.27,"z":4.27},{"x":0.0,"z":4.27}],"is_regular":true,"length":6.4,"width":4.27,"area":27.39},{"id":"bedroom2","roomType":"bedroom","floorPolygon":[{"x":4.27,"z":4.27},{"x":4.27,"z":10.67},{"x":6.4,"z":10.67},{"x":6.4,"z":14.93},{"x":10.67,"z":14.93},{"x":10.67,"z":6.4},{"x":6.4,"z":6.4},{"x":6.4,"z":4.27}],"is_regular":false,"length":6.4,"width":10.67,"area":61.76},{"id":"bedroom3","roomType":"bedroom","floorPolygon":[{"x":0.0,"z":0.0},{"x":0.0,"z":4.27},{"x":4.27,"z":4.27},{"x":6.4,"z":4.27},{"x":6.4,"z":0.0}],"is_regular":false,"length":6.4,"width":4.27,"area":27.39},{"id":"bedroom4","roomType":"bedroom","floorPolygon":[{"x":6.4,"z":0.0},{"x":6.4,"z":4.27},{"x":10.67,"z":4.27},{"x":10.67,"z":0.0}],"is_regular":true,"length":4.27,"width":4.27,"area":18.26},{"id":"bathroom1","roomType":"bathroom","floorPolygon":[{"x":4.27,"z":0.0},{"x":4.27,"z":4.27},{"x":6.4,"z":4.27},{"x":6.4,"z":0.0}],"is_regular":true,"length":4.27,"width":2.13,"area":9.12},{"id":"bathroom2","roomType":"bathroom","floorPolygon":[{"x":6.4,"z":0.0},{"x":6.4,"z":4.27},{"x":10.67,"z":4.27},{"x":10.67,"z":0.0}],"is_regular":true,"length":4.27,"width":4.27,"area":18.26},{"id":"bathroom3","roomType":"bathroom","floorPolygon":[{"x":4.27,"z":10.67},{"x":4.27,"z":14.93},{"x":6.4,"z":14.93},{"x":6.4,"z":10.67}],"is_regular":true,"length":4.27,"width":4.26,"area":18.18},{"id":"bathroom4","roomType":"bathroom","floorPolygon":[{"x":6.4,"z":10.67},{"x":6.4,"z":14.93},{"x":10.67,"z":14.93},{"x":10.67,"z":10.67}],"is_regular":true,"length":4.27,"width":4.26,"area":18.18},{"id":"kitchen1","roomType":"kitchen","floorPolygon":[{"x":0.0,"z":14.93},{"x":4.27,"z":14.93},{"x":4.27,"z":10.67},{"x":0.0,"z":10.67}],"is_regular":true,"length":4.2'''

house_data = json.loads(json_string)

# -----------------------------
# Build room polygons
# -----------------------------
room_polygons = {}
room_types = {}
for room in house_data['rooms']:
    coords = [(p['x'], p['z']) for p in room['floorPolygon']]
    room_polygons[room['id']] = ShapelyPolygon(coords)
    room_types[room['id']] = room['roomType']

# -----------------------------
# Edge detection
# -----------------------------
def canonical_edge(a, b):
    return tuple(sorted([a, b]))

def gather_edges(rooms):
    edge_map = {}
    for room in rooms:
        rid = room['id']
        poly = [(p['x'], p['z']) for p in room['floorPolygon']]
        n = len(poly)
        for i in range(n):
            p1 = poly[i]
            p2 = poly[(i+1) % n]
            key = canonical_edge(p1, p2)
            entry = (rid, p1, p2)
            edge_map.setdefault(key, []).append(entry)
    return edge_map

edge_map = gather_edges(house_data['rooms'])
shared_edges = {k:v for k,v in edge_map.items() if len(v)==2}
external_edges = {k:v for k,v in edge_map.items() if len(v)==1}

# -----------------------------
# Drawing functions
# -----------------------------
def draw_room_fills(ax):
    """Fill rooms with light gray"""
    for room in house_data['rooms']:
        coords = [(p['x'], p['z']) for p in room['floorPolygon']]
        ax.add_patch(patches.Polygon(coords, facecolor='#E8E8E8', edgecolor='none', zorder=1))

def draw_internal_wall(ax, line):
    """Draw centered internal wall (dark gray)"""
    wall = line.buffer(WALL_THICKNESS / 2, cap_style=2, join_style=2)
    if wall.is_empty:
        return
    if hasattr(wall, 'geoms'):
        for g in wall.geoms:
            if hasattr(g, 'exterior'):
                ax.add_patch(patches.Polygon(list(g.exterior.coords),
                    facecolor='#444444', edgecolor='#444444', zorder=6))
    else:
        ax.add_patch(patches.Polygon(list(wall.exterior.coords),
            facecolor='#444444', edgecolor='#444444', zorder=6))

def draw_external_wall(ax, line, room_polygon):
    """Draw external wall (black, only outer half visible)"""
    centered = line.buffer(WALL_THICKNESS / 2, cap_style=2, join_style=2)
    try:
        interior_clip = room_polygon.buffer(-1e-6)
    except Exception:
        interior_clip = room_polygon
    external = centered.difference(interior_clip)
    if external.is_empty:
        return
    if hasattr(external, 'geoms'):
        for g in external.geoms:
            if hasattr(g, 'exterior'):
                ax.add_patch(patches.Polygon(list(g.exterior.coords),
                    facecolor='black', edgecolor='black', zorder=8))
    else:
        ax.add_patch(patches.Polygon(list(external.exterior.coords),
            facecolor='black', edgecolor='black', zorder=8))

def add_door_to_edge(edge_key, ax):
    """Add door with swing arc to shared edge"""
    geom_line = LineString([edge_key[0], edge_key[1]])
    L = geom_line.length

    # Position door near corner with minimum gap
    if L < DOOR_LENGTH + 2*MIN_CORNER_GAP:
        gap = max((L - DOOR_LENGTH) / 2, 0.05)
        start_dist = gap
        end_dist = gap + DOOR_LENGTH
    else:
        attach_to_start = (random.random() < 0.5)
        if attach_to_start:
            start_dist = MIN_CORNER_GAP
            end_dist = MIN_CORNER_GAP + DOOR_LENGTH
        else:
            end_dist = L - MIN_CORNER_GAP
            start_dist = end_dist - DOOR_LENGTH

    ds_pt = geom_line.interpolate(start_dist)
    de_pt = geom_line.interpolate(end_dist)
    door_seg = LineString([ds_pt, de_pt])

    # Draw door opening (light gray)
    door_block = door_seg.buffer(WALL_THICKNESS / 3, cap_style=2)
    if hasattr(door_block, 'exterior'):
        ax.add_patch(patches.Polygon(list(door_block.exterior.coords),
            facecolor='#BFBFBF', edgecolor='#BFBFBF', zorder=12))

    # Door label
    center_pt = door_seg.interpolate(0.5, normalized=True)
    dx = de_pt.x - ds_pt.x
    dy = de_pt.y - ds_pt.y
    angle_deg = math.degrees(math.atan2(dy, dx))
    # smaller door label so it doesn't dominate composition
    ax.text(center_pt.x, center_pt.y, "Door", fontsize=5,
            ha='center', va='center', rotation=angle_deg, zorder=14)

    # Swing arc
    base_angle = math.atan2(dy, dx)
    arc = patches.Arc((ds_pt.x, ds_pt.y),
                      width=2*DOOR_LENGTH, height=2*DOOR_LENGTH,
                      angle=math.degrees(base_angle),
                      theta1=0, theta2=SWING_ANGLE_DEG,
                      linewidth=1.0, color='black', zorder=15)
    ax.add_patch(arc)

    # Swing radius line
    arc_end_x = ds_pt.x + DOOR_LENGTH * math.cos(base_angle + math.radians(90))
    arc_end_y = ds_pt.y + DOOR_LENGTH * math.sin(base_angle + math.radians(90))
    ax.plot([ds_pt.x, arc_end_x], [ds_pt.y, arc_end_y],
            linewidth=1.0, color='black', zorder=15)

    return door_seg

# -----------------------------
# Create visualization (choose figure size from layout bounds)
# -----------------------------
all_x = []
all_z = []
for room in house_data['rooms']:
    for p in room['floorPolygon']:
        all_x.append(p['x'])
        all_z.append(p['z'])
bounds = {'min_x': min(all_x), 'max_x': max(all_x), 'min_z': min(all_z), 'max_z': max(all_z)}
width = bounds['max_x'] - bounds['min_x']
height = bounds['max_z'] - bounds['min_z']

# choose reasonable figure size but clamp to readable sizes
fig_w = max(6, min(12, width / 1.2))
fig_h = max(5, min(10, height / 1.2))
fig, ax = plt.subplots(figsize=(fig_w, fig_h))
fig.patch.set_facecolor('white')

# Draw room fills
draw_room_fills(ax)

# Draw external walls
for key, entries in external_edges.items():
    entry = entries[0]
    room_id = entry[0]
    p1 = entry[1]
    p2 = entry[2]
    line = LineString([p1, p2])
    draw_external_wall(ax, line, room_polygons[room_id])

# Draw internal walls and doors
for key, entries in shared_edges.items():
    (r1, p1a, p1b), (r2, p2a, p2b) = entries

    # Skip wall if both rooms are living rooms
    if room_types.get(r1) == 'LivingRoom' and room_types.get(r2) == 'LivingRoom':
        continue

    # Add door and draw wall segments
    door_seg = add_door_to_edge(key, ax)
    if door_seg is not None:
        geom_line = LineString([key[0], key[1]])
        ds = door_seg.coords[0]
        de = door_seg.coords[1]
        seg1 = LineString([geom_line.coords[0], ds])
        seg2 = LineString([de, geom_line.coords[-1]])
        if seg1.length > 1e-8:
            draw_internal_wall(ax, seg1)
        if seg2.length > 1e-8:
            draw_internal_wall(ax, seg2)
    else:
        geom_line = LineString([key[0], key[1]])
        draw_internal_wall(ax, geom_line)

# Add room labels
for room in house_data['rooms']:
    # Get centroid from JSON or calculate it
    if 'centroid' in room:
        c = room['centroid']
        cx, cz = c['x'], c['z']
    else:
        coords = [(p['x'], p['z']) for p in room['floorPolygon']]
        cx = sum(x for x, z in coords) / len(coords)
        cz = sum(z for x, z in coords) / len(coords)

        area = room.get('area') or room_polygons[room['id']].area
        font_size = max(6, min(12, int(math.sqrt(max(area, 0.1)) * 1.0)))
        ax.text(cx, cz, f"{room['roomType']}\n{room['area']:.1f} m²",
            ha='center', va='center', fontsize=font_size, fontweight='semibold', zorder=20,
            bbox=dict(boxstyle="round,pad=0.25", facecolor='white', edgecolor='none', alpha=0.85))

# Plot formatting
ax.set_facecolor('white')
ax.set_aspect('equal')
ax.axis('off')
plt.tight_layout()

# set limits with a larger margin so the whole house is visible and text isn't clipped
margin = max(width, height) * 0.35 + 1.0
ax.set_xlim(bounds['min_x'] - margin, bounds['max_x'] + margin)
ax.set_ylim(bounds['min_z'] - margin, bounds['max_z'] + margin)

# Save to file instead of showing (lower DPI for web)
plt.savefig('floor_plan_test.png', dpi=100, bbox_inches='tight', facecolor='white')
plt.close()

print("✓ Architectural floor plan rendered successfully!")
print(f"  Total rooms: {house_data.get('total_rooms', len(house_data['rooms']))}")
print(f"  Total area: {house_data.get('total_area', 0):.2f} m²")
print("  Image saved as: floor_plan_test.png")