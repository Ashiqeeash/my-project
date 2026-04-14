import os
import re

directory = r'c:\Users\LENOVO\Desktop\ecommerce\vegbea.vercel.app'

replacements = [
    (r'Vegbea', 'vegbea'),
    (r'themesflat.com', 'vegbea.com'),
    (r'Themesflat', 'vegbea'),
    (r'support@Vegbea.com', 'support@vegbea.com'),
    
    # Categories
    (r'>Men<', '>Fruits<'),
    (r'>Women<', '>Vegetables<'),
    (r'>Accessories<', '>Organic Seeds<'),
    (r'>Dress<', '>Leafy Greens<'),
    (r'>Dresses<', '>Root Vegetables<'),
    (r'>Bras<', '>Seasonal Berries<'),
    (r'>Footwear<', '>Fresh Herbs<'),
    (r'>Underwear<', '>Spices & Grains<'),
    (r'>T-shirts<', '>Fresh Produce<'),
    (r'>Shirts<', '>Citrus Fruits<'),
    (r'>Graphic tees<', '>Fresh Apples<'),
    (r'>Plain t-shirts<', '>Seasonal Vegetables<'),
    (r'>Vintage t-shirts<', '>Organic Dairy<'),
    (r'>Band tees<', '>Natural Juices<'),
    (r'>Custom t-shirts<', '>Grains & Nuts<'),
    (r'>Oversized t-shirts<', '>Fresh Herbs<'),
    (r'>Crew neck t-shirts<', '>Exotic Spices<'),
    
    # Titles and Meta
    (r'Multipurpose eCommerce HTML Template', 'Organic Food & Grocery Shop'),
    (r'rings, necklaces, watches, and other accessories', 'fresh fruits, organic vegetables, natural juices, and farm-fresh produce'),
    
    # Sizes -> Weights
    (r'>XS<', '>250g<'),
    (r'>S<', '>500g<'),
    (r'>M<', '>1kg<'),
    (r'>L<', '>2kg<'),
    (r'>XL<', '>5kg<'),
    (r'>2XL<', '>10kg<'),
    (r'>Over size<', '>Bulk Pack<'),
    
    # Specific Product Placeholders
    (r"Women's Short Sleeve V-Neck Activewear T-Shirt Dry-Fit Wicking Yoga Top", "Fresh Organic Red Gala Apples - Crisp and Sweet"),
    (r"UltraSlim Laptop with Retina Display and High-Performance Processor", "Pure Organic Mountain Honey - 100% Raw and Unfiltered"),
    (r"Fashionable oversized hoodie for women", "Fresh Garden Salad Mix - Pre-washed and Ready to Eat"),
    (r"High Visibility T Shirt Short Sleeve Reflective", "Natural Cold-Pressed Orange Juice - No Added Sugar"),
    (r"Queen fashion long sleeve shirt, basic t-shirt", "Artisan Whole Grain Sourdough Bread - Freshly Baked"),
    (r"Lee Women's Wrinkle Free Relaxed Fit Straight Leg Pant", "Organic Extra Virgin Olive Oil - First Cold Press"),
    (r"Women's Summer Oversized T-Shirt Casual Office Fashion", "Seasonal Fruit Basket - Hand-Picked Daily"),
    
    # Banner Texts
    (r'Fall winter collection', 'Spring Farm Harvest'),
    (r'Summer collection', 'Fresh Summer Produce'),
    (r'Up to 50% off Lorem ipsum dolor sit amet, consectetur adipiscing elit', 'Get up to 50% off on all seasonal organic fruits and vegetables this week!'),
]

# Add case insensitive versions for some
replacements += [
    (r'men', 'fruits'),
    (r'women', 'vegetables'),
    (r't-shirt', 'produce'),
    (r'laptop', 'honey'),
]

def process_files():
    for filename in os.listdir(directory):
        if filename.endswith(".html"):
            path = os.path.join(directory, filename)
            with open(path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            new_content = content
            for pattern, replacement in replacements:
                # Using a slightly more robust replacement if it's within tags or as whole words
                new_content = re.sub(pattern, replacement, new_content, flags=re.IGNORECASE if pattern.lower() == pattern else 0)
            
            if new_content != content:
                with open(path, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print(f"Updated {filename}")

if __name__ == "__main__":
    process_files()

