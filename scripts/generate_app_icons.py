import os
import math
from PIL import Image, ImageDraw, ImageFont

PUBLIC_DIR = r"c:\Users\mheng\PORTFOLIO NEW\public"

def create_pg_monogram_icon(size=512):
    # Create high-res base image with RGBA
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Padding and geometry
    pad = int(size * 0.06)
    radius = int(size * 0.22)
    box = [pad, pad, size - pad, size - pad]

    # Draw squircle background (deep cyber dark #080c14)
    # First outer glowing border
    for i in range(int(size * 0.02), 0, -1):
        alpha = int(40 * (1 - i / (size * 0.02)))
        expand = [box[0] - i, box[1] - i, box[2] + i, box[3] + i]
        draw.rounded_rectangle(expand, radius=radius + i, fill=(99, 102, 241, alpha))

    # Inner dark background
    draw.rounded_rectangle(box, radius=radius, fill=(8, 12, 20, 255), outline=(99, 102, 241, 230), width=int(size * 0.016))

    # Gradient accent arc / highlight line on top
    accent_box = [box[0] + int(size * 0.04), box[1] + int(size * 0.04), box[2] - int(size * 0.04), box[3] - int(size * 0.04)]
    
    # Try to load high quality bold font
    font_paths = [
        r"C:\Windows\Fonts\segoeuib.ttf",
        r"C:\Windows\Fonts\arialbd.ttf",
        r"C:\Windows\Fonts\calibrib.ttf",
    ]
    font = None
    font_size = int(size * 0.42)
    for p in font_paths:
        if os.path.exists(p):
            try:
                font = ImageFont.truetype(p, font_size)
                break
            except Exception:
                pass
    if font is None:
        font = ImageFont.load_default()

    text = "PG"
    # Measure text bounding box
    bbox = draw.textbbox((0, 0), text, font=font)
    text_w = bbox[2] - bbox[0]
    text_h = bbox[3] - bbox[1]

    # Center text
    x = (size - text_w) / 2 - bbox[0]
    y = (size - text_h) / 2 - bbox[1] - int(size * 0.02)

    # Draw subtle text glow
    for off_x, off_y in [(-2, 0), (2, 0), (0, -2), (0, 2), (-1, -1), (1, 1)]:
        draw.text((x + off_x, y + off_y), text, font=font, fill=(139, 92, 246, 120))

    # Draw main gradient-like text
    # In Pillow, we can draw the text and shade it
    draw.text((x, y), text, font=font, fill=(240, 244, 255, 255))

    # Small neon indicator dot at bottom right inside the card
    dot_radius = int(size * 0.035)
    dot_center = (box[2] - int(size * 0.12), box[3] - int(size * 0.12))
    # Dot glow
    for r in range(dot_radius + int(size * 0.02), dot_radius, -1):
        alpha = int(60 * (1 - (r - dot_radius) / (size * 0.02)))
        draw.ellipse([dot_center[0] - r, dot_center[1] - r, dot_center[0] + r, dot_center[1] + r], fill=(52, 211, 153, alpha))
    # Emerald green dot
    draw.ellipse([dot_center[0] - dot_radius, dot_center[1] - dot_radius, dot_center[0] + dot_radius, dot_center[1] + dot_radius], fill=(52, 211, 153, 255))

    return img

def create_photo_icon(size=512):
    photo_path = os.path.join(PUBLIC_DIR, "profile.jpg")
    if not os.path.exists(photo_path):
        return None
    
    photo = Image.open(photo_path).convert("RGBA")
    
    # Target square
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    pad = int(size * 0.06)
    radius = int(size * 0.22)
    box = [pad, pad, size - pad, size - pad]

    # Crop photo to square from center-top (face)
    pw, ph = photo.size
    min_dim = min(pw, ph)
    left = (pw - min_dim) // 2
    top = int(ph * 0.05)
    if top + min_dim > ph:
        top = 0
    photo_sq = photo.crop((left, top, left + min_dim, top + min_dim))
    
    inner_w = box[2] - box[0]
    inner_h = box[3] - box[1]
    photo_sq = photo_sq.resize((inner_w, inner_h), Image.Resampling.LANCZOS)

    # Mask for rounded corners
    mask = Image.new("L", (inner_w, inner_h), 0)
    mask_draw = ImageDraw.Draw(mask)
    mask_draw.rounded_rectangle([0, 0, inner_w, inner_h], radius=radius, fill=255)

    # Paste photo into img
    img.paste(photo_sq, (box[0], box[1]), mask)

    # Border ring
    border_draw = ImageDraw.Draw(img)
    border_draw.rounded_rectangle(box, radius=radius, outline=(99, 102, 241, 240), width=int(size * 0.02))

    return img

def main():
    os.makedirs(PUBLIC_DIR, exist_ok=True)
    
    # 1. Generate PG Monogram icons
    print("Generating PG Monogram App Icons...")
    icon512 = create_pg_monogram_icon(512)
    icon512.save(os.path.join(PUBLIC_DIR, "icon-512.png"), "PNG")
    
    icon192 = icon512.resize((192, 192), Image.Resampling.LANCZOS)
    icon192.save(os.path.join(PUBLIC_DIR, "icon-192.png"), "PNG")

    apple_icon = icon512.resize((180, 180), Image.Resampling.LANCZOS)
    apple_icon.save(os.path.join(PUBLIC_DIR, "apple-touch-icon.png"), "PNG")

    fav32 = icon512.resize((32, 32), Image.Resampling.LANCZOS)
    fav32.save(os.path.join(PUBLIC_DIR, "favicon-32x32.png"), "PNG")

    fav16 = icon512.resize((16, 16), Image.Resampling.LANCZOS)
    fav16.save(os.path.join(PUBLIC_DIR, "favicon-16x16.png"), "PNG")

    # 2. Also generate Photo-based icons in case user prefers photo
    photo_icon = create_photo_icon(512)
    if photo_icon:
        photo_icon.save(os.path.join(PUBLIC_DIR, "icon-photo-512.png"), "PNG")
        photo_icon.resize((192, 192), Image.Resampling.LANCZOS).save(os.path.join(PUBLIC_DIR, "icon-photo-192.png"), "PNG")

    # 3. Generate high quality favicon.svg with PG Monogram
    svg_content = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#6366f1"/>
      <stop offset="50%" stop-color="#8b5cf6"/>
      <stop offset="100%" stop-color="#ec4899"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#8b5cf6" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#080c14" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="64" height="64" rx="16" fill="#080c14"/>
  <rect x="2" y="2" width="60" height="60" rx="14" fill="none" stroke="url(#grad)" stroke-width="2.5"/>
  <circle cx="32" cy="32" r="28" fill="url(#glow)"/>
  <text x="32" y="42" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-weight="800" font-size="26" text-anchor="middle" fill="#ffffff" letter-spacing="-0.5">PG</text>
  <circle cx="50" cy="50" r="3.5" fill="#34d399"/>
</svg>"""
    with open(os.path.join(PUBLIC_DIR, "favicon.svg"), "w", encoding="utf-8") as f:
        f.write(svg_content)

    print("App icons and favicon.svg successfully generated!")

if __name__ == "__main__":
    main()
