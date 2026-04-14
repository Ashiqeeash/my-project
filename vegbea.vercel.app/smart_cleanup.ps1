$directory = "c:\Users\LENOVO\Desktop\ecommerce\vegbea.vercel.app"
$htmlFiles = Get-ChildItem -Path $directory -Filter *.html

$brandingReplacements = @{
    "Vegbea" = "vegbea"
    "themesflat.com" = "vegbea.com"
    "Themesflat" = "vegbea"
    "support@Vegbea.com" = "support@vegbea.com"
    "Multipurpose eCommerce HTML Template" = "Organic Food & Grocery Shop"
}

# Terms to remove (categories and items)
$termsToRemove = @(
    "Organic Juices", "Juices", "Organic Grains", "Grains", "Dairy & Eggs", "Dairy", "Eggs", 
    "Nuts & Seeds", "Nuts", "Seeds", "Herbs & Spices", "Herbs", "Spices", 
    "Seafood", "Organic Meat", "Meat", "Bakery", "Honey", "Bread", "Oil", 
    "Natural Juices", "Exotic Spices", "Organic Dairy",
    "Spices & Grains", "Natural Cold-Pressed Orange Juice", 
    "Pure Organic Mountain Honey", "Artisan Whole Grain Sourdough Bread", 
    "Organic Extra Virgin Olive Oil",
    "Apple products", "Audio Equipments", "Camera & Video", "Game & Room Furniture",
    "Gaming Accessories", "Headphone", "Laptop & Tablet", "Server & Workstation",
    "Smartphone", "Smartwatch", "Storage & Digital Devices", "Accessories"
)

# Text replacements for things that can't be removed (like headers in product cards)
$textReplacements = @{
    "Organic Meat" = "Root Vegetable"
    "Seafood" = "Leafy Greens"
    "Bakery" = "Fresh Fruits"
    "Dairy & Eggs" = "Seasonal Veg"
    "Nuts & Seeds" = "Organic Seeds"
    "Herbs & Spices" = "Fresh Herbs"
    "Organic Juices" = "Fruit Bundle"
    "Organic Grains" = "Vegetable Box"
    "Pure Organic Mountain Honey" = "Premium Organic Carrots"
    "Artisan Whole Grain Sourdough Bread" = "Fresh Spinach Bunch"
    "Organic Extra Virgin Olive Oil" = "Organic Tomatoes"
    "Natural Cold-Pressed Orange Juice" = "Fresh Squeezed Citrus"
}

foreach ($file in $htmlFiles) {
    Write-Host "Processing $($file.Name)..."
    
    try {
        $content = Get-Content -Path $file.FullName -Raw -Encoding UTF8
    } catch {
        Write-Host "Error reading $($file.Name): $_"
        continue
    }

    $originalLength = $content.Length
    $anyChanges = $false

    # 1. Branding (essential for home-organic.html which was reverted)
    foreach ($key in $brandingReplacements.Keys) {
        if ($content.Contains($key)) {
            $content = $content.Replace($key, $brandingReplacements[$key])
            $anyChanges = $true
        }
    }

    # 2. Text Replacements
    foreach ($key in $textReplacements.Keys) {
        if ($content.Contains($key)) {
            $content = $content.Replace($key, $textReplacements[$key])
            $anyChanges = $true
        }
    }

    # 3. Smart Regex Removal
    # We use a non-backtracking approach: (?:(?!Tag).)*? matches content without crossing the closing tag.
    
    foreach ($term in $termsToRemove) {
        $termPath = [regex]::Escape($term)
        
        # Remove <option> items
        # Matches <option ...>...Term...</option>
        $optionPattern = "(?is)<option[^>]*>(?:(?!</option>).)*?$termPath(?:(?!</option>).)*?</option>"
        if ($content -match $optionPattern) {
            $content = [regex]::Replace($content, $optionPattern, "")
            $anyChanges = $true
        }

        # Remove <li> menu items
        # Matches <li ...> ... <a ...> ... Term ... </a> ... </li>
        # This is more complex. We try to match the <li> that contains the link with the term.
        # We assume standard formatting where <li> contains the <a>.
        
        # Regex explanation:
        # <li[^>]*>           Match opening li
        # (?:(?!</li>).)*?    Match content inside li, but STOP if we see </li> (safety)
        # >\s*$termPath\s*<   Match the term strictly inside > < (like in span or a) OR just loose match?
        # Let's stick to loose match of term inside the LI block.
        
        $liPattern = "(?is)<li[^>]*>(?:(?!</li>).)*?$termPath(?:(?!</li>).)*?</li>"
        
        # We need to be careful. If we match "Nuts", do we match "Nuts & Seeds"? Yes.
        # This reduces the loop count needed if we have broad terms.
        
        # To avoid performance hit, we only run regex if the term is present
        if ($content.Contains($term)) {
             $content = [regex]::Replace($content, $liPattern, "")
             $anyChanges = $true
        }
    }

    # 4. Remove empty <ul> or 'Features' lists that might be left empty? 
    # (Optional, might be too risky for regex)

    if ($content.Length -lt ($originalLength * 0.5)) {
        Write-Warning "File $($file.Name) truncated significantly! Skipping save."
        continue
    }

    if ($anyChanges) {
        $content | Set-Content -Path $file.FullName -Encoding UTF8
        Write-Host "Updated $($file.Name)"
    }
}

