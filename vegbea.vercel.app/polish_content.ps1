$directory = "c:\Users\LENOVO\Desktop\ecommerce\vegbea.vercel.app"
$htmlFiles = Get-ChildItem -Path $directory -Filter *.html

$replacements = @{
    "vegbea vegbea" = "vegbea"
    "rings, necklaces, watches, and other accessories" = "fresh fruits, organic vegetables, natural juices, and farm-fresh produce"
    "Up to 50% off Lorem ipsum dolor sit amet, consectetur adipiscing elit" = "Get 50% Off on your first order of Fresh Organic Produce!"
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit" = "Experience the freshness of locally sourced organic fruits and vegetables."
    "Apple products" = "Fresh Apples"
    "Audio Equipments" = "Organic Juices"
    "Camera & Video" = "Fresh Vegetables"
    "Game & Room Furniture" = "Organic Grains"
    "Gaming Accessories" = "Dairy & Eggs"
    "Headphone" = "Fresh Fruits"
    "Laptop & Tablet" = "Nuts & Seeds"
    "Server & Workstation" = "Herbs & Spices"
    "Smartphone" = "Seafood Alternatives"
    "Smartwatch" = "Organic Meat Alternatives"
    "Storage & Digital Devices" = "Bakery Items"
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

