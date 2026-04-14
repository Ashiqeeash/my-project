$directory = "c:\Users\LENOVO\Desktop\ecommerce\vegbea.vercel.app"
$htmlFiles = Get-ChildItem -Path $directory -Filter *.html

# Regex based replacements to handle multi-line whitespace
$regexReplacements = @{
    "Storage\s+&\s+Digital\s+Devices" = "Bakery Items"
    "Game\s+&\s+Room\s+Furniture" = "Organic Grains"
    "Server\s+&\s+Workstation" = "Herbs & Spices"
    "Camera\s+&\s+Video" = "Fresh Vegetables"
    "Laptop\s+&\s+Tablet" = "Nuts & Seeds"
    "Audio\s+Equipments" = "Organic Juices"
    "Gaming\s+Accessories" = "Dairy & Eggs"
    "Apple\s+products" = "Fresh Apples"
    "Fall\s+winter\s+collection" = "Seasonal Organic Collection"
    "Summer\s+collection" = "Farm Fresh Collection"
    "Flash\s+Sale" = "Harvest Sale"
    "Smartphone" = "Seafood"
    "Smartwatch" = "Organic Meat"
    "Headphone" = "Fresh Fruits"
    "Accessories" = "Organic Seeds"
}

foreach ($file in $htmlFiles) {
    Write-Host "Processing $($file.Name)..."
    try {
        $content = Get-Content -Path $file.FullName -Raw -Encoding UTF8
    } catch { 
        continue 
    }
    
    $anyChanges = $false
    
    foreach ($key in $regexReplacements.Keys) {
        # Use simple replaced content
        if ($content -match "(?i)$key") {
            $content = [regex]::Replace($content, "(?i)$key", $regexReplacements[$key])
            $anyChanges = $true
        }
    }
    
    if ($anyChanges) {
        $content | Set-Content -Path $file.FullName -Encoding UTF8
        Write-Host "Updated $($file.Name)"
    }
}

