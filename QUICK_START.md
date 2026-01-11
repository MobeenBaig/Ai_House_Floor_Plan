# 🚀 Quick Start Guide - Floor Plan Renderer

## What Was Built

A complete client-side floor plan rendering solution using D3.js that automatically generates and displays floor plans when your backend fails.

---

## ⚡ Quick Start (3 Steps)

### Step 1: Start the Development Server

```bash
cd frontend
npm run dev
```

### Step 2: Test the Renderer

Open your browser and visit:

```
http://localhost:3000/test-floorplan
```

You should see:

- ✅ Two sample floor plans you can switch between
- ✅ Interactive zoom and pan controls
- ✅ Export buttons (PNG and SVG)

### Step 3: Test Error Handling

1. Visit: `http://localhost:3000/generate`
2. Enter your floor plan requirements
3. Click "Generate Floor Plan"
4. If the backend is down or fails, you'll see:
   - ❌ An error notification
   - ✅ A fallback floor plan automatically generated and displayed

---

## 📦 What's Included

### New Components

1. **FloorPlanRenderer** - D3.js visualization component
2. **Export utilities** - PNG/SVG download functions
3. **Fallback generator** - Creates layouts when backend fails
4. **Test page** - Interactive demo environment

### Features

- ✅ Interactive zoom and pan
- ✅ Automatic door placement on shared walls
- ✅ Room labeling
- ✅ Grid background
- ✅ Export to PNG/SVG
- ✅ Mobile responsive
- ✅ Error fallback system

---

## 🎯 How It Works

### When Backend Works

```
User Request → Backend API → Floor Plan Data → D3 Renderer → Display
```

### When Backend Fails (NEW!)

```
User Request → Backend Error → Generate Fallback → D3 Renderer → Display
                                                               ↓
                                                         Export Option
```

---

## 📱 Test URLs

| URL                                    | Purpose                    |
| -------------------------------------- | -------------------------- |
| `http://localhost:3000/test-floorplan` | Test renderer with samples |
| `http://localhost:3000/generate`       | Main generation page       |

---

## 🎨 What You'll See

### Test Page Features:

1. **Sample Floor Plans**

   - Sample 1: 4 rooms (simple layout)
   - Sample 2: 7 rooms (complex layout)

2. **Interactive Controls**

   - Mouse wheel: Zoom in/out
   - Click + Drag: Pan around
   - Reset: Refresh the page

3. **Export Options**
   - 📥 Export PNG: Download as image file
   - 📥 Export SVG: Download as vector file

### Generate Page (When Backend Fails):

1. Error notification appears
2. Fallback floor plan is automatically created
3. D3.js renderer displays the plan
4. Export button becomes available

---

## 🔧 Customization Quick Tips

### Change Colors

**File**: `frontend/src/components/Generate/FloorPlanRenderer.tsx`

```css
.wall {
	stroke: #243b8f; /* Blue walls - change to any color */
}

.label {
	fill: #243b8f; /* Blue text - change to any color */
}
```

### Adjust Room Sizes

**File**: `frontend/src/app/generate/page.tsx`

Find `generateFallbackLayout()` and adjust multipliers:

```typescript
// Make living rooms bigger (change 1.5 to 2.0)
const w = Math.min(roomWidth * 1.5, width - currentX);

// Make bathrooms smaller (change 0.7 to 0.5)
const w = Math.min(roomWidth * 0.7, width - currentX);
```

---

## 📊 File Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── generate/page.tsx           (✏️ Modified - added fallback)
│   │   └── test-floorplan/page.tsx     (✨ New - test environment)
│   ├── components/
│   │   └── Generate/
│   │       ├── FloorPlanRenderer.tsx   (✨ New - D3 renderer)
│   │       └── GeneratedContent.tsx    (✏️ Modified - export + render)
│   └── utils/
│       ├── floorPlanUtils.ts           (✨ New - export functions)
│       └── sampleFloorPlanData.ts      (✨ New - test data)
├── FLOORPLAN_RENDERER_README.md        (📖 Technical docs)
└── ...

Project Root/
├── IMPLEMENTATION_SUMMARY.md           (📖 Quick overview)
└── COMPLETE_GUIDE.md                   (📖 Full guide)
```

---

## ✅ Verification Checklist

After starting the server, verify:

- [ ] Test page loads at `/test-floorplan`
- [ ] Sample floor plans render correctly
- [ ] Zoom works (scroll mouse wheel)
- [ ] Pan works (click and drag)
- [ ] Export PNG downloads a file
- [ ] Export SVG downloads a file
- [ ] Generate page loads at `/generate`
- [ ] Fallback generates when backend fails
- [ ] Export button appears with fallback data

---

## 🆘 Quick Troubleshooting

### Issue: "Page not found"

**Solution**: Make sure you're running the dev server (`npm run dev`)

### Issue: "Floor plan not rendering"

**Solution**:

- Check browser console for errors
- Verify you're using a modern browser (Chrome, Firefox, Safari, Edge)

### Issue: "Export not working"

**Solution**:

- Check that the floor plan is rendered first
- Try a different browser
- Check browser console for errors

### Issue: "Fallback not generating"

**Solution**:

- Check that the backend is actually failing
- Look for error toast notification
- Check browser console for logs

---

## 📚 Documentation Links

- **Complete Guide**: `COMPLETE_GUIDE.md` - Full documentation
- **Technical Docs**: `frontend/FLOORPLAN_RENDERER_README.md` - API details
- **Summary**: `IMPLEMENTATION_SUMMARY.md` - Quick reference

---

## 🎓 Usage Examples

### Using the Renderer in Your Component

```tsx
import { FloorPlanRenderer } from "@/components/Generate/FloorPlanRenderer";

function MyComponent() {
	const floorPlanData = {
		rooms: [
			{
				id: "bedroom_01",
				roomType: "Bedroom",
				floorPolygon: [
					{ x: 0, z: 0 },
					{ x: 5, z: 0 },
					{ x: 5, z: 4 },
					{ x: 0, z: 4 },
				],
			},
		],
		edges: [["bedroom_01", "bathroom_01"]],
	};

	return <FloorPlanRenderer data={floorPlanData} />;
}
```

### Exporting a Floor Plan

```tsx
import { useRef } from "react";
import {
	FloorPlanRenderer,
	FloorPlanRendererRef,
} from "@/components/Generate/FloorPlanRenderer";
import { exportFloorPlanAsPNG } from "@/utils/floorPlanUtils";

function MyComponent() {
	const rendererRef = useRef<FloorPlanRendererRef>(null);

	const handleExport = () => {
		const svg = rendererRef.current?.getSVGElement();
		if (svg) {
			exportFloorPlanAsPNG(svg, "my-floor-plan");
		}
	};

	return (
		<>
			<FloorPlanRenderer ref={rendererRef} data={data} />
			<button onClick={handleExport}>Export PNG</button>
		</>
	);
}
```

---

## 🎉 Success!

If you can see the floor plans on the test page and they're interactive, **everything is working correctly!**

**Next Steps:**

1. Try generating a floor plan on the main page
2. Test the error fallback (by stopping the backend)
3. Customize colors and sizes to match your design
4. Export some floor plans as images

---

## 💬 Need Help?

Check these files for more information:

- `COMPLETE_GUIDE.md` - Comprehensive documentation
- `frontend/FLOORPLAN_RENDERER_README.md` - Technical details
- Browser console - For debugging information

---

**Happy Floor Planning! 🏠✨**
