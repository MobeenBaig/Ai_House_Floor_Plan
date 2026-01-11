# Floor Plan Renderer - Client-Side Fallback

## Overview

This implementation provides a robust client-side floor plan rendering solution using D3.js. When the backend Gradio service fails (502 errors, timeouts, etc.), the frontend automatically generates and displays a floor plan using this renderer.

## Files Created/Modified

### New Files:

1. **`frontend/src/components/Generate/FloorPlanRenderer.tsx`**
    - D3.js-based React component for rendering floor plans
    - Features: zoom, pan, walls, doors, room labels, grid background
    - Fully responsive and interactive

2. **`frontend/src/utils/sampleFloorPlanData.ts`**
    - Sample floor plan data for testing
    - Contains two example layouts

3. **`frontend/src/app/test-floorplan/page.tsx`**
    - Standalone test page to preview the renderer
    - Access at: `http://localhost:3000/test-floorplan`

### Modified Files:

1. **`frontend/src/app/generate/page.tsx`**
    - Added `floorPlanLayout` to `Inputs` interface
    - Added `generateFallbackLayout()` function to create simple layouts
    - Updated error handling to use fallback renderer

2. **`frontend/src/components/Generate/GeneratedContent.tsx`**
    - Added conditional rendering: uses `FloorPlanRenderer` when layout exists
    - Falls back to `FloorPlanCanvas` for old/missing data

## How It Works

### Error Flow:

```
1. User submits floor plan request
2. Frontend calls /api/generate
3. Backend/Gradio fails (502, timeout, etc.)
4. Frontend catches error
5. Generates fallback floor plan layout
6. Displays using FloorPlanRenderer component
```

### Data Structure:

```typescript
{
  rooms: [
    {
      id: "bedroom_01",
      roomType: "Bedroom",
      floorPolygon: [
        { x: 0, z: 0 },
        { x: 5, z: 0 },
        { x: 5, z: 4 },
        { x: 0, z: 4 }
      ]
    }
  ],
  edges: [
    ["bedroom_01", "bathroom_01"]
  ]
}
```

## Features

✅ **Automatic Fallback**: When backend fails, frontend generates layout  
✅ **Interactive Visualization**: Zoom and pan with mouse/touch  
✅ **Smart Door Placement**: Doors automatically placed on shared walls  
✅ **Room Labels**: Clear labeling of each room type  
✅ **Grid Background**: Spatial reference for better understanding  
✅ **Responsive Design**: Works on mobile, tablet, and desktop  
✅ **No External Dependencies**: Uses D3.js which is already installed

## Testing

### Test the Renderer:

1. Start the development server:

    ```bash
    cd frontend
    npm run dev
    ```

2. Visit the test page:

    ```
    http://localhost:3000/test-floorplan
    ```

3. Try both sample floor plans to see different layouts

### Test Error Handling:

1. Go to the generate page: `http://localhost:3000/generate`
2. Submit a floor plan request when backend is down
3. You should see the fallback floor plan rendered

## Algorithm

### `generateFallbackLayout()`:

1. Calculates average room area based on total dimensions
2. Places rooms in a grid pattern:
    - Living rooms: 1.5x width, 1.2x height (larger)
    - Bedrooms: 1x width, 1x height (standard)
    - Kitchens: 1x width, 1x height (standard)
    - Bathrooms: 0.7x width, 0.7x height (smaller)
3. Connects adjacent rooms with edges for door placement
4. Returns JSON structure compatible with D3 renderer

### `FloorPlanRenderer` Component:

1. Accepts floor plan data as props
2. Calculates optimal scale to fit viewport
3. Draws walls as lines with proper thickness
4. Identifies shared walls between rooms
5. Adds door arcs on shared walls
6. Places room labels at polygon centroids
7. Enables zoom/pan interaction

## Customization

### Adjust Door Size:

```typescript
// In FloorPlanRenderer.tsx
const DOOR = 0.9; // Change this value (in meters)
```

### Change Wall Color:

```css
/* In FloorPlanRenderer.tsx styles */
.wall {
	stroke: #243b8f; /* Change to any color */
	stroke-width: 6;
}
```

### Modify Room Sizes:

```typescript
// In page.tsx generateFallbackLayout()
roomWidth: Math.min(roomWidth * 1.5, width - currentX); // Adjust multiplier
```

## Future Enhancements

- [ ] Export floor plan as PNG/SVG
- [ ] Add furniture placement
- [ ] 3D visualization option
- [ ] Dimension annotations
- [ ] Area calculations per room
- [ ] Custom color schemes
- [ ] Print-optimized layouts

## Integration with Backend

When backend is working:

- Backend returns `floorPlanLayout` in response
- Frontend uses that data directly
- No fallback generation needed

When backend fails:

- Frontend generates simple layout
- Uses `FloorPlanRenderer` to display
- User still gets a usable floor plan

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Full support with touch gestures

## Dependencies

All dependencies are already installed:

- `d3` v7.9.0
- `@types/d3` v7.4.3
- React 19

## Troubleshooting

**Issue**: Floor plan not displaying  
**Solution**: Check browser console for D3 errors, ensure data has `rooms` and `edges`

**Issue**: Zoom not working  
**Solution**: Make sure SVG is not being blocked by other elements (z-index)

**Issue**: Labels overlapping  
**Solution**: Adjust room sizes in `generateFallbackLayout()`

## License

Part of the AI House Plans project.
