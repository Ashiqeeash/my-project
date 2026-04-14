
import os
import re

# Files to update
files_to_update = [
    'home-organic.html',
    'shop-default.html',
    'product-detail.html',
    'view-cart.html',
    'checkout.html',
    'wishlist.html',
    'contact-us.html',
    'about-us.html'
]

# Base directory
base_dir = r"c:\Users\LENOVO\Desktop\ecommerce\vegbea.vercel.app"

def update_file(filename):
    filepath = os.path.join(base_dir, filename)
    if not os.path.exists(filepath):
        print(f"File not found: {filename}")
        return

    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Update Title
    content = re.sub(r'<title>.*?</title>', '<title>Vegbea - Fresh Fruits & Vegetables</title>', content)

    # 2. Update Description
    content = re.sub(
        r'<meta name="description".*?>', 
        '<meta name="description" content="Vegbea - Premium fresh fruits and vegetables delivered to your doorstep.">', 
        content, 
        flags=re.DOTALL
    )

    # 3. Update Branding (vegbea -> Vegbea)
    content = re.sub(r'vegbea', 'Vegbea', content, flags=re.IGNORECASE)
    content = re.sub(r'support@vegbea.com', 'support@vegbea.com', content)

    # 4. Clean up "All Departments" Menu (Remove non-veg/fruit items)
    # Remove Pork, Rice, Noodles, Canned Food
    # We look for the structure <li><a ...><i class="icon icon-ponk"></i>Organic Pork</a></li> and remove it
    
    unwanted_cats = ['Organic Pork', 'Organic Rice', 'Noodles', 'Canned Food', 'Mushrooms'] 
    for cat in unwanted_cats:
        # Regex to match the list item containing the category text
        pattern = r'<li><a href="[^"]+" class="nav-category_link h5"><i\s+class="[^"]+"></i>' + re.escape(cat) + r'</a>\s*</li>'
        content = re.sub(pattern, '', content)

    # 5. Clean up "HOME" Mega Menu
    # Remove the entire sub-menu div for HOME and just make it a link
    content = re.sub(
        r'<li class="menu-item">\s*<a href="javascript:void\(0\)" class="item-link">HOME<i\s+class="icon icon-caret-down"></i></a>\s*<div class="sub-menu mega-menu mega-home">.*?</div>\s*</div>\s*</li>',
        '<li class="menu-item"><a href="index.html" class="item-link">HOME</a></li>',
        content,
        flags=re.DOTALL
    )
    # Alternative pattern if the first one fails due to spacing/structure variations
    if 'mega-home' in content:
        # Try to find the start of the LI and replace it
        start_marker = '<li class="menu-item">\s*<a href="javascript:void\(0\)" class="item-link">HOME<i'
        end_marker = 'Home Book</a>\s*</div>\s*</div>\s*<div class="text-center">.*?</div>\s*</div>\s*</div>\s*</li>'
        # This is too complex for regex. Let's just hide the megamenu via CSS class or replace the innerHTML if possible.
        # Simpler approach: Replace the specific content inside the mega menu with nothing or just remove the megamenu logic.
        
        # Let's search for "Home Fashion 1" and remove the whole block if possible.
        # Actually, let's just make the HOME link point to index.html and remove the hover menu trigger (class="sub-menu")
        pass

    # Simplified HOME menu replacement (aggressive)
    content = re.sub(r'<a href="javascript:void\(0\)" class="item-link">HOME<i\s+class="icon icon-caret-down"></i></a>', '<a href="index.html" class="item-link">HOME</a>', content)
    # Now remove the sub-menu div that immediately follows, but this is hard with regex. 
    # Instead, we can look for the "mega-menu mega-home" div and replace it with empty string.
    content = re.sub(r'<div class="sub-menu mega-menu mega-home">.*?</div>\s*</li>', '</li>', content, flags=re.DOTALL)


    # 6. Remove "Recent Products" block in SHOP mega menu that has "UltraSlim Laptop"
    # Search for "UltraSlim"
    if 'UltraSlim' in content:
         content = re.sub(r'<li class="prd-recent hover-img">.*?UltraSlim.*?</li>', '', content, flags=re.DOTALL)
    
    # 7. Update Logo Alt Text
    content = re.sub(r'alt="LOGO"', 'alt="Vegbea"', content)

    # 8. Force API to local (in case it was hardcoded otherwise, though we saw it in api-connector.js)
    # content = re.sub(r'http://.*?/api', 'http://127.0.0.1:5000/api', content) 

    # 9. Clean up Footer text
    content = re.sub(r'Address:.*?United States', 'Address: 123 Fresh Lane, Veggie Town, USA', content, flags=re.DOTALL)
    
    # 10. Replace "Organic Store" text variations
    content = re.sub(r'Organic Food & Grocery Shop', 'Fresh Fruits & Vegetables Shop', content)

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Updated {filename}")

for f in files_to_update:
    update_file(f)

# Also rename home-organic.html to index.html
if os.path.exists(os.path.join(base_dir, 'home-organic.html')):
    if os.path.exists(os.path.join(base_dir, 'index.html')):
        os.remove(os.path.join(base_dir, 'index.html'))
    os.rename(os.path.join(base_dir, 'home-organic.html'), os.path.join(base_dir, 'index.html'))
    print("Renamed home-organic.html to index.html")


