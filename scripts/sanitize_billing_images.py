import os
from PIL import Image, ImageDraw, ImageFont

def sanitize_image_2():
    src_path = r"C:\Users\mheng\.gemini\antigravity\brain\514f5de4-a7ab-4294-9f07-9413f444392e\.user_uploaded\media_1795969004385_c2d013d9.jpg"
    out_path = r"public\projects\billing\billing-draft-packing.jpg"
    
    im = Image.open(src_path).convert("RGB")
    draw = ImageDraw.Draw(im)
    
    font_bold = ImageFont.truetype(r"C:\Windows\Fonts\segoeuib.ttf", 9)
    font_regular = ImageFont.truetype(r"C:\Windows\Fonts\segoeui.ttf", 8)
    font_small = ImageFont.truetype(r"C:\Windows\Fonts\segoeui.ttf", 7)
    
    # 1. Top Detail Bar: PARTY NAME (ROYAL SALES JAIPUR)
    # Background: clean white/light
    bg_party = (255, 255, 255)
    draw.rectangle([290, 202, 440, 215], fill=bg_party)
    draw.text((292, 203), "APEX GLOBAL RETAIL", fill=(15, 23, 42), font=font_bold)
    
    # 2. Top Detail Bar: CREATED BY (Lovish Jain (Team Member))
    bg_created = (255, 255, 255)
    draw.rectangle([860, 202, 960, 215], fill=bg_created)
    draw.text((862, 203), "Alex Morgan (Dispatch Lead)", fill=(71, 85, 105), font=font_regular)
    
    # 3. Left Card 1: DL-571
    # Party: ROYAL SALES JAIPUR (around y=382..394)
    bg_card1 = (255, 255, 255)
    draw.rectangle([35, 381, 150, 395], fill=bg_card1)
    draw.text((37, 382), "APEX GLOBAL RETAIL", fill=(15, 23, 42), font=font_bold)
    
    # Created by: Lovish Jain (Team Member) (around y=413..424)
    draw.rectangle([54, 412, 175, 425], fill=bg_card1)
    draw.text((56, 414), "Created by: Alex Morgan (Dispatch)", fill=(71, 85, 105), font=font_small)
    
    # 4. Left Card 2: DL-476
    # Party: LB PATIALA (around y=488..500)
    bg_card2 = (255, 255, 255)
    draw.rectangle([35, 488, 140, 502], fill=bg_card2)
    draw.text((37, 489), "METRO APPARELS", fill=(15, 23, 42), font=font_bold)
    
    # Created by: Vinay (Team Member) (around y=520..532)
    draw.rectangle([54, 520, 175, 533], fill=bg_card2)
    draw.text((56, 521), "Created by: Sam Wilson (Operator)", fill=(71, 85, 105), font=font_small)
    
    # 5. Table Row: Brand (Barbour) (around y=324..336, x=745..785)
    bg_table = (255, 255, 255)
    draw.rectangle([740, 324, 790, 337], fill=bg_table)
    draw.text((745, 325), "APEX", fill=(15, 23, 42), font=font_regular)
    
    im.save(out_path, quality=95)
    print(f"Sanitized Image 2 saved to: {out_path}")

def sanitize_image_3():
    src_path = r"C:\Users\mheng\.gemini\antigravity\brain\514f5de4-a7ab-4294-9f07-9413f444392e\.user_uploaded\media_1795971932448_8b36371b.jpg"
    out_path = r"public\projects\billing\billing-barcode-generator.jpg"
    
    im = Image.open(src_path).convert("RGB")
    draw = ImageDraw.Draw(im)
    
    font_card_val = ImageFont.truetype(r"C:\Windows\Fonts\segoeuib.ttf", 9)
    font_alert = ImageFont.truetype(r"C:\Windows\Fonts\segoeui.ttf", 8)
    
    # 1. Alert bar: Brand: GYM SHARK (around x=415..490, y=193..207)
    bg_alert = im.getpixel((435, 200))
    draw.rectangle([415, 193, 495, 207], fill=bg_alert)
    draw.text((417, 194), "Brand: APEX WEAR", fill=(68, 64, 60), font=font_alert)
    
    # 2. Left Card - Item Name (NIKKER) (around x=50..130, y=377..392)
    bg_item = im.getpixel((55, 385))
    draw.rectangle([50, 377, 130, 392], fill=bg_item)
    draw.text((52, 378), "CARGO SHORTS", fill=(15, 23, 42), font=font_card_val)
    
    # 3. Left Card - Fabric (HARISH PRINT CEMO 123) (around x=50..180, y=425..440)
    bg_fabric = im.getpixel((55, 432))
    draw.rectangle([50, 425, 185, 440], fill=bg_fabric)
    draw.text((52, 426), "PREMIUM COTTON TWILL", fill=(15, 23, 42), font=font_card_val)
    
    # 4. Left Card - Supervisor (Rohit) (around x=50..120, y=471..485)
    bg_super = im.getpixel((55, 478))
    draw.rectangle([50, 471, 120, 485], fill=bg_super)
    draw.text((52, 472), "Demo Lead", fill=(15, 23, 42), font=font_card_val)
    
    # 5. Left Card - Brand (GYM SHARK) (around x=50..130, y=517..532)
    bg_brand = im.getpixel((55, 524))
    draw.rectangle([50, 517, 130, 532], fill=bg_brand)
    draw.text((52, 518), "APEX WEAR", fill=(15, 23, 42), font=font_card_val)
    
    im.save(out_path, quality=95)
    print(f"Sanitized Image 3 saved to: {out_path}")

if __name__ == "__main__":
    sanitize_image_2()
    sanitize_image_3()
