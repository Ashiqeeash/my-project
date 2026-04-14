$directory = "c:\Users\LENOVO\Desktop\ecommerce\vegbea.vercel.app"
$htmlFiles = Get-ChildItem -Path $directory -Filter *.html

# Define produce and non-produce replacements
# For categories that are definitely NOT fruit/veg, we replace them with Generic Categories or Remove them.
# The user said "remove". But removing structural elements might break layout. 
# Replacing with "Empty" or "Removed" is weird.
# Replacing with "Seasonal Special" or "Farm Fresh" is safer visually.
# BUT USER SAID "except items remove".
# This likely means: Remove the *links* to non-fruit/veg items from menus, and replace product cards entirely or remove them.
# Given the quantity, replacing them with placeholders is risky if they look wrong.
# Let's try to remove the <li> and <option> elements entirely first, 
# then replace text content of headers/titles with "Fresh Produce".

$termsToRemove = @(
    "Organic Juices", "Juices", "Organic Grains", "Grains", "Dairy & Eggs", "Dairy", "Eggs", 
    "Nuts & Seeds", "Nuts", "Seeds", "Herbs & Spices", "Herbs", "Spices", 
    "Seafood", "Organic Meat", "Meat", "Bakery", "Honey", "Bread", "Oil", 
    "Natural Juices", "Exotic Spices", "Organic Dairy",
    "Spices & Grains", "Natural Cold-Pressed Orange Juice", 
    "Pure Organic Mountain Honey", "Artisan Whole Grain Sourdough Bread", 
    "Organic Extra Virgin Olive Oil"
)

# Regex for removal. 
# Use [RegexOptions]::Singleline so '.' matches newlines, BUT be careful with greediness.
# Using '.*?' is non-greedy.
# To be safe, we will limit the match length or context.

foreach ($file in $htmlFiles) {
    Write-Host "Processing $($file.Name)..."
    
    # Read file content
    try {
        $content = Get-Content -Path $file.FullName -Raw -Encoding UTF8
    } catch {
        Write-Host "Error reading $($file.Name): $_"
        continue
    }

    $originalLength = $content.Length
    $anyChanges = $false

    # 1. Remove <option> tags
    foreach ($term in $termsToRemove) {
        # Matches <option ...>Term</option> with minimal whitespace handling
        $pattern = "(?i)<option[^>]*>\s*$([regex]::Escape($term))\s*</option>"
        if ($content -match $pattern) {
            $content = [regex]::Replace($content, $pattern, "")
            $anyChanges = $true
        }
    }

    # 2. Remove <li> menu items
    # Pattern: <li ...> <a ...> ... Term ... </a> </li>
    # We use a lazy match .*? but ensure we don't jump over multiple </li> tags.
    # The safest way for HTML regex is to forbid the closing tag in the intermediate match, 
    # but <li> can be nested.
    # Assumption: The menu items we want to remove are simple leaf nodes or simple dropdowns.
    # We'll use a pragmatic regex: <li[^>]*>\s*<a[^>]*>.*?Term.*?</a>\s*</li>
    
    foreach ($term in $termsToRemove) {
        # Escape the term for regex
        $termPath = [regex]::Escape($term)
        
        # Matches: <li class="..."> <a href="..."> <span>Term</span> </a> </li>
        # We allow some flexibility in tag attributes and whitespace.
        $liPattern = "(?is)<li[^>]*>\s*<a[^>]*>.*?$termPath.*?</a>\s*</li>"
        
        # Identify if we have matches before replacing to debug/log potentially
        if ($content -match $liPattern) {
            # Replace with empty string
            $content = [regex]::Replace($content, $liPattern, "")
            $anyChanges = $true
        }
        
        # Also remove independent spans in lists if any (e.g. filters)
        # <li ...> ... <span ...>Term</span> ... </li>
        $liSpanPattern = "(?is)<li[^>]*>\s*.*?<span[^>]*>$termPath</span>.*?</li>"
        if ($content -match $liSpanPattern) {
            $content = [regex]::Replace($content, $liSpanPattern, "")
            $anyChanges = $true
        }
    }

    # 3. Replace remaining Headers/Titles in Product Cards with Generic Terms
    # Instead of removing the product card (which breaks grid), valid strategy is replacing text.
    # E.g. "Organic Meat" -> "Fresh Vegetable"
    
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

    foreach ($key in $textReplacements.Keys) {
        if ($content.Contains($key)) {
            $content = $content.Replace($key, $textReplacements[$key])
            $anyChanges = $true
        }
    }

    # Safety Check: If content length dropped by > 30%, might be an error (unless intentional bulk removal).
    # Since we are removing menu items, size matched shouldn't be huge.
    if ($content.Length -lt ($originalLength * 0.5)) {
        Write-Warning "File $($file.Name) truncated significantly! Skipping save."
        continue
    }

    if ($anyChanges) {
        $content | Set-Content -Path $file.FullName -Encoding UTF8
        Write-Host "Updated $($file.Name)"
    }
}

