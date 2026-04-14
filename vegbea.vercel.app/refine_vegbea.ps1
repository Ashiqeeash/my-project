
$files = @(
    "home-organic.html",
    "shop-default.html",
    "product-detail.html",
    "view-cart.html",
    "checkout.html",
    "wishlist.html",
    "contact-us.html",
    "about-us.html"
)

$baseDir = "c:\Users\LENOVO\Desktop\ecommerce\vegbea.vercel.app"

foreach ($file in $files) {
    $path = Join-Path $baseDir $file
    if (Test-Path $path) {
        $content = Get-Content $path -Raw
        
        # 1. Update Title
        $content = $content -replace '<title>.*?</title>', '<title>Vegbea - Fresh Fruits & Vegetables</title>'
        
        # 2. Update Description
        $content = $content -replace '<meta name="description".*?>', '<meta name="description" content="Vegbea - Premium fresh fruits and vegetables delivered to your doorstep.">'
        
        # 3. Update Branding (vegbea -> Vegbea)
        $content = $content -replace 'vegbea', 'Vegbea'
        $content = $content -replace 'support@vegbea.com', 'support@vegbea.com'
        
        # 4. Clean up "All Departments" Menu (Remove non-veg/fruit items)
        $unwanted = @("Organic Pork", "Organic Rice", "Noodles", "Canned Food", "Mushrooms")
        foreach ($cat in $unwanted) {
            # Regex to match list item containing the category text
            $pattern = '(?s)<li><a class="nav-category_link h5" href="[^"]+"><i class="[^"]+"></i>' + [regex]::Escape($cat) + '</a>\s*</li>'
             $content = $content -replace $pattern, ''
        }

        # 5. Clean up "HOME" Mega Menu (make it a simple link to index.html)
        # Using a simpler replace strategy: find the HOME link and remove the following mega-menu div
        
        # Replace the HOME link structure first
        $content = $content -replace '<a href="javascript:void\(0\)" class="item-link">HOME<i\s+class="icon icon-caret-down"></i></a>', '<a href="index.html" class="item-link">HOME</a>'
        
        # Remove the mega menu div that follows (assuming standard structure)
        $content = $content -replace '(?s)<div class="sub-menu mega-menu mega-home">.*?</div>\s*</div>\s*</li>', '</li>'
        
        # 6. Remove "Recent Products" block with laptop
        $content = $content -replace '(?s)<li class="prd-recent hover-img">.*?UltraSlim.*?</li>', ''

        # 7. Update Logo Alt
        $content = $content -replace 'alt="LOGO"', 'alt="Vegbea"'
        
        # 8. Address
        $content = $content -replace '(?s)Address:.*?United States', 'Address: 123 Fresh Lane, Veggie Town, USA'
        
        # 9. Generic "Organic Store" text
        $content = $content -replace 'Organic Food & Grocery Shop', 'Fresh Fruits & Vegetables Shop'

        Set-Content -Path $path -Value $content -Encoding UTF8
        Write-Host "Updated $file"
    } else {
        Write-Host "File not found: $file"
    }
}

# Rename home-organic.html to index.html
$source = Join-Path $baseDir "home-organic.html"
$dest = Join-Path $baseDir "index.html"

if (Test-Path $source) {
    if (Test-Path $dest) {
        Remove-Item $dest -Force
    }
    Rename-Item $source "index.html"
    Write-Host "Renamed home-organic.html to index.html"
}

