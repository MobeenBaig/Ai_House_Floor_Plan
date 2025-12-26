"""
Enhanced floor plan visualization with living room connections
"""

import io
import math
from typing import Dict, Any

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.patches as patches
from shapely.geometry import LineString, Polygon as ShapelyPolygon, Point

# Configuration
WALL_THICKNESS = 0.10  # Internal walls thinner
BOUNDARY_THICKNESS = 0.18  # Boundary thicker
DOOR_WIDTH = 0.85
MIN_CORNER_GAP = 0.25


def point_tuple(p):
    """Convert point to tuple"""
    if isinstance(p, dict):
        return (p['x'], p['z'])
    return tuple(p)


def get_room_edges(room):
    """Get all edges of a room"""
    poly = [point_tuple(p) for p in room['floorPolygon']]
    edges = []
    for i in range(len(poly)):
        p1 = poly[i]
        p2 = poly[(i + 1) % len(poly)]
        edges.append((p1, p2))
    return edges


def edges_match(e1, e2, tolerance=0.01):
    """Check if two edges match (same points, any order)"""
    (a1, a2) = e1
    (b1, b2) = e2
    
    def points_close(p1, p2):
        return abs(p1[0] - p2[0]) < tolerance and abs(p1[1] - p2[1]) < tolerance
    
    return (points_close(a1, b1) and points_close(a2, b2)) or \
           (points_close(a1, b2) and points_close(a2, b1))


def is_on_boundary(edge, width, length, tolerance=0.01):
    """Check if edge is on house boundary"""
    (x1, z1), (x2, z2) = edge
    
    # Check if on left/right boundary (x = 0 or x = width)
    if (abs(x1) < tolerance and abs(x2) < tolerance) or \
       (abs(x1 - width) < tolerance and abs(x2 - width) < tolerance):
        return True
    
    # Check if on top/bottom boundary (z = 0 or z = length)
    if (abs(z1) < tolerance and abs(z2) < tolerance) or \
       (abs(z1 - length) < tolerance and abs(z2 - length) < tolerance):
        return True
    
    return False


def are_rooms_connected(room1_id, room2_id, edges_list):
    """Check if two rooms are connected via edges"""
    for edge in edges_list:
        if (edge[0] == room1_id and edge[1] == room2_id) or \
           (edge[0] == room2_id and edge[1] == room1_id):
            return True
    return False


def are_both_living_rooms(room1_type, room2_type):
    """Check if both rooms are living rooms"""
    return room1_type == "LivingRoom" and room2_type == "LivingRoom"


def draw_wall(ax, p1, p2, thickness, color='#444', zorder=5):
    """Draw a wall segment"""
    line = LineString([p1, p2])
    if line.length < 0.01:
        return
    
    wall = line.buffer(thickness / 2, cap_style=2, join_style=2)
    coords = list(wall.exterior.coords)
    ax.add_patch(patches.Polygon(coords, facecolor=color, 
                                edgecolor=color, linewidth=0, zorder=zorder))


def draw_door(ax, p1, p2):
    """Draw internal door with swing arc"""
    line = LineString([p1, p2])
    edge_length = line.length
    
    # Position door
    if edge_length < DOOR_WIDTH + 2 * MIN_CORNER_GAP:
        gap = max((edge_length - DOOR_WIDTH) / 2, 0.05)
    else:
        gap = MIN_CORNER_GAP
    
    door_start = line.interpolate(gap)
    door_end = line.interpolate(gap + DOOR_WIDTH)
    
    # Door gap (white)
    door_line = LineString([door_start, door_end])
    door_gap = door_line.buffer(WALL_THICKNESS / 2 + 0.03, cap_style=2)
    coords = list(door_gap.exterior.coords)
    ax.add_patch(patches.Polygon(coords, facecolor='white', 
                                edgecolor='#888', linewidth=0.5, zorder=10))
    
    # Swing arc
    dx = door_end.x - door_start.x
    dy = door_end.y - door_start.y
    base_angle = math.degrees(math.atan2(dy, dx))
    
    arc = patches.Arc((door_start.x, door_start.y),
                     width=2*DOOR_WIDTH, height=2*DOOR_WIDTH,
                     angle=base_angle, theta1=0, theta2=90,
                     linewidth=1.0, color='#555', zorder=11)
    ax.add_patch(arc)
    
    # Swing line
    arc_rad = math.radians(base_angle + 90)
    arc_end_x = door_start.x + DOOR_WIDTH * math.cos(arc_rad)
    arc_end_y = door_start.y + DOOR_WIDTH * math.sin(arc_rad)
    ax.plot([door_start.x, arc_end_x], [door_start.y, arc_end_y],
           linewidth=1.0, color='#555', zorder=11)
    
    return door_line


def draw_entrance_door(ax, p1, p2):
    """Draw entrance door (different style - opens inward)"""
    line = LineString([p1, p2])
    edge_length = line.length
    
    # Center the entrance door
    door_width = min(1.0, edge_length * 0.4)  # Wider entrance
    gap = (edge_length - door_width) / 2
    
    door_start = line.interpolate(gap)
    door_end = line.interpolate(gap + door_width)
    
    # Door gap (lighter to show entrance)
    door_line = LineString([door_start, door_end])
    door_gap = door_line.buffer(BOUNDARY_THICKNESS / 2 + 0.04, cap_style=2)
    coords = list(door_gap.exterior.coords)
    ax.add_patch(patches.Polygon(coords, facecolor='#FFEB99', 
                                edgecolor='#CC9900', linewidth=1.5, zorder=16))
    
    # Add "ENTRANCE" label
    mid_point = door_line.interpolate(0.5, normalized=True)
    dx = door_end.x - door_start.x
    dy = door_end.y - door_start.y
    angle_deg = math.degrees(math.atan2(dy, dx))
    
    ax.text(mid_point.x, mid_point.y, "ENTRANCE", fontsize=8,
            ha='center', va='center', rotation=angle_deg, 
            fontweight='bold', color='#885500', zorder=17)
    
    return door_line


def find_entrance_edge(rooms, width, length):
    """Find the best edge for main entrance (on boundary, in a living room)"""
    for room in rooms:
        if room['roomType'] != 'LivingRoom':
            continue
        
        edges = get_room_edges(room)
        for edge in edges:
            if is_on_boundary(edge, width, length):
                # Prefer edges on the front/bottom of the house (z = 0)
                (x1, z1), (x2, z2) = edge
                if abs(z1) < 0.01 and abs(z2) < 0.01:
                    return edge, room['id']
    
    # If no front edge, return any boundary edge of a living room
    for room in rooms:
        if room['roomType'] != 'LivingRoom':
            continue
        edges = get_room_edges(room)
        for edge in edges:
            if is_on_boundary(edge, width, length):
                return edge, room['id']
    
    return None, None


def generate_architectural_floor_plan_image(house_data: Dict[str, Any]) -> bytes:
    """Generate architectural floor plan image from house data."""
    
    rooms = house_data['rooms']
    edges_list = house_data.get('edges', [])
    
    # Calculate house dimensions from room polygons
    all_x = []
    all_z = []
    for room in rooms:
        for point in room['floorPolygon']:
            all_x.append(point['x'])
            all_z.append(point['z'])
    
    width = max(all_x) - min(all_x)
    length = max(all_z) - min(all_z)
    
    # Create room lookup by id
    room_lookup = {room['id']: room for room in rooms}
    
    # Find entrance location
    entrance_edge, entrance_room = find_entrance_edge(rooms, width, length)
    
    # Create figure
    fig, ax = plt.subplots(figsize=(12, 14))
    fig.patch.set_facecolor('white')
    ax.set_facecolor('white')
    
    # Draw room fills
    for room in rooms:
        coords = [point_tuple(p) for p in room['floorPolygon']]
        ax.add_patch(patches.Polygon(coords, facecolor='#F0F0F0', 
                                    edgecolor='none', zorder=1))
    
    # Collect all edges and classify them
    room_edges = {}
    for room in rooms:
        room_edges[room['id']] = get_room_edges(room)
    
    # Find shared edges with room pair info
    shared_edges = []
    processed = set()
    doors_placed = {}  # Track which room pairs already have doors
    
    for i, room1 in enumerate(rooms):
        for edge1 in room_edges[room1['id']]:
            edge_key = tuple(sorted([edge1[0], edge1[1]]))
            if edge_key in processed:
                continue
            
            # Check if on boundary
            if is_on_boundary(edge1, width, length):
                continue
            
            # Find matching edge in other rooms
            matched = False
            for j, room2 in enumerate(rooms):
                if i >= j:
                    continue
                
                for edge2 in room_edges[room2['id']]:
                    if edges_match(edge1, edge2):
                        shared_edges.append({
                            'edge': edge1,
                            'room1': room1['id'],
                            'room2': room2['id'],
                            'room1_type': room1['roomType'],
                            'room2_type': room2['roomType']
                        })
                        processed.add(edge_key)
                        matched = True
                        break
                
                if matched:
                    break
            
            # Single room edge (not shared, not boundary)
            if not matched and edge_key not in processed:
                shared_edges.append({
                    'edge': edge1,
                    'room1': room1['id'],
                    'room2': None,
                    'room1_type': room1['roomType'],
                    'room2_type': None
                })
                processed.add(edge_key)
    
    # Draw internal walls and doors
    for item in shared_edges:
        edge = item['edge']
        room1_id = item['room1']
        room2_id = item['room2']
        room1_type = item['room1_type']
        room2_type = item['room2_type']
        
        p1, p2 = edge
        
        # Skip wall if both rooms are living rooms
        if room2_id and are_both_living_rooms(room1_type, room2_type):
            continue
        
        # Check if rooms are connected
        if room2_id and are_rooms_connected(room1_id, room2_id, edges_list):
            # Check if door already placed for this pair
            pair_key = tuple(sorted([room1_id, room2_id]))
            
            if pair_key not in doors_placed:
                # Place door on this edge
                door_seg = draw_door(ax, p1, p2)
                doors_placed[pair_key] = True
                
                # Draw wall segments around door
                full_line = LineString([p1, p2])
                ds = Point(door_seg.coords[0])
                de = Point(door_seg.coords[1])
                
                start_dist = full_line.project(ds)
                end_dist = full_line.project(de)
                
                if start_dist > 0.05:
                    seg1_start = full_line.interpolate(0)
                    seg1_end = full_line.interpolate(start_dist)
                    draw_wall(ax, (seg1_start.x, seg1_start.y), 
                             (seg1_end.x, seg1_end.y), WALL_THICKNESS)
                
                if full_line.length - end_dist > 0.05:
                    seg2_start = full_line.interpolate(end_dist)
                    seg2_end = full_line.interpolate(full_line.length)
                    draw_wall(ax, (seg2_start.x, seg2_start.y), 
                             (seg2_end.x, seg2_end.y), WALL_THICKNESS)
            else:
                # Door already placed, draw full wall on this edge
                draw_wall(ax, p1, p2, WALL_THICKNESS)
        else:
            # Draw full wall (no connection)
            draw_wall(ax, p1, p2, WALL_THICKNESS)
    
    # Draw bold boundary with entrance
    if entrance_edge:
        # Draw boundary in segments, skipping the entrance edge
        boundary_edges_to_draw = [
            ((0, 0), (width, 0)),
            ((width, 0), (width, length)),
            ((width, length), (0, length)),
            ((0, length), (0, 0))
        ]
        
        for bedge in boundary_edges_to_draw:
            if edges_match(bedge, entrance_edge):
                # Draw boundary segments around entrance
                p1, p2 = entrance_edge
                full_line = LineString([p1, p2])
                
                # Draw entrance door
                entrance_door = draw_entrance_door(ax, p1, p2)
                
                # Draw boundary segments around entrance
                door_start = Point(entrance_door.coords[0])
                door_end = Point(entrance_door.coords[1])
                
                start_dist = full_line.project(door_start)
                end_dist = full_line.project(door_end)
                
                if start_dist > 0.1:
                    seg_start = full_line.interpolate(0)
                    seg_end = full_line.interpolate(start_dist)
                    ax.plot([seg_start.x, seg_end.x], [seg_start.y, seg_end.y],
                           linewidth=6, color='black', solid_capstyle='butt', zorder=15)
                
                if full_line.length - end_dist > 0.1:
                    seg_start = full_line.interpolate(end_dist)
                    seg_end = full_line.interpolate(full_line.length)
                    ax.plot([seg_start.x, seg_end.x], [seg_start.y, seg_end.y],
                           linewidth=6, color='black', solid_capstyle='butt', zorder=15)
            else:
                # Draw full boundary edge
                ax.plot([bedge[0][0], bedge[1][0]], [bedge[0][1], bedge[1][1]],
                       linewidth=6, color='black', solid_capstyle='butt', zorder=15)
    else:
        # No entrance found, draw full boundary
        boundary = [
            (0, 0), (width, 0), (width, length), (0, length), (0, 0)
        ]
        ax.plot([p[0] for p in boundary], [p[1] for p in boundary],
               linewidth=6, color='black', solid_capstyle='butt', zorder=15)
    
    # Add room labels
    for room in rooms:
        coords = [point_tuple(p) for p in room['floorPolygon']]
        poly = ShapelyPolygon(coords)
        centroid = poly.centroid
        
        area = room.get('area', 0)
        font_size = max(9, min(14, int(math.sqrt(area) * 1.3)))
        
        label = f"{room['roomType']}\n{area:.1f} m²"
        ax.text(centroid.x, centroid.y, label,
               ha='center', va='center', fontsize=font_size,
               fontweight='bold', zorder=20,
               bbox=dict(boxstyle="round,pad=0.35", facecolor='white', 
                        edgecolor='#AAA', linewidth=1.5, alpha=0.95))
    
    # Set plot limits
    margin = 1.5
    ax.set_xlim(-margin, width + margin)
    ax.set_ylim(-margin, length + margin)
    ax.set_aspect('equal')
    ax.axis('off')
    plt.tight_layout()
    
    # Save to bytes
    buf = io.BytesIO()
    plt.savefig(buf, format='png', dpi=150, bbox_inches='tight', facecolor='white')
    buf.seek(0)
    plt.close()

    return buf.getvalue()