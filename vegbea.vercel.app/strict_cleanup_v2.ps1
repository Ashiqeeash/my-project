$directory = "c:\Users\LENOVO\Desktop\ecommerce\vegbea.vercel.app"
$htmlFiles = Get-ChildItem -Path $directory -Filter *.html

$brandingReplacements = @{
    "Vegbea" = "vegbea"
    "themesflat.com" = "vegbea.com"
    "Themesflat" = "vegbea"
    "support@Vegbea.com" = "support@vegbea.com"
    "Multipurpose eCommerce HTML Template" = "Organic Food & Grocery Shop"
}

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

# Robust regex escape function that handles whitespace
function Get-FlexibleRegex($term) {
    # Escape special chars
    $escaped = [regex]::Escape($term)
    # Replace escaped spaces "\ " with "\s+" to match newlines/tabs
    return $escaped -replace "\\ ", "\s+"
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

    # 1. Branding
    foreach ($key in $brandingReplacements.Keys) {
        if ($content.Contains($key)) {
            $content = $content.Replace($key, $brandingReplacements[$key])
            $anyChanges = $true
        }
    }

    # 2. Removal
    foreach ($term in $termsToRemove) {
        $termRegex = Get-FlexibleRegex $term
        
        # Remove <option> items
        $optionPattern = "(?is)<option[^>]*>(?:(?!</option>).)*?$termRegex(?:(?!</option>).)*?</option>"
        if ($content -match $optionPattern) {
            $content = [regex]::Replace($content, $optionPattern, "")
            $anyChanges = $true
        }

        # Remove <li> menu items
        # Matches <li ...> ... <a ...> ... Term ... </a> ... </li>
        # Note: We use \s* before/after termRegex to handle padding
        $liPattern = "(?is)<li[^>]*>(?:(?!</li>).)*?$termRegex(?:(?!</li>).)*?</li>"
        
        # Only run if we find a loose match of the term to save time
        # We can't use .Contains because of whitespace, so we just run the regex
        if ($content -match $termRegex) {
             if ($content -match $liPattern) {
                 $content = [regex]::Replace($content, $liPattern, "")
                 $anyChanges = $true
             }
        }
    }

    if ($anyChanges) {
        $content | Set-Content -Path $file.FullName -Encoding UTF8
        Write-Host "Updated $($file.Name)"
    }
}

