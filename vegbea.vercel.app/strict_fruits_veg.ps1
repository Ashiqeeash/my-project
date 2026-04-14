$directory = "c:\Users\LENOVO\Desktop\ecommerce\vegbea.vercel.app"
$htmlFiles = Get-ChildItem -Path $directory -Filter *.html

# Patterns to remove (including their surrounding tags if possible, or just the content)
# We will focus on removing the <li> and <option> tags that contain these terms.

$termsToRemove = @(
    "Organic Juices", "Organic Grains", "Dairy & Eggs", "Nuts & Seeds", 
    "Herbs & Spices", "Seafood", "Organic Meat", "Bakery", "Honey", 
    "Artisan Whole Grain Sourdough Bread", "Organic Extra Virgin Olive Oil",
    "Grains & Nuts", "Natural Juices", "Exotic Spices", "Organic Dairy",
    "Spices & Grains", "Natural Cold-Pressed Orange Juice", "Pure Organic Mountain Honey"
)

# We also want to make sure the mega menus and sidebars only show Fruits and Vegetables.

foreach ($file in $htmlFiles) {
    Write-Host "Processing $($file.Name)..."
    $content = Get-Content -Path $file.FullName -Raw -Encoding UTF8
    
    $anyChanges = $false

    # Remove <option> tags
    foreach ($term in $termsToRemove) {
        $optionPattern = "(?s)<option[^>]*>\s*$([regex]::Escape($term))\s*</option>"
        if ($content -match $optionPattern) {
            $content = [regex]::Replace($content, $optionPattern, "")
            $anyChanges = $true
        }
    }

    # Remove <li> tags (common in menus)
    foreach ($term in $termsToRemove) {
        $liPattern = "(?s)<li[^>]*>\s*<a[^>]*>.*?$([regex]::Escape($term)).*?</a>\s*</li>"
        if ($content -match $liPattern) {
            $content = [regex]::Replace($content, $liPattern, "")
            $anyChanges = $true
        }
        
        # Simple span version
        $liSpanPattern = "(?s)<li[^>]*>\s*<span>$([regex]::Escape($term))</span>\s*</li>"
        if ($content -match $liSpanPattern) {
            $content = [regex]::Replace($content, $liSpanPattern, "")
            $anyChanges = $true
        }

        # Link inside span version
        $liLinkSpanPattern = "(?s)<li[^>]*>\s*<a[^>]*>\s*<span>$([regex]::Escape($term))</span>\s*</a>\s*</li>"
        if ($content -match $liLinkSpanPattern) {
            $content = [regex]::Replace($content, $liLinkSpanPattern, "")
            $anyChanges = $true
        }
    }

    # Remove specific product cards that might have been renamed to these terms
    # (Checking for the text within product titles/info)
    # This part is trickier, we might just want to replace them with generic "Fresh Vegetable" or "Fresh Fruit"
    
    $replacements = @{
        "Pure Organic Mountain Honey - 100% Raw and Unfiltered" = "Premium Fresh Red Strawberries - Farm Picked"
        "Artisan Whole Grain Sourdough Bread - Freshly Baked" = "Organic Green Lettuce - Crisp and Fresh"
        "Organic Extra Virgin Olive Oil - First Cold Press" = "Fresh Yellow Bell Peppers - Sweet and Crunchy"
        "Natural Cold-Pressed Orange Juice - No Added Sugar" = "Ripe Tropical Mangoes - Sweet and Juicy"
    }

    foreach ($key in $replacements.Keys) {
        if ($content.Contains($key)) {
            $content = $content.Replace($key, $replacements[$key])
            $anyChanges = $true
        }
    }

    if ($anyChanges) {
        $content | Set-Content -Path $file.FullName -Encoding UTF8
        Write-Host "Updated $($file.Name)"
    }
}

