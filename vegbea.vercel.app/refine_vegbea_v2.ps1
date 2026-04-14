
$files = @(
    "index.html",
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
        
        # 1. Update Title (idempotent check)
        if ($content -notmatch '<title>Vegbea - Fresh Fruits & Vegetables</title>') {
            $content = $content -replace '<title>.*?</title>', '<title>Vegbea - Fresh Fruits & Vegetables</title>'
        }
        
        # 2. Update Description
        $content = $content -replace '<meta name="description".*?>', '<meta name="description" content="Vegbea - Premium fresh fruits and vegetables delivered to your doorstep.">'
        
        # 3. Update Branding (vegbea -> Vegbea)
        $content = $content -replace 'vegbea', 'Vegbea'
        $content = $content -replace 'support@vegbea.com', 'support@vegbea.com'
        
        # 4. Clean up "All Departments" Menu (Remove non-veg/fruit items)
        # Handle variations in attribute order and whitespace
        $unwanted = @("Organic Pork", "Organic Rice", "Noodles", "Canned Food", "Mushrooms", "Organic Food & Grocery Shop")
        foreach ($cat in $unwanted) {
            # Matches <li>...cat...</li> across multiple lines
            # match <li> start, any content, cat, any content, </li> end 
            # This is dangerous if not constrained, so we try to match the specific class/structure
            
            # Pattern: <li><a ... > ... cat ... </a></li>
            # We use (?s) for single-line mode (dot matches newline)
            $pattern = '(?s)<li>\s*<a[^>]+>.*?<i[^>]+></i>' + [regex]::Escape($cat) + '\s*</a>\s*</li>'
            
            if ($content -match $pattern) {
                # Write-Host "Removing $cat from $file"
                $content = $content -replace $pattern, ''
            }
        }

        # 5. Clean up "HOME" Mega Menu (make it a simple link to index.html)
        # Handle both sticky and main header
        # Pattern covers <li class="menu-item ..."><a ...>HOME...</a> ... <div class="sub-menu ...">...</div>...</li>
        
        # First, ensure the link is simple
        $content = $content -replace '(?s)<a href="javascript:void\(0\)" class="item-link">HOME<i\s+class="icon icon-caret-down"></i></a>', '<a href="index.html" class="item-link">HOME</a>'
        
        # Second, remove the sub-menu div if it follows the HOME link inside an LI
        # This is tricky with regex. Let's look for the specific div class "mega-home"
        
        # Remove the div with class "sub-menu mega-menu mega-home" and its content
        # We assume the div ends with </div></div></li> based on observation, but that's risky.
        # Better: Replace the specific block we know exists.
        
        # Remove entire meta-home block
        $content = $content -replace '(?s)<div class="sub-menu mega-menu mega-home">.*?View all demos.*?</div>\s*</div>\s*</div>', ''
        
        # 6. Remove "Recent Products" block with laptop
        if ($content -match "UltraSlim Laptop") {
             $content = $content -replace '(?s)<li class="prd-recent hover-img">.*?UltraSlim.*?</li>', ''
             # Also clean up the ul if empty? No, checking specific item is safer.
        }

        # 7. Update Logo Alt
        $content = $content -replace 'alt="LOGO"', 'alt="Vegbea"'
        
        # 8. Address
        $content = $content -replace '(?s)Address:.*?United States', 'Address: 123 Fresh Lane, Veggie Town, USA'
        
        # 9. Generic "Organic Store" text replacements
        $content = $content -replace 'Organic Food & Grocery Shop', 'Fresh Fruits & Vegetables Shop'

        # 10. Fix double links issue possibly introduced
        $content = $content -replace '(?s)<a href="index.html" class="item-link">HOME</a>\s*<div class="sub-menu mega-menu mega-home">', '<a href="index.html" class="item-link">HOME</a>'

        Set-Content -Path $path -Value $content -Encoding UTF8
        Write-Host "Updated $file"
    } else {
        Write-Host "File not found: $path"
    }
}

