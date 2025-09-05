# Images Directory

## Robotic Hand Background Image

To add the robotic hand image to the Hero section background:

1. Save your `robotic-hand.png` image to this directory
2. The image should be named exactly: `robotic-hand.png`
3. Recommended image specifications:
   - Format: PNG (for transparency support)
   - Resolution: At least 1920x1080px for good quality
   - File size: Under 2MB for optimal performance

The image will automatically appear as a subtle background element in the Hero section with:
- 10% opacity for subtle effect
- Positioned on the right side
- Responsive sizing
- Proper layering behind the content

## Current Background Setup

The Hero component is configured to use this image with:
- `backgroundPosition: 'center right'` - positions the image on the right side
- `backgroundSize: 'contain'` - maintains aspect ratio
- `opacity-10` - subtle 10% opacity for background effect
